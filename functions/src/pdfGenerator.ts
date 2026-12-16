import PDFDocument from 'pdfkit';
import { COMPANY_BRAND, type NormalizedEnquiry } from './types';

const COLORS = {
  navyDark: '#0B1528',
  navyPrimary: '#234075',
  orangeAccent: '#EA5B25',
  goldAccent: '#EB962A',
  slate900: '#0F172A',
  slate700: '#334155',
  slate500: '#64748B',
  slate200: '#E2E8F0',
  slate50: '#F8FAFC',
  white: '#FFFFFF',
};

/**
 * Generates a professionally formatted PDF document buffer containing all details
 * of the submitted Service Enquiry for Isolative Electricals Private Limited.
 */
export function generateEnquiryPdfBuffer(enquiry: NormalizedEnquiry): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: 'A4',
        margin: 44,
        info: {
          Title: `Service Enquiry - ${enquiry.enquiryId}`,
          Author: COMPANY_BRAND.legalName,
          Subject: 'New Customer Service Enquiry Specification Sheet',
        },
      });

      const chunks: Buffer[] = [];
      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', (err: Error) => reject(err));

      const pageWidth = doc.page.width;
      const margin = 44;
      const contentWidth = pageWidth - margin * 2;

      // Top Brand Header Banner
      doc.rect(0, 0, pageWidth, 108).fill(COLORS.navyDark);
      doc.rect(0, 104, pageWidth, 4).fill(COLORS.orangeAccent);

      doc
        .fillColor(COLORS.goldAccent)
        .font('Helvetica-Bold')
        .fontSize(9)
        .text('HIGH-VOLTAGE TESTING, DIAGNOSTICS & COMMISSIONING', margin, 22, {
          characterSpacing: 1,
        });

      doc
        .fillColor(COLORS.white)
        .font('Helvetica-Bold')
        .fontSize(18)
        .text(COMPANY_BRAND.legalName.toUpperCase(), margin, 38);

      doc
        .fillColor('#CBD5E1')
        .font('Helvetica')
        .fontSize(9.5)
        .text(COMPANY_BRAND.tagline, margin, 62);

      doc
        .fillColor('#94A3B8')
        .font('Helvetica')
        .fontSize(8)
        .text(
          `${COMPANY_BRAND.address} | Tel: ${COMPANY_BRAND.phonePrimary}`,
          margin,
          80,
          { width: contentWidth }
        );

      // Document Title & Reference Strip
      let y = 128;

      doc
        .fillColor(COLORS.navyPrimary)
        .font('Helvetica-Bold')
        .fontSize(15)
        .text('CUSTOMER SERVICE ENQUIRY REPORT', margin, y);

      doc
        .fillColor(COLORS.slate500)
        .font('Helvetica')
        .fontSize(9)
        .text('Official Automated Database Notification Attachment', margin, y + 20);

      // Enquiry ID Badge on right
      const badgeWidth = 178;
      const badgeX = pageWidth - margin - badgeWidth;
      doc
        .roundedRect(badgeX, y - 2, badgeWidth, 38, 6)
        .fillAndStroke(COLORS.slate50, COLORS.slate200);

      doc
        .fillColor(COLORS.slate500)
        .font('Helvetica-Bold')
        .fontSize(7.5)
        .text('UNIQUE ENQUIRY ID', badgeX + 10, y + 5, { characterSpacing: 0.6 });

      doc
        .fillColor(COLORS.orangeAccent)
        .font('Helvetica-Bold')
        .fontSize(11)
        .text(enquiry.enquiryId, badgeX + 10, y + 17);

      y += 52;

      // Section 1 Header: Customer & Enquiry Metadata
      doc
        .rect(margin, y, contentWidth, 24)
        .fill(COLORS.navyPrimary);

      doc
        .fillColor(COLORS.white)
        .font('Helvetica-Bold')
        .fontSize(10)
        .text('1. ENQUIRY & CUSTOMER INFORMATION', margin + 10, y + 7);

      y += 24;

      const rows: Array<[string, string]> = [
        ['Customer Name', enquiry.customerName],
        ['Company Name', enquiry.companyName],
        ['Mobile Number', enquiry.phone],
        ['Email Address', enquiry.email],
        ['Required Service', enquiry.serviceRequired],
        ['Equipment Details', enquiry.equipmentDetails],
        ['Site Location', enquiry.siteLocation],
        ['Submission Date & Time', enquiry.submittedAtFormatted],
        ['Current Status', enquiry.status.toUpperCase()],
      ];

      const labelColWidth = 158;
      const valueColWidth = contentWidth - labelColWidth;

      for (let i = 0; i < rows.length; i++) {
        const [label, value] = rows[i];
        doc.font('Helvetica').fontSize(9.5);
        const textHeight = doc.heightOfString(value, {
          width: valueColWidth - 20,
        });
        const rowHeight = Math.max(26, textHeight + 14);

        // Page break guard
        if (y + rowHeight > doc.page.height - 80) {
          doc.addPage();
          y = margin;
        }

        const rowBg = i % 2 === 0 ? COLORS.white : COLORS.slate50;
        doc.rect(margin, y, contentWidth, rowHeight).fill(rowBg);
        doc
          .rect(margin, y, contentWidth, rowHeight)
          .lineWidth(0.5)
          .stroke(COLORS.slate200);

        // Vertical divider
        doc
          .moveTo(margin + labelColWidth, y)
          .lineTo(margin + labelColWidth, y + rowHeight)
          .lineWidth(0.5)
          .stroke(COLORS.slate200);

        doc
          .fillColor(COLORS.slate700)
          .font('Helvetica-Bold')
          .fontSize(9)
          .text(label, margin + 10, y + 8, { width: labelColWidth - 18 });

        doc
          .fillColor(COLORS.slate900)
          .font('Helvetica')
          .fontSize(9.5)
          .text(value, margin + labelColWidth + 10, y + 8, {
            width: valueColWidth - 20,
          });

        y += rowHeight;
      }

      y += 18;

      // Page break guard before description section
      if (y + 110 > doc.page.height - 70) {
        doc.addPage();
        y = margin;
      }

      // Section 2 Header: Enquiry Description
      doc
        .rect(margin, y, contentWidth, 24)
        .fill(COLORS.navyPrimary);

      doc
        .fillColor(COLORS.white)
        .font('Helvetica-Bold')
        .fontSize(10)
        .text('2. ENQUIRY DESCRIPTION / TECHNICAL REQUIREMENTS', margin + 10, y + 7);

      y += 24;

      doc.font('Helvetica').fontSize(10);
      const descTextHeight = doc.heightOfString(enquiry.message, {
        width: contentWidth - 24,
        lineGap: 3,
      });
      const boxHeight = Math.max(72, descTextHeight + 24);

      if (y + boxHeight > doc.page.height - 70) {
        // Render multi-page friendly text block if description is very long
        doc
          .fillColor(COLORS.slate900)
          .font('Helvetica')
          .fontSize(10)
          .text(enquiry.message, margin + 12, y + 12, {
            width: contentWidth - 24,
            lineGap: 3,
          });
        y = doc.y + 18;
      } else {
        doc.rect(margin, y, contentWidth, boxHeight).fill(COLORS.slate50);
        doc
          .rect(margin, y, contentWidth, boxHeight)
          .lineWidth(0.75)
          .stroke(COLORS.slate200);

        doc
          .fillColor(COLORS.slate900)
          .font('Helvetica')
          .fontSize(10)
          .text(enquiry.message, margin + 12, y + 12, {
            width: contentWidth - 24,
            lineGap: 3,
          });
        y += boxHeight + 18;
      }

      // Action / Follow-up Reminder Callout
      if (y + 52 <= doc.page.height - 60) {
        doc.rect(margin, y, 4, 42).fill(COLORS.orangeAccent);
        doc.rect(margin + 4, y, contentWidth - 4, 42).fill('#FFF7ED');

        doc
          .fillColor(COLORS.navyDark)
          .font('Helvetica-Bold')
          .fontSize(9)
          .text('Engineering Follow-Up Recommended', margin + 14, y + 8);

        doc
          .fillColor(COLORS.slate700)
          .font('Helvetica')
          .fontSize(8.5)
          .text(
            `Respond directly to ${enquiry.email} or call ${enquiry.phone}. Update enquiry status inside the Isolative Electricals Admin Portal (/admin).`,
            margin + 14,
            y + 21,
            { width: contentWidth - 24 }
          );
      }

      // Footer
      const footerY = doc.page.height - 42;
      doc
        .moveTo(margin, footerY - 8)
        .lineTo(pageWidth - margin, footerY - 8)
        .lineWidth(0.5)
        .stroke(COLORS.slate200);

      doc
        .fillColor(COLORS.slate500)
        .font('Helvetica')
        .fontSize(8)
        .text(
          `${COMPANY_BRAND.legalName} • Confidential Customer Enquiry Record • Generated automatically via Cloud Firestore`,
          margin,
          footerY,
          { width: contentWidth, align: 'center' }
        );

      doc.end();
    } catch (err) {
      reject(err instanceof Error ? err : new Error(String(err)));
    }
  });
}
