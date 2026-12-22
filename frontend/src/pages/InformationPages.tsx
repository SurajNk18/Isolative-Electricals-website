import { useSite } from '../data/site';
import { Link } from 'react-router-dom';


export function PrivacyPage() {
  const { SITE_CONFIG, PAGE_TEXT: { InformationPages: copy } } = useSite();
  const { emailPrimary } = SITE_CONFIG.contact;
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 space-y-5 leading-7 text-slate-700">
      <h1 className="text-4xl font-bold text-[#234075]">{copy.Privacy_policy}</h1>
      <p>{copy.Isolative_Electricals_Private_Limited_uses}</p>
      <h2 className="text-xl font-bold">{copy.Service_enquiries}</h2>
      <p>{copy.We_collect_your_name_company}</p>
      <h2 className="text-xl font-bold">{copy.Job_applications}</h2>
      <p>{copy.We_use_your_name_contact}</p>
      <h2 className="text-xl font-bold">{copy.Website_services}</h2>
      <p>{copy.Authorised_staff_can_access_submitted}</p>
      <h2 className="text-xl font-bold">{copy.Contact_us_about_your_data}</h2>
      <p>{copy.For_questions_about_retention_or} <a className="underline" href={`mailto:${emailPrimary}`}>{emailPrimary}</a>{copy.Include_your_reference_number_if}</p>
    </article>
  );
}

export function NotFoundPage() {
  const { PAGE_TEXT: { InformationPages: copy } } = useSite();
  return (
    <section className="mx-auto max-w-2xl py-24 px-6 text-center space-y-6">
      <h1 className="text-4xl font-bold">{copy.Page_not_found}</h1>
      <p>{copy.The_address_may_have_changed}</p>
      <Link className="inline-block rounded-lg bg-[#234075] px-5 py-3 text-white" to="/services">{copy.Browse_services}</Link>
      <Link className="inline-block p-3 underline" to="/">{copy.Home}</Link>
    </section>
  );
}
