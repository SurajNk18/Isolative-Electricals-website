import { apiFetch } from './apiClient.ts';
import type { AdminRole } from './authService.ts';

export interface AdminUserRecord {
  id: number;
  email: string;
  displayName?: string;
  role: AdminRole;
  enabled: boolean;
  addedByEmail?: string;
  createdAt: string | null;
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
