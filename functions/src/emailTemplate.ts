import { COMPANY_BRAND, type NormalizedEnquiry } from './types';

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildEnquiryEmailContent(enquiry: NormalizedEnquiry): {
  subject: string;
  html: string;
  text: string;
} {
  const subject = 'New Service Enquiry – Isolative Electricals Pvt. Ltd.';

  const safeId = escapeHtml(enquiry.enquiryId);
  const safeName = escapeHtml(enquiry.customerName);
  const safeCompany = escapeHtml(enquiry.companyName);
  const safePhone = escapeHtml(enquiry.phone);
  const safeEmail = escapeHtml(enquiry.email);
  const safeService = escapeHtml(enquiry.serviceRequired);
  const safeEquipment = escapeHtml(enquiry.equipmentDetails);
  const safeLocation = escapeHtml(enquiry.siteLocation);
  const safeMessage = escapeHtml(enquiry.message).replace(/\n/g, '<br/>');
  const safeSubmittedAt = escapeHtml(enquiry.submittedAtFormatted);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F1F5F9;font-family:Arial,Helvetica,sans-serif;color:#0F172A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F1F5F9;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%;background-color:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0;">
          <!-- Header -->
          <tr>
            <td style="background-color:#0B1528;padding:24px 28px;border-bottom:4px solid #EA5B25;">
              <p style="margin:0 0 6px 0;font-size:11px;font-weight:bold;letter-spacing:1.2px;color:#EB962A;text-transform:uppercase;">
                Service Enquiry Notification
              </p>
              <h1 style="margin:0;font-size:20px;line-height:1.3;color:#FFFFFF;font-weight:bold;">
                ${escapeHtml(COMPANY_BRAND.legalName)}
              </h1>
              <p style="margin:4px 0 0 0;font-size:12px;color:#CBD5E1;">
                ${escapeHtml(COMPANY_BRAND.tagline)}
              </p>
            </td>
          </tr>

          <!-- Intro & Enquiry ID Badge -->
          <tr>
            <td style="padding:24px 28px 16px 28px;">
              <p style="margin:0 0 14px 0;font-size:14px;line-height:1.6;color:#334155;">
                A new customer service enquiry has been submitted on the website and saved securely in Cloud Firestore. A formatted PDF copy is attached to this email for your engineering records.
              </p>
              <div style="display:inline-block;background-color:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;padding:10px 14px;">
                <span style="font-size:11px;font-weight:bold;color:#64748B;text-transform:uppercase;letter-spacing:0.6px;">
                  Enquiry Reference ID:
                </span>
                <span style="font-size:14px;font-weight:bold;color:#234075;font-family:monospace;margin-left:6px;">
                  ${safeId}
                </span>
              </div>
            </td>
          </tr>

          <!-- Enquiry Details Table -->
          <tr>
            <td style="padding:8px 28px 20px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #E2E8F0;font-size:13px;">
                <tr>
                  <td colspan="2" style="background-color:#234075;color:#FFFFFF;font-weight:bold;padding:10px 14px;font-size:12px;letter-spacing:0.6px;text-transform:uppercase;">
                    Customer &amp; Requirement Summary
                  </td>
                </tr>
                <tr style="background-color:#FFFFFF;">
                  <td style="width:185px;padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Customer Name</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;font-weight:bold;">${safeName}</td>
                </tr>
                <tr style="background-color:#F8FAFC;">
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Company Name</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;">${safeCompany}</td>
                </tr>
                <tr style="background-color:#FFFFFF;">
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Mobile Number</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;font-family:monospace;">${safePhone}</td>
                </tr>
                <tr style="background-color:#F8FAFC;">
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Email Address</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#234075;">${safeEmail}</td>
                </tr>
                <tr style="background-color:#FFFFFF;">
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Required Service</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#EA5B25;font-weight:bold;">${safeService}</td>
                </tr>
                <tr style="background-color:#F8FAFC;">
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Equipment Details</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;">${safeEquipment}</td>
                </tr>
                <tr style="background-color:#FFFFFF;">
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Site Location</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;">${safeLocation}</td>
                </tr>
                <tr style="background-color:#F8FAFC;">
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Submission Date &amp; Time</td>
                  <td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;">${safeSubmittedAt}</td>
                </tr>
                <tr style="background-color:#FFFFFF;">
                  <td style="padding:12px 14px;vertical-align:top;font-weight:bold;color:#475569;">Enquiry Description</td>
                  <td style="padding:12px 14px;color:#0F172A;line-height:1.55;">${safeMessage}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Attachment Callout -->
          <tr>
            <td style="padding:0 28px 24px 28px;">
              <div style="background-color:#FFF7ED;border-left:4px solid #EA5B25;padding:12px 16px;border-radius:4px;font-size:12.5px;color:#334155;">
                <strong>PDF Attachment Included:</strong> <span style="font-family:monospace;">Isolative-Enquiry-${safeId}.pdf</span> contains the complete formatted enquiry report. You may reply directly to this email to respond to <strong>${safeName}</strong>.
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F8FAFC;border-top:1px solid #E2E8F0;padding:16px 28px;font-size:11px;color:#64748B;line-height:1.5;">
              <strong>${escapeHtml(COMPANY_BRAND.legalName)}</strong><br />
              ${escapeHtml(COMPANY_BRAND.address)}<br />
              Phone: ${escapeHtml(COMPANY_BRAND.phonePrimary)} | Website Enquiry Notification System
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `${COMPANY_BRAND.legalName} — New Service Enquiry Notification`,
    `================================================================`,
    `Enquiry ID:           ${enquiry.enquiryId}`,
    `Customer Name:        ${enquiry.customerName}`,
    `Company Name:         ${enquiry.companyName}`,
    `Mobile Number:        ${enquiry.phone}`,
    `Email Address:        ${enquiry.email}`,
    `Required Service:     ${enquiry.serviceRequired}`,
    `Equipment Details:    ${enquiry.equipmentDetails}`,
    `Site Location:        ${enquiry.siteLocation}`,
    `Submission Date/Time: ${enquiry.submittedAtFormatted}`,
    ``,
    `Enquiry Description:`,
    `${enquiry.message}`,
    ``,
    `A formatted PDF report (Isolative-Enquiry-${enquiry.enquiryId}.pdf) is attached.`,
  ].join('\n');

  return { subject, html, text };
}
