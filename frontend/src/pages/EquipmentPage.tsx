import { useSite } from '../data/site';
import { Modal } from '../components/Modal';
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  AlertCircle,
  X,
  FileCheck2,
  Wrench,
  Search,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EquipmentItem } from '../data/companyData';


export const EquipmentPage: React.FC = () => {
  const { EQUIPMENT_LIST, categories, PAGE_TEXT: { EquipmentPage: copy }, PAGE_IMAGES: { equipmentHeroSubstation } } = useSite();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selection, setActiveModalItem] = useState<EquipmentItem | null>(null);
  const activeModalItem = EQUIPMENT_LIST.find(row => row.id === selection?.id);


  // Filter categories


  const filteredEquipment = EQUIPMENT_LIST.filter((item) => {
    // Search query match
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.fullForm && item.fullForm.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.manufacturer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortPurpose.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedCategory === 'all') return true;
    return item.group === selectedCategory;
  });

  const handleEnquire = (equipmentName: string) => {
    setActiveModalItem(null);
    navigate(`/contact?service=${encodeURIComponent(equipmentName)}`);
  };

  return (
    <div>
      {/* 1. Dedicated Page Header with Breadcrumbs & Testing Instruments Substation Background */}
      <PageHeader
        title={copy.Our_Testing_Equipment}
        subtitle={copy.Browse_the_test_instruments_we}
        breadcrumbCurrent={copy.Our_Equipment}
        kicker={copy.Tier1_Precision_Diagnostic_Fleet}
        backgroundImage={equipmentHeroSubstation}
        backgroundOverlayOpacity={0.15}
      />

      {/* 2. Calibration & Technical Assurance Strip */}
      <section className="bg-white border-b border-[#E2E8F0] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
              <div className="w-9 h-9 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-[#B44B10] flex items-center justify-center shrink-0">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F2A56]">{copy.Annual_Traceable_Calibration}</p>
                <p className="text-xs text-[#526075]">{copy.Every_test_set_is_certified}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
              <div className="w-9 h-9 rounded-lg bg-[#EFF4FA] border border-[#CBD5E1] text-[#0F2A56] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F2A56]">{copy.Global_Tier1_Manufacturers}</p>
                <p className="text-xs text-[#526075]">{copy.Authentic_OMICRON_Megger_Scope_and}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0]">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                <Wrench className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F2A56]">{copy.PanIndia_Rapid_Mobilization}</p>
                <p className="text-xs text-[#526075]">{copy.Fieldready_transit_cases_ready_for}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Equipment Catalog Section */}
      <section className="ie-section bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading & Category Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="ie-kicker mb-1.5">{copy.Technical_Instrumentation_Fleet}</p>
              <h2 className="ie-heading-section text-[#0F2A56]">{copy.HighPrecision_Test_Kits}</h2>
              <p className="mt-1.5 text-[#334155] text-sm sm:text-base max-w-2xl">{copy.Explore_our_dedicated_testing_equipment}</p>
            </div>

            {/* Quick Search Input */}
            <div className="w-full md:w-72 relative">
              <Search className="w-4 h-4 text-[#526075] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                aria-label={copy.Search_equipment_or_brand} placeholder={copy.Search_equipment_or_brand}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="ie-input pl-9 pr-4 text-xs sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#526075] hover:text-[#0F2A56] text-xs cursor-pointer"
                >{copy.Clear}</button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-7 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0F2A56] text-white shadow-xs font-semibold'
                      : 'bg-white text-[#334155] hover:text-[#0F2A56] hover:border-[#F7931E]/60 border border-[#E2E8F0]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Responsive Equipment Cards Grid */}
          {filteredEquipment.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEquipment.map((equipment) => (
                <article
                  key={equipment.id}
                  className="group ie-card hover:border-[#F7931E]/60 hover:shadow-md transition-all duration-150 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Equipment Photograph Container */}
                    <div className="relative h-52 bg-white border-b border-[#E2E8F0] p-4 flex items-center justify-center overflow-hidden">
                      <img loading="lazy" decoding="async"
                        key={equipment.imageUrl}
                        src={equipment.imageUrl}
                        alt={equipment.imageAlt || equipment.name}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain group-hover:scale-103 transition-transform duration-300 drop-shadow-xs"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent && !parent.querySelector('.fallback-box')) {
                            const fallback = document.createElement('div');
                            fallback.className =
                              'fallback-box flex flex-col items-center justify-center text-[#526075] p-4 text-center';
                            fallback.textContent = equipment.name;
                            parent.appendChild(fallback);
                          }
                        }}
                      />

                      <span className="absolute top-2.5 left-2.5 text-xs font-mono font-semibold text-[#526075] bg-[#F5F7FA] border border-[#E2E8F0] px-2 py-0.5 rounded">
                        #{equipment.number}
                      </span>

                      <span className="absolute top-2.5 right-2.5 text-xs font-semibold text-[#0F2A56] bg-[#EFF4FA] border border-[#CBD5E1] px-2 py-0.5 rounded">
                        {equipment.manufacturer}
                      </span>
                    </div>

                    {/* Card Content Details */}
                    <div className="p-5 space-y-2.5">
                      <p className="text-xs font-semibold text-[#B44B10]">
                        {equipment.category}
                      </p>

                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#0F2A56] transition-colors leading-snug">
                          {equipment.name}
                        </h3>
                        {equipment.fullForm && (
                          <p className="text-xs text-[#0F2A56] font-medium mt-0.5">
                            {equipment.fullForm}
                          </p>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-[#334155] line-clamp-3 leading-relaxed">
                        {equipment.shortPurpose}
                      </p>

                      <div className="pt-1.5">
                        <p className="text-[11px] font-semibold text-[#526075] uppercase tracking-wider mb-1">{copy.Key_Diagnostics}</p>
                        <ul className="space-y-1">
                          {equipment.applications.slice(0, 3).map((app, idx) => (
                            <li key={idx} className="flex items-center gap-1.5 text-xs text-[#334155]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#F7931E] shrink-0" />
                              <span className="truncate">{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="p-5 pt-3.5 border-t border-[#E2E8F0] flex items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveModalItem(equipment)}
                      className="text-xs font-semibold text-[#0F2A56] hover:text-[#B44B10] transition-colors inline-flex items-center gap-1 cursor-pointer py-1"
                    >
                      <span>{copy.Technical_Specs}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#B44B10]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleEnquire(equipment.name)}
                      className="text-xs px-3.5 py-1.5 ie-btn-primary cursor-pointer"
                    >{copy.Enquire_Kit}</button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="ie-card p-10 text-center">
              <p className="text-[#334155] text-sm">{copy.No_equipment_matched_your_search}{searchQuery}{copy.rdquo}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-3 text-xs font-semibold text-[#B44B10] hover:underline cursor-pointer"
              >{copy.Reset_Filters}</button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Equipment Technical Details Modal */}
      {activeModalItem && (
        <Modal label={copy.Equipment_details} onClose={() => setActiveModalItem(null)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-[#E2E8F0]">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-[#E2E8F0] px-5 py-4 flex items-center justify-between z-10">
              <div>
                <span className="text-xs font-mono font-semibold text-[#B44B10]">{copy.Equipment}{activeModalItem.number}
                </span>
                <h3 className="text-lg font-bold text-[#0F2A56]">
                  {activeModalItem.name}
                </h3>
                {activeModalItem.fullForm && (
                  <p className="text-xs text-[#0F2A56] font-medium mt-0.5">
                    {activeModalItem.fullForm}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="p-1.5 rounded-lg text-[#526075] hover:text-[#0F2A56] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
                aria-label={copy.Close_modal}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 space-y-5">
              {/* Photo Display */}
              <div className="h-48 bg-white border border-[#E2E8F0] rounded-lg p-3.5 flex items-center justify-center">
                <img loading="lazy" decoding="async"
                  src={activeModalItem.imageUrl}
                  alt={activeModalItem.imageAlt || activeModalItem.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Manufacturer & Category Grid */}
              <div className="grid grid-cols-2 gap-3.5 text-xs">
                <div className="p-3 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0]">
                  <span className="text-[#526075] uppercase tracking-wider block font-semibold mb-0.5">{copy.Manufacturer_Brand}</span>
                  <span className="text-sm font-semibold text-[#0F2A56]">
                    {activeModalItem.manufacturer}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-[#F5F7FA] border border-[#E2E8F0]">
                  <span className="text-[#526075] uppercase tracking-wider block font-semibold mb-0.5">{copy.Testing_Category}</span>
                  <span className="text-sm font-semibold text-[#0F2A56]">
                    {activeModalItem.category}
                  </span>
                </div>
              </div>

              {/* Detailed Usage */}
              <div>
                <h4 className="text-xs font-semibold text-[#0F2A56] uppercase tracking-wider mb-1.5">{copy.Detailed_Operational_Scope}</h4>
                <p className="text-sm text-[#334155] leading-relaxed">
                  {activeModalItem.detailedUsage || activeModalItem.shortPurpose}
                </p>
              </div>

              {/* Supported Tests */}
              {activeModalItem.supportedTests && (
                <div>
                  <h4 className="text-xs font-semibold text-[#0F2A56] uppercase tracking-wider mb-1.5">{copy.Supported_Diagnostic_Procedures}</h4>
                  <ul className="space-y-1.5">
                    {activeModalItem.supportedTests.map((test, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#334155]">
                        <CheckCircle2 className="w-4 h-4 text-[#B44B10] shrink-0 mt-0.5" />
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Supported Apparatus */}
              <div>
                <h4 className="text-xs font-semibold text-[#0F2A56] uppercase tracking-wider mb-1.5">{copy.Applicable_Substation_Assets}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeModalItem.applications.map((app, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-0.5 rounded-md bg-[#F5F7FA] border border-[#E2E8F0] text-[#0F2A56] font-medium"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technical Notes */}
              {activeModalItem.technicalNotes && (
                <div className="p-3 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-xs text-[#0F2A56]">
                  <div className="font-semibold mb-0.5 flex items-center gap-1.5 text-[#B44B10]">
                    <AlertCircle className="w-3.5 h-3.5 text-[#B44B10] shrink-0" />
                    <span>{copy.Technical_Standard_Note}</span>
                  </div>
                  <p className="leading-relaxed">{activeModalItem.technicalNotes}</p>
                </div>
              )}
            </div>

            {/* Modal Footer Actions */}
            <div className="bg-[#F5F7FA] border-t border-[#E2E8F0] px-5 py-3.5 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="px-3.5 py-1.5 text-xs ie-btn-secondary cursor-pointer"
              >{copy.Close}</button>

              <button
                type="button"
                onClick={() => handleEnquire(activeModalItem.name)}
                className="px-4 py-2 text-xs ie-btn-primary cursor-pointer shadow-xs"
              >{copy.Request_Testing_With_This_Kit}</button>
            </div>
          </div>
        </Modal>
      )}

      {/* 5. Bottom Consultation Banner */}
      <section className="ie-cta-band bg-white border-t border-[#E2E8F0] py-12 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <p className="ie-kicker">{copy.Custom_Diagnostic_Testing_amp_Commissioning}</p>
          <h2 className="ie-heading-section text-[#0F2A56]">{copy.Need_Testing_With_Our_Advanced}</h2>
          <p className="text-[#334155] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">{copy.Our_certified_testing_engineers_mobilize}</p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="px-6 py-3 text-sm ie-btn-primary cursor-pointer shadow-xs inline-flex items-center gap-2"
            >
              <span>{copy.Request_Equipment_Consultation}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
