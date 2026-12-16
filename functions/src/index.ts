import notification from "./notification.json";
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore, Timestamp } from 'firebase-admin/firestore';
import * as logger from 'firebase-functions/logger';
import { defineInt, defineSecret, defineString } from 'firebase-functions/params';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import nodemailer, { type SendMailOptions } from 'nodemailer';
import { buildEnquiryEmailContent } from './emailTemplate';
import { generateEnquiryPdfBuffer } from './pdfGenerator';
import {
  formatSubmittedTimestamp,
  sanitizeMultiline,
  sanitizeSingleLine,
  type NormalizedEnquiry,
} from './types';

const FIRESTORE_DATABASE_ID = 'ai-studio-isolativeelectri-55fd102b-72af-498e-ae52-f373e7ede053';
const RECIPIENT_EMAIL = 'hr.isolative@gmail.com';

// Secure SMTP credentials stored in Firebase Secret Manager (never in source code)
const smtpUser = defineSecret('SMTP_USER');
const smtpPass = defineSecret('SMTP_PASS');

// Optional non-secret SMTP host/port configuration (defaults to Gmail SMTP over TLS)
const smtpHost = defineString('SMTP_HOST', { default: 'smtp.gmail.com' });
const smtpPort = defineInt('SMTP_PORT', { default: 465 });

const adminApp = getApps().length ? getApp() : initializeApp();
const db = getFirestore(adminApp, FIRESTORE_DATABASE_ID);

function isSafeReplyToEmail(email: string): boolean {
  return (
    email.length <= 160 &&
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
  );
}

function normalizeEnquiryData(
  enquiryIdParam: string,
  rawData: Record<string, unknown>
): NormalizedEnquiry {
  const enquiryId = sanitizeSingleLine(rawData.enquiryId, enquiryIdParam);
  const message = sanitizeMultiline(rawData.message, 'No enquiry description provided.');

  return {
    enquiryId,
    customerName: sanitizeSingleLine(rawData.customerName, 'Not provided'),
    companyName: sanitizeSingleLine(rawData.companyName, 'Individual / Not Specified'),
    phone: sanitizeSingleLine(rawData.phone, 'Not provided'),
    email: sanitizeSingleLine(rawData.email, 'Not provided'),
    serviceRequired: sanitizeSingleLine(rawData.serviceRequired, 'General Electrical Enquiry'),
    equipmentDetails: sanitizeSingleLine(
      rawData.equipmentDetails,
      'Specified in Enquiry Description below'
    ),
    siteLocation: sanitizeSingleLine(
      rawData.siteLocation,
      'Specified in Enquiry Description below'
    ),
    message,
    submittedAtFormatted: formatSubmittedTimestamp(rawData.submittedAt),
    status: sanitizeSingleLine(rawData.status, 'new'),
    dedupHash: typeof rawData.dedupHash === 'string' ? rawData.dedupHash.trim() : '',
  };
}

