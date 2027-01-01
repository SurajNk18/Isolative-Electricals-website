import { useSite } from '../data/site';
import { useSearchParams } from 'react-router-dom';
import { quoteDefaults, otherService, multipleServices, validPhone, submissionError } from '../services/formHelpers';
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
} from '../notifications/notificationService';
import { TurnstileWidget } from './TurnstileWidget';

interface ContactSectionProps {
  preselectedService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const { SERVICES_LIST, EQUIPMENT_LIST, PROJECTS_LIST, INDUSTRIES_LIST, FOOTER_SERVICES, SITE_CONFIG, PAGE_TEXT: { ContactSection: copy }, PAGE_IMAGES: { ContactSectionPhoto0, ContactSectionPhoto1 } } = useSite();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceRequired, setServiceRequired] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isDuplicateWarning, setIsDuplicateWarning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<SubmitEnquiryResult | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaResetSignal, setCaptchaResetSignal] = useState(0);
  const formRef = useRef<HTMLFormElement | null>(null);
  const errorRef = useRef<HTMLDivElement | null>(null);
  const turnstileSiteKey = getTurnstileSiteKey();

  useEffect(() => {
    if (errorMsg && errorRef.current) {
      errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [errorMsg]);

  const [params] = useSearchParams();
  const lastPrefill = useRef('');
  const requested = preselectedService || params.get('service') || params.get('industry') || '';
  const catalogMatch = requested.length <= 200 && (
    EQUIPMENT_LIST.some(item => item.name === requested) ||
    INDUSTRIES_LIST.some(item => item.name === requested) ||
    PROJECTS_LIST.some(item => 'Project Testing: ' + item.projectName === requested) ||
    FOOTER_SERVICES.some(item => item.serviceName === requested)
  ) ? requested : '';
  const matchedService = SERVICES_LIST.find(service => service.title === requested)?.title || catalogMatch;
  useEffect(() => {
    const defaults = quoteDefaults(requested,
      params.get('industry') || '', [matchedService]);
    setServiceRequired(defaults.service);
    const previous = lastPrefill.current;
    setMessage(text => !text || text === previous ? defaults.message : text);
    lastPrefill.current = defaults.message;
    setErrorMsg('');
    setSubmitted(false);
  }, [params, requested, matchedService]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.addressLines.join(' '));
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      notifyError("Please select and copy the address manually.");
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

    if (!validPhone(phone)) {
      setErrorMsg('Enter a phone number with 10 to 15 digits.');
      return;
    }
    if (!serviceRequired) {
      setErrorMsg('Please select a service.');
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
    setIsSubmitting(true);

    try {
      const result = await submitEnquiry(payload, activeCaptchaToken, honeypot);
      setSubmissionResult(result);
      setSubmitted(true);
      notifySuccess(`Reference ${result.enquiryId}`, 'Enquiry received');
    } catch (error) {
      if (error instanceof DuplicateEnquiryError) {
        setIsDuplicateWarning(true);
        setErrorMsg(error.message);
        notifyWarning(error.message, 'Duplicate Enquiry');
      } else {
        const message = submissionError(error);
        setErrorMsg(message);
        notifyError(message, 'Enquiry unconfirmed');
      }
    } finally {
      setIsSubmitting(false);
      if (turnstileSiteKey) {
        setCaptchaToken(null);
        setCaptchaResetSignal((prev) => prev + 1);
      }
    }
  };

  return (
    <section id="contact" className="ie-section bg-[#F5F7FA] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <p className="ie-kicker mb-2">{copy.Technical_Enquiries_nbspnbsp_Site_Testing}</p>
          <h2 className="ie-heading-section text-[#0F2A56]">{copy.Contact} {SITE_CONFIG.companyName}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#334155] leading-relaxed">{copy.Discuss_your_electrical_testing_transformer}</p>
        </div>

        {/* Main Two-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Corporate Address & Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            {/* Office Address & Direct Channels Card */}
            <div className="ie-card p-6 space-y-5">
              <div>
                <p className="text-xs font-mono-tabular font-semibold text-[#B44B10] mb-1">{copy.REGISTERED_amp_OPERATIONS_OFFICE}</p>
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A56]">
                  {SITE_CONFIG.contact.company}
                </h3>
              </div>

              {/* Office Address */}
              <div className="flex items-start gap-3 pt-4 border-t border-[#E2E8F0]">
                <div className="w-9 h-9 rounded-lg bg-[#EFF4FA] border border-[#CBD5E1] text-[#0F2A56] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-semibold text-[#526075] uppercase tracking-wider">{copy.Office_Address}</h4>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0F2A56] hover:text-[#B44B10] transition-colors cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span className="text-emerald-700">{copy.Copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{copy.Copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <address className="not-italic text-sm text-[#334155] leading-relaxed mt-1">
                    {SITE_CONFIG.contact.addressLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3 pt-4 border-t border-[#E2E8F0]">
                <div className="w-9 h-9 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-[#B44B10] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#526075] uppercase tracking-wider">{copy.Phone}</h4>
                  <a
                    href={`tel:${SITE_CONFIG.contact.phonePrimary.replace(/\s+/g, '')}`}
                    className="block text-sm font-semibold text-[#0F2A56] hover:text-[#B44B10] transition-colors mt-0.5 font-mono-tabular"
                  >
                    {SITE_CONFIG.contact.phonePrimary}
                  </a>
                  {SITE_CONFIG.contact.phoneSecondary && (
                    <p className="text-xs text-[#526075] mt-0.5 font-mono-tabular">{copy.Alt} {SITE_CONFIG.contact.phoneSecondary}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3 pt-4 border-t border-[#E2E8F0]">
                <div className="w-9 h-9 rounded-lg bg-[#EFF4FA] border border-[#CBD5E1] text-[#0F2A56] flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-semibold text-[#526075] uppercase tracking-wider mb-1">{copy.Email}</h4>
                  <div className="space-y-1">
                    <a
                      href={`mailto:${SITE_CONFIG.contact.emailPrimary}`}
                      className="block text-sm font-semibold text-[#0F2A56] hover:text-[#B44B10] transition-colors break-all"
                    >
                      {SITE_CONFIG.contact.emailPrimary}
                    </a>
                    {SITE_CONFIG.contact.emailSecondary && (
                      <a
                        href={`mailto:${SITE_CONFIG.contact.emailSecondary}`}
                        className="block text-xs sm:text-sm text-[#334155] hover:text-[#0F2A56] transition-colors break-all"
                      >
                        {SITE_CONFIG.contact.emailSecondary}
                      </a>
                    )}
                    {SITE_CONFIG.contact.emailHr && (
                      <a
                        href={`mailto:${SITE_CONFIG.contact.emailHr}`}
                        className="block text-xs sm:text-sm text-[#334155] hover:text-[#0F2A56] transition-colors break-all"
                      >
                        {SITE_CONFIG.contact.emailHr}
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* WhatsApp & LinkedIn */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E2E8F0]">
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-[#F5F7FA] hover:bg-[#FFF7ED] border border-[#E2E8F0] hover:border-[#F7931E]/60 transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#B44B10] shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-[#526075]">{copy.WhatsApp}</span>
                    <span className="block text-xs font-semibold text-[#0F2A56] truncate font-mono-tabular">
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.contact.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={copy.Isolative_Electricals_Private_Limited_LinkedIn}
                  className="flex items-center gap-2.5 p-3 rounded-lg bg-[#F5F7FA] hover:bg-[#EFF4FA] border border-[#E2E8F0] hover:border-[#0F2A56]/40 transition-colors cursor-pointer"
                >
                  <Linkedin className="w-4 h-4 text-[#0F2A56] shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-[#526075]">{copy.LinkedIn}</span>
                    <span className="block text-xs font-semibold text-[#0F2A56] truncate">{copy.Company_Profile}</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Technical Enquiry Form */}
          <div className="lg:col-span-7 ie-card p-6 sm:p-7">
            <div className="mb-5 pb-4 border-b border-[#E2E8F0]">
              <p className="text-xs font-mono-tabular font-semibold text-[#B44B10] mb-1">{copy.REQUEST_FOR_QUOTATION_TECHNICAL_CONSULTATION}</p>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F2A56]">{copy.Submit_a_Service_Enquiry}</h3>
              <p className="text-xs sm:text-sm text-[#334155] mt-1">{copy.Complete_the_form_below_and}</p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0] text-center space-y-3.5">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-base sm:text-lg font-bold text-[#0F2A56]">{copy.Enquiry_Received_Successfully}</h4>
                <p className="text-sm text-[#334155] max-w-md mx-auto leading-relaxed">{copy.Thank_you} <strong>{name}</strong>
                  {company ? ` (${company})` : ''}{copy.We_have_logged_your_enquiry}{' '}
                  <strong className="text-[#0F2A56]">{serviceRequired}</strong> {copy.and_will_get_in_touch} <strong>{email}</strong> / <strong>{phone}</strong>.
                </p>
                {submissionResult && (
                  <div className="max-w-md mx-auto bg-white border border-[#E2E8F0] rounded-lg px-4 py-2.5 text-xs text-[#334155] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#526075]">{copy.Enquiry_Reference_ID}</span>
                      <span className="font-mono font-bold text-[#0F2A56]">
                        {submissionResult.enquiryId}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#526075]">{copy.Recorded_At}</span>
                      <span className="font-medium text-[#0F2A56]">
                        {submissionResult.submittedAtDisplay}
                      </span>
                    </div>
                  </div>
                )}
                <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmissionResult(null);
                      setMessage('');
                    }}
                    className="px-5 py-2.5 text-xs sm:text-sm ie-btn-primary cursor-pointer"
                  >{copy.Submit_Another_Enquiry}</button>
                </div>
              </div>
            ) : (
              <form aria-busy={isSubmitting} ref={formRef} onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold text-[#0F2A56] mb-1"
                    >{copy.Name}</label>
                    <input
                      id="enquiry-name" maxLength={120}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={copy.Your_Full_Name}
                      className="ie-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-company"
                      className="block text-xs font-semibold text-[#0F2A56] mb-1"
                    >{copy.Company}</label>
                    <input
                      id="enquiry-company" maxLength={150}
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={copy.Organization_Utility_EPC_Name}
                      className="ie-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold text-[#0F2A56] mb-1"
                    >{copy.Email_}</label>
                    <input
                      id="enquiry-email" maxLength={160}
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={copy.youcompanycom}
                      className="ie-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-semibold text-[#0F2A56] mb-1"
                    >{copy.Phone_}</label>
                    <input
                      id="enquiry-phone" maxLength={30}
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={copy.text_91_XXXXX_XXXXX}
                      className="ie-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-semibold text-[#0F2A56] mb-1"
                  >{copy.Service_Required}</label>
                  <select
                    id="enquiry-service"
                    required value={serviceRequired}
                    onChange={(e) => setServiceRequired(e.target.value)}
                    className="ie-input"
                  >
                    <option value="" disabled>{copy.Select_a_service}</option>
                    {catalogMatch && !SERVICES_LIST.some(item=>item.title===catalogMatch) &&
                      <option value={catalogMatch}>{catalogMatch}</option>}
                    {SERVICES_LIST.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value={multipleServices}>{copy.Multiple_Complete_Substation_Testing_amp}</option>
                    <option value={otherService}>{copy.Other_Electrical_Engineering_Requirement}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-semibold text-[#0F2A56] mb-1"
                  >{copy.Message}</label>
                  <textarea
                    id="enquiry-message" maxLength={3000}
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.Specify_equipment_type_eg_Power}
                    className="ie-input"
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
                    className={`flex items-start gap-2.5 text-xs sm:text-sm font-medium px-3.5 py-2.5 rounded-lg border ${
                      isDuplicateWarning
                        ? 'text-amber-800 bg-amber-50 border-amber-200'
                        : 'text-red-700 bg-red-50 border-red-200'
                    }`}
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="pt-1 relative z-10 space-y-2.5">
                  <p className="text-xs text-[#334155]">{copy.We_use_these_details_to} <a href="/privacy-policy" target="_blank" rel="noopener" className="underline text-[#0F2A56]">{copy.Privacy_policy}</a></p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm ie-btn-primary disabled:opacity-65 disabled:cursor-not-allowed shadow-xs whitespace-nowrap shrink-0 cursor-pointer touch-manipulation select-none"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{copy.Submitting_enquiry}</span>
                      </>
                    ) : (
                      <>
                        <span>{copy.SUBMIT_ENQUIRY}</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                </div>
              </form>
            )}
          </div>
        </div>

        {/* Our Office Location — Corporate Gallery & Address */}
        <div className="mt-10 ie-card p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-6 border-b border-[#E2E8F0]">
            <div>
              <p className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#B44B10] mb-1">{copy.Registered_amp_Operations_Office_nbspnbsp}</p>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F2A56] tracking-tight">{copy.Our_Office_Location}</h3>
            </div>
            <p className="text-xs sm:text-sm text-[#526075] max-w-md">{copy.Isolative_Electricals_Private_Limited_mdash}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[9fr_16fr] gap-6 items-stretch">
            {/* Main Office Building Exterior Photograph (Left on Desktop) */}
            <figure className="h-full flex flex-col rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F5F7FA] shadow-xs">
              <div className="bg-[#F5F7FA] overflow-hidden">
                <img
                  src={ContactSectionPhoto0}
                  alt={copy.Isolative_Electricals_Private_Limited_complete}
                  width={1086}
                  height={1448}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
              <figcaption className="mt-auto px-4 py-3 bg-white border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                <div>
                  <span className="block text-xs sm:text-sm font-semibold text-[#0F2A56]">{copy.Office_Building_Exterior}</span>
                  <span className="block text-xs text-[#526075]">{copy.Taj_Nandanvan_Society_Shivajinagar_Road}</span>
                </div>
                <span className="text-[11px] font-mono-tabular font-semibold uppercase tracking-wider text-[#0F2A56] bg-[#EFF4FA] border border-[#CBD5E1] px-2.5 py-0.5 rounded-md shrink-0">{copy.Head_Office}</span>
              </figcaption>
            </figure>

            {/* Secondary Signboard & Entrance Photograph (Right on Desktop) */}
            <figure className="h-full flex flex-col rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F5F7FA] shadow-xs">
              <div className="bg-[#F5F7FA] overflow-hidden">
                <img
                  src={ContactSectionPhoto1}
                  alt={copy.Isolative_Electricals_Private_Limited_company}
                  width={1504}
                  height={1128}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
              <figcaption className="mt-auto px-4 py-3 bg-white border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                <div>
                  <span className="block text-xs sm:text-sm font-semibold text-[#0F2A56]">{copy.Company_Name_Board_amp_Entrance}</span>
                  <span className="block text-xs text-[#526075]">{copy.Office_No_1_mdash_Reception}</span>
                </div>
                <span className="text-[11px] font-mono-tabular font-semibold uppercase tracking-wider text-[#B44B10] bg-[#FFF7ED] border border-[#FED7AA] px-2.5 py-0.5 rounded-md shrink-0">{copy.Entrance}</span>
              </figcaption>
            </figure>
          </div>

          {/* Complete Address & Google Maps Action Card */}
          <div className="mt-6 ie-dark-banner rounded-xl border border-[#1C3D75] p-5 sm:p-6 shadow-xs">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#F7931E]">{copy.Our_Office_Location}</span>
                <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#F7931E]" />
                </div>
              </div>

              <address className="not-italic text-sm text-slate-200 leading-relaxed space-y-0.5">
                {SITE_CONFIG.contact.addressLines.map((line,i) => <span className="block" key={i}>{line}</span>)}
              </address>
            </div>

            <div className="pt-4 mt-4 border-t border-white/15">
              <a
                href={SITE_CONFIG.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm ie-btn-primary shadow-xs whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{copy.View_on_Google_Maps}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-90 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
