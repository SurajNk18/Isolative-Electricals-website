package com.isolative.backend.notification;

import com.isolative.backend.entity.ServiceEnquiry;
import com.lowagie.text.Chunk;
import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.Rectangle;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Component;

@Component
public class EnquiryPdfGenerator {

    private static final Color NAVY_DARK = new Color(11, 21, 40);
    private static final Color NAVY_PRIMARY = new Color(35, 64, 117);
    private static final Color ORANGE_ACCENT = new Color(234, 91, 37);
    private static final Color GOLD_ACCENT = new Color(235, 150, 42);
    private static final Color SLATE_900 = new Color(15, 23, 42);
    private static final Color SLATE_700 = new Color(51, 65, 85);
    private static final Color SLATE_500 = new Color(100, 116, 139);
    private static final Color SLATE_200 = new Color(226, 232, 240);
    private static final Color SLATE_50 = new Color(248, 250, 252);
    private static final Color WARM_BG = new Color(255, 247, 237);

    private final EnquiryEmailTemplateBuilder templateBuilder;

    public EnquiryPdfGenerator(EnquiryEmailTemplateBuilder templateBuilder) {
        this.templateBuilder = templateBuilder;
    }

    public byte[] generate(ServiceEnquiry enquiry) {
        String enquiryId = templateBuilder.sanitizeSingleLine(enquiry.getEnquiryId(), "Unknown");
        String customerName = templateBuilder.sanitizeSingleLine(enquiry.getCustomerName(), "Not provided");
        String companyName = templateBuilder.sanitizeSingleLine(enquiry.getCompanyName(), "Individual / Not Specified");
        String phone = templateBuilder.sanitizeSingleLine(enquiry.getPhone(), "Not provided");
        String email = templateBuilder.sanitizeSingleLine(enquiry.getEmail(), "Not provided");
        String serviceRequired = templateBuilder.sanitizeSingleLine(enquiry.getServiceRequired(), "General Electrical Enquiry");
        String message = templateBuilder.sanitizeMultiline(enquiry.getMessage(), "No enquiry description provided.");
        String submittedAt = templateBuilder.formatIst(enquiry.getSubmittedAt());
        String statusText = enquiry.getStatus() != null
            ? enquiry.getStatus().getApiValue().toUpperCase(Locale.ROOT)
            : "NEW";

        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Document document = new Document(PageSize.A4, 36, 36, 32, 36);
            PdfWriter.getInstance(document, out);
            document.addTitle("Service Enquiry - " + enquiryId);
            document.addAuthor(EnquiryEmailTemplateBuilder.COMPANY_LEGAL_NAME);
            document.addSubject("Customer Service Enquiry Specification Sheet");
            document.open();

            Font eyebrowFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 8.5f, GOLD_ACCENT);
            Font headerTitleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16f, Color.WHITE);
            Font headerTaglineFont = FontFactory.getFont(FontFactory.HELVETICA, 9.5f, new Color(203, 213, 225));
            Font headerAddressFont = FontFactory.getFont(FontFactory.HELVETICA, 8f, new Color(148, 163, 184));
            Font docTitleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14f, NAVY_PRIMARY);
            Font subtitleFont = FontFactory.getFont(FontFactory.HELVETICA, 8.5f, SLATE_500);
            Font badgeLabelFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 7.5f, SLATE_500);
            Font badgeIdFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 11f, ORANGE_ACCENT);
            Font sectionHeaderFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9.5f, Color.WHITE);
            Font labelFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9f, SLATE_700);
            Font valueFont = FontFactory.getFont(FontFactory.HELVETICA, 9.5f, SLATE_900);
            Font calloutTitleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9f, NAVY_DARK);
            Font calloutBodyFont = FontFactory.getFont(FontFactory.HELVETICA, 8.5f, SLATE_700);
            Font footerFont = FontFactory.getFont(FontFactory.HELVETICA, 8f, SLATE_500);

            // Top Brand Header Banner
            PdfPTable banner = new PdfPTable(1);
            banner.setWidthPercentage(100);
            PdfPCell bannerCell = new PdfPCell();
            bannerCell.setBackgroundColor(NAVY_DARK);
            bannerCell.setBorder(Rectangle.BOTTOM);
            bannerCell.setBorderWidthBottom(3.5f);
            bannerCell.setBorderColorBottom(ORANGE_ACCENT);
            bannerCell.setPadding(16f);
            bannerCell.addElement(new Paragraph("HIGH-VOLTAGE TESTING, DIAGNOSTICS & COMMISSIONING", eyebrowFont));
            Paragraph brandP = new Paragraph(EnquiryEmailTemplateBuilder.COMPANY_LEGAL_NAME.toUpperCase(Locale.ROOT), headerTitleFont);
            brandP.setSpacingBefore(3f);
            bannerCell.addElement(brandP);
            Paragraph tagP = new Paragraph(EnquiryEmailTemplateBuilder.COMPANY_TAGLINE, headerTaglineFont);
            tagP.setSpacingBefore(2f);
            bannerCell.addElement(tagP);
            Paragraph addrP = new Paragraph(
                EnquiryEmailTemplateBuilder.COMPANY_ADDRESS + " | Tel: " + EnquiryEmailTemplateBuilder.COMPANY_PHONE,
                headerAddressFont
            );
            addrP.setSpacingBefore(5f);
            bannerCell.addElement(addrP);
            banner.addCell(bannerCell);
            document.add(banner);

            // Document Title & Reference ID Badge
            PdfPTable titleRow = new PdfPTable(new float[]{2.2f, 1.1f});
            titleRow.setWidthPercentage(100);
            titleRow.setSpacingBefore(14f);
            titleRow.setSpacingAfter(12f);

            PdfPCell leftTitle = new PdfPCell();
            leftTitle.setBorder(Rectangle.NO_BORDER);
            leftTitle.setVerticalAlignment(Element.ALIGN_MIDDLE);
            leftTitle.addElement(new Paragraph("CUSTOMER SERVICE ENQUIRY REPORT", docTitleFont));
            Paragraph subP = new Paragraph("Official Automated Database Notification Attachment", subtitleFont);
            subP.setSpacingBefore(2f);
            leftTitle.addElement(subP);

            PdfPCell rightBadge = new PdfPCell();
            rightBadge.setBackgroundColor(SLATE_50);
            rightBadge.setBorderColor(SLATE_200);
            rightBadge.setBorderWidth(1f);
            rightBadge.setPadding(8f);
            rightBadge.addElement(new Paragraph("UNIQUE ENQUIRY ID", badgeLabelFont));
            Paragraph idP = new Paragraph(enquiryId, badgeIdFont);
            idP.setSpacingBefore(2f);
            rightBadge.addElement(idP);

            titleRow.addCell(leftTitle);
            titleRow.addCell(rightBadge);
            document.add(titleRow);

            // Section 1: Customer & Enquiry Information Table
            PdfPTable infoTable = new PdfPTable(new float[]{1.1f, 2.3f});
            infoTable.setWidthPercentage(100);

            PdfPCell sec1Header = new PdfPCell(new Phrase("1. ENQUIRY & CUSTOMER INFORMATION", sectionHeaderFont));
            sec1Header.setColspan(2);
            sec1Header.setBackgroundColor(NAVY_PRIMARY);
            sec1Header.setBorder(Rectangle.NO_BORDER);
            sec1Header.setPadding(8f);
            infoTable.addCell(sec1Header);

            List<String[]> rows = List.of(
                new String[]{"Customer Name", customerName},
                new String[]{"Company Name", companyName},
                new String[]{"Mobile Number", phone},
                new String[]{"Email Address", email},
                new String[]{"Required Service", serviceRequired},
                new String[]{"Equipment Details", "Specified in Enquiry Description below"},
                new String[]{"Site Location", "Specified in Enquiry Description below"},
                new String[]{"Submission Date & Time", submittedAt},
                new String[]{"Current Status", statusText}
            );

            for (int i = 0; i < rows.size(); i++) {
                Color rowBg = (i % 2 == 0) ? Color.WHITE : SLATE_50;
                PdfPCell kCell = new PdfPCell(new Phrase(rows.get(i)[0], labelFont));
                kCell.setBackgroundColor(rowBg);
                kCell.setBorderColor(SLATE_200);
                kCell.setBorderWidth(0.5f);
                kCell.setPadding(7.5f);

                PdfPCell vCell = new PdfPCell(new Phrase(rows.get(i)[1], valueFont));
                vCell.setBackgroundColor(rowBg);
                vCell.setBorderColor(SLATE_200);
                vCell.setBorderWidth(0.5f);
                vCell.setPadding(7.5f);

                infoTable.addCell(kCell);
                infoTable.addCell(vCell);
            }
            document.add(infoTable);

            // Section 2: Description
            PdfPTable descTable = new PdfPTable(1);
            descTable.setWidthPercentage(100);
            descTable.setSpacingBefore(14f);

            PdfPCell sec2Header = new PdfPCell(new Phrase("2. ENQUIRY DESCRIPTION / TECHNICAL REQUIREMENTS", sectionHeaderFont));
            sec2Header.setBackgroundColor(NAVY_PRIMARY);
            sec2Header.setBorder(Rectangle.NO_BORDER);
            sec2Header.setPadding(8f);
            descTable.addCell(sec2Header);

            PdfPCell descBody = new PdfPCell(new Phrase(message, valueFont));
            descBody.setBackgroundColor(SLATE_50);
            descBody.setBorderColor(SLATE_200);
            descBody.setBorderWidth(0.75f);
            descBody.setPadding(12f);
            descBody.setMinimumHeight(64f);
            descTable.addCell(descBody);
            document.add(descTable);

            // Follow-up Callout
            PdfPTable callout = new PdfPTable(1);
            callout.setWidthPercentage(100);
            callout.setSpacingBefore(14f);
            PdfPCell calloutCell = new PdfPCell();
            calloutCell.setBackgroundColor(WARM_BG);
            calloutCell.setBorder(Rectangle.LEFT);
            calloutCell.setBorderWidthLeft(3.5f);
            calloutCell.setBorderColorLeft(ORANGE_ACCENT);
            calloutCell.setPadding(10f);
            calloutCell.addElement(new Paragraph("Engineering Follow-Up Recommended", calloutTitleFont));
            Paragraph followUp = new Paragraph(
                "Respond directly to " + email + " or call " + phone
                    + ". Update enquiry status inside the Isolative Electricals Admin Portal (/admin).",
                calloutBodyFont
            );
            followUp.setSpacingBefore(3f);
            calloutCell.addElement(followUp);
            callout.addCell(calloutCell);
            document.add(callout);

            // Footer
            Paragraph footer = new Paragraph(
                Chunk.NEWLINE + EnquiryEmailTemplateBuilder.COMPANY_LEGAL_NAME
                    + " • Confidential Customer Enquiry Record • Generated automatically via Backend Service",
                footerFont
            );
            footer.setAlignment(Element.ALIGN_CENTER);
            footer.setSpacingBefore(16f);
            document.add(footer);

            document.close();
            return out.toByteArray();
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to generate enquiry PDF report for " + enquiryId, ex);
        }
    }
}
