import { useSite } from '../data/site';
import { Modal } from '../components/Modal';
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
import { ServiceItem, ServiceCategoryKey } from '../data/companyData';
import { ServiceElectricalIcon } from './ElectricalIcons';

interface ServicesSectionProps {
  onSelectServiceQuote: (serviceName: string) => void;
}

type CategoryFilter = 'all' | ServiceCategoryKey;




export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceQuote }) => {
  const { SERVICES_LIST, FILTER_TABS, PAGE_TEXT: { ServicesSection: copy } } = useSite();
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [selection, setSelectedService] = useState<ServiceItem | null>(null);
  const selectedService = SERVICES_LIST.find(row => row.id === selection?.id);

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((s) => s.category === activeFilter);

  return (
    <section
      id="services"
      aria-labelledby="services-main-heading"
      className="ie-section bg-white border-b border-[#E2E8F0] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF7ED] border border-[#FED7AA] text-[#0F2A56] text-xs font-semibold uppercase tracking-wider mb-2.5">
              <Zap className="w-3.5 h-3.5 text-[#B44B10]" />
              <span>{copy.Field_Engineering_amp_Commissioning_Capabilities}</span>
            </div>
            <h2
              id="services-main-heading"
              className="ie-heading-section text-[#0F2A56]"
            >{copy.Our_Electrical_Testing_amp_Commissioning}</h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#334155] leading-relaxed font-normal">{copy.Reliable_electrical_testing_inspection_and}</p>
            <div className="mt-3.5 w-16 h-1 bg-gradient-to-r from-[#F7931E] to-[#E8601C] rounded-full" />
          </div>

          {/* Service Counter & Quick Summary */}
          <div className="hidden sm:flex items-center gap-3 p-3.5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0] self-start lg:self-auto shrink-0">
            <div className="w-10 h-10 rounded-lg bg-[#0F2A56] text-[#F7931E] flex items-center justify-center font-bold text-sm">
              {SERVICES_LIST.length}
            </div>
            <div className="text-xs">
              <p className="font-semibold text-[#0F2A56]">{copy.Core_Testing_Capabilities}</p>
              <p className="text-[#526075]">{copy.Adhering_to_IEEE_IEC_amp}</p>
            </div>
          </div>
        </div>

        {/* Category Filters Bar */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2.5 sm:hidden text-xs font-semibold text-[#526075] uppercase tracking-wider">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#0F2A56]" />
            <span>{copy.Filter_by_Category}</span>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none"
            role="group"
            aria-label={copy.Filter_services_by_category}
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
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-all duration-150 whitespace-nowrap cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#0F2A56] border-[#0F2A56] text-white shadow-xs'
                      : 'bg-white border-[#E2E8F0] text-[#334155] hover:text-[#0F2A56] hover:border-[#F7931E]/60 hover:bg-[#F5F7FA]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      isActive
                        ? 'bg-[#F7931E] text-[#0F2A56]'
                        : 'bg-[#F5F7FA] text-[#526075]'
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
              className="group ie-card hover:border-[#F7931E]/60 hover:shadow-md p-5 sm:p-6 flex flex-col justify-between transition-all duration-150 h-full"
            >
              <div>
                {service.imageUrl && <img src={service.imageUrl} alt={service.imageAlt || service.title} loading="lazy" className="mb-4 aspect-video w-full rounded-lg object-cover" />}
                {/* Card Header: Technical Electrical Icon & Service Index / Category Badge */}
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="w-11 h-11 rounded-lg bg-[#EFF4FA] group-hover:bg-[#F7931E] text-[#0F2A56] flex items-center justify-center transition-colors duration-150 shrink-0">
                    <ServiceElectricalIcon name={service.iconName} className="w-5 h-5" />
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#526075]">
                      #{service.number}
                    </span>
                    <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#F5F7FA] border border-[#E2E8F0] text-[#0F2A56] text-[10px] font-semibold tracking-tight transition-colors">
                      {service.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Service Name */}
                <h3 className="text-base sm:text-lg font-semibold text-[#0F2A56] mb-2 leading-snug">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-[#334155] leading-relaxed font-normal">
                  {service.shortDescription}
                </p>
              </div>

              {/* Card Footer */}
              <div className="mt-5 pt-3.5 border-t border-[#E2E8F0] flex items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2A56] hover:text-[#B44B10] transition-colors cursor-pointer group/link"
                >
                  <Info className="w-3.5 h-3.5 text-[#B44B10]" />
                  <span>{copy.Learn_More}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectServiceQuote(service.title)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F7931E] hover:bg-[#E8601C] text-[#0F2A56] text-xs font-bold transition-colors duration-150 cursor-pointer"
                >
                  <span>{copy.Enquire_Service}</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Call-To-Action Card inside Services section */}
        <div className="mt-10 rounded-xl ie-dark-banner p-6 sm:p-8 shadow-sm border border-[#1C3D75] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/10 text-[#F7931E] text-xs font-semibold uppercase tracking-wider mb-2">
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{copy.Project_Testing_amp_Commissioning_Inquiries}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">{copy.Need_Electrical_Testing_Services_for}</h3>
            <p className="mt-1.5 text-sm text-slate-200 leading-relaxed font-normal">{copy.Contact_Isolative_Electricals_Pvt_Ltd}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectServiceQuote('General Testing Requirement')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm ie-btn-primary shadow-xs whitespace-nowrap cursor-pointer"
            >
              <span>{copy.Contact_Our_Team}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Service Detail Modal (Learn More) */}
      {selectedService && (
        <Modal label={copy.Service_details} onClose={() => setSelectedService(null)}>
          <div
            className="bg-white rounded-xl max-w-xl w-full p-5 sm:p-6 border border-[#E2E8F0] shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#EFF4FA] border border-[#CBD5E1] text-[#0F2A56] flex items-center justify-center shrink-0">
                  <ServiceElectricalIcon name={selectedService.iconName} className="w-5 h-5" />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EFF4FA] text-[#0F2A56] text-[11px] font-semibold">
                    {selectedService.categoryLabel}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="text-lg font-bold text-[#0F2A56] mt-1"
                  >
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="p-1.5 rounded-lg text-[#526075] hover:text-[#0F2A56] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
                aria-label={copy.Close_service_details}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedService.imageUrl && <img src={selectedService.imageUrl} alt={selectedService.imageAlt || selectedService.title} className="mb-4 max-h-64 w-full rounded-lg object-contain" />}
            {/* Why This Test is Important */}
            <div className="mb-4 p-3.5 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-xs sm:text-sm">
              <span className="font-semibold text-[#B44B10] block text-[11px] uppercase tracking-wider mb-1">{copy.Why_This_Test_Is_Important}</span>
              <p className="text-[#0F2A56] font-medium leading-relaxed">
                {selectedService.importance}
              </p>
            </div>

            {/* Detailed Overview */}
            <div className="mb-4">
              <h4 className="text-xs font-semibold text-[#0F2A56] uppercase tracking-wider mb-1.5">{copy.Engineering_Overview}</h4>
              <p className="text-sm text-[#334155] leading-relaxed font-normal">
                {selectedService.detailedOverview}
              </p>
            </div>

            {/* Scope & Key Diagnostic Activities */}
            <div className="bg-[#F5F7FA] rounded-lg p-4 border border-[#E2E8F0] mb-5">
              <h4 className="text-xs font-semibold text-[#0F2A56] tracking-wider uppercase mb-2.5">{copy.Typical_Scope_amp_Diagnostic_Activities}</h4>
              <ul className="space-y-2">
                {selectedService.keyActivities.map((activity, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#334155]">
                    <CheckCircle2 className="w-4 h-4 text-[#B44B10] shrink-0 mt-0.5" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-[#E2E8F0]">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="px-4 py-2 text-xs sm:text-sm ie-btn-secondary cursor-pointer"
              >{copy.Close}</button>

              <button
                type="button"
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onSelectServiceQuote(title);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm ie-btn-primary whitespace-nowrap cursor-pointer shadow-xs"
              >
                <span>{copy.Enquire_About_This_Service}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
