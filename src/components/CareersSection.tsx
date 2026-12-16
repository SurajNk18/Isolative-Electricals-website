import React, { useState } from 'react';
import { ArrowRight, ExternalLink, X, CheckCircle2 } from 'lucide-react';
import { CAREER_OPENINGS, CareerOpening, SITE_CONFIG } from '../data/companyData';

export const CareersSection: React.FC = () => {
  const [activeVacancy, setActiveVacancy] = useState<CareerOpening | null>(null);

  const openApplicationModal = (opening = CAREER_OPENINGS[0]) => {
    if (opening) setActiveVacancy(opening);
  };

  return (
    <section id="careers" className="py-20 lg:py-28 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Career Header & Prominent Orange APPLY NOW CTA Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#EA5B25] tracking-wider mb-2.5">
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
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-xl shadow-sm transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <span>APPLY NOW</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openApplicationModal()}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-xl shadow-sm transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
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
                  <span className="font-mono-tabular font-semibold text-[#EA5B25]">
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
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA5B25] hover:text-[#d44d1b] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Apply Now</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openApplicationModal(job)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA5B25] hover:text-[#d44d1b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                )}

                <span className="text-xs text-slate-400">Open Role</span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Recruitment Banner with Jotform Ready Notice */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#0B1528] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-mono-tabular text-[#EB962A] mb-1">
              RECRUITMENT
            </p>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Ready to Join Our Electrical Testing &amp; Commissioning Team?
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Send your updated resume to{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.emailHr}`}
                className="text-[#EB962A] underline hover:text-white"
              >
                {SITE_CONFIG.contact.emailHr}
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
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <span>APPLY NOW</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openApplicationModal()}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1528]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-modal-title"
          onClick={() => setActiveVacancy(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-slate-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-mono-tabular text-[#EA5B25]">
                  {activeVacancy.employmentType} &nbsp;·&nbsp; {activeVacancy.location}
                </p>
                <h3 id="career-modal-title" className="text-xl sm:text-2xl font-bold text-[#0F172A] mt-0.5">
                  Apply for {activeVacancy.position}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVacancy(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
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
                    <CheckCircle2 className="w-4 h-4 text-[#EA5B25] shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>


            <p className="text-sm text-slate-700">
              Attach your CV and include your phone number and relevant experience.
              Send the email from your mail app to complete your application.
            </p>
            <a
              className="mt-4 inline-block rounded-lg bg-[#234075] px-5 py-3 text-white"
              href={`mailto:${SITE_CONFIG.contact.emailHr}?subject=${encodeURIComponent('Application for ' + activeVacancy.position)}`}
            >
              Email your CV to {SITE_CONFIG.contact.emailHr}
            </a>
          </div>
        </div>
      )}
    </section>
  );
};