export const sendServiceEnquiryNotification = onDocumentCreated(
  {
    document: 'enquiries/{enquiryId}',
    database: FIRESTORE_DATABASE_ID,
    secrets: [smtpUser, smtpPass],
    retry: false,
    memory: '256MiB',
    timeoutSeconds: 60,
  },
  async (event) => {
    if (notification.provider !== "firebase") return;
    const snapshot = event.data;
    if (!snapshot) {
      logger.warn('Received enquiries onDocumentCreated event without snapshot data.', {
        eventId: event.id,
      });
      return;
    }

    const enquiryId = event.params.enquiryId;
    const rawData = snapshot.data() as Record<string, unknown>;
    const enquiry = normalizeEnquiryData(enquiryId, rawData);

    const logRef = db.collection('emailNotificationLogs').doc(enquiryId);
    const dedupRef = enquiry.dedupHash
      ? db.collection('emailNotificationLogs').doc(`dedup_${enquiry.dedupHash}`)
      : null;

    // 1. Atomic Idempotency Lock: Prevent duplicate emails on Eventarc retries or duplicate hashes
    const lockResult = await db.runTransaction(async (tx) => {
      const existingLog = await tx.get(logRef);
      if (existingLog.exists) {
        const logData = existingLog.data();
        if (logData?.status === 'sent') {
          return { shouldSend: false, reason: 'already-sent-for-enquiryId' };
        }
        if (logData?.status === 'processing' && logData.attemptedAt instanceof Timestamp) {
          const ageMs = Date.now() - logData.attemptedAt.toMillis();
          if (ageMs < 2 * 60 * 1000) {
            return { shouldSend: false, reason: 'currently-processing' };
          }
        }
      }

      if (dedupRef) {
        const existingDedup = await tx.get(dedupRef);
        if (existingDedup.exists) {
          const dedupData = existingDedup.data();
          if (dedupData?.status === 'sent' || dedupData?.status === 'processing') {
            return { shouldSend: false, reason: 'duplicate-dedup-hash' };
          }
        }
      }

      const claimPayload = {
        enquiryId,
        recipient: RECIPIENT_EMAIL,
        status: 'processing',
        eventId: event.id,
        attemptedAt: FieldValue.serverTimestamp(),
      };
      tx.set(logRef, claimPayload, { merge: true });
      if (dedupRef) {
        tx.set(dedupRef, claimPayload, { merge: true });
      }
      return { shouldSend: true, reason: 'claimed' };
    });

    if (!lockResult.shouldSend) {
      logger.info('Skipping duplicate enquiry email notification.', {
        enquiryId,
        eventId: event.id,
        reason: lockResult.reason,
      });
      return;
    }

    // 2. Load SMTP secrets from Firebase Secret Manager
    const configuredUser = smtpUser.value().trim();
    const configuredPass = smtpPass.value().trim();
    if (!configuredUser || !configuredPass) {
      const missingErr =
        'Missing SMTP_USER or SMTP_PASS secret in Firebase Secret Manager. Run `firebase functions:secrets:set SMTP_USER` and `SMTP_PASS`.';
      logger.error(missingErr, { enquiryId, eventId: event.id });
      await logRef.set(
        { status: 'failed', error: missingErr, failedAt: FieldValue.serverTimestamp() },
        { merge: true }
      );
      return;
    }

    try {
      // 3. Generate corporate PDF attachment
      const pdfBuffer = await generateEnquiryPdfBuffer(enquiry);
      const { subject, html, text } = buildEnquiryEmailContent(enquiry);

      // 4. Configure Nodemailer SMTP transporter
      const host = smtpHost.value().trim() || 'smtp.gmail.com';
      const port = smtpPort.value() || 465;

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        disableFileAccess: true,
        disableUrlAccess: true,
        auth: {
          user: configuredUser,
          pass: configuredPass,
        },
      });

      const mailOptions: SendMailOptions = {
        from: `"Isolative Electricals Website" <${configuredUser}>`,
        to: RECIPIENT_EMAIL,
        subject,
        text,
        html,
        attachments: [
          {
            filename: `Isolative-Enquiry-${enquiry.enquiryId}.pdf`,
            content: pdfBuffer,
            contentType: 'application/pdf',
          },
        ],
      };

      if (isSafeReplyToEmail(enquiry.email)) {
        mailOptions.replyTo = enquiry.email;
      }

      const info = await transporter.sendMail(mailOptions);

      // 5. Record confirmed email delivery
      const sentPayload = {
        status: 'sent',
        messageId: info.messageId || null,
        accepted: info.accepted || [],
        sentAt: FieldValue.serverTimestamp(),
        error: FieldValue.delete(),
      };
      await logRef.set(sentPayload, { merge: true });
      if (dedupRef) {
        await dedupRef.set(sentPayload, { merge: true });
      }

      logger.info('Service enquiry notification email sent with PDF attachment.', {
        enquiryId,
        recipient: RECIPIENT_EMAIL,
        messageId: info.messageId,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      logger.error('Error sending service enquiry notification email.', {
        enquiryId,
        recipient: RECIPIENT_EMAIL,
        eventId: event.id,
        errorMessage,
      });

      const failPayload = {
        status: 'failed',
        error: errorMessage.slice(0, 500),
        failedAt: FieldValue.serverTimestamp(),
      };
      await logRef.set(failPayload, { merge: true });
      if (dedupRef) {
        await dedupRef.set(failPayload, { merge: true });
      }

      throw error;
    }
  }
);
