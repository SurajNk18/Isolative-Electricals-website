import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { ServicesSection } from '../components/ServicesSection';
import servicesHeroSubstation from '../assets/images/services_substation_golden_hour_1792661506935.jpg';

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Our Services | Isolative Electricals Private Limited';
  }, []);

  const handleRequestQuote = (serviceName?: string) => {
    if (serviceName) {
      navigate(`/contact?service=${encodeURIComponent(serviceName)}`);
    } else {
      navigate('/contact');
    }
  };

  const scrollToSubSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Dedicated Page Header with Breadcrumbs & Golden Hour Substation Background */}
      <PageHeader
        title="Our Electrical Testing Services"
        subtitle="Certified high-voltage electrical testing, pre-commissioning, protection coordination, and non-destructive diagnostic solutions for transformers, switchgear, and power networks."
        breadcrumbCurrent="Our Services"
        kicker="Comprehensive Engineering Capabilities"
        backgroundImage={servicesHeroSubstation}
        backgroundOverlayOpacity={0.25}
      />

      {/* Sub-Navigation Quick Anchor Bar */}
      <nav
        aria-label="Services Sub-navigation"
        className="sticky top-[61px] sm:top-[69px] z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 py-2.5 px-4 shadow-2xs"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-4 text-xs font-semibold scrollbar-none">
          <span className="text-slate-400 uppercase tracking-wider whitespace-nowrap shrink-0 hidden md:inline">
            Quick Jump:
          </span>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => scrollToSubSection('services')}
              className="px-3 py-1.5 rounded-md text-slate-700 hover:text-[#EA5B25] hover:bg-orange-50/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              All Testing Services
            </button>
            <button
              type="button"
              onClick={() => scrollToSubSection('custom-scope-section')}
              className="px-3 py-1.5 rounded-md text-slate-700 hover:text-[#EA5B25] hover:bg-orange-50/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Custom Scope &amp; Consultation
            </button>
          </div>
          <button
            type="button"
            onClick={() => handleRequestQuote()}
            className="px-3.5 py-1.5 rounded-md bg-[#EA5B25] hover:bg-[#d44d1b] text-white transition-colors whitespace-nowrap shrink-0 ml-auto cursor-pointer"
          >
            Request Quotation
          </button>
        </div>
      </nav>

      {/* 1. All 13 Core Electrical Testing & Commissioning Services */}
      <ServicesSection
        onSelectServiceQuote={(serviceName) => handleRequestQuote(serviceName)}
      />

      {/* Bottom Service Consultation CTA */}
      <section
        id="custom-scope-section"
        className="bg-gradient-to-r from-[#0B1528] to-[#16294C] text-white py-16 px-4"
      >
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs font-semibold text-[#EB962A] tracking-wider uppercase">
            Custom Test Protocols &amp; Turnkey Commissioning
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Do You Have a Specific Testing Specification or Custom Scope?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Our engineers can execute tailor-made testing procedures compliant with your project&apos;s
            consultant specifications, grid interconnection requirements, or utility guidelines.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleRequestQuote()}
              className="px-6 py-3 text-sm font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              Discuss Scope With Our Engineers
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
