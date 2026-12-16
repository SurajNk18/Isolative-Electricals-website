/**
 * ISOLATIVE ELECTRICALS PRIVATE LIMITED
 * Google Apps Script Web App — Service Enquiry Email & PDF Notification Handler
 * ----------------------------------------------------------------------------
 * Security & Operations Notes:
 * 1. Deploy as Web App: "Execute as: Me", "Who has access: Anyone".
 * 2. Store verification secrets ONLY in Project Settings -> Script Properties:
 *      - TURNSTILE_SECRET_KEY   (Recommended: Cloudflare Turnstile secret key)
 *      - RECAPTCHA_SECRET_KEY   (Optional alternative: Google reCAPTCHA secret key)
 *      - ALLOWED_HOSTNAMES      (Optional comma-separated hostname allowlist, e.g. "your-domain.com")
 * 3. Recipient email is hardcoded strictly to hr.isolative@gmail.com.
 * 4. Treat emails sent by this webhook as convenience alerts; verify Reference IDs
 *    in the Firestore-backed Admin Portal (/admin) before issuing official quotations.
 */

var RECIPIENT_EMAIL = 'hr.isolative@gmail.com';
var EMAIL_SUBJECT = 'New Service Enquiry – Isolative Electricals Pvt. Ltd.';
var COMPANY_NAME = 'Isolative Electricals Private Limited';
var COMPANY_TAGLINE = 'Isolating Problems, Delivering Solutions.';
var COMPANY_ADDRESS =
  'Office No. 1, Taj Nandanvan Society, Shivajinagar Road, Near Shivaji Chowk, Khandala, Tal. Khandala, Dist. Satara, Maharashtra - 412802.';
var COMPANY_PHONE = '+91 97665 44040';

