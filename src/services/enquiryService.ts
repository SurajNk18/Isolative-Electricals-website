import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType, PRIMARY_ADMIN_EMAIL } from '../firebase';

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
  submittedAt: Timestamp | null;
  dedupHash: string;
  status: EnquiryStatus;
}

export interface AdminUserRecord {
  uid: string;
  email: string;
  displayName?: string;
  addedAt: Timestamp | null;
  addedBy: string;
}

/**
 * Validation limits synchronized verbatim with firebase-blueprint.json and firestore.rules.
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
  if (name.length < ENQUIRY_CONSTRAINTS.customerName.minLength || name.length > ENQUIRY_CONSTRAINTS.customerName.maxLength) {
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
  if (phone.length < ENQUIRY_CONSTRAINTS.phone.minLength || phone.length > ENQUIRY_CONSTRAINTS.phone.maxLength) {
    return `Please provide a valid phone number (${ENQUIRY_CONSTRAINTS.phone.minLength}–${ENQUIRY_CONSTRAINTS.phone.maxLength} characters).`;
  }
  if (service.length < ENQUIRY_CONSTRAINTS.serviceRequired.minLength || service.length > ENQUIRY_CONSTRAINTS.serviceRequired.maxLength) {
    return 'Please select a valid service required.';
  }
  if (message.length < ENQUIRY_CONSTRAINTS.message.minLength || message.length > ENQUIRY_CONSTRAINTS.message.maxLength) {
    return `Message must be between ${ENQUIRY_CONSTRAINTS.message.minLength} and ${ENQUIRY_CONSTRAINTS.message.maxLength} characters.`;
  }
  return null;
}

export function generateUniqueEnquiryId(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(6);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < 6; i++) {
      suffix += chars[bytes[i] % chars.length];
    }
  } else {
    for (let i = 0; i < 6; i++) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
  }
  return `IEPL-${yyyy}${mm}${dd}-${suffix}`;
}

function fallbackHexHash(str: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const partA = (h1 >>> 0).toString(16).padStart(8, '0');
  const partB = (h2 >>> 0).toString(16).padStart(8, '0');
  return `${partA}${partB}${partA}${partB}`;
}

/**
 * Generates a deterministic SHA-256 hex digest for the enquiry payload within a 10-minute window
 * to guarantee duplicate submissions are blocked both client-side and server-side via Firestore rules.
 */
export async function computeSubmissionDedupHash(input: EnquiryInput): Promise<string> {
  const windowBucket = Math.floor(Date.now() / (10 * 60 * 1000));
  const canonical = [
    input.email.trim().toLowerCase(),
    input.phone.replace(/\s+/g, '').trim(),
    input.serviceRequired.trim(),
    input.message.trim().replace(/\s+/g, ' ').toLowerCase(),
    String(windowBucket),
  ].join('|');

  if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
    try {
      const data = new TextEncoder().encode(canonical);
      const digest = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch {
      // Fallback to deterministic JS hash if subtle crypto is unavailable
    }
  }

  return fallbackHexHash(canonical);
}

export interface SubmitEnquiryResult {
  enquiryId: string;
  submittedAtDisplay: string;
  dedupHash: string;
}

const sessionSubmittedLocks = new Map<string, SubmitEnquiryResult>();
const SESSION_LOCK_STORAGE_KEY = 'iepl_enquiry_dedup_locks_v1';

