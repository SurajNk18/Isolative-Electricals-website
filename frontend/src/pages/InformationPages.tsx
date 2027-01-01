import { useSite } from '../data/site';
import { Link } from 'react-router-dom';


export function PrivacyPage() {
  const { SITE_CONFIG, PAGE_TEXT: { InformationPages: copy } } = useSite();
  const { emailPrimary } = SITE_CONFIG.contact;
  return (
    <article className="mx-auto max-w-3xl px-6 py-14 space-y-5 leading-7 text-sm sm:text-base text-[#334155]">
      <h1 className="ie-heading-page text-[#0F2A56]">{copy.Privacy_policy}</h1>
      <p>{copy.Isolative_Electricals_Private_Limited_uses}</p>
      <h2 className="ie-heading-section text-[#0F2A56]">{copy.Service_enquiries}</h2>
      <p>{copy.We_collect_your_name_company}</p>
      <h2 className="ie-heading-section text-[#0F2A56]">{copy.Job_applications}</h2>
      <p>{copy.We_use_your_name_contact}</p>
      <h2 className="ie-heading-section text-[#0F2A56]">{copy.Website_services}</h2>
      <p>{copy.Authorised_staff_can_access_submitted}</p>
      <h2 className="ie-heading-section text-[#0F2A56]">{copy.Contact_us_about_your_data}</h2>
      <p>{copy.For_questions_about_retention_or} <a className="underline text-[#0F2A56] hover:text-[#B44B10]" href={`mailto:${emailPrimary}`}>{emailPrimary}</a>{copy.Include_your_reference_number_if}</p>
    </article>
  );
}

export function NotFoundPage() {
  const { PAGE_TEXT: { InformationPages: copy } } = useSite();
  return (
    <section className="mx-auto max-w-2xl py-20 px-6 text-center space-y-5">
      <h1 className="ie-heading-page text-[#0F2A56]">{copy.Page_not_found}</h1>
      <p className="text-sm sm:text-base text-[#334155]">{copy.The_address_may_have_changed}</p>
      <div className="pt-1 flex items-center justify-center gap-3.5">
        <Link className="inline-block ie-btn-primary px-6 py-2.5 text-sm" to="/services">{copy.Browse_services}</Link>
        <Link className="inline-block p-2.5 text-sm font-semibold text-[#0F2A56] underline hover:text-[#B44B10]" to="/">{copy.Home}</Link>
      </div>
    </section>
  );
}