// Server-side safety & quota limits
var MAX_EMAILS_PER_SENDER_15MIN = 2;
var MAX_EMAILS_PER_HOUR = 15;
var MAX_EMAILS_PER_DAY = 80; // Leaves buffer under Google's 100/day free Gmail quota
var MIN_REMAINING_QUOTA = 2;

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
  } catch (lockErr) {
    console.error('Could not obtain Apps Script lock:', lockErr);
    return jsonResponse_({ ok: false, error: 'server-busy' });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: 'empty-payload' });
    }

    var rawPayload;
    try {
      rawPayload = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      console.warn('Invalid JSON payload received.');
      return jsonResponse_({ ok: false, error: 'invalid-json' });
    }

    if (!rawPayload || typeof rawPayload !== 'object') {
      return jsonResponse_({ ok: false, error: 'malformed-payload' });
    }

    // 1. Silent Honeypot Check (reject automated DOM form fillers)
    if (typeof rawPayload.hp === 'string' && rawPayload.hp.trim() !== '') {
      console.warn('Honeypot field populated; request dropped.');
      return jsonResponse_({ ok: false, error: 'rejected' });
    }

    // 2. Strict Validation Using Only Actual Service Enquiry Fields
    var validation = validatePayload_(rawPayload);
    if (!validation.valid) {
      console.warn('Payload validation failed:', validation.reason);
      return jsonResponse_({ ok: false, error: validation.reason });
    }
    var enquiry = validation.enquiry;

    // 3. Server-Side CAPTCHA Token Verification (Secret read strictly from Script Properties)
    var captchaCheck = verifyCaptchaServerSide_(rawPayload.captchaToken);
    if (!captchaCheck.ok) {
      console.warn('CAPTCHA verification rejected:', {
        enquiryId: enquiry.enquiryId,
        reason: captchaCheck.reason,
      });
      return jsonResponse_({ ok: false, error: captchaCheck.reason });
    }

    // 4. Duplicate Enquiry Suppression (enquiryId + dedupHash)
    if (isDuplicateNotification_(enquiry.enquiryId, enquiry.dedupHash)) {
      console.info('Duplicate notification suppressed:', { enquiryId: enquiry.enquiryId });
      return jsonResponse_({ ok: true, duplicate: true });
    }

    // 5. Multi-Tier Rate Limiting & Gmail Daily Quota Check
    var rateCheck = checkAndIncrementRateLimits_(enquiry.email);
    if (!rateCheck.allowed) {
      console.warn('Rate limit or quota guard blocked email:', {
        enquiryId: enquiry.enquiryId,
        reason: rateCheck.reason,
      });
      return jsonResponse_({ ok: false, error: rateCheck.reason });
    }

    // 6. Generate Formatted PDF Attachment & Corporate Email Body
    var pdfBlob = generateEnquiryPdfBlob_(enquiry);
    var emailBodies = buildEmailContent_(enquiry);

    var mailOptions = {
      to: RECIPIENT_EMAIL,
      subject: EMAIL_SUBJECT,
      body: emailBodies.textBody,
      htmlBody: emailBodies.htmlBody,
      attachments: [pdfBlob],
      name: 'Isolative Electricals Website Alerts',
    };

    if (isSafeReplyTo_(enquiry.email)) {
      mailOptions.replyTo = enquiry.email;
    }

    MailApp.sendEmail(mailOptions);

    // 7. Record Idempotency Keys After Confirmed Send
    markNotificationSent_(enquiry.enquiryId, enquiry.dedupHash);

    console.info('Service enquiry notification sent successfully:', {
      enquiryId: enquiry.enquiryId,
      recipient: RECIPIENT_EMAIL,
      remainingQuota: MailApp.getRemainingDailyQuota(),
    });

    return jsonResponse_({ ok: true, enquiryId: enquiry.enquiryId });
  } catch (err) {
    console.error('Unhandled error in doPost:', err && err.message ? err.message : String(err));
    return jsonResponse_({ ok: false, error: 'internal-error' });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Validates strictly the 8 actual fields from the existing Service Enquiry form.
 */
function validatePayload_(raw) {
  var enquiryId = cleanSingleLine_(raw.enquiryId);
  var customerName = cleanSingleLine_(raw.customerName);
  var companyName = cleanSingleLine_(raw.companyName);
  var email = cleanSingleLine_(raw.email);
  var phone = cleanSingleLine_(raw.phone);
  var serviceRequired = cleanSingleLine_(raw.serviceRequired);
  var message = cleanMultiline_(raw.message);
  var submittedAt = cleanSingleLine_(raw.submittedAt) || formatIstTimestamp_(new Date());
  var dedupHash = typeof raw.dedupHash === 'string' ? raw.dedupHash.trim() : '';

  if (!/^IEPL-\d{8}-[A-Z0-9]{6}$/.test(enquiryId)) {
    return { valid: false, reason: 'invalid-enquiry-id' };
  }
  if (customerName.length < 2 || customerName.length > 120) {
    return { valid: false, reason: 'invalid-customer-name' };
  }
  if (companyName.length > 150) {
    return { valid: false, reason: 'invalid-company-name' };
  }
  if (email.length < 5 || email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, reason: 'invalid-email' };
  }
  if (phone.length < 7 || phone.length > 30) {
    return { valid: false, reason: 'invalid-phone' };
  }
  if (serviceRequired.length < 2 || serviceRequired.length > 200) {
    return { valid: false, reason: 'invalid-service' };
  }
  if (message.length < 3 || message.length > 3000) {
    return { valid: false, reason: 'invalid-message' };
  }
  if (dedupHash && !/^[a-fA-F0-9]{16,64}$/.test(dedupHash)) {
    return { valid: false, reason: 'invalid-dedup-hash' };
  }

  return {
    valid: true,
    enquiry: {
      enquiryId: enquiryId,
      customerName: customerName,
      companyName: companyName || 'Individual / Not Specified',
      email: email,
      phone: phone,
      serviceRequired: serviceRequired,
      message: message,
      submittedAt: submittedAt,
      dedupHash: dedupHash,
    },
  };
}

/**
 * Verifies Cloudflare Turnstile (preferred) or Google reCAPTCHA token server-side
 * using secrets stored exclusively in Apps Script Script Properties.
 */
