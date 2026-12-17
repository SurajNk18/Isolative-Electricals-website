import type { NotificationDispatchResult } from '../notifications/notificationService';

export type EnquiryStatus = 'new' | 'in-review' | 'quoted' | 'closed';
export type CareerApplicationStatus = 'new' | 'reviewed' | 'shortlisted' | 'rejected';
export type AdminRole = 'PRIMARY_ADMIN' | 'ADMIN';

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
  emailDeliveryStatus?: string;
}

export interface EnquiryStats {
  total: number;
  newCount: number;
  inReviewCount: number;
  quotedCount: number;
  closedCount: number;
}

export interface AuthUserProfile {
  id: number;
  email: string;
  displayName: string;
  role: AdminRole;
  primaryAdmin: boolean;
}

export interface AdminUserRecord {
  id: number;
  email: string;
  displayName?: string;
  role: AdminRole;
  enabled: boolean;
  addedByEmail?: string;
  createdAt: string | null;
}

export interface CareerApplicationInput {
  position: string;
  applicantName: string;
  email: string;
  phone: string;
  qualificationSummary: string;
  hp?: string;
}

export interface CareerApplicationRecord {
  applicationId: string;
  position: string;
  applicantName: string;
  email: string;
  phone: string;
  qualificationSummary: string;
  status: CareerApplicationStatus;
  submittedAt: string | null;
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

export class ApiRequestError extends Error {
  status: number;
  code?: string;
  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
    this.code = code;
  }
}

const API_BASE_URL = (import.meta.env?.VITE_API_BASE_URL ?? '').trim().replace(/\/+$/, '');

function buildApiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}

interface BackendErrorBody {
  message?: string;
  code?: string;
  existingEnquiryId?: string;
}

async function parseErrorResponse(response: Response): Promise<BackendErrorBody> {
  try {
    const text = await response.text();
    if (text.trim().startsWith('{')) {
      return JSON.parse(text) as BackendErrorBody;
    }
  } catch {
    // Ignore non-JSON error responses
  }
  return {};
}

async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), 25000);

  try {
    const headers = new Headers(init.headers);
    if (init.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    const response = await fetch(buildApiUrl(path), {
      ...init,
      headers,
      credentials: 'include',
      signal: controller.signal,
    });

    if (!response.ok) {
      const errBody = await parseErrorResponse(response);
      if (response.status === 409 && errBody.code === 'duplicate-enquiry') {
        throw new DuplicateEnquiryError(
          errBody.message ||
            'A duplicate enquiry with identical details was already received within the last 10 minutes.',
          errBody.existingEnquiryId
        );
      }
      throw new ApiRequestError(
        errBody.message || `Request failed with status ${response.status}`,
        response.status,
        errBody.code
      );
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('request-timeout');
    }
    throw err;
  } finally {
    globalThis.clearTimeout(timeoutId);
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

  return apiFetch<SubmitEnquiryResult>('/api/v1/enquiries', {
    method: 'POST',
    body: JSON.stringify(sanitized),
  });
}

export async function submitCareerApplication(
  input: CareerApplicationInput
): Promise<CareerApplicationRecord> {
  return apiFetch<CareerApplicationRecord>('/api/v1/careers/applications', {
    method: 'POST',
    body: JSON.stringify({
      position: input.position.trim(),
      applicantName: input.applicantName.trim(),
      email: input.email.trim(),
      phone: input.phone.trim(),
      qualificationSummary: input.qualificationSummary.trim(),
      hp: input.hp || '',
    }),
  });
}

export async function loginAdmin(email: string, password: string): Promise<AuthUserProfile> {
  return apiFetch<AuthUserProfile>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: email.trim(), password }),
  });
}

export async function getCurrentAdmin(): Promise<AuthUserProfile | null> {
  try {
    return await apiFetch<AuthUserProfile>('/api/v1/auth/me', { method: 'GET' });
  } catch (err) {
    if (err instanceof ApiRequestError && (err.status === 401 || err.status === 403)) {
      return null;
    }
    throw err;
  }
}

export async function logoutAdmin(): Promise<void> {
  await apiFetch<void>('/api/v1/auth/logout', { method: 'POST' });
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
  const response = await fetch(
    buildApiUrl(`/api/v1/admin/enquiries/${encodeURIComponent(enquiryId)}/pdf`),
    {
      method: 'GET',
      credentials: 'include',
    }
  );
  if (!response.ok) {
    throw new ApiRequestError('Unable to download enquiry PDF.', response.status);
  }
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Isolative-Enquiry-${enquiryId}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function fetchCareerApplications(filters?: {
  q?: string;
  status?: string;
}): Promise<CareerApplicationRecord[]> {
  const params = new URLSearchParams();
  if (filters?.q?.trim()) params.set('q', filters.q.trim());
  if (filters?.status && filters.status !== 'all') params.set('status', filters.status);
  const qs = params.toString();
  return apiFetch<CareerApplicationRecord[]>(
    `/api/v1/admin/careers/applications${qs ? `?${qs}` : ''}`
  );
}

export async function updateCareerApplicationStatus(
  applicationId: string,
  status: CareerApplicationStatus
): Promise<CareerApplicationRecord> {
  return apiFetch<CareerApplicationRecord>(
    `/api/v1/admin/careers/applications/${encodeURIComponent(applicationId)}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }
  );
}

export async function deleteCareerApplication(applicationId: string): Promise<void> {
  await apiFetch<void>(
    `/api/v1/admin/careers/applications/${encodeURIComponent(applicationId)}`,
    {
      method: 'DELETE',
    }
  );
}

export async function listAuthorizedAdmins(): Promise<AdminUserRecord[]> {
  return apiFetch<AdminUserRecord[]>('/api/v1/admin/users');
}

export async function addAuthorizedAdmin(
  email: string,
  displayName: string,
  password: string,
  role: AdminRole = 'ADMIN'
): Promise<AdminUserRecord> {
  return apiFetch<AdminUserRecord>('/api/v1/admin/users', {
    method: 'POST',
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      displayName: displayName.trim().slice(0, 120),
      password,
      role,
    }),
  });
}

export async function removeAuthorizedAdmin(adminId: number): Promise<void> {
  await apiFetch<void>(`/api/v1/admin/users/${adminId}`, {
    method: 'DELETE',
  });
}
