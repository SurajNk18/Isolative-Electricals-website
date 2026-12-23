import { apiFetch } from './apiClient.ts';
import type { ServiceEnquiryRecord } from './enquiryService.ts';

export const actions = {
  QUOTE: 'Issue quotation', ACCEPT: 'Record acceptance', DECLINE: 'Record rejection',
  SCHEDULE: 'Schedule visit', CANCEL: 'Cancel job', COMPLETE: 'Complete service',
  INVOICE: 'Issue invoice', PAYMENT: 'Record payment',
};
export type Action = keyof typeof actions;
export interface Activity {
  enquiryId: string;
  action: Action;
  revision: number;
  detail: string;
  actor: string;
  recordedAt: string;
  mailState: string;
  amount: number | null;
  engineer: string | null;
  date: string | null;
}

export const fetchActivity = () => apiFetch<Activity[]>('/api/v1/admin/work');
export function recordAction(id: string, action: Action, revision: number, form: FormData) {
  return apiFetch<void>('/api/v1/admin/work/' + encodeURIComponent(id), {
    method: 'POST', body: JSON.stringify({...Object.fromEntries(form), action, revision}),
  });
}

export const money = (paise: number) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR',
}).format(paise / 100);

export const customerKey = (item: ServiceEnquiryRecord) =>
  item.email.trim().toLowerCase() + '|' + item.phone.replace(/\D/g, '');

export function summary(events: Activity[]) {
  const last = events.at(-1);
  const quote = events.filter(e => e.action === 'QUOTE').at(-1);
  const invoice = events.find(e => e.action === 'INVOICE');
  const visit = events.filter(e => e.action === 'SCHEDULE').at(-1);
  const total = Math.round((quote?.amount ?? 0) * 100);
  const paid = events.reduce((sum, e) => e.action === 'PAYMENT' ? sum + Math.round((e.amount ?? 0) * 100) : sum, 0);
  const balance = invoice ? total - paid : 0;
  const stage = last ? ({
    QUOTE:'Awaiting decision', ACCEPT:'Ready to schedule', DECLINE:'Declined', CANCEL:'Cancelled',
    SCHEDULE:'Scheduled', COMPLETE:'Awaiting invoice', INVOICE:'Invoiced', PAYMENT:balance ? 'Part paid' : 'Paid',
  })[last.action] : '';
  return {last, quote, invoice, visit, total, paid, balance, stage};
}

export function nextSteps(events: Activity[], primary: boolean, closed: boolean): Action[] {
  const {last, balance} = summary(events);
  if (!last) return closed ? [] : ['QUOTE'];
  switch (last.action) {
    case 'QUOTE': return ['ACCEPT','DECLINE','QUOTE'];
    case 'DECLINE': return ['QUOTE'];
    case 'ACCEPT': return primary ? ['SCHEDULE','CANCEL'] : ['SCHEDULE'];
    case 'SCHEDULE': return primary ? ['COMPLETE','SCHEDULE','CANCEL'] : ['COMPLETE','SCHEDULE'];
    case 'COMPLETE': return primary ? ['INVOICE'] : [];
    case 'INVOICE':
    case 'PAYMENT': return primary && balance > 0 ? ['PAYMENT'] : [];
    default: return [];
  }
}
