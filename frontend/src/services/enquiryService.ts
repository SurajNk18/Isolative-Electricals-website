import { apiFetch, ApiRequestError, fetchPdf } from './apiClient.ts';

import type { NotificationDispatchResult } from '../notifications/notificationService';

export type EnquiryStatus = 'new' | 'in-review' | 'quoted' | 'closed';

export interface EnquiryInput {
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
}

export interface ServiceEnquiryRecord {
  enquiryId: string;
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
  submittedAt: string | null;
  dedupHash: string;
  status: EnquiryStatus;
  followUpOn?: string | null;
  internalNote?: string | null;
  followUpRevision: number;
  emailDeliveryStatus?: string;
}

export interface EnquiryStats {
  total: number;
  newCount: number;
  inReviewCount: number;
  quotedCount: number;
  closedCount: number;
}

/**
 * Validation limits synchronized with backend Jakarta Bean Validation and MySQL schema.
 */
export const ENQUIRY_CONSTRAINTS = {
  customerName: { minLength: 2, maxLength: 120 },
  companyName: { minLength: 0, maxLength: 150 },
  email: {
    minLength: 5,
    maxLength: 160,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  phone: { minLength: 7, maxLength: 30 },
  serviceRequired: { minLength: 2, maxLength: 200 },
  message: { minLength: 3, maxLength: 3000 },
} as const;

export function validateEnquiryInput(input: EnquiryInput): string | null {
  const name = input.customerName.trim();
  const company = input.companyName.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const service = input.serviceRequired.trim();
  const message = input.message.trim();

  if (!name || !email || !phone || !message) {
    return 'Please complete all required fields: Name, Email, Phone, and Message.';
  }
  if (
    name.length < ENQUIRY_CONSTRAINTS.customerName.minLength ||
    name.length > ENQUIRY_CONSTRAINTS.customerName.maxLength
  ) {
    return `Name must be between ${ENQUIRY_CONSTRAINTS.customerName.minLength} and ${ENQUIRY_CONSTRAINTS.customerName.maxLength} characters.`;
  }
  if (company.length > ENQUIRY_CONSTRAINTS.companyName.maxLength) {
    return `Company name must not exceed ${ENQUIRY_CONSTRAINTS.companyName.maxLength} characters.`;
  }
  if (
    email.length < ENQUIRY_CONSTRAINTS.email.minLength ||
    email.length > ENQUIRY_CONSTRAINTS.email.maxLength ||
    !ENQUIRY_CONSTRAINTS.email.pattern.test(email)
  ) {
    return 'Please provide a valid business or personal email address.';
  }
  if (
    phone.length < ENQUIRY_CONSTRAINTS.phone.minLength ||
    phone.length > ENQUIRY_CONSTRAINTS.phone.maxLength
  ) {
    return `Please provide a valid phone number (${ENQUIRY_CONSTRAINTS.phone.minLength}–${ENQUIRY_CONSTRAINTS.phone.maxLength} characters).`;
  }
  if (
    service.length < ENQUIRY_CONSTRAINTS.serviceRequired.minLength ||
    service.length > ENQUIRY_CONSTRAINTS.serviceRequired.maxLength
  ) {
    return 'Please select a valid service required.';
  }
  if (
    message.length < ENQUIRY_CONSTRAINTS.message.minLength ||
    message.length > ENQUIRY_CONSTRAINTS.message.maxLength
  ) {
    return `Message must be between ${ENQUIRY_CONSTRAINTS.message.minLength} and ${ENQUIRY_CONSTRAINTS.message.maxLength} characters.`;
  }
  return null;
}

export interface SubmitEnquiryResult {
  enquiryId: string;
  submittedAt: string;
  submittedAtDisplay: string;
  dedupHash: string;
  emailNotification: NotificationDispatchResult;
}

export class DuplicateEnquiryError extends Error {
  existingEnquiryId?: string;
  constructor(message: string, existingEnquiryId?: string) {
    super(message);
    this.name = 'DuplicateEnquiryError';
    this.existingEnquiryId = existingEnquiryId;
  }
}

export async function submitEnquiry(
  rawInput: EnquiryInput,
  captchaToken: string | null,
  honeypot = ''
): Promise<SubmitEnquiryResult> {
  const validationError = validateEnquiryInput(rawInput);
  if (validationError) {
    throw new Error(validationError);
  }

  const sanitized = {
    customerName: rawInput.customerName.trim().slice(0, ENQUIRY_CONSTRAINTS.customerName.maxLength),
    companyName: rawInput.companyName.trim().slice(0, ENQUIRY_CONSTRAINTS.companyName.maxLength),
    email: rawInput.email.trim().slice(0, ENQUIRY_CONSTRAINTS.email.maxLength),
    phone: rawInput.phone.trim().slice(0, ENQUIRY_CONSTRAINTS.phone.maxLength),
    serviceRequired: rawInput.serviceRequired.trim().slice(0, ENQUIRY_CONSTRAINTS.serviceRequired.maxLength),
    message: rawInput.message.trim().slice(0, ENQUIRY_CONSTRAINTS.message.maxLength),
    captchaToken,
    hp: honeypot,
  };

  try {
    return await apiFetch<SubmitEnquiryResult>('/api/v1/enquiries', {
      method: 'POST',
      body: JSON.stringify(sanitized),
    });
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 409 && error.code === 'duplicate-enquiry') {
      throw new DuplicateEnquiryError(error.message, error.details?.existingEnquiryId);
    }
    throw error;
  }
}

export async function fetchEnquiries(filters?: {
  q?: string;
  status?: string;
  service?: string;
  fromDate?: string;
  toDate?: string;
}): Promise<ServiceEnquiryRecord[]> {
  const params = new URLSearchParams();
  if (filters?.q?.trim()) params.set('q', filters.q.trim());
  if (filters?.status && filters.status !== 'all') params.set('status', filters.status);
  if (filters?.service && filters.service !== 'all') params.set('service', filters.service);
  if (filters?.fromDate) params.set('fromDate', filters.fromDate);
  if (filters?.toDate) params.set('toDate', filters.toDate);
  const qs = params.toString();
  return apiFetch<ServiceEnquiryRecord[]>(`/api/v1/admin/enquiries${qs ? `?${qs}` : ''}`);
}

export async function fetchEnquiryStats(): Promise<EnquiryStats> {
  return apiFetch<EnquiryStats>('/api/v1/admin/enquiries/stats');
}

export async function updateEnquiryStatus(
  enquiryId: string,
  status: EnquiryStatus
): Promise<ServiceEnquiryRecord> {
  return apiFetch<ServiceEnquiryRecord>(
    `/api/v1/admin/enquiries/${encodeURIComponent(enquiryId)}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }
  );
}

export async function deleteEnquiryRecord(enquiryId: string): Promise<void> {
  await apiFetch<void>(`/api/v1/admin/enquiries/${encodeURIComponent(enquiryId)}`, {
    method: 'DELETE',
  });
}

export async function downloadEnquiryPdf(enquiryId: string): Promise<void> {
  const blob = await fetchPdf(`/api/v1/admin/enquiries/${encodeURIComponent(enquiryId)}/pdf`);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Isolative-Enquiry-${enquiryId}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function saveFollowUp(item: ServiceEnquiryRecord, followUpOn: string | null, internalNote: string) {
  return apiFetch<ServiceEnquiryRecord>(
    `/api/v1/admin/enquiries/${encodeURIComponent(item.enquiryId)}/follow-up`,
    {
      method: 'PATCH',
      body: JSON.stringify({ followUpOn, internalNote, followUpRevision: item.followUpRevision }),
    }
  );
}