function verifyCaptchaServerSide_(token) {
  var props = PropertiesService.getScriptProperties();
  var turnstileSecret = (props.getProperty('TURNSTILE_SECRET_KEY') || '').trim();
  var recaptchaSecret = (props.getProperty('RECAPTCHA_SECRET_KEY') || '').trim();
  var allowedHostnamesRaw = (props.getProperty('ALLOWED_HOSTNAMES') || '').trim();

  if (!turnstileSecret && !recaptchaSecret) {
    return {
      ok: false,
      reason: 'missing-verification-secret-in-script-properties',
    };
  }

  if (typeof token !== 'string' || token.trim().length < 10 || token.length > 4096) {
    return { ok: false, reason: 'missing-or-invalid-captcha-token' };
  }

  var verifyUrl = turnstileSecret
    ? 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
    : 'https://www.google.com/recaptcha/api/siteverify';
  var secretToUse = turnstileSecret || recaptchaSecret;

  var response = UrlFetchApp.fetch(verifyUrl, {
    method: 'post',
    payload: {
      secret: secretToUse,
      response: token.trim(),
    },
    muteHttpExceptions: true,
  });

  if (response.getResponseCode() !== 200) {
    return { ok: false, reason: 'captcha-upstream-http-' + response.getResponseCode() };
  }

  var result = JSON.parse(response.getContentText());
  if (!result || result.success !== true) {
    return { ok: false, reason: 'captcha-challenge-failed' };
  }

  if (allowedHostnamesRaw && result.hostname) {
    var allowed = allowedHostnamesRaw.split(',').map(function (h) {
      return h.trim().toLowerCase();
    });
    if (allowed.indexOf(String(result.hostname).toLowerCase()) === -1) {
      return { ok: false, reason: 'hostname-mismatch' };
    }
  }

  return { ok: true };
}

function isDuplicateNotification_(enquiryId, dedupHash) {
  var cache = CacheService.getScriptCache();
  if (cache.get('sent_id_' + enquiryId)) {
    return true;
  }
  if (dedupHash && cache.get('sent_hash_' + dedupHash)) {
    return true;
  }

  // Rolling backup check in Script Properties for the most recent 100 IDs
  var props = PropertiesService.getScriptProperties();
  var recentRaw = props.getProperty('RECENT_SENT_ENQUIRY_IDS') || '[]';
  try {
    var recent = JSON.parse(recentRaw);
    if (Array.isArray(recent) && recent.indexOf(enquiryId) !== -1) {
      return true;
    }
  } catch (e) {
    // Ignore malformed JSON and continue
  }
  return false;
}

function markNotificationSent_(enquiryId, dedupHash) {
  var cache = CacheService.getScriptCache();
  cache.put('sent_id_' + enquiryId, '1', 21600); // 6 hours
  if (dedupHash) {
    cache.put('sent_hash_' + dedupHash, '1', 21600);
  }

  var props = PropertiesService.getScriptProperties();
  var recent = [];
  try {
    var parsed = JSON.parse(props.getProperty('RECENT_SENT_ENQUIRY_IDS') || '[]');
    if (Array.isArray(parsed)) recent = parsed;
  } catch (e) {
    recent = [];
  }
  recent.push(enquiryId);
  if (recent.length > 100) {
    recent = recent.slice(recent.length - 100);
  }
  props.setProperty('RECENT_SENT_ENQUIRY_IDS', JSON.stringify(recent));
}

function checkAndIncrementRateLimits_(senderEmail) {
  var remainingQuota = MailApp.getRemainingDailyQuota();
  if (remainingQuota <= MIN_REMAINING_QUOTA) {
    return { allowed: false, reason: 'gmail-daily-quota-buffer-reached' };
  }

  var cache = CacheService.getScriptCache();
  var props = PropertiesService.getScriptProperties();

  // 1. Per-sender cooldown (15 minutes)
  var normalizedEmail = senderEmail.toLowerCase();
  var emailKey = 'rl_email_' + Utilities.base64EncodeWebSafe(normalizedEmail).slice(0, 48);
  var emailCount = Number(cache.get(emailKey) || '0');
  if (emailCount >= MAX_EMAILS_PER_SENDER_15MIN) {
    return { allowed: false, reason: 'sender-cooldown-exceeded' };
  }

  // 2. Hourly global burst limit
  var hourBucket = Math.floor(Date.now() / 3600000);
  var hourKey = 'rl_hour_' + hourBucket;
  var hourCount = Number(cache.get(hourKey) || '0');
  if (hourCount >= MAX_EMAILS_PER_HOUR) {
    return { allowed: false, reason: 'hourly-burst-limit-exceeded' };
  }

  // 3. Daily safety limit
  var dayKey = 'DAILY_COUNT_' + Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
  var dayCount = Number(props.getProperty(dayKey) || '0');
  if (dayCount >= MAX_EMAILS_PER_DAY) {
    return { allowed: false, reason: 'daily-safety-cap-exceeded' };
  }

  cache.put(emailKey, String(emailCount + 1), 900);
  cache.put(hourKey, String(hourCount + 1), 3600);
  props.setProperty(dayKey, String(dayCount + 1));

  return { allowed: true };
}

