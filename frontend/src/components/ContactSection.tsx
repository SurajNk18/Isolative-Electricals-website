import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  Linkedin,
  CheckCircle2,
  Copy,
  Check,
  Send,
  Loader2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { SITE_CONFIG, SERVICES_LIST } from '../data/companyData';
import {
  DuplicateEnquiryError,
  submitEnquiry,
  validateEnquiryInput,
  type SubmitEnquiryResult,
} from '../services/enquiryService';
import {
  getTurnstileSiteKey,
  notifyError,
  notifySuccess,
  notifyWarning,
  type NotificationDispatchResult,
} from '../notifications/notificationService';
import { TurnstileWidget } from './TurnstileWidget';

interface ContactSectionProps {
  preselectedService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceRequired, setServiceRequired] = useState('Transformer Testing');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isDuplicateWarning, setIsDuplicateWarning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<SubmitEnquiryResult | null>(null);
  const [emailStatus, setEmailStatus] = useState<NotificationDispatchResult | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaResetSignal, setCaptchaResetSignal] = useState(0);
  const [submissionStep, setSubmissionStep] = useState<'idle' | 'saving' | 'notifying'>('idle');
  const formRef = useRef<HTMLFormElement | null>(null);
  const errorRef = useRef<HTMLDivElement | null>(null);
  const turnstileSiteKey = getTurnstileSiteKey();

  useEffect(() => {
    if (errorMsg && errorRef.current) {
      errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [errorMsg]);

  useEffect(() => {
    // Check prop first, then URL query parameters (?service=... or ?industry=...)
    const params = typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : null;

    const urlService = params ? params.get('service') : null;
    const urlIndustry = params ? params.get('industry') : null;

    const initial = preselectedService || urlService;
    if (initial) {
      setServiceRequired(initial);
      setSubmitted(false);
    }

    if (urlIndustry) {
      setMessage((prev) =>
        prev
          ? prev
          : `We would like to request technical specifications and a quotation for electrical testing and commissioning services in the ${urlIndustry} sector.`
      );
    }
  }, [preselectedService]);

  const handleCopyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SITE_CONFIG.contact.fullAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2500);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Reject only if automated filler populates the non-autofillable trap field, with clear feedback
    if (honeypot.trim() !== '') {
      setErrorMsg('Unable to verify form submission. Please refresh the page and try again.');
      return;
    }

    setIsDuplicateWarning(false);

    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg('Please fill in your Name, Email, Phone number, and Enquiry Message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid corporate or personal email address.');
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone or mobile number.');
      return;
    }

    const payload = {
      customerName: name,
      companyName: company,
      email,
      phone,
      serviceRequired,
      message,
    };

    const validationError = validateEnquiryInput(payload);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    const domCaptchaToken =
      formRef.current
        ?.querySelector<HTMLInputElement>('input[name="cf-turnstile-response"]')
        ?.value?.trim() || null;
    const activeCaptchaToken = captchaToken || domCaptchaToken;

    if (turnstileSiteKey && !activeCaptchaToken) {
      setErrorMsg('Please complete the security verification check below before submitting.');
      return;
    }

    setErrorMsg('');
    setEmailStatus(null);
    setIsSubmitting(true);
    setSubmissionStep('saving');

    try {
      const result = await submitEnquiry(payload, activeCaptchaToken, honeypot);
      const notifyOutcome: NotificationDispatchResult = result.emailNotification ?? {
        delivered: false,
        errorCode: 'unknown',
      };
      setEmailStatus(notifyOutcome);
      setSubmissionResult(result);
      setSubmitted(true);
      if (notifyOutcome.delivered) {
        notifySuccess(
          `Enquiry ${result.enquiryId} saved and sent to HR.`,
          'Enquiry Submitted'
        );
      } else {
        notifyWarning(
          `Enquiry ${result.enquiryId} saved in database (email alert pending).`,
          'Enquiry Saved'
        );
      }
    } catch (error) {
      console.error('Service enquiry submission error:', error);
      if (error instanceof DuplicateEnquiryError) {
        setIsDuplicateWarning(true);
        setErrorMsg(error.message);
        notifyWarning(error.message, 'Duplicate Enquiry');
      } else {
        const msg = error instanceof Error ? error.message : '';
        const lower = msg.toLowerCase();
        if (lower.includes('timeout')) {
          const timeoutMsg =
            'Saving your enquiry timed out due to a slow network connection. Please check your internet connection and tap Submit Enquiry again.';
          setErrorMsg(timeoutMsg);
          notifyError(timeoutMsg, 'Submission Timed Out');
        } else {
          const fallbackMsg =
            msg && !lower.includes('failed to fetch')
              ? msg
              : 'Unable to save your enquiry right now. Please check your internet connection and try again, or contact us directly by phone or email.';
          setErrorMsg(fallbackMsg);
          notifyError(fallbackMsg, 'Submission Failed');
        }
      }
    } finally {
      setIsSubmitting(false);
      setSubmissionStep('idle');
      if (turnstileSiteKey) {
        setCaptchaToken(null);
        setCaptchaResetSignal((prev) => prev + 1);
      }
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-circuit-light border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold text-[#EA5B25] tracking-wider mb-2.5">
            Technical Enquiries &nbsp;·&nbsp; Site Testing &amp; Commissioning Support
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
            Contact {SITE_CONFIG.companyName}
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
            Discuss your electrical testing, transformer diagnostics, switchgear commissioning, or
            preventive maintenance requirements with our engineering team.
          </p>
        </div>

        {/* Main Two-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Corporate Address, Contact Channels & Google Maps Placeholder */}
          <div className="lg:col-span-5 space-y-6">
            {/* Office Address & Direct Channels Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-mono-tabular text-[#EA5B25] mb-1">
                  REGISTERED &amp; OPERATIONS OFFICE
                </p>
                <h3 className="text-xl font-bold text-[#0F172A]">
                  {SITE_CONFIG.contact.company}
                </h3>
              </div>

              {/* Office Address */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-[#234075]/8 text-[#234075] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Office Address
                    </h4>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#234075] hover:text-[#EA5B25] transition-colors cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <address className="not-italic text-sm sm:text-base text-slate-700 leading-relaxed mt-1">
                    {SITE_CONFIG.contact.addressLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-[#EA5B25]/10 text-[#EA5B25] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Phone
                  </h4>
                  <a
                    href={`tel:${SITE_CONFIG.contact.phonePrimary.replace(/\s+/g, '')}`}
                    className="block text-sm sm:text-base font-semibold text-[#0F172A] hover:text-[#EA5B25] transition-colors mt-0.5 font-mono-tabular"
                  >
                    {SITE_CONFIG.contact.phonePrimary}
                  </a>
                  {SITE_CONFIG.contact.phoneSecondary && (
                    <p className="text-xs text-slate-500 mt-0.5 font-mono-tabular">
                      Alt: {SITE_CONFIG.contact.phoneSecondary}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-[#234075]/8 text-[#234075] flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                    Email
                  </h4>
                  <div className="space-y-1">
                    <a
                      href={`mailto:${SITE_CONFIG.contact.emailPrimary}`}
                      className="block text-sm sm:text-base font-semibold text-[#0F172A] hover:text-[#EA5B25] transition-colors break-all"
                    >
                      {SITE_CONFIG.contact.emailPrimary}
                    </a>
                    {SITE_CONFIG.contact.emailSecondary && (
                      <a
                        href={`mailto:${SITE_CONFIG.contact.emailSecondary}`}
                        className="block text-xs sm:text-sm text-slate-600 hover:text-[#EA5B25] transition-colors break-all"
                      >
                        {SITE_CONFIG.contact.emailSecondary}
                      </a>
                    )}
                    {SITE_CONFIG.contact.emailHr && (
                      <a
                        href={`mailto:${SITE_CONFIG.contact.emailHr}`}
                        className="block text-xs sm:text-sm text-slate-600 hover:text-[#EA5B25] transition-colors break-all"
                      >
                        {SITE_CONFIG.contact.emailHr}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* WhatsApp & LinkedIn */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200/80 transition-colors"
                >
                  <MessageSquare className="w-5 h-5 text-[#EA5B25] shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-slate-500">WhatsApp</span>
                    <span className="block text-xs font-semibold text-[#0F172A] truncate font-mono-tabular">
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/company/isolative-electricals-private-limited/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Isolative Electricals Private Limited LinkedIn Company Profile"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200/80 transition-colors cursor-pointer"
                >
                  <Linkedin className="w-5 h-5 text-[#234075] shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-slate-500">LinkedIn</span>
                    <span className="block text-xs font-semibold text-[#0F172A] truncate">
                      Company Profile
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Technical Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-10">
            <div className="mb-7 pb-5 border-b border-slate-100">
              <p className="text-xs font-mono-tabular text-[#EA5B25] mb-1">
                REQUEST FOR QUOTATION / TECHNICAL CONSULTATION
              </p>
              <h3 className="text-2xl font-bold text-[#0F172A]">
                Submit a Service Enquiry
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Complete the form below and our engineering team will respond promptly with scope
                details and quotation support.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-[#0F172A]">
                  Enquiry Received Successfully
                </h4>
                <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{name}</strong>
                  {company ? ` (${company})` : ''}. We have logged your enquiry regarding{' '}
                  <strong className="text-[#234075]">{serviceRequired}</strong> and will get in
                  touch with you at <strong>{email}</strong> / <strong>{phone}</strong>.
                </p>
                {submissionResult && (
                  <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-600 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-500">Enquiry Reference ID:</span>
                      <span className="font-mono font-bold text-[#234075]">
                        {submissionResult.enquiryId}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-500">Recorded At:</span>
                      <span className="font-medium text-slate-700">
                        {submissionResult.submittedAtDisplay}
                      </span>
                    </div>
                    {emailStatus && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
                        <span className="font-semibold text-slate-500">Email Alert:</span>
                        <span
                          className={
                            emailStatus.delivered
                              ? 'font-semibold text-emerald-700'
                              : 'font-medium text-amber-700'
                          }
                        >
                          {emailStatus.delivered
                            ? 'Sent to HR with PDF attachment'
                            : `Saved in database (email alert pending${emailStatus.errorCode ? `: ${emailStatus.errorCode}` : ''})`}
                        </span>
                      </div>
                    )}
                  </div>
                )}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmissionResult(null);
                      setEmailStatus(null);
                      setMessage('');
                    }}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#234075] hover:bg-[#1a315c] rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#234075] focus:ring-2 focus:ring-[#234075]/15 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-company"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Company
                    </label>
                    <input
                      id="enquiry-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization / Utility / EPC Name"
                      className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#234075] focus:ring-2 focus:ring-[#234075]/15 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#234075] focus:ring-2 focus:ring-[#234075]/15 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Phone *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#234075] focus:ring-2 focus:ring-[#234075]/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Service Required *
                  </label>
                  <select
                    id="enquiry-service"
                    value={serviceRequired}
                    onChange={(e) => setServiceRequired(e.target.value)}
                    className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[#234075] focus:ring-2 focus:ring-[#234075]/15 transition-all"
                  >
                    {SERVICES_LIST.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Multiple / Turnkey Testing & Commissioning">
                      Multiple / Complete Substation Testing &amp; Commissioning
                    </option>
                    <option value="Other Electrical Engineering Requirement">
                      Other Electrical Engineering Requirement
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Specify equipment type (e.g., Power Transformer, CT/PT, Switchgear, Relay), site location, voltage class, or required testing schedule..."
                    className="w-full px-4 py-3 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#234075] focus:ring-2 focus:ring-[#234075]/15 transition-all"
                  />
                </div>

                <input
                  type="text"
                  name="iepl_hp_field"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="new-password"
                  data-lpignore="true"
                  data-1p-ignore="true"
                  data-bwignore="true"
                  data-form-type="other"
                  aria-hidden="true"
                  className="sr-only"
                />

                {turnstileSiteKey && (
                  <TurnstileWidget
                    siteKey={turnstileSiteKey}
                    onTokenChange={setCaptchaToken}
                    resetSignal={captchaResetSignal}
                  />
                )}

                {errorMsg && (
                  <div
                    ref={errorRef}
                    role="alert"
                    className={`flex items-start gap-2.5 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-lg border ${
                      isDuplicateWarning
                        ? 'text-amber-800 bg-amber-50 border-amber-200'
                        : 'text-red-600 bg-red-50 border-red-200'
                    }`}
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="pt-2 relative z-10 space-y-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm font-bold text-white bg-[#EA5B25] hover:bg-[#d44d1b] active:bg-[#bd4215] disabled:opacity-65 disabled:cursor-not-allowed rounded-lg shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer touch-manipulation select-none"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>
                          {submissionStep === 'notifying'
                            ? 'SENDING HR NOTIFICATION...'
                            : 'SUBMITTING ENQUIRY...'}
                        </span>
                      </>
                    ) : (
                      <>
                        <span>SUBMIT ENQUIRY</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  {isSubmitting && (
                    <p className="text-xs text-slate-500" aria-live="polite">
                      {submissionStep === 'notifying'
                        ? 'Enquiry saved. Sending automated email and PDF report to HR...'
                        : 'Saving your enquiry securely to our database...'}
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Our Office Location — Corporate Gallery & Address */}
        <div className="mt-10 lg:mt-12 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-7 border-b border-slate-100">
            <div>
              <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#EA5B25] mb-1.5">
                Registered &amp; Operations Office &nbsp;·&nbsp; Khandala, Satara
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                Our Office Location
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md">
              Isolative Electricals Private Limited &mdash; Engineering, Testing &amp; Commissioning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[9fr_16fr] gap-6 lg:gap-8 items-stretch">
            {/* Main Office Building Exterior Photograph (Left on Desktop) */}
            <figure className="h-full flex flex-col rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-50 shadow-md">
              <div className="bg-slate-100 overflow-hidden">
                <img
                  src="/assets/aistudio/ee8f0c75-78fc-4ac4-8c7a-57e8d657bad2_3f8ba733.png"
                  alt="Isolative Electricals Private Limited complete office building exterior at Taj Nandanvan Society, Khandala, Dist. Satara"
                  width={1086}
                  height={1448}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
              <figcaption className="mt-auto px-4 py-3.5 bg-white border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <span className="block text-xs sm:text-sm font-semibold text-[#0F172A]">
                    Office Building Exterior
                  </span>
                  <span className="block text-xs text-slate-500">
                    Taj Nandanvan Society, Shivajinagar Road, Khandala
                  </span>
                </div>
                <span className="text-[11px] font-mono-tabular font-semibold uppercase tracking-wider text-[#234075] bg-[#234075]/8 px-2.5 py-1 rounded-md shrink-0">
                  Head Office
                </span>
              </figcaption>
            </figure>

            {/* Secondary Signboard & Entrance Photograph (Right on Desktop) */}
            <figure className="h-full flex flex-col rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-50 shadow-md">
              <div className="bg-slate-100 overflow-hidden">
                <img
                  src="/assets/aistudio/image_44967c77.png"
                  alt="Isolative Electricals Private Limited company name board and main entrance at Office No. 1"
                  width={1504}
                  height={1128}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
              <figcaption className="mt-auto px-4 py-3.5 bg-white border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <span className="block text-xs sm:text-sm font-semibold text-[#0F172A]">
                    Company Name Board &amp; Entrance
                  </span>
                  <span className="block text-xs text-slate-500">
                    Office No. 1 &mdash; Reception &amp; Engineering Desk
                  </span>
                </div>
                <span className="text-[11px] font-mono-tabular font-semibold uppercase tracking-wider text-[#EA5B25] bg-[#EA5B25]/10 px-2.5 py-1 rounded-md shrink-0">
                  Entrance
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Complete Address & Prominent Google Maps Action Card Below Photographs */}
          <div className="mt-6 lg:mt-8 bg-[#0B1528] text-white rounded-2xl border border-slate-800 p-6 sm:p-7 shadow-md">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-mono-tabular uppercase tracking-wider text-[#EB962A]">
                  Our Office Location
                </span>
                <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#EA5B25]" />
                </div>
              </div>

              <address className="not-italic text-sm sm:text-base text-slate-200 leading-relaxed space-y-0.5">
                <span className="block font-semibold text-white">
                  Office No. 1, Taj Nandanvan Society,
                </span>
                <span className="block">
                  Near Shivaji Chowk, Shivajinagar Road,
                </span>
                <span className="block">
                  Khandala, Tal. Khandala,
                </span>
                <span className="block">
                  Dist. Satara, Maharashtra &ndash; 412802, India.
                </span>
              </address>
            </div>

            <div className="pt-5 mt-5 border-t border-white/10">
              <a
                href="https://maps.app.goo.gl/DW8QkZ4CFZyLYnjWA"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-bold text-white bg-[#EA5B25] hover:bg-[#d44d1b] active:bg-[#bd4215] rounded-xl shadow-xs transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>View on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-90 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
