import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Linkedin, MessageSquare } from 'lucide-react';
import { SITE_CONFIG } from '../data/companyData';
import { BrandLogo } from './BrandLogo';

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Our Services', path: '/services' },
  { label: 'Industries We Serve', path: '/industries' },
  { label: 'Our Equipment', path: '/equipment' },
  { label: 'Our Projects', path: '/projects' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact Us', path: '/contact' },
];

const FOOTER_SERVICES = [
  { label: 'Transformer Testing & Diagnostics', serviceName: 'Transformer Testing' },
  { label: 'CT/PT Instrument Transformer Testing', serviceName: 'CT Testing & Analysis' },
  { label: 'Protection & Relay Testing', serviceName: 'Relay Testing' },
  { label: 'Tan Delta & Capacitance (Dissipation)', serviceName: 'Tan Delta Testing' },
  { label: 'SFRA & DFRA Frequency Response', serviceName: 'SFRA / DFRA Testing' },
  { label: 'Substation Testing & Commissioning', serviceName: 'Electrical Testing & Commissioning' },
];

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  const handleServiceClick = (serviceName: string) => {
    navigate(`/contact?service=${encodeURIComponent(serviceName)}`);
  };

  return (
    <footer className="bg-[#0B1528] text-slate-300 border-t border-slate-800">
      {/* Top Brand Accent Line */}
      <div className="h-1 bg-gradient-to-r from-[#EA5B25] via-[#EB962A] to-[#234075]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Company Logo, Tagline & Socials */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block bg-white px-4 py-2.5 rounded-xl shadow-xs focus-visible:outline-2 focus-visible:outline-[#EA5B25]"
            >
              <BrandLogo className="h-11 sm:h-12" />
            </Link>

            <p className="text-sm font-semibold text-[#EB962A]">
              {SITE_CONFIG.tagline}
            </p>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Electrical engineering company specializing in testing, commissioning, diagnostics
              and maintenance of transformers, CTs, PTs, switchgear, and power systems.
            </p>

            {/* Social Links: LinkedIn & WhatsApp */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/isolative-electricals-private-limited/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/7 hover:bg-[#EA5B25] text-xs font-semibold text-white transition-colors duration-150"
                aria-label="Isolative Electricals on LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/7 hover:bg-[#EA5B25] text-xs font-semibold text-white transition-colors duration-150"
                aria-label="Connect on WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Dedicated Page Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 hover:text-[#EB962A] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_SERVICES.map((srv) => (
                <li key={srv.label}>
                  <button
                    type="button"
                    onClick={() => handleServiceClick(srv.serviceName)}
                    className="text-left text-sm text-slate-400 hover:text-[#EB962A] transition-colors duration-150 cursor-pointer"
                  >
                    {srv.label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  to="/services"
                  className="text-xs font-semibold text-[#EA5B25] hover:text-[#EB962A] transition-colors inline-flex items-center gap-1"
                >
                  View All 13 Services &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h3>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#EA5B25] shrink-0 mt-1" />
              <address className="not-italic text-xs sm:text-sm text-slate-300 leading-relaxed">
                {SITE_CONFIG.contact.addressLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#EA5B25] shrink-0" />
              <a
                href={`mailto:${SITE_CONFIG.contact.emailPrimary}`}
                className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors break-all"
              >
                {SITE_CONFIG.contact.emailPrimary}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#EA5B25] shrink-0" />
              <a
                href={`tel:${SITE_CONFIG.contact.phonePrimary.replace(/\s+/g, '')}`}
                className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors font-mono tabular-nums"
              >
                {SITE_CONFIG.contact.phonePrimary}
              </a>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center w-full py-2 px-3 text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors"
              >
                Send Us an Enquiry
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Isolative Electricals Private Limited. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-4 text-slate-300">
            <span>
              Professional &nbsp;·&nbsp; Reliable &nbsp;·&nbsp; Technical &nbsp;·&nbsp; Safety-Focused
            </span>
            <Link to="/privacy-policy" className="underline">Privacy policy</Link>
            <Link
              to="/admin"
              className="text-slate-400 hover:text-[#EB962A] transition-colors border-l border-white/15 pl-4"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
