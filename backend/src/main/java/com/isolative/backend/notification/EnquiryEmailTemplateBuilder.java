package com.isolative.backend.notification;

import com.isolative.backend.entity.ServiceEnquiry;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.Locale;
import org.springframework.stereotype.Component;
import org.springframework.web.util.HtmlUtils;

@Component
public class EnquiryEmailTemplateBuilder {

    public static final String EMAIL_SUBJECT = "New Service Enquiry – Isolative Electricals Pvt. Ltd.";
    public static final String COMPANY_LEGAL_NAME = "Isolative Electricals Private Limited";
    public static final String COMPANY_TAGLINE = "Isolating Problems, Delivering Solutions.";
    public static final String COMPANY_ADDRESS =
        "Office No. 1, Taj Nandanvan Society, Shivajinagar Road, Near Shivaji Chowk, Khandala, Tal. Khandala, Dist. Satara, Maharashtra - 412802.";
    public static final String COMPANY_PHONE = "+91 97665 44040";

    private static final ZoneId IST_ZONE = ZoneId.of("Asia/Kolkata");
    private static final DateTimeFormatter IST_FORMATTER =
        DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm:ss a", Locale.ENGLISH);

    public EmailPayload build(ServiceEnquiry enquiry) {
        String id = sanitizeSingleLine(enquiry.getEnquiryId(), "Unknown");
        String name = sanitizeSingleLine(enquiry.getCustomerName(), "Not provided");
        String company = sanitizeSingleLine(enquiry.getCompanyName(), "Individual / Not Specified");
        String phone = sanitizeSingleLine(enquiry.getPhone(), "Not provided");
        String email = sanitizeSingleLine(enquiry.getEmail(), "Not provided");
        String service = sanitizeSingleLine(enquiry.getServiceRequired(), "General Electrical Enquiry");
        String equipment = "Specified in Enquiry Description below";
        String location = "Specified in Enquiry Description below";
        String message = sanitizeMultiline(enquiry.getMessage(), "No enquiry description provided.");
        String submittedAt = formatIst(enquiry.getSubmittedAt());

        String html = buildHtml(id, name, company, phone, email, service, equipment, location, message, submittedAt);
        String text = buildText(id, name, company, phone, email, service, equipment, location, message, submittedAt);
        return new EmailPayload(EMAIL_SUBJECT, html, text);
    }

