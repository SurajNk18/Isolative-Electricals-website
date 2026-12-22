import { useSite } from '../data/site';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { ServicesSection } from '../components/ServicesSection';


export const ServicesPage: React.FC = () => {
  const { PAGE_TEXT: { ServicesPage: copy }, PAGE_IMAGES: { servicesHeroSubstation } } = useSite();
  const navigate = useNavigate();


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
        title={copy.Our_Electrical_Testing_Services}
        subtitle={copy.Find_transformer_switchgear_protection_relay}
        breadcrumbCurrent={copy.Our_Services}
        kicker={copy.Comprehensive_Engineering_Capabilities}
        backgroundImage={servicesHeroSubstation}
        backgroundOverlayOpacity={0.25}
      />

      {/* Sub-Navigation Quick Anchor Bar */}
      <nav
        aria-label={copy.Services_Subnavigation}
        className="sticky top-[61px] sm:top-[69px] z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 py-2.5 px-4 shadow-2xs"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-4 text-xs font-semibold scrollbar-none">
          <span className="text-slate-600 uppercase tracking-wider whitespace-nowrap shrink-0 hidden md:inline">{copy.Quick_Jump}</span>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => scrollToSubSection('services')}
              className="px-3 py-1.5 rounded-md text-slate-700 hover:text-[#EA5B25] hover:bg-orange-50/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >{copy.All_Testing_Services}</button>
            <button
              type="button"
              onClick={() => scrollToSubSection('custom-scope-section')}
              className="px-3 py-1.5 rounded-md text-slate-700 hover:text-[#EA5B25] hover:bg-orange-50/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >{copy.Custom_Scope_amp_Consultation}</button>
          </div>
          <button
            type="button"
            onClick={() => handleRequestQuote()}
            className="px-3.5 py-1.5 rounded-md bg-[#C2410C] hover:bg-[#9A3412] text-white transition-colors whitespace-nowrap shrink-0 ml-auto cursor-pointer"
          >{copy.Request_Quotation}</button>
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
          <p className="text-xs font-semibold text-[#EB962A] tracking-wider uppercase">{copy.Custom_Test_Protocols_amp_Turnkey}</p>
          <h2 className="text-2xl sm:text-3xl font-bold">{copy.Do_You_Have_a_Specific}</h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">{copy.Our_engineers_can_execute_tailormade}</p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleRequestQuote()}
              className="px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors cursor-pointer shadow-xs"
            >{copy.Discuss_Scope_With_Our_Engineers}</button>
          </div>
        </div>
      </section>
    </div>
  );
};
