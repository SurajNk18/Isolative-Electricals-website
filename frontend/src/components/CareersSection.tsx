import { Modal } from '../components/Modal';
import { submissionError, validPhone } from '../services/formHelpers';
import React, { useState } from 'react';
import { ArrowRight, ExternalLink, X, CheckCircle2, Loader2 } from 'lucide-react';
import { CAREER_OPENINGS, CareerOpening, SITE_CONFIG } from '../data/companyData';
import { submitCareerApplication } from '../services/careerService';
import { notifyError, notifySuccess } from '../notifications/notificationService';

export const CareersSection: React.FC = () => {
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
  const [formError, setFormError] = useState('');

  const openApplicationModal = (opening?: CareerOpening) => {
    const target = opening || CAREER_OPENINGS[0];
    if (!target || submittingApplication) return;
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

    setFormError('');
    setSubmittingApplication(true);
    try {
      const saved = await submitCareerApplication({
        position: applicantPosition,
        applicantName,
        email: applicantEmail,
        phone: applicantPhone,
        qualificationSummary: applicantMessage,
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
      setSubmittingApplication(false);
    }
  };

  return (
    <section id="careers" className="py-20 lg:py-28 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Career Header & Prominent Orange APPLY NOW CTA Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#A5370C] tracking-wider mb-2.5">
              Engineering &amp; Operations Careers &nbsp;·&nbsp; Recruitment
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Build Your Career With Isolative Electricals
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
              We are looking for motivated and technically oriented professionals and fresh talent
              to grow with our organization.
            </p>
          </div>

          {/* Prominent Orange APPLY NOW Button (Connects to Jotform URL if configured, or opens Application Drawer) */}
          <div className="shrink-0">
            {SITE_CONFIG.recruitmentJotformUrl ? (
              <a
                href={SITE_CONFIG.recruitmentJotformUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-xl shadow-sm transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <span>APPLY NOW</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openApplicationModal()}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-xl shadow-sm transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>APPLY NOW</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Six Current Openings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAREER_OPENINGS.map((job, idx) => (
            <article
              key={job.id}
              className="group bg-[#F8FAFC] hover:bg-white rounded-xl border border-slate-200/90 hover:border-[#EA5B25]/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-150"
            >
              <div>
                {/* Clean Unboxed Metadata Line (Zero-Pill Discipline) */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mb-3">
                  <span className="font-mono-tabular font-semibold text-[#A5370C]">
                    0{idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#234075]">{job.employmentType}</span>
                  <span aria-hidden="true">·</span>
                  <span>{job.location}</span>
                </div>

                {/* Position Title */}
                <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#234075] transition-colors mb-2">
                  {job.position}
                </h3>

                {/* Experience Line */}
                <p className="text-xs font-medium text-slate-600 mb-3.5 pb-3.5 border-b border-slate-200/80">
                  <strong className="text-slate-800">Experience:</strong> {job.experience}
                </p>

                {/* Short Job Description */}
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {job.shortDescription}
                </p>
              </div>

              {/* Card Action Footer: Apply Now */}
              <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
                {SITE_CONFIG.recruitmentJotformUrl ? (
                  <a
                    href={SITE_CONFIG.recruitmentJotformUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A5370C] hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Apply Now</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openApplicationModal(job)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A5370C] hover:text-[#9A3412] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                )}

                <span className="text-xs text-slate-600">Open Role</span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Recruitment Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#0B1528] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-mono-tabular text-[#EB962A] mb-1">
              RECRUITMENT
            </p>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Ready to Join Our Electrical Testing &amp; Commissioning Team?
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Submit your application online or forward your updated resume to{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.emailPrimary}`}
                className="text-[#EB962A] underline hover:text-white"
              >
                {SITE_CONFIG.contact.emailPrimary}
              </a>
              .
            </p>
          </div>

          <div className="shrink-0">
            {SITE_CONFIG.recruitmentJotformUrl ? (
              <a
                href={SITE_CONFIG.recruitmentJotformUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <span>APPLY NOW</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openApplicationModal()}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>APPLY NOW</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Career Application Drawer / Modal (Used when Jotform URL is not yet set) */}
      {activeVacancy && (
        <Modal label="Job application" onClose={() => { if (!submittingApplication) setActiveVacancy(null); }}>
          <div
            className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-slate-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-mono-tabular text-[#A5370C]">
                  {activeVacancy.employmentType} &nbsp;·&nbsp; {activeVacancy.location}
                </p>
                <h3 id="career-modal-title" className="text-xl sm:text-2xl font-bold text-[#0F172A] mt-0.5">
                  Apply for {activeVacancy.position}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => { if (!submittingApplication) setActiveVacancy(null); }}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close application modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#F8FAFC] rounded-xl p-4 border border-slate-200/80 mb-6">
              <p className="text-xs font-semibold text-[#234075] uppercase tracking-wider mb-2">
                Role Responsibilities
              </p>
              <ul className="space-y-1.5">
                {activeVacancy.keyResponsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#A5370C] shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {submittedApplication ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-slate-900 mb-1">
                  Application Details Recorded
                </h4>
                {submittedApplicationId && (
                  <p className="text-xs font-mono font-bold text-[#234075] mb-2">
                    Reference ID: {submittedApplicationId}
                  </p>
                )}
                <p className="text-sm text-slate-600 mb-4">
                  Thank you, <strong>{applicantName}</strong>. Your interest for the{' '}
                  <strong>{applicantPosition}</strong> position has been registered. Please also
                  email your CV to{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.contact.emailPrimary}?subject=Application for ${encodeURIComponent(applicantPosition)} - ${encodeURIComponent(applicantName)}`}
                    className="font-semibold text-[#234075] underline"
                  >
                    {SITE_CONFIG.contact.emailPrimary}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => { if (!submittingApplication) setActiveVacancy(null); }}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#234075] rounded-lg cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form aria-busy={submittingApplication} onSubmit={handleApplicationSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="applicantPosition" className="block text-xs font-semibold text-slate-700 mb-1">
                    Position Applying For
                  </label>
                  <select
                    id="applicantPosition" value={applicantPosition}
                    onChange={(e) => setApplicantPosition(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[#234075]"
                  >
                    {CAREER_OPENINGS.map((role) => (
                      <option key={role.id} value={role.position}>
                        {role.position}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="applicantName" className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      id="applicantName" maxLength={120} value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-slate-900 focus:outline-none focus:border-[#234075]"
                    />
                  </div>
                  <div>
                    <label htmlFor="applicantPhone" className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      id="applicantPhone" maxLength={30} value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-slate-900 focus:outline-none focus:border-[#234075]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="applicantEmail" className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    id="applicantEmail" maxLength={160} value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-slate-900 focus:outline-none focus:border-[#234075]"
                  />
                </div>

                <div>
                  <label htmlFor="applicantMessage" className="block text-xs font-semibold text-slate-700 mb-1">
                    Qualification &amp; Experience Summary
                  </label>
                  <textarea
                    rows={3}
                    id="applicantMessage" maxLength={3000} value={applicantMessage}
                    onChange={(e) => setApplicantMessage(e.target.value)}
                    placeholder="Briefly mention your qualification (B.E. / Diploma / ITI / Graduate) and relevant experience..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 text-slate-900 focus:outline-none focus:border-[#234075]"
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

                  <p className="text-sm text-slate-600">We use your information for recruitment. <a className="underline" href="/privacy-policy" target="_blank" rel="noopener">Privacy policy</a></p>
                  {formError && (
                    <p role="alert" className="text-xs font-medium text-red-600">{formError}</p>
                  )}

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => { if (!submittingApplication) setActiveVacancy(null); }}
                      className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submittingApplication}
                      className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {submittingApplication && <Loader2 className="w-4 h-4 animate-spin" />}
                      <span>{submittingApplication ? 'Submitting...' : 'Submit Application'}</span>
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
