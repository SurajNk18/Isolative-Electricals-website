import { useState, type FormEvent } from 'react';
import type { ServiceEnquiryRecord as Enquiry } from '../services/enquiryService';
import { actions, money, nextSteps, recordAction, summary, type Action, type Activity } from '../services/work';

const prompts = {
  QUOTE:'Scope, inclusions and terms (printed on quote and invoice)',
  ACCEPT:'Customer approval reference or confirmation',
  DECLINE:'Reason provided by customer', SCHEDULE:'Site, time and access instructions',
  CANCEL:'Reason for cancellation', COMPLETE:'Tests performed, findings and recommendations (printed)',
  INVOICE:'Invoice terms and payment instructions (printed)', PAYMENT:'Unique receipt or bank reference',
};
const indiaDate = (iso: string) => new Date(iso).toLocaleString('en-IN', {timeZone:'Asia/Kolkata'});
const field = 'ie-input mt-1';

function printRecord(item: Enquiry, events: Activity[], record: Activity) {
  const win = window.open('', '_blank');
  if (!win) return window.alert('Allow this site to open the print preview.');
  win.opener = null;
  const doc = win.document;
  const {quote, total, visit} = summary(events.filter(e => e.revision <= record.revision));
  const title = record.action === 'QUOTE' ? 'Quotation' : record.action === 'INVOICE' ? 'Invoice' : 'Service report';
  doc.title = title + ' ' + item.enquiryId + '-' + record.revision;
  doc.body.style.cssText = 'max-width:720px;margin:40px auto;padding:24px;font:15px/1.55 Inter,Arial,sans-serif;color:#0F2A56;overflow-wrap:anywhere';
  function line(value: string, tag = 'p') {
    const el = doc.createElement(tag);
    el.textContent = value;
    el.style.whiteSpace = 'pre-wrap';
    doc.body.append(el);
  }
  line('Isolative Electricals Private Limited', 'h2');
  line(title, 'h1');
  line(item.enquiryId + '-' + record.revision + ' • ' + indiaDate(record.recordedAt) + ' IST');
  line([item.companyName, item.customerName, item.email, item.phone].filter(Boolean).join('\n'));
  line(item.serviceRequired, 'h3');
  if (record.action === 'COMPLETE') {
    line('Engineer: ' + visit?.engineer + ' • Visit: ' + visit?.date);
    line(record.detail);
  } else {
    line(quote?.detail || '');
    line('Total (INR, inclusive)   ' + money(total), 'h2');
    if (record.action === 'INVOICE') {
      line('Payment due ' + record.date);
      line(record.detail);
      line('Internal billing record • Not a GST tax invoice');
    } else line('Valid through ' + record.date);
  }
  win.focus();
  win.print();
}

export function WorkPanel({item, events, primary, today, refresh}: {
  item: Enquiry; events: Activity[]; primary: boolean; today: string; refresh: () => Promise<void>;
}) {
  const [choice, choose] = useState<Action | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const steps = nextSteps(events, primary, item.status === 'closed');
  const action = choice && steps.includes(choice) ? choice : steps[0];
  const {stage, last, balance, total, invoice, visit, paid} = summary(events);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || !action || !window.confirm(actions[action] + '? This entry stays in service history.')) return;
    setBusy(true);
    setError('');
    try {
      await recordAction(item.enquiryId, action, last?.revision ?? 0, new FormData(e.currentTarget));
      try { await refresh(); }
      catch { setError('Saved. Refresh the dashboard to see the latest entry.'); }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Check service history before retrying.');
    } finally { setBusy(false); }
  }
  return <section className="rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] p-4 space-y-2.5 text-sm text-[#334155]">
    <h3 className="font-semibold text-[#0F2A56]">Service history · {stage || 'No quotation yet'}</h3>
    {last && <p>Quoted {money(total)} {invoice && <> · Received {money(paid)} · Balance {money(balance)}</>}</p>}
    {last?.action === 'SCHEDULE' && <p>{visit?.date} · {visit?.engineer}</p>}
    {events.slice().reverse().map(record => <details key={record.revision} className="border-t border-[#E2E8F0] pt-2">
      <summary className="cursor-pointer font-semibold text-[#0F2A56]">{actions[record.action]} · {indiaDate(record.recordedAt)}</summary>
      <p className="break-all text-xs text-[#526075]">#{record.revision} · {record.actor} · Staff email {record.mailState}</p>
      <p>{record.engineer} {record.date} {record.amount && money(Math.round(record.amount * 100))}</p>
      <p className="whitespace-pre-wrap break-words">{record.detail}</p>
      {['QUOTE','COMPLETE','INVOICE'].includes(record.action) &&
        <button type="button" className="text-xs font-semibold text-[#0F2A56] hover:text-[#B44B10] underline py-1.5 cursor-pointer" onClick={() => printRecord(item, events, record)}>Print / Save PDF</button>}
    </details>)}
    {!primary && (last?.action === 'COMPLETE' || balance > 0) && <p>Billing requires a primary administrator.</p>}
    {action && <form onSubmit={submit} className="grid gap-3">
      <label className="text-xs sm:text-sm font-medium text-[#0F2A56]">Next step<select className={field} value={action} disabled={busy}
        onChange={e => { choose(e.target.value as Action); setError(''); }}>
        {steps.map(step => <option key={step} value={step}>{actions[step]}</option>)}
      </select></label>
      <fieldset key={action} className="space-y-3 min-w-0 text-xs sm:text-sm font-medium text-[#0F2A56]">
        {action === 'SCHEDULE' && <label className="block">Assigned engineer<input className={field} name="engineer" maxLength={100} required /></label>}
        {['QUOTE','INVOICE','SCHEDULE'].includes(action) && <label className="block">
          {action === 'QUOTE' ? 'Valid through' : action === 'INVOICE' ? 'Payment due' : 'Visit date (India)'}
          <input type="date" className={field} name="date" required min={today} /></label>}
        {['QUOTE','PAYMENT'].includes(action) && <label className="block">
          {action === 'QUOTE' ? 'Inclusive total (INR)' : 'Amount received (INR)'}
          <input type="number" name="amount" className={field} min="0.01" step="0.01"
            max={action === 'PAYMENT' ? balance/100 : 99999999999.99} required /></label>}
        <label className="block">{prompts[action]}<textarea className={field} name="detail" required rows={3} maxLength={2000}/></label>
      </fieldset>
      <p className="text-xs text-[#526075]">Records a staff action. Share documents with the customer separately.</p>
      <button className="ie-btn-primary py-2 px-4 text-sm disabled:opacity-60 cursor-pointer" disabled={busy}>
        {busy ? 'Saving…' : actions[action]}</button>
    </form>}
    {error && <p role="alert" className="text-red-700">{error}</p>}
  </section>;
}
