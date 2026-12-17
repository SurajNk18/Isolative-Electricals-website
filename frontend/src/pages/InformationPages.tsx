import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/companyData';

export function PrivacyPage() {
  const { emailPrimary } = SITE_CONFIG.contact;
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 space-y-5 leading-7 text-slate-700">
      <h1 className="text-4xl font-bold text-[#234075]">Privacy policy</h1>
      <p>Isolative Electricals Private Limited uses the information you submit to respond to service requests and review job applications.</p>
      <h2 className="text-xl font-bold">Service enquiries</h2>
      <p>We collect your name, company if supplied, email, phone number, requested service and message. We store your enquiry and may send a copy to our team by email as a PDF. Please leave confidential site information out of the form.</p>
      <h2 className="text-xl font-bold">Job applications</h2>
      <p>We use your name, contact details, chosen position and experience summary to assess your application and contact you. Only send documents relevant to the role.</p>
      <h2 className="text-xl font-bold">Website services</h2>
      <p>Authorised staff can access submitted records. The admin portal uses a session cookie. The site may use Cloudflare Turnstile to check for automated submissions. This service can receive your IP address and browser information.</p>
      <h2 className="text-xl font-bold">Contact us about your data</h2>
      <p>For questions about retention or to request access, correction or deletion, email <a className="underline" href={`mailto:${emailPrimary}`}>{emailPrimary}</a>. Include your reference number if available.</p>
    </article>
  );
}

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl py-24 px-6 text-center space-y-6">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p>The address may have changed. Browse our services or return to the homepage.</p>
      <Link className="inline-block rounded-lg bg-[#234075] px-5 py-3 text-white" to="/services">Browse services</Link>
      <Link className="inline-block p-3 underline" to="/">Home</Link>
    </section>
  );
}