function generateEnquiryPdfBlob_(enquiry) {
  var safeId = escapeHtml_(enquiry.enquiryId);
  var safeName = escapeHtml_(enquiry.customerName);
  var safeCompany = escapeHtml_(enquiry.companyName);
  var safeEmail = escapeHtml_(enquiry.email);
  var safePhone = escapeHtml_(enquiry.phone);
  var safeService = escapeHtml_(enquiry.serviceRequired);
  var safeMessage = escapeHtml_(enquiry.message).replace(/\n/g, '<br/>');
  var safeSubmittedAt = escapeHtml_(enquiry.submittedAt);

  var pdfHtml =
    '<!DOCTYPE html><html><head><meta charset="UTF-8" />' +
    '<style>' +
    'body{font-family:Helvetica,Arial,sans-serif;color:#0F172A;margin:0;padding:28px;font-size:12px;line-height:1.5;}' +
    '.header{background:#0B1528;color:#FFFFFF;padding:20px 24px;border-bottom:4px solid #EA5B25;border-radius:6px 6px 0 0;}' +
    '.eyebrow{color:#EB962A;font-size:9px;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase;margin:0 0 4px 0;}' +
    '.brand{font-size:18px;font-weight:bold;margin:0;}' +
    '.tagline{color:#CBD5E1;font-size:10px;margin:3px 0 0 0;}' +
    '.addr{color:#94A3B8;font-size:8.5px;margin:8px 0 0 0;}' +
    '.alert-banner{background:#FFF7ED;border:1px solid #FDBA74;border-left:4px solid #EA5B25;padding:10px 14px;margin:16px 0;font-size:10.5px;color:#7C2D12;}' +
    '.title-row{margin:14px 0 10px 0;}' +
    '.doc-title{font-size:15px;font-weight:bold;color:#234075;margin:0;}' +
    '.ref-box{display:inline-block;margin-top:6px;padding:6px 10px;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:4px;font-family:monospace;font-size:11.5px;font-weight:bold;color:#EA5B25;}' +
    'table{width:100%;border-collapse:collapse;margin-top:12px;border:1px solid #CBD5E1;}' +
    'th.section{background:#234075;color:#FFFFFF;text-align:left;padding:8px 12px;font-size:10.5px;letter-spacing:0.6px;text-transform:uppercase;}' +
    'td{padding:8px 12px;border-bottom:1px solid #E2E8F0;vertical-align:top;}' +
    'td.label{width:170px;font-weight:bold;color:#334155;background:#F8FAFC;border-right:1px solid #E2E8F0;}' +
    '.msg-box{border:1px solid #CBD5E1;background:#F8FAFC;padding:12px;border-radius:0 0 4px 4px;margin-top:0;min-height:70px;white-space:normal;}' +
    '.footer{margin-top:24px;padding-top:10px;border-top:1px solid #E2E8F0;font-size:9px;color:#64748B;text-align:center;}' +
    '</style></head><body>' +
    '<div class="header">' +
    '<p class="eyebrow">High-Voltage Testing, Diagnostics &amp; Commissioning</p>' +
    '<p class="brand">' + escapeHtml_(COMPANY_NAME.toUpperCase()) + '</p>' +
    '<p class="tagline">' + escapeHtml_(COMPANY_TAGLINE) + '</p>' +
    '<p class="addr">' + escapeHtml_(COMPANY_ADDRESS) + ' | Tel: ' + escapeHtml_(COMPANY_PHONE) + '</p>' +
    '</div>' +
    '<div class="alert-banner">' +
    '<strong>WEBSITE WEBHOOK NOTIFICATION:</strong> Verify Enquiry Reference ID <strong>' + safeId + '</strong> inside the Isolative Electricals Admin Portal (/admin) to confirm authoritative database storage before issuing quotations.' +
    '</div>' +
    '<div class="title-row">' +
    '<p class="doc-title">SERVICE ENQUIRY SPECIFICATION SHEET</p>' +
    '<span class="ref-box">ENQUIRY ID: ' + safeId + '</span>' +
    '</div>' +
    '<table>' +
    '<tr><th class="section" colspan="2">1. Customer &amp; Enquiry Details</th></tr>' +
    '<tr><td class="label">Unique Enquiry ID</td><td><strong>' + safeId + '</strong></td></tr>' +
    '<tr><td class="label">Customer Name</td><td><strong>' + safeName + '</strong></td></tr>' +
    '<tr><td class="label">Company Name</td><td>' + safeCompany + '</td></tr>' +
    '<tr><td class="label">Email Address</td><td>' + safeEmail + '</td></tr>' +
    '<tr><td class="label">Phone Number</td><td>' + safePhone + '</td></tr>' +
    '<tr><td class="label">Service Required</td><td><strong>' + safeService + '</strong></td></tr>' +
    '<tr><td class="label">Submission Date &amp; Time</td><td>' + safeSubmittedAt + '</td></tr>' +
    '</table>' +
    '<table>' +
    '<tr><th class="section">2. Message / Requirements</th></tr>' +
    '</table>' +
    '<div class="msg-box">' + safeMessage + '</div>' +
    '<div class="footer">' +
    escapeHtml_(COMPANY_NAME) + ' &bull; Automated Website Enquiry PDF &bull; Generated via Google Apps Script' +
    '</div>' +
    '</body></html>';

  return Utilities.newBlob(pdfHtml, MimeType.HTML, 'enquiry.html')
    .getAs(MimeType.PDF)
    .setName('Isolative-Enquiry-' + enquiry.enquiryId + '.pdf');
}

