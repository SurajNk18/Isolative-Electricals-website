const test = require('node:test');
const assert = require('node:assert/strict');
const { generateEnquiryPdfBuffer } = require('./lib/pdfGenerator');
const { buildEnquiryEmailContent } = require('./lib/emailTemplate');

test('notification templates produce a PDF and escaped email without sending', async () => {
  const record = {
    enquiryId: 'TEST-12345', customerName: 'A & B', companyName: 'Sample',
    phone: '0000000000', email: 'test@example.org', serviceRequired: 'Testing',
    equipmentDetails: 'Transformer', siteLocation: 'Office', message: 'Check <unit>',
    submittedAtFormatted: '1 December 2026', status: 'new', dedupHash: '0'.repeat(64)
  };
  const pdf = await generateEnquiryPdfBuffer(record);
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
  const { html, text } = buildEnquiryEmailContent(record);
  assert.ok(html.includes('&lt;unit&gt;'));
  assert.ok(text.includes(record.enquiryId));
});
