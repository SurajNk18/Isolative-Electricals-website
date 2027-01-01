import { useSite } from '../data/site';
import { Modal } from '../components/Modal';
import { submissionError, validPhone } from '../services/formHelpers';
import React, { useState } from 'react';
import { ArrowRight, X, CheckCircle2, Loader2 } from 'lucide-react';
import { CareerOpening } from '../data/companyData';
import { submitCareerApplication } from '../services/careerService';
import { TurnstileWidget } from './TurnstileWidget';
import { notifyError, notifySuccess, getTurnstileSiteKey } from '../notifications/notificationService';

export const CareersSection: React.FC = () => {
  const { CAREER_OPENINGS, SITE_CONFIG, PAGE_TEXT: { CareersSection: copy } } = useSite();
  const [activeVacancy, setActiveVacancy] = useState<CareerOpening | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantPosition, setApplicantPosition] = useState('');
  const [applicantMessage, setApplicantMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submittingApplication, setSubmittingApplication] = useState(false);
  const [submittedApplication, setSubmittedApplication] = useState(false);
  const [submittedApplicationId, setSubmittedApplicationId] = useState('');
  const siteKey = getTurnstileSiteKey();
  const [token,setToken] = useState<string|null>(null);
  const [reset,setReset] = useState(0);
  const [formError, setFormError] = useState('');

  const openApplicationModal = (opening?: CareerOpening) => {
    const target = opening || CAREER_OPENINGS[0];
    if (!target || submittingApplication) return;
    setToken(null);
    setActiveVacancy(target);
    setApplicantPosition(target.position);
    setSubmittedApplication(false);
    setSubmittedApplicationId('');
    setFormError('');
  };

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingApplication) return;

    if (honeypot.trim() !== '') {
      setFormError('Unable to verify application submission. Please refresh and try again.');
      return;
    }

    if (!applicantName.trim() || !applicantEmail.trim() || !applicantPhone.trim()) {
      setFormError('Please provide your full name, email address, and phone number.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(applicantEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (applicantName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!validPhone(applicantPhone)) {
      setFormError('Enter a phone number with 10 to 15 digits.');
      return;
    }

    if (siteKey && !token) {
      setFormError('Please complete the security check.');
      return;
    }
    setFormError('');
    setSubmittingApplication(true);
    try {
      const saved = await submitCareerApplication({
        position: applicantPosition,
        applicantName,
        email: applicantEmail,
        phone: applicantPhone,
        qualificationSummary: applicantMessage,
        captchaToken: token || undefined,
        hp: honeypot,
      });
      setSubmittedApplicationId(saved.applicationId);
      setSubmittedApplication(true);
      notifySuccess(
        `Application ${saved.applicationId} saved for ${saved.position}.`,
        'Application Submitted'
      );
    } catch (err) {
      const msg = submissionError(err);
      setFormError(msg);
      notifyError(msg, 'Application Failed');
    } finally {
      setToken(null);
      setReset(v=>v+1);
      setSubmittingApplication(false);
    }
  };

  return (
    <section id="careers" className="ie-section bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Career Header & Apply CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="ie-kicker mb-2">{copy.Engineering_amp_Operations_Careers_nbspnbsp}</p>
            <h2 className="ie-heading-section text-[#0F2A56]">{copy.Build_Your_Career_With_Isolative}</h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#334155] leading-relaxed">{copy.We_are_looking_for_motivated}</p>
          </div>

          {/* Open the built-in application form */}
          <div className="shrink-0">
            {CAREER_OPENINGS.length > 0 && (
              <button
                type="button"
                onClick={() => openApplicationModal()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm ie-btn-primary shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.APPLY_NOW}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {!CAREER_OPENINGS.length && <p role="status">{copy.There_are_no_open_positions}</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAREER_OPENINGS.map((job, idx) => (
            <article
              key={job.id}
              className="group ie-card bg-[#F5F7FA] hover:bg-white hover:border-[#F7931E]/60 hover:shadow-md p-5 sm:p-6 flex flex-col justify-between transition-all duration-150"
            >
              <div>
                {/* Clean Unboxed Metadata Line */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#526075] mb-2.5">
                  <span className="font-mono-tabular font-semibold text-[#B44B10]">{copy.text_0}{idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#0F2A56]">{job.employmentType}</span>
                  <span aria-hidden="true">·</span>
                  <span>{job.location}</span>
                </div>

                {/* Position Title */}
                <h3 className="text-base sm:text-lg font-semibold text-[#0F2A56] mb-1.5">
                  {job.position}
                </h3>

                {/* Experience Line */}
                <p className="text-xs font-medium text-[#334155] mb-3 pb-3 border-b border-[#E2E8F0]">
                  <strong className="text-[#0F2A56]">{copy.Experience}</strong> {job.experience}
                </p>

                {/* Short Job Description */}
                <p className="text-sm text-[#334155] leading-relaxed mb-5">
                  {job.shortDescription}
                </p>
              </div>

              {/* Card Action Footer: Apply Now */}
              <div className="pt-3.5 border-t border-[#E2E8F0] flex items-center justify-between">
                {CAREER_OPENINGS.length > 0 && (
                  <button
                    type="button"
                    onClick={() => openApplicationModal(job)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2A56] hover:text-[#B44B10] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{copy.Apply_Now}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#B44B10] transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                )}

                <span className="text-xs text-[#526075]">{copy.Open_Role}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Recruitment Banner */}
        <div className="mt-10 p-6 sm:p-7 rounded-xl ie-dark-banner border border-[#1C3D75] flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-mono-tabular font-semibold text-[#F7931E] mb-1">{copy.RECRUITMENT}</p>
            <h3 className="text-base sm:text-lg font-semibold text-white">{copy.Ready_to_Join_Our_Electrical}</h3>
            <p className="text-sm text-slate-200 mt-1">{copy.Submit_your_application_online_or}{' '}
              <a
                href={`mailto:${(SITE_CONFIG.contact.emailHr || SITE_CONFIG.contact.emailPrimary)}`}
                className="text-[#F7931E] underline hover:text-white"
              >
                {(SITE_CONFIG.contact.emailHr || SITE_CONFIG.contact.emailPrimary)}
              </a>
              .
            </p>
          </div>

          <div className="shrink-0">
            {CAREER_OPENINGS.length > 0 && (
              <button
                type="button"
                onClick={() => openApplicationModal()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm ie-btn-primary whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.APPLY_NOW}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Career Application Drawer / Modal */}
      {activeVacancy && (
        <Modal label={copy.Job_application} onClose={() => { if (!submittingApplication) setActiveVacancy(null); }}>
          <div
            className="bg-white rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 border border-[#E2E8F0] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-mono-tabular font-semibold text-[#B44B10]">
                  {activeVacancy.employmentType} {copy.nbspnbsp} {activeVacancy.location}
                </p>
                <h3 id="career-modal-title" className="text-lg font-bold text-[#0F2A56] mt-0.5">{copy.Apply_for} {activeVacancy.position}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => { if (!submittingApplication) setActiveVacancy(null); }}
                className="p-1.5 rounded-lg text-[#526075] hover:text-[#0F2A56] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
                aria-label={copy.Close_application_modal}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#F5F7FA] rounded-lg p-3.5 border border-[#E2E8F0] mb-4">
              <p className="text-xs font-semibold text-[#0F2A56] uppercase tracking-wider mb-1.5">{copy.Role_Responsibilities}</p>
              <ul className="space-y-1.5">
                {activeVacancy.keyResponsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#334155]">
                    <CheckCircle2 className="w-4 h-4 text-[#B44B10] shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {submittedApplication ? (
              <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                <CheckCircle2 className="w-9 h-9 text-emerald-700 mx-auto mb-2.5" />
                <h4 className="text-base font-semibold text-[#0F2A56] mb-1">{copy.Application_Details_Recorded}</h4>
                {submittedApplicationId && (
                  <p className="text-xs font-mono font-bold text-[#0F2A56] mb-2">{copy.Reference_ID} {submittedApplicationId}
                  </p>
                )}
                <p className="text-sm text-[#334155] mb-4">{copy.Thank_you} <strong>{applicantName}</strong>{copy.Your_interest_for_the}{' '}
                  <strong>{applicantPosition}</strong> {copy.position_has_been_registered_Please}{' '}
                  <a
                    href={`mailto:${(SITE_CONFIG.contact.emailHr || SITE_CONFIG.contact.emailPrimary)}?subject=Application for ${encodeURIComponent(applicantPosition)} - ${encodeURIComponent(applicantName)}`}
                    className="font-semibold text-[#0F2A56] underline"
                  >
                    {(SITE_CONFIG.contact.emailHr || SITE_CONFIG.contact.emailPrimary)}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => { if (!submittingApplication) setActiveVacancy(null); }}
                  className="px-4 py-2 text-sm ie-btn-primary cursor-pointer"
                >{copy.Done}</button>
              </div>
            ) : (
              <form aria-busy={submittingApplication} onSubmit={handleApplicationSubmit} className="space-y-3.5" noValidate>
                <div>
                  <label htmlFor="applicantPosition" className="block text-xs font-semibold text-[#0F2A56] mb-1">{copy.Position_Applying_For}</label>
                  <select
                    id="applicantPosition" value={applicantPosition}
                    onChange={(e) => { setApplicantPosition(e.target.value); setActiveVacancy(CAREER_OPENINGS.find(job => job.position === e.target.value) || null); }}
                    className="ie-input"
                  >
                    {CAREER_OPENINGS.map((role) => (
                      <option key={role.id} value={role.position}>
                        {role.position}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="applicantName" className="block text-xs font-semibold text-[#0F2A56] mb-1">{copy.Full_Name}</label>
                    <input
                      type="text"
                      required
                      id="applicantName" maxLength={120} value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder={copy.Enter_your_full_name}
                      className="ie-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="applicantPhone" className="block text-xs font-semibold text-[#0F2A56] mb-1">{copy.Phone_Number}</label>
                    <input
                      type="tel"
                      required
                      id="applicantPhone" maxLength={30} value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder={copy.text_91_XXXXX_XXXXX}
                      className="ie-input"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="applicantEmail" className="block text-xs font-semibold text-[#0F2A56] mb-1">{copy.Email_Address}</label>
                  <input
                    type="email"
                    required
                    id="applicantEmail" maxLength={160} value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder={copy.nameexamplecom}
                    className="ie-input"
                  />
                </div>

                <div>
                  <label htmlFor="applicantMessage" className="block text-xs font-semibold text-[#0F2A56] mb-1">{copy.Qualification_amp_Experience_Summary}</label>
                  <textarea
                    rows={3}
                    id="applicantMessage" maxLength={3000} value={applicantMessage}
                    onChange={(e) => setApplicantMessage(e.target.value)}
                    placeholder={copy.Briefly_mention_your_qualification_BE}
                    className="ie-input"
                  />
                </div>

                  <input
                    type="text"
                    name="iepl_career_hp"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="new-password"
                    aria-hidden="true"
                    className="sr-only"
                  />

                  <p className="text-xs text-[#334155]">{copy.We_use_your_information_for} <a className="underline text-[#0F2A56]" href="/privacy-policy" target="_blank" rel="noopener">{copy.Privacy_policy}</a></p>
                  {siteKey && <TurnstileWidget siteKey={siteKey} onTokenChange={setToken} resetSignal={reset} />}
                  {formError && (
                    <p role="alert" className="text-xs font-medium text-red-700">{formError}</p>
                  )}

                  <div className="flex items-center justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => { if (!submittingApplication) setActiveVacancy(null); }}
                      className="px-3.5 py-2 text-xs sm:text-sm ie-btn-secondary cursor-pointer"
                    >{copy.Cancel}</button>
                    <button
                      type="submit"
                      disabled={submittingApplication}
                      className="inline-flex items-center gap-2 px-5 py-2 text-xs sm:text-sm ie-btn-primary disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {submittingApplication && <Loader2 className="w-4 h-4 animate-spin" />}
                      <span>{submittingApplication ? copy.busyLabel : copy.submitLabel}</span>
                    </button>
                  </div>
              </form>
            )}
          </div>
        </Modal>
      )}
    </section>
  );
};
