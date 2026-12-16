import React, { useEffect, useState } from 'react';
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
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { INDUSTRIES_LIST, IndustryItem } from '../data/companyData';

import powerGenImg from '../assets/images/thermal_power_plant_1792395479982.jpg';
import transmissionImg from '../assets/images/transmission_grid_india_1792395685133.jpg';
import solarImg from '../assets/images/solar_power_india_1792395900664.jpg';
import sugarImg from '../assets/images/sugar_cogen_india_1792396152964.jpg';
import manufacturingImg from '../assets/images/industry_manufacturing_1792227958610.jpg';
import pharmaImg from '../assets/images/chemical_process_india_1792396603576.jpg';
import infrastructureImg from '../assets/images/lift_irrigation_infrastructure_1792562527322.jpg';
import epcContractorsImg from '../assets/images/epc_contractors_substation_1792562508627.jpg';
import industriesHeroPanoramic from '../assets/images/industries_hero_panoramic.jpg';

const INDUSTRY_IMAGE_MAP: Record<string, string> = {
  'power-generation': powerGenImg,
  'transmission-distribution': transmissionImg,
  'renewable-energy-solar': solarImg,
  'sugar-cogeneration': sugarImg,
  'manufacturing-heavy-industries': manufacturingImg,
  'chemical-pharma-process': pharmaImg,
  'infrastructure-commercial': infrastructureImg,
  'epc-electrical-contractors': epcContractorsImg,
};