    private String buildHtml(
        String id,
        String name,
        String company,
        String phone,
        String email,
        String service,
        String equipment,
        String location,
        String message,
        String submittedAt
    ) {
        String safeId = HtmlUtils.htmlEscape(id);
        String safeName = HtmlUtils.htmlEscape(name);
        String safeCompany = HtmlUtils.htmlEscape(company);
        String safePhone = HtmlUtils.htmlEscape(phone);
        String safeEmail = HtmlUtils.htmlEscape(email);
        String safeService = HtmlUtils.htmlEscape(service);
        String safeEquipment = HtmlUtils.htmlEscape(equipment);
        String safeLocation = HtmlUtils.htmlEscape(location);
        String safeMessage = HtmlUtils.htmlEscape(message).replace("\n", "<br/>");
        String safeSubmittedAt = HtmlUtils.htmlEscape(submittedAt);

        return """
            <!DOCTYPE html>
            <html lang="en">
            <head>
              <meta charset="UTF-8" />
              <meta name="viewport" content="width=device-width, initial-scale=1.0" />
              <title>%s</title>
            </head>
            <body style="margin:0;padding:0;background-color:#F1F5F9;font-family:Arial,Helvetica,sans-serif;color:#0F172A;">
              <table role="presentation" width="100%%" cellspacing="0" cellpadding="0" style="background-color:#F1F5F9;padding:28px 12px;">
                <tr>
                  <td align="center">
                    <table role="presentation" width="640" cellspacing="0" cellpadding="0" style="max-width:640px;width:100%%;background-color:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E2E8F0;">
                      <tr>
                        <td style="background-color:#0B1528;padding:24px 28px;border-bottom:4px solid #EA5B25;">
                          <p style="margin:0 0 6px 0;font-size:11px;font-weight:bold;letter-spacing:1.2px;color:#EB962A;text-transform:uppercase;">
                            Service Enquiry Notification
                          </p>
                          <h1 style="margin:0;font-size:20px;line-height:1.3;color:#FFFFFF;font-weight:bold;">%s</h1>
                          <p style="margin:4px 0 0 0;font-size:12px;color:#CBD5E1;">%s</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:24px 28px 16px 28px;">
                          <p style="margin:0 0 14px 0;font-size:14px;line-height:1.6;color:#334155;">
                            A new customer service enquiry has been submitted on the website and saved securely in our MySQL database. A formatted PDF copy is attached to this email for your engineering records.
                          </p>
                          <div style="display:inline-block;background-color:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;padding:10px 14px;">
                            <span style="font-size:11px;font-weight:bold;color:#64748B;text-transform:uppercase;letter-spacing:0.6px;">Enquiry Reference ID:</span>
                            <span style="font-size:14px;font-weight:bold;color:#234075;font-family:monospace;margin-left:6px;">%s</span>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:8px 28px 20px 28px;">
                          <table role="presentation" width="100%%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #E2E8F0;font-size:13px;">
                            <tr>
                              <td colspan="2" style="background-color:#234075;color:#FFFFFF;font-weight:bold;padding:10px 14px;font-size:12px;letter-spacing:0.6px;text-transform:uppercase;">
                                Customer &amp; Requirement Summary
                              </td>
                            </tr>
                            <tr style="background-color:#FFFFFF;"><td style="width:185px;padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Customer Name</td><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;font-weight:bold;">%s</td></tr>
                            <tr style="background-color:#F8FAFC;"><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Company Name</td><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;">%s</td></tr>
                            <tr style="background-color:#FFFFFF;"><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Mobile Number</td><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;font-family:monospace;">%s</td></tr>
                            <tr style="background-color:#F8FAFC;"><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Email Address</td><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#234075;">%s</td></tr>
                            <tr style="background-color:#FFFFFF;"><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Required Service</td><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#EA5B25;font-weight:bold;">%s</td></tr>
                            <tr style="background-color:#F8FAFC;"><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Equipment Details</td><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;">%s</td></tr>
                            <tr style="background-color:#FFFFFF;"><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Site Location</td><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;">%s</td></tr>
                            <tr style="background-color:#F8FAFC;"><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;font-weight:bold;color:#475569;">Submission Date &amp; Time</td><td style="padding:10px 14px;border-bottom:1px solid #E2E8F0;color:#0F172A;">%s</td></tr>
                            <tr style="background-color:#FFFFFF;"><td style="padding:12px 14px;vertical-align:top;font-weight:bold;color:#475569;">Enquiry Description</td><td style="padding:12px 14px;color:#0F172A;line-height:1.55;">%s</td></tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:0 28px 24px 28px;">
                          <div style="background-color:#FFF7ED;border-left:4px solid #EA5B25;padding:12px 16px;border-radius:4px;font-size:12.5px;color:#334155;">
                            <strong>PDF Attachment Included:</strong> <span style="font-family:monospace;">Isolative-Enquiry-%s.pdf</span> contains the complete formatted enquiry report. You may reply directly to this email to respond to <strong>%s</strong>.
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style="background-color:#F8FAFC;border-top:1px solid #E2E8F0;padding:16px 28px;font-size:11px;color:#64748B;line-height:1.5;">
                          <strong>%s</strong><br />
                          %s<br />
                          Phone: %s | Website Enquiry Notification System
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </body>
            </html>
            """.formatted(
            HtmlUtils.htmlEscape(EMAIL_SUBJECT),
            HtmlUtils.htmlEscape(COMPANY_LEGAL_NAME),
            HtmlUtils.htmlEscape(COMPANY_TAGLINE),
            safeId,
            safeName,
            safeCompany,
            safePhone,
            safeEmail,
            safeService,
            safeEquipment,
            safeLocation,
            safeSubmittedAt,
            safeMessage,
            safeId,
            safeName,
            HtmlUtils.htmlEscape(COMPANY_LEGAL_NAME),
            HtmlUtils.htmlEscape(COMPANY_ADDRESS),
            HtmlUtils.htmlEscape(COMPANY_PHONE)
        );
    }

    private String buildText(
        String id,
        String name,
        String company,
        String phone,
        String email,
        String service,
        String equipment,
        String location,
        String message,
        String submittedAt
    ) {
        return String.join(
            "\n",
            COMPANY_LEGAL_NAME + " — New Service Enquiry Notification",
            "================================================================",
            "Enquiry ID:           " + id,
            "Customer Name:        " + name,
            "Company Name:         " + company,
            "Mobile Number:        " + phone,
            "Email Address:        " + email,
            "Required Service:     " + service,
            "Equipment Details:    " + equipment,
            "Site Location:        " + location,
            "Submission Date/Time: " + submittedAt,
            "",
            "Enquiry Description:",
            message,
            "",
            "A formatted PDF report (Isolative-Enquiry-" + id + ".pdf) is attached."
        );
    }

    public String formatIst(Instant timestamp) {
        Instant effective = timestamp != null ? timestamp : Instant.now();
        return IST_FORMATTER.format(effective.atZone(IST_ZONE)) + " IST";
    }

    public String sanitizeSingleLine(String raw, String fallback) {
        if (raw == null) return fallback;
        String cleaned = raw.replaceAll("[\\r\\n]+", " ").trim();
        return cleaned.isEmpty() ? fallback : cleaned;
    }

    public String sanitizeMultiline(String raw, String fallback) {
        if (raw == null) return fallback;
        String cleaned = raw.replace("\r\n", "\n").trim();
        return cleaned.isEmpty() ? fallback : cleaned;
    }

    public record EmailPayload(String subject, String htmlBody, String textBody) {
    }
}
