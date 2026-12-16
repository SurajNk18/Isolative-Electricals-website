export interface AppsScriptEnquiryPayload {
  enquiryId: string;
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
  submittedAt: string;
  dedupHash: string;
  captchaToken: string | null;
  hp: string;
}

export interface NotificationDispatchResult {
  delivered: boolean;
  duplicate?: boolean;
  errorCode?: string;
}

const DEFAULT_APPS_SCRIPT_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbxUo1oHurWUPrFoYU0ayXA5SgsZKniNXFTVAPqfQS68Vhjhp-7Tf6yW0U_Xf3GJp5zsYA/exec';
const DEFAULT_TURNSTILE_SITE_KEY = '0x4AAAAAAGUh6T0DhZKAqKS2';

const APPS_SCRIPT_WEBHOOK_URL = (
  import.meta.env?.VITE_APPS_SCRIPT_WEBHOOK_URL || DEFAULT_APPS_SCRIPT_WEBHOOK_URL
).trim();
const TURNSTILE_SITE_KEY = (
  import.meta.env?.VITE_TURNSTILE_SITE_KEY || DEFAULT_TURNSTILE_SITE_KEY
).trim();

const dispatchedEnquiryIds = new Set<string>();

export function getTurnstileSiteKey(): string {
  return TURNSTILE_SITE_KEY;
}

export function isAppsScriptNotificationEnabled(): boolean {
  return Boolean(APPS_SCRIPT_WEBHOOK_URL);
}

/**
 * Dispatches confirmed enquiry details to the Google Apps Script Web App endpoint
 * after Cloud Firestore has already persisted the enquiry.
 * Uses text/plain to avoid CORS preflight while still reading Apps Script JSON results
 * after the 302 redirect. Failures never revert the confirmed Firestore record.
 */
export async function notifyAppsScriptEnquiry(
  payload: AppsScriptEnquiryPayload
): Promise<NotificationDispatchResult> {
  if (!APPS_SCRIPT_WEBHOOK_URL) {
    return { delivered: false, errorCode: 'webhook-not-configured' };
  }
  if (dispatchedEnquiryIds.has(payload.enquiryId)) {
    return { delivered: true, duplicate: true };
  }

  dispatchedEnquiryIds.add(payload.enquiryId);

  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), 25000);

  try {
    const response = await fetch(APPS_SCRIPT_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const rawText = await response.text();
    const trimmedText = rawText.trim();
    if (trimmedText.startsWith('{')) {
      try {
        const data = JSON.parse(trimmedText) as {
          ok?: boolean;
          duplicate?: boolean;
          error?: string;
        };
        if (data?.ok) {
          return { delivered: true, duplicate: Boolean(data.duplicate) };
        }
        dispatchedEnquiryIds.delete(payload.enquiryId);
        return {
          delivered: false,
          errorCode: data?.error || 'notification-rejected',
        };
      } catch {
        // Fall through if JSON body was malformed
      }
    }

    if (response.ok && !trimmedText.startsWith('<')) {
      return { delivered: true };
    }

    dispatchedEnquiryIds.delete(payload.enquiryId);
    return {
      delivered: false,
      errorCode: response.ok ? 'unexpected-html-response' : `http-${response.status}`,
    };
  } catch (err) {
    dispatchedEnquiryIds.delete(payload.enquiryId);
    console.warn('Apps Script email notification dispatch failed (Firestore record saved):', err);
    return { delivered: false, errorCode: 'network-or-timeout' };
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}