function getStoredDedupLock(dedupHash: string): SubmitEnquiryResult | null {
  if (sessionSubmittedLocks.has(dedupHash)) {
    return sessionSubmittedLocks.get(dedupHash) ?? null;
  }
  if (typeof window === 'undefined') return null;

  for (const storage of [window.sessionStorage, window.localStorage]) {
    try {
      if (!storage) continue;
      const raw = storage.getItem(SESSION_LOCK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, SubmitEnquiryResult>;
        if (parsed && parsed[dedupHash]) {
          return parsed[dedupHash];
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }
  return null;
}

function saveStoredDedupLock(dedupHash: string, result: SubmitEnquiryResult): void {
  sessionSubmittedLocks.set(dedupHash, result);
  if (typeof window === 'undefined') return;

  for (const storage of [window.sessionStorage, window.localStorage]) {
    try {
      if (!storage) continue;
      const raw = storage.getItem(SESSION_LOCK_STORAGE_KEY);
      const parsed: Record<string, SubmitEnquiryResult> = raw ? JSON.parse(raw) : {};
      parsed[dedupHash] = result;
      const keys = Object.keys(parsed);
      if (keys.length > 20) {
        for (const oldKey of keys.slice(0, keys.length - 20)) {
          delete parsed[oldKey];
        }
      }
      storage.setItem(SESSION_LOCK_STORAGE_KEY, JSON.stringify(parsed));
    } catch {
      // Ignore storage quota / access errors
    }
  }
}

export async function submitEnquiryToFirestore(
  rawInput: EnquiryInput
): Promise<SubmitEnquiryResult> {
  const validationError = validateEnquiryInput(rawInput);
  if (validationError) {
    throw new Error(validationError);
  }

  const sanitized: EnquiryInput = {
    customerName: rawInput.customerName.trim().slice(0, ENQUIRY_CONSTRAINTS.customerName.maxLength),
    companyName: rawInput.companyName.trim().slice(0, ENQUIRY_CONSTRAINTS.companyName.maxLength),
    email: rawInput.email.trim().slice(0, ENQUIRY_CONSTRAINTS.email.maxLength),
    phone: rawInput.phone.trim().slice(0, ENQUIRY_CONSTRAINTS.phone.maxLength),
    serviceRequired: rawInput.serviceRequired.trim().slice(0, ENQUIRY_CONSTRAINTS.serviceRequired.maxLength),
    message: rawInput.message.trim().slice(0, ENQUIRY_CONSTRAINTS.message.maxLength),
  };

  const dedupHash = await computeSubmissionDedupHash(sanitized);

  const existingLock = getStoredDedupLock(dedupHash);
  if (existingLock) {
    throw new DuplicateEnquiryError(
      `This exact enquiry has already been recorded (Reference ID: ${existingLock.enquiryId}).`,
      existingLock.enquiryId
    );
  }

  const enquiryId = generateUniqueEnquiryId();
  const enquiryRef = doc(db, 'enquiries', enquiryId);
  const lockRef = doc(db, 'enquiryLocks', dedupHash);

  const batch = writeBatch(db);
  batch.set(enquiryRef, {
    enquiryId,
    customerName: sanitized.customerName,
    companyName: sanitized.companyName,
    email: sanitized.email,
    phone: sanitized.phone,
    serviceRequired: sanitized.serviceRequired,
    message: sanitized.message,
    submittedAt: serverTimestamp(),
    dedupHash,
    status: 'new',
  });
  batch.set(lockRef, {
    enquiryId,
    createdAt: serverTimestamp(),
  });

  try {
    let commitTimer: ReturnType<typeof setTimeout> | undefined;
    const commitTimeout = new Promise<never>((_, reject) => {
      commitTimer = globalThis.setTimeout(
        () => reject(new Error('firestore-commit-timeout')),
        20000
      );
    });
    try {
      await Promise.race([batch.commit(), commitTimeout]);
    } finally {
      if (commitTimer !== undefined) {
        globalThis.clearTimeout(commitTimer);
      }
    }
  } catch (error) {
    const errCode =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code || '').toLowerCase()
        : '';
    const errMsg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();

    // When enquiryLocks/{dedupHash} already exists (allow update: if false), Firestore rejects the batch
    // with either already-exists or permission-denied despite all input schema checks passing.
    if (
      errCode.includes('already-exists') ||
      errCode.includes('permission-denied') ||
      errMsg.includes('already-exists') ||
      errMsg.includes('already exists') ||
      errMsg.includes('permission') ||
      errMsg.includes('insufficient')
    ) {
      throw new DuplicateEnquiryError(
        'A duplicate enquiry with identical details was already received within the last 10 minutes. Our team will reach out to you shortly.'
      );
    }
    throw error;
  }

  const result: SubmitEnquiryResult = {
    enquiryId,
    submittedAtDisplay: new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
    dedupHash,
  };
  saveStoredDedupLock(dedupHash, result);
  return result;
}

export class DuplicateEnquiryError extends Error {
  existingEnquiryId?: string;
  constructor(message: string, existingEnquiryId?: string) {
    super(message);
    this.name = 'DuplicateEnquiryError';
    this.existingEnquiryId = existingEnquiryId;
  }
}

export async function checkIsAuthorizedAdmin(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (!emailVerified) return false;
  if (email && email.toLowerCase() === PRIMARY_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch (error) {
    const msg = error instanceof Error ? error.message.toLowerCase() : '';
    if (msg.includes('permission') || msg.includes('insufficient')) {
      return false;
    }
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export function subscribeToEnquiries(
  onData: (records: ServiceEnquiryRecord[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = 'enquiries';
  const q = query(collection(db, path), orderBy('submittedAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ServiceEnquiryRecord[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          enquiryId: String(data.enquiryId || d.id),
          customerName: String(data.customerName || ''),
          companyName: String(data.companyName || ''),
          email: String(data.email || ''),
          phone: String(data.phone || ''),
          serviceRequired: String(data.serviceRequired || ''),
          message: String(data.message || ''),
          submittedAt: data.submittedAt instanceof Timestamp ? data.submittedAt : null,
          dedupHash: String(data.dedupHash || ''),
          status: (data.status as EnquiryStatus) || 'new',
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function updateEnquiryStatus(
  enquiryId: string,
  status: EnquiryStatus
): Promise<void> {
  const path = `enquiries/${enquiryId}`;
  try {
    await updateDoc(doc(db, 'enquiries', enquiryId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiryRecord(
  enquiryId: string,
  dedupHash?: string
): Promise<void> {
  const path = `enquiries/${enquiryId}`;
  try {
    await deleteDoc(doc(db, 'enquiries', enquiryId));
    if (dedupHash) {
      await deleteDoc(doc(db, 'enquiryLocks', dedupHash)).catch(() => undefined);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function listAuthorizedAdmins(): Promise<AdminUserRecord[]> {
  const path = 'admins';
  try {
    const snap = await getDocs(collection(db, path));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: String(data.uid || d.id),
        email: String(data.email || ''),
        displayName: data.displayName ? String(data.displayName) : undefined,
        addedAt: data.addedAt instanceof Timestamp ? data.addedAt : null,
        addedBy: String(data.addedBy || ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addAuthorizedAdmin(
  uid: string,
  email: string,
  displayName: string,
  addedByUid: string
): Promise<void> {
  const cleanUid = uid.trim();
  const cleanEmail = email.trim().toLowerCase();
  const cleanName = displayName.trim().slice(0, 120);
  const path = `admins/${cleanUid}`;
  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      uid: cleanUid,
      email: cleanEmail,
      displayName: cleanName,
      addedAt: serverTimestamp(),
      addedBy: addedByUid,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAuthorizedAdmin(uid: string): Promise<void> {
  const path = `admins/${uid}`;
  try {
    await deleteDoc(doc(db, 'admins', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