function buildEmailContent_(enquiry) {
  var safeId = escapeHtml_(enquiry.enquiryId);
  var safeName = escapeHtml_(enquiry.customerName);
  var safeCompany = escapeHtml_(enquiry.companyName);
  var safeEmail = escapeHtml_(enquiry.email);
  var safePhone = escapeHtml_(enquiry.phone);
  var safeService = escapeHtml_(enquiry.serviceRequired);
  var safeMessage = escapeHtml_(enquiry.message).replace(/\n/g, '<br/>');
  var safeSubmittedAt = escapeHtml_(enquiry.submittedAt);

  var htmlBody =
    '<!DOCTYPE html><html><body style="margin:0;padding:0;background:#F1F5F9;font-family:Arial,Helvetica,sans-serif;color:#0F172A;">' +
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:24px 12px;"><tr><td align="center">' +
    '<table role="presentation" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%;background:#FFFFFF;border-radius:10px;overflow:hidden;border:1px solid #E2E8F0;">' +
    '<tr><td style="background:#0B1528;padding:22px 26px;border-bottom:4px solid #EA5B25;">' +
    '<p style="margin:0 0 4px 0;font-size:10px;font-weight:bold;letter-spacing:1.2px;color:#EB962A;text-transform:uppercase;">Website Service Enquiry Alert</p>' +
    '<h1 style="margin:0;font-size:19px;color:#FFFFFF;">' + escapeHtml_(COMPANY_NAME) + '</h1>' +
    '<p style="margin:4px 0 0 0;font-size:12px;color:#CBD5E1;">' + escapeHtml_(COMPANY_TAGLINE) + '</p>' +
    '</td></tr>' +
    '<tr><td style="padding:18px 26px 8px 26px;">' +
    '<div style="background:#FFF7ED;border:1px solid #FDBA74;border-left:4px solid #EA5B25;padding:10px 14px;border-radius:4px;font-size:12px;color:#7C2D12;">' +
    '<strong>Verification Notice:</strong> This email is an instant website webhook alert. Confirm Reference ID <strong>' + safeId + '</strong> in the Admin Portal (<code>/admin</code>) to verify authoritative Firestore storage before quoting.' +
    '</div>' +
    '</td></tr>' +
    '<tr><td style="padding:12px 26px 20px 26px;">' +
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #E2E8F0;font-size:13px;">' +
    '<tr><td colspan="2" style="background:#234075;color:#FFFFFF;font-weight:bold;padding:10px 14px;font-size:12px;text-transform:uppercase;">Submitted Enquiry Summary</td></tr>' +
    '<tr><td style="width:180px;padding:9px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Unique Enquiry ID</td><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-family:monospace;font-weight:bold;color:#234075;">' + safeId + '</td></tr>' +
    '<tr style="background:#F8FAFC;"><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Customer Name</td><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;">' + safeName + '</td></tr>' +
    '<tr><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Company Name</td><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;">' + safeCompany + '</td></tr>' +
    '<tr style="background:#F8FAFC;"><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Email Address</td><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;color:#234075;">' + safeEmail + '</td></tr>' +
    '<tr><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Phone Number</td><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-family:monospace;">' + safePhone + '</td></tr>' +
    '<tr style="background:#F8FAFC;"><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Service Required</td><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;color:#EA5B25;font-weight:bold;">' + safeService + '</td></tr>' +
    '<tr><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Submission Date &amp; Time</td><td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;">' + safeSubmittedAt + '</td></tr>' +
    '<tr style="background:#F8FAFC;"><td style="padding:10px 14px;vertical-align:top;font-weight:bold;color:#475569;">Message / Requirements</td><td style="padding:10px 14px;line-height:1.5;">' + safeMessage + '</td></tr>' +
    '</table>' +
    '<p style="margin:14px 0 0 0;font-size:12px;color:#475569;">Attached PDF: <strong>Isolative-Enquiry-' + safeId + '.pdf</strong></p>' +
    '</td></tr>' +
    '<tr><td style="background:#F8FAFC;border-top:1px solid #E2E8F0;padding:14px 26px;font-size:11px;color:#64748B;">' +
    escapeHtml_(COMPANY_NAME) + ' &bull; ' + escapeHtml_(COMPANY_ADDRESS) +
    '</td></tr></table></td></tr></table></body></html>';

  var textBody = [
    COMPANY_NAME + ' — Website Service Enquiry Alert',
    'Verification Notice: Confirm Reference ID ' + enquiry.enquiryId + ' in the Admin Portal (/admin) before quoting.',
    '----------------------------------------------------------------',
    'Unique Enquiry ID:       ' + enquiry.enquiryId,
    'Customer Name:           ' + enquiry.customerName,
    'Company Name:            ' + enquiry.companyName,
    'Email Address:           ' + enquiry.email,
    'Phone Number:            ' + enquiry.phone,
    'Service Required:        ' + enquiry.serviceRequired,
    'Submission Date & Time:  ' + enquiry.submittedAt,
    '',
    'Message / Requirements:',
    enquiry.message,
    '',
    'Attached PDF: Isolative-Enquiry-' + enquiry.enquiryId + '.pdf',
  ].join('\n');

  return { htmlBody: htmlBody, textBody: textBody };
}

