import { useSite } from '../data/site';
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Linkedin, MessageSquare } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { SITE_CONFIG, QUICK_LINKS, PAGE_TEXT: { Footer: copy } } = useSite();

  return (
    <footer className="bg-[#0F2A56] text-white border-t border-[#1C3D75]">
      {/* Top Brand Accent Line */}
      <div className="ie-accent-strip" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Column 1: Company Logo, Tagline & Socials */}
          <div className="lg:col-span-5 space-y-2.5">
            <Link
              to="/"
              className="inline-block bg-white px-3 py-1.5 rounded-lg shadow-xs focus-visible:outline-2 focus-visible:outline-[#F7931E]"
            >
              <BrandLogo className="h-8 sm:h-9" />
            </Link>

            <p className="text-xs sm:text-sm font-semibold text-[#F7931E]">
              {SITE_CONFIG.tagline}
            </p>

            <p className="text-xs sm:text-sm text-slate-200 leading-snug max-w-md">
              {copy.Electrical_engineering_company_specializing_in}
            </p>

            {/* Social Links: LinkedIn & WhatsApp */}
            <div className="pt-1 flex flex-wrap items-center gap-2">
              <a
                href={SITE_CONFIG.contact.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#F7931E] text-white hover:text-[#0F2A56] border border-white/15 text-xs font-semibold transition-colors duration-150"
                aria-label={copy.Isolative_Electricals_on_LinkedIn}
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>{copy.LinkedIn}</span>
              </a>

              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#F7931E] text-white hover:text-[#0F2A56] border border-white/15 text-xs font-semibold transition-colors duration-150"
                aria-label={copy.Connect_on_WhatsApp}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{copy.WhatsApp}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (compact 2-column grid) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
              {copy.Quick_Links}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-xs sm:text-[13px] text-slate-200 hover:text-[#F7931E] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="lg:col-span-4 space-y-2.5">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
              {copy.Contact}
            </h3>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F7931E] shrink-0 mt-0.5" />
              <address className="not-italic text-xs text-slate-100 leading-snug">
                {SITE_CONFIG.contact.addressLines.join(' ')}
              </address>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#F7931E] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.emailPrimary}`}
                  className="text-xs text-slate-100 hover:text-[#F7931E] transition-colors break-all"
                >
                  {SITE_CONFIG.contact.emailPrimary}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#F7931E] shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phonePrimary.replace(/\s+/g, '')}`}
                  className="text-xs text-slate-100 hover:text-[#F7931E] transition-colors font-mono tabular-nums"
                >
                  {SITE_CONFIG.contact.phonePrimary}
                </a>
              </div>
            </div>

            <div className="pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-4 py-2 text-xs ie-btn-primary shadow-xs"
              >
                {copy.Send_Us_an_Enquiry}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-200">
          <p>© {new Date().getFullYear()} {copy.Isolative_Electricals_Private_Limited_All}</p>
          <div className="flex flex-wrap items-center gap-4 text-slate-200">
            <span>{copy.Professional_nbspnbsp_Reliable_nbspnbsp_Technical}</span>
            <Link to="/privacy-policy" className="underline hover:text-[#F7931E] transition-colors">{copy.Privacy_policy}</Link>
            <Link
              to="/admin"
              className="text-slate-200 hover:text-[#F7931E] transition-colors border-l border-white/20 pl-4"
            >
              {copy.Admin_Portal}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
