import { apiFetch } from './apiClient.ts';

export type CareerApplicationStatus = 'new' | 'reviewed' | 'shortlisted' | 'rejected';

export interface CareerApplicationInput {
  position: string;
  applicantName: string;
  email: string;
  phone: string;
  qualificationSummary: string;
  captchaToken?: string;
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
      captchaToken: input.captchaToken,
      hp: input.hp || '',
    }),
  });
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
