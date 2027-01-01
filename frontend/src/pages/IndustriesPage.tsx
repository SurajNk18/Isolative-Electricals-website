import { useSite } from '../data/site';
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Zap,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  Building,
  PhoneCall,
  SlidersHorizontal,
  Layers,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { IndustryItem } from '../data/companyData';





export const IndustriesPage: React.FC = () => {
  const { INDUSTRIES_LIST, SITE_CONFIG, PAGE_TEXT: { IndustriesPage: copy }, PAGE_IMAGES: { industriesHeroPanoramic } } = useSite();
  const navigate = useNavigate();
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});


  const handleEnquireIndustry = (industryName: string) => {
    navigate(`/contact?industry=${encodeURIComponent(industryName)}`);
  };

  const filteredIndustries =
    selectedIndustry === 'all'
      ? INDUSTRIES_LIST
      : INDUSTRIES_LIST.filter((item) => item.id === selectedIndustry);

  return (
    <div className="bg-[#F5F7FA]">
      {/* 1. Page Header with Breadcrumbs and Corporate Branding & Panoramic Multi-Industry Background */}
      <PageHeader
        title={copy.Industries_We_Serve}
        subtitle={copy.Explore_testing_and_commissioning_work}
        breadcrumbCurrent={copy.Industries}
        kicker={copy.Isolative_Electricals_Private_Limited}
        backgroundImage={industriesHeroPanoramic}
        backgroundOverlayOpacity={0.18}
      />

      {/* 2. Executive Corporate Introduction Banner */}
      <section className="ie-section bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F2A56]">
              <ShieldCheck className="w-4 h-4 text-[#B44B10]" />
              <span>{copy.MultiSector_Technical_Expertise}</span>
            </div>

            <h2 className="ie-heading-section text-[#0F2A56]">{copy.Specialized_HighVoltage_Testing_Commissioning_for}</h2>

            <p className="text-sm sm:text-base text-[#334155] leading-relaxed text-justify sm:text-center">{copy.Isolative_Electricals_Pvt_Ltd_provides}</p>

            {/* Quiet Metric Separators */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#526075]">
              <span className="flex items-center gap-1.5 text-[#0F2A56]">
                <CheckCircle2 className="w-4 h-4 text-[#B44B10]" />{copy.Up_to_400_kV_Class}</span>
              <span aria-hidden="true" className="text-[#CBD5E1] hidden sm:inline">
                ·
              </span>
              <span className="flex items-center gap-1.5 text-[#0F2A56]">
                <FileCheck className="w-4 h-4 text-[#B44B10]" />{copy.CEIG_CEA_Statutory_Compliance}</span>
              <span aria-hidden="true" className="text-[#CBD5E1] hidden sm:inline">
                ·
              </span>
              <span className="flex items-center gap-1.5 text-[#0F2A56]">
                <Building className="w-4 h-4 text-[#B44B10]" />{copy.OEMCalibrated_Precision_Test_Sets}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Industry Navigation & Filter Bar */}
      <section className="sticky top-[61px] sm:top-[69px] z-30 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] py-3 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#526075] shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-[#0F2A56]" />
            <span className="uppercase tracking-wider">{copy.Filter_Sector}</span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
            <button
              type="button"
              onClick={() => setSelectedIndustry('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedIndustry === 'all'
                  ? 'bg-[#0F2A56] text-white shadow-2xs font-semibold'
                  : 'bg-[#F5F7FA] text-[#334155] hover:text-[#0F2A56] hover:bg-[#EFF4FA]'
              }`}
            >{copy.All_Sectors}</button>
            {INDUSTRIES_LIST.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedIndustry(ind.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedIndustry === ind.id
                    ? 'bg-[#0F2A56] text-white shadow-2xs font-semibold'
                    : 'bg-[#F5F7FA] text-[#334155] hover:text-[#0F2A56] hover:bg-[#EFF4FA]'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Professional Industry Cards */}
      <section className="ie-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredIndustries.map((industry: IndustryItem, index: number) => {
            const hasFailed = failedImages[industry.id];
            const imageSrc = industry.image;

            return (
              <article
                key={industry.id}
                className="group ie-card hover:border-[#F7931E]/60 hover:shadow-md transition-all duration-150 flex flex-col overflow-hidden h-full"
              >
                {/* 16:9 Image Display Prominently at Top of Card */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#0F2A56] border-b border-[#E2E8F0]">
                  {!hasFailed ? (
                    <img
                      src={imageSrc}
                      alt={industry.imageAlt || `${industry.name} - Isolative Electricals testing and commissioning`}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [industry.id]: true }))
                      }
                      className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center ie-dark-banner text-white">
                      <Zap className="w-7 h-7 text-[#F7931E] mb-2" />
                      <span className="text-base font-semibold">{industry.name}</span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
                  <div className="absolute inset-0 bg-[#0F2A56]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />

                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold font-mono text-white bg-[#0F2A56]/90 backdrop-blur-md rounded-md border border-white/20 shadow-xs">
                      <span className="text-[#F7931E]">{industry.number || `0${index + 1}`}</span>
                      <span className="text-white/40">|</span>
                      <span className="text-slate-100 truncate max-w-[150px]">{industry.voltageLevels.split('&')[0].trim()}</span>
                    </span>
                  </div>

                  <div className="absolute bottom-2.5 right-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-[#F7931E] bg-[#0F2A56]/90 backdrop-blur-xs border border-[#F7931E]/35 shadow-xs">
                      <Layers className="w-3.5 h-3.5 text-[#F7931E]" />
                      <span>{copy.SECTOR_FOCUS}</span>
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-white">
                  <div className="space-y-2.5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#B44B10]">{copy.SECTOR_FOCUS}</span>
                        <span className="text-[#CBD5E1]">·</span>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0F2A56] truncate max-w-[200px]">
                          {industry.tagline}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#0F2A56] transition-colors leading-snug">
                        {industry.name}
                      </h3>
                    </div>

                    <p className="text-sm text-[#334155] leading-relaxed text-justify sm:text-left">
                      {industry.description}
                    </p>

                    <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#526075] font-mono">
                      <span className="font-semibold text-[#0F2A56]">{copy.Voltage_Range}</span>
                      <span className="text-[#0F2A56] font-semibold">{industry.voltageLevels}</span>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <p className="text-[11px] font-semibold text-[#0F2A56] uppercase tracking-wider">{copy.Key_Equipment_Tested}</p>
                      <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-[#526075]">
                        {industry.equipmentTested.map((eq, i) => (
                          <span key={i} className="inline-flex items-center">
                            <span className="text-[#334155] font-medium">{eq}</span>
                            {i < industry.equipmentTested.length - 1 && (
                              <span className="ml-2 text-[#CBD5E1]" aria-hidden="true">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Button */}
                  <div className="pt-3 border-t border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={() => handleEnquireIndustry(industry.name)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs ie-btn-primary cursor-pointer group/btn"
                    >
                      <span>{copy.Request_Quotation_for} {industry.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Comprehensive Cross-Sector Callout Section */}
      <section className="ie-cta-band bg-white border-t border-[#E2E8F0] py-12 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B44B10] uppercase tracking-wider">
                <Zap className="w-4 h-4 text-[#B44B10]" />
                <span>{copy.Statutory_Testing_Commissioning_Experts}</span>
              </div>
              <h2 className="ie-heading-section text-[#0F2A56] leading-tight">{copy.Planning_an_Electrical_Testing_or}</h2>
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-2xl">{copy.Our_certified_testing_engineers_bring}</p>

              <div className="pt-1 flex flex-wrap gap-4 text-xs sm:text-sm text-[#334155]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F2A56]" />
                  <span>{copy.Prompt_OnSite_Mobilization_Across_India}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F2A56]" />
                  <span>{copy.CEIG_Inspection_Assistance_amp_NABL}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm ie-btn-primary shadow-xs"
              >
                <span>{copy.Request_Technical_Proposal}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm ie-btn-secondary"
              >
                <span>{copy.Explore_Testing_Services}</span>
              </Link>
              <a
                href={`tel:${SITE_CONFIG.contact.phonePrimary.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-[#334155] hover:text-[#0F2A56] transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#B44B10]" />
                <span>{copy.Immediate_Inquiry} {SITE_CONFIG.contact.phonePrimary}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
