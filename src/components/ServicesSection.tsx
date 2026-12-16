import React, { useState } from 'react';
import {
  ArrowRight,
  X,
  CheckCircle2,
  PhoneCall,
  SlidersHorizontal,
  Zap,
  Info,
} from 'lucide-react';
import {
  SERVICES_LIST,
  ServiceItem,
  ServiceCategoryKey,
} from '../data/companyData';
import { ServiceElectricalIcon } from './ElectricalIcons';

interface ServicesSectionProps {
  onSelectServiceQuote: (serviceName: string) => void;
}

type CategoryFilter = 'all' | ServiceCategoryKey;

interface FilterTab {
  id: CategoryFilter;
  label: string;
  shortLabel: string;
}

const FILTER_TABS: FilterTab[] = [
  { id: 'all', label: 'All Services', shortLabel: 'All' },
  { id: 'transformer', label: 'Transformer Testing', shortLabel: 'Transformer' },
  { id: 'protection', label: 'CT, PT & Protection Relay Testing', shortLabel: 'CT, PT & Protection' },
  { id: 'switchgear', label: 'Circuit Breaker & Switchgear Testing', shortLabel: 'Switchgear' },
  { id: 'advanced', label: 'Advanced Testing Services', shortLabel: 'Advanced Testing' },
  { id: 'solar', label: 'Solar Power Plant Testing & Commissioning', shortLabel: 'Solar Projects' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceQuote }) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((s) => s.category === activeFilter);

  return (
    <section
      id="services"
      aria-labelledby="services-main-heading"
      className="py-20 lg:py-28 bg-white border-b border-slate-200/80 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D9488]/10 text-[#0D9488] text-xs font-semibold uppercase tracking-wider mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>Field Engineering &amp; Commissioning Capabilities</span>
            </div>
            <h2
              id="services-main-heading"
              className="text-3xl sm:text-4xl font-bold text-[#234075] tracking-tight"
            >
              Our Electrical Testing &amp; Commissioning Services
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Reliable electrical testing, inspection and commissioning services for transformers,
              protection systems, switchgear and solar power projects.
            </p>
            <div className="mt-4 w-20 h-1 bg-gradient-to-r from-[#234075] via-[#0D9488] to-[#EA5B25] rounded-full" />
          </div>

          {/* Service Counter & Quick Summary */}
          <div className="hidden sm:flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 self-start lg:self-auto shrink-0">
            <div className="w-10 h-10 rounded-lg bg-[#234075]/10 text-[#234075] flex items-center justify-center font-bold text-sm">
              {SERVICES_LIST.length}
            </div>
            <div className="text-xs">
              <p className="font-bold text-[#0F172A]">Core Testing Capabilities</p>
              <p className="text-slate-500">Adhering to IEEE, IEC &amp; IS Standards</p>
            </div>
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3 sm:hidden text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Filter by Category:</span>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
            role="tablist"
            aria-label="Filter services by category"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              const count =
                tab.id === 'all'
                  ? SERVICES_LIST.length
                  : SERVICES_LIST.filter((s) => s.category === tab.id).length;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border transition-all duration-150 whitespace-nowrap cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#234075] border-[#234075] text-white shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:text-[#234075] hover:border-[#234075]/40 hover:bg-slate-50'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Grid of Equal-Sized Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#0D9488]/70 shadow-2xs hover:shadow-md p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 h-full"
            >
              <div>
                {/* Card Header: Technical Electrical Icon & Service Index / Category Badge */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#234075]/8 group-hover:bg-[#0D9488] text-[#234075] group-hover:text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                    <ServiceElectricalIcon name={service.iconName} className="w-6 h-6" />
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="font-mono-tabular text-[11px] font-semibold text-slate-400">
                      #{service.number}
                    </span>
                    <span className="mt-1 px-2.5 py-0.5 rounded-full bg-slate-100 group-hover:bg-[#0D9488]/10 text-slate-600 group-hover:text-[#0D9488] text-[10px] font-bold tracking-tight transition-colors">
                      {service.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Service Name */}
                <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#234075] transition-colors duration-150 mb-2.5 leading-snug">
                  {service.title}
                </h3>

                {/* Short, Simple, Easy-to-Understand Description (approx 15-25 words) */}
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {service.shortDescription}
                </p>
              </div>

              {/* Card Footer: Subtle "Learn More" & "Enquire About This Service" */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#234075] hover:text-[#0D9488] transition-colors cursor-pointer group/link"
                >
                  <Info className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectServiceQuote(service.title)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-[#0D9488] text-[#0D9488] hover:text-white text-xs font-semibold transition-all duration-150 cursor-pointer border border-[#0D9488]/20 hover:border-transparent"
                >
                  <span>Enquire Service</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Call-To-Action Banner */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-[#0B1528] via-[#234075] to-[#0D9488] text-white p-8 sm:p-10 shadow-sm border border-slate-200/50 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs text-[#2DD4BF] text-xs font-semibold uppercase tracking-wider mb-3">
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Project Testing &amp; Commissioning Inquiries</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Need Electrical Testing Services for Your Project?
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
              Contact Isolative Electricals Pvt. Ltd. to discuss your project requirements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectServiceQuote('General Testing Requirement')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#EA5B25] hover:bg-[#d44d1b] active:bg-[#bd4215] rounded-xl shadow-xs transition-all duration-150 whitespace-nowrap cursor-pointer"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Service Detail Modal (Learn More) */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1528]/70 backdrop-blur-xs animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 border border-slate-200 shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#234075]/10 text-[#234075] flex items-center justify-center shrink-0">
                  <ServiceElectricalIcon name={selectedService.iconName} className="w-6 h-6" />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0D9488]/10 text-[#0D9488] text-[11px] font-bold">
                    {selectedService.categoryLabel}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="text-xl sm:text-2xl font-bold text-[#0F172A] mt-1"
                  >
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close service details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Why This Test is Important */}
            <div className="mb-5 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200/80 text-xs sm:text-sm">
              <span className="font-bold text-[#0D9488] block text-[11px] uppercase tracking-wider mb-1">
                Why This Test Is Important
              </span>
              <p className="text-slate-700 font-medium leading-relaxed">
                {selectedService.importance}
              </p>
            </div>

            {/* Detailed Overview */}
            <div className="mb-6">
              <h4 className="text-xs font-semibold text-[#234075] uppercase tracking-wider mb-2">
                Engineering Overview
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {selectedService.detailedOverview}
              </p>
            </div>

            {/* Scope & Key Diagnostic Activities */}
            <div className="bg-[#F8FAFC] rounded-xl p-5 border border-slate-200/80 mb-6">
              <h4 className="text-xs font-semibold text-[#234075] tracking-wider uppercase mb-3">
                Typical Scope &amp; Diagnostic Activities
              </h4>
              <ul className="space-y-2.5">
                {selectedService.keyActivities.map((activity, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onSelectServiceQuote(title);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg transition-colors whitespace-nowrap cursor-pointer shadow-xs"
              >
                <span>Enquire About This Service</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
