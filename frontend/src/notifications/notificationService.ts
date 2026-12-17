export type FrontendNotificationType = 'success' | 'error' | 'warning' | 'info';

export interface FrontendNotificationItem {
  id: string;
  type: FrontendNotificationType;
  title?: string;
  message: string;
  createdAt: number;
}

export interface NotificationDispatchResult {
  delivered: boolean;
  duplicate?: boolean;
  errorCode?: string;
}

const DEFAULT_TURNSTILE_SITE_KEY = '0x4AAAAAAGUh6T0DhZKAqKS2';
const EXPLICIT_TURNSTILE_SITE_KEY = (import.meta.env?.VITE_TURNSTILE_SITE_KEY ?? '').trim();

export function getTurnstileSiteKey(): string {
  if (EXPLICIT_TURNSTILE_SITE_KEY) {
    return EXPLICIT_TURNSTILE_SITE_KEY;
  }
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      return '';
    }
  }
  return DEFAULT_TURNSTILE_SITE_KEY;
}

type NotificationListener = (items: FrontendNotificationItem[]) => void;

const listeners = new Set<NotificationListener>();
let activeNotifications: FrontendNotificationItem[] = [];
const autoDismissTimers = new Map<string, ReturnType<typeof setTimeout>>();

function emitNotifications(): void {
  const snapshot = [...activeNotifications];
  listeners.forEach((listener) => listener(snapshot));
}

export function subscribeToFrontendNotifications(listener: NotificationListener): () => void {
  listeners.add(listener);
  listener([...activeNotifications]);
  return () => {
    listeners.delete(listener);
  };
}

export function dismissFrontendNotification(id: string): void {
  const timer = autoDismissTimers.get(id);
  if (timer !== undefined) {
    globalThis.clearTimeout(timer);
    autoDismissTimers.delete(id);
  }
  activeNotifications = activeNotifications.filter((item) => item.id !== id);
  emitNotifications();
}

export function pushFrontendNotification(options: {
  type: FrontendNotificationType;
  title?: string;
  message: string;
  durationMs?: number;
}): string {
  const duplicate = activeNotifications.find(item =>
    item.message === options.message && item.type === options.type && item.title === options.title);
  if (duplicate) return duplicate.id;
  const oldest = activeNotifications[3];
  if (oldest) dismissFrontendNotification(oldest.id);
  const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const item: FrontendNotificationItem = {
    id,
    type: options.type,
    title: options.title,
    message: options.message,
    createdAt: Date.now(),
  };

  activeNotifications = [item, ...activeNotifications].slice(0, 4);
  emitNotifications();

  const duration = options.durationMs ?? 5000;
  if (duration > 0) {
    const timer = globalThis.setTimeout(() => {
      dismissFrontendNotification(id);
    }, duration);
    autoDismissTimers.set(id, timer);
  }

  return id;
}

export function notifySuccess(message: string, title = 'Success'): string {
  return pushFrontendNotification({ type: 'success', title, message });
}

export function notifyError(message: string, title = 'Action Failed'): string {
  return pushFrontendNotification({ type: 'error', title, message, durationMs: 6500 });
}

export function notifyWarning(message: string, title = 'Notice'): string {
  return pushFrontendNotification({ type: 'warning', title, message, durationMs: 6000 });
}

export function notifyInfo(message: string, title = 'Info'): string {
  return pushFrontendNotification({ type: 'info', title, message });
}