function cleanSingleLine_(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function cleanMultiline_(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim();
}

function escapeHtml_(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeReplyTo_(email) {
  return email.length <= 160 && /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
}

function formatIstTimestamp_(dateObj) {
  return Utilities.formatDate(dateObj, 'Asia/Kolkata', 'dd MMM yyyy, hh:mm:ss a') + ' IST';
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Run this function manually ONCE inside the Apps Script Editor after pasting
 * the code to grant MailApp / UrlFetchApp / PropertiesService permissions
 * and verify PDF delivery to hr.isolative@gmail.com.
 */
function testEmailAndPdfSetup() {
  var sample = {
    enquiryId: 'IEPL-20261126-TEST01',
    customerName: 'Test Verification Enquiry',
    companyName: 'Isolative QA Check',
    email: 'qa-test@isolativeelectricals.example',
    phone: '+91 98765 43210',
    serviceRequired: 'Transformer Testing',
    message: 'Manual setup verification run from Google Apps Script Editor.',
    submittedAt: formatIstTimestamp_(new Date()),
    dedupHash: '',
  };

  var pdfBlob = generateEnquiryPdfBlob_(sample);
  var emailBodies = buildEmailContent_(sample);

  MailApp.sendEmail({
    to: RECIPIENT_EMAIL,
    subject: EMAIL_SUBJECT + ' [Setup Test]',
    body: emailBodies.textBody,
    htmlBody: emailBodies.htmlBody,
    attachments: [pdfBlob],
  });

  console.info('Setup test sent to ' + RECIPIENT_EMAIL + '. Remaining daily quota: ' + MailApp.getRemainingDailyQuota());
}