export const IndustriesPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    document.title = 'Industries We Serve | Isolative Electricals Private Limited';
    window.scrollTo(0, 0);
  }, []);

  const handleEnquireIndustry = (industryName: string) => {
    navigate(`/contact?industry=${encodeURIComponent(industryName)}`);
  };

  const filteredIndustries =
    selectedIndustry === 'all'
      ? INDUSTRIES_LIST
      : INDUSTRIES_LIST.filter((item) => item.id === selectedIndustry);

  return (
    <div className="bg-[#F8FAFC]">
      {/* 1. Page Header with Breadcrumbs and Corporate Branding & Panoramic Multi-Industry Background */}
      <PageHeader
        title="Industries We Serve"
        subtitle="Delivering Reliable Electrical Testing and Commissioning Solutions Across Diverse Industries."
        breadcrumbCurrent="Industries"
        kicker="Isolative Electricals Private Limited"
        backgroundImage={industriesHeroPanoramic}
        backgroundOverlayOpacity={0.18}
      />

      {/* 2. Executive Corporate Introduction Banner */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              <ShieldCheck className="w-4 h-4 text-[#EA5B25]" />
              <span>Multi-Sector Technical Expertise</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight">
              Specialized High-Voltage Testing & Commissioning for Critical Power Systems
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-justify sm:text-center">
              Isolative Electricals Pvt. Ltd. provides electrical testing, commissioning,
              inspection, and maintenance support for a wide range of industrial and infrastructure
              projects. Our work spans power generation, transmission and distribution, renewable
              energy, manufacturing, process industries, and commercial infrastructure. We focus
              on electrical system reliability, operational safety, and dependable project
              execution.
            </p>

            {/* Quiet Metric Separators (Zero Pill Discipline) */}
            <div className="pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-500">
              <span className="flex items-center gap-1.5 text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                Up to 400 kV Class Capability
              </span>
              <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                ·
              </span>
              <span className="flex items-center gap-1.5 text-slate-700">
                <FileCheck className="w-4 h-4 text-[#0D9488]" />
                CEIG & CEA Statutory Compliance
              </span>
              <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                ·
              </span>
              <span className="flex items-center gap-1.5 text-slate-700">
                <Building className="w-4 h-4 text-[#0D9488]" />
                OEM-Calibrated Precision Test Sets
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Industry Navigation & Filter Bar */}
      <section className="sticky top-[61px] sm:top-[69px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 overflow-x-auto scrollbar-none">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-[#0D9488]" />
            <span className="uppercase tracking-wider">Filter Sector:</span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
            <button
              type="button"
              onClick={() => setSelectedIndustry('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedIndustry === 'all'
                  ? 'bg-[#234075] text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              All Sectors
            </button>
            {INDUSTRIES_LIST.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedIndustry(ind.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedIndustry === ind.id
                    ? 'bg-[#234075] text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Professional Industry Cards */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Responsive 2-Column Grid: exactly 2 cards per row on desktop and tablet (4 rows total), 1 card on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredIndustries.map((industry: IndustryItem, index: number) => {
            const hasFailed = failedImages[industry.id];
            const imageSrc = INDUSTRY_IMAGE_MAP[industry.id] || industry.image;

            return (
              <article
                key={industry.id}
                className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#0D9488]/50 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden h-full"
              >
                {/* 16:9 Image Display Prominently at Top of Card */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-slate-100">
                  {!hasFailed ? (
                    <img
                      src={imageSrc}
                      alt={industry.imageAlt || `${industry.name} - Isolative Electricals testing and commissioning`}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [industry.id]: true }))
                      }
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B1528] to-[#234075] text-white">
                      <Zap className="w-8 h-8 text-[#0D9488] mb-2" />
                      <span className="text-base font-semibold">{industry.name}</span>
                    </div>
                  )}

                  {/* Gradient Scrim for subtle contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />

                  {/* Subtle navy-blue overlay on hover keeping photo clearly visible */}
                  <div className="absolute inset-0 bg-[#0B1528]/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Number & Voltage Scope Tag on Image Corner (White text on image background) */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold font-mono text-white bg-[#0B1528]/85 backdrop-blur-md rounded-md border border-white/20 shadow-xs">
                      <span className="text-[#0D9488]">{industry.number || `0${index + 1}`}</span>
                      <span className="text-white/40">|</span>
                      <span className="text-slate-100 truncate max-w-[150px]">{industry.voltageLevels.split('&')[0].trim()}</span>
                    </span>
                  </div>

                  {/* Orange/Yellow SECTOR FOCUS Tag on Image */}
                  <div className="absolute bottom-2.5 right-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-[#EB962A] bg-[#0B1528]/85 backdrop-blur-xs border border-[#EB962A]/30 shadow-xs">
                      <Layers className="w-3.5 h-3.5 text-[#EB962A]" />
                      <span>SECTOR FOCUS</span>
                    </span>
                  </div>
                </div>

                {/* Card Body - White description area with navy-blue heading */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5 bg-white">
                  <div className="space-y-3">
                    {/* Header: Orange/Yellow Sector Focus & Subtitle */}
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#EB962A]">
                          SECTOR FOCUS
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0D9488] truncate max-w-[200px]">
                          {industry.tagline}
                        </span>
                      </div>
                      {/* Navy-Blue Heading */}
                      <h3 className="text-xl font-bold tracking-tight text-[#234075] hover:text-[#16294C] transition-colors leading-snug">
                        {industry.name}
                      </h3>
                    </div>

                    {/* Exact Description in White Description Area */}
                    <p className="text-sm text-slate-700 leading-relaxed text-justify sm:text-left">
                      {industry.description}
                    </p>

                    {/* Voltage Scope Row */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono">
                      <span className="font-semibold text-slate-700">Voltage Range:</span>
                      <span className="text-[#234075] font-semibold">{industry.voltageLevels}</span>
                    </div>

                    {/* Equipment Tested */}
                    <div className="space-y-1.5 pt-1">
                      <p className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                        Key Equipment Tested:
                      </p>
                      <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-slate-500">
                        {industry.equipmentTested.map((eq, i) => (
                          <span key={i} className="inline-flex items-center">
                            <span className="text-slate-700 font-medium">{eq}</span>
                            {i < industry.equipmentTested.length - 1 && (
                              <span className="ml-2 text-slate-300" aria-hidden="true">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Link & Button */}
                  <div className="pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleEnquireIndustry(industry.name)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#234075] hover:bg-[#1a3159] active:bg-[#12223f] transition-colors cursor-pointer group/btn focus-visible:outline-2 focus-visible:outline-[#EA5B25]"
                    >
                      <span>Request Quotation for {industry.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform text-[#EB962A]" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Comprehensive Cross-Sector Callout Section */}
      <section className="bg-gradient-to-br from-[#0B1528] via-[#10203D] to-[#0B1528] text-white py-16 sm:py-20 relative overflow-hidden border-t border-slate-800">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(234, 91, 37, 0.4) 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488] uppercase tracking-wider">
                <Zap className="w-4 h-4 text-[#EA5B25]" />
                <span>Statutory Testing & Commissioning Experts</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                Planning an Electrical Testing or Commissioning Project in Your Industry?
              </h2>
              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                Our certified testing engineers bring calibrated Omicron, Megger, Scope, and Metravi
                test systems directly to your site. From planned shutdowns to greenfield
                substation commissioning, we guarantee comprehensive test reporting and compliance.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                  <span>Prompt On-Site Mobilization Across India</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                  <span>CEIG Inspection Assistance &amp; NABL Standards</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg transition-colors shadow-xs"
              >
                <span>Request Technical Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors"
              >
                <span>Explore Testing Services</span>
              </Link>
              <a
                href="tel:+919860688626"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#EB962A]" />
                <span>Immediate Inquiry: +91 98606 88626</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
