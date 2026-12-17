import { apiFetch, ApiRequestError } from './apiClient.ts';

export type AdminRole = 'PRIMARY_ADMIN' | 'ADMIN';

export interface AuthUserProfile {
  id: number;
  email: string;
  displayName: string;
  role: AdminRole;
  primaryAdmin: boolean;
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
