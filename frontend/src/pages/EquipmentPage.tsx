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
      <section className="bg-white border-b border-slate-200/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="flex items-center gap-3.5 p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-orange-100 text-[#A5370C] flex items-center justify-center shrink-0">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">{copy.Annual_Traceable_Calibration}</p>
                <p className="text-xs text-slate-500">{copy.Every_test_set_is_certified}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-[#234075] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">{copy.Global_Tier1_Manufacturers}</p>
                <p className="text-xs text-slate-500">{copy.Authentic_OMICRON_Megger_Scope_and}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">{copy.PanIndia_Rapid_Mobilization}</p>
                <p className="text-xs text-slate-500">{copy.Fieldready_transit_cases_ready_for}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Equipment Catalog Section */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading & Category Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#A5370C] tracking-wider uppercase mb-1.5">{copy.Technical_Instrumentation_Fleet}</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight">{copy.HighPrecision_Test_Kits}</h2>
              <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">{copy.Explore_our_dedicated_testing_equipment}</p>
            </div>

            {/* Quick Search Input */}
            <div className="w-full md:w-72 relative">
              <Search className="w-4 h-4 text-slate-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                aria-label={copy.Search_equipment_or_brand} placeholder={copy.Search_equipment_or_brand}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#EA5B25] focus:ring-1 focus:ring-[#EA5B25] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-600 text-xs"
                >{copy.Clear}</button>
              )}
            </div>
          </div>

          {/* Category Filter Pills (Functional Buttons) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#234075] text-white shadow-xs font-semibold'
                      : 'bg-white text-slate-600 hover:text-[#234075] hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Responsive Equipment Cards Grid (3 Columns on Desktop, 2 on Tablet, 1 on Mobile) */}
          {filteredEquipment.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredEquipment.map((equipment) => (
                <article
                  key={equipment.id}
                  className="group bg-white rounded-xl border border-slate-200/90 hover:border-[#EA5B25]/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Equipment Photograph Container with Resilient Display */}
                    <div className="relative h-56 sm:h-60 bg-linear-to-b from-white via-white to-slate-50/40 border-b border-slate-100 p-4 sm:p-5 flex items-center justify-center overflow-hidden">
                      <img loading="lazy" decoding="async"
                        key={equipment.imageUrl}
                        src={equipment.imageUrl}
                        alt={equipment.imageAlt || equipment.name}
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-xs"
                        onError={(e) => {
                          // Clean fallback placeholder container
                          const target = e.currentTarget;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent && !parent.querySelector('.fallback-box')) {
                            const fallback = document.createElement('div');
                            fallback.className =
                              'fallback-box flex flex-col items-center justify-center text-slate-600 p-4 text-center';
                            fallback.textContent = equipment.name;
                            parent.appendChild(fallback);
                          }
                        }}
                      />

                      {/* Number Index Marker */}
                      <span className="absolute top-3 left-3 text-xs font-mono font-semibold text-slate-600 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded shadow-2xs">
                        #{equipment.number}
                      </span>

                      {/* Manufacturer Badge */}
                      <span className="absolute top-3 right-3 text-xs font-semibold text-[#234075] bg-blue-50/90 backdrop-blur-xs border border-blue-100 px-2.5 py-0.5 rounded">
                        {equipment.manufacturer}
                      </span>
                    </div>

                    {/* Card Content Details */}
                    <div className="p-5 sm:p-6 space-y-3">
                      {/* Category Label */}
                      <p className="text-xs font-medium text-[#A5370C]">
                        {equipment.category}
                      </p>

                      {/* Equipment Name & Full Form */}
                      <div>
                        <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#234075] transition-colors leading-snug">
                          {equipment.name}
                        </h3>
                        {equipment.fullForm && (
                          <p className="text-xs text-[#234075] font-semibold mt-0.5">
                            {equipment.fullForm}
                          </p>
                        )}
                      </div>

                      {/* Short Diagnostic Purpose / Description */}
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                        {equipment.shortPurpose}
                      </p>

                      {/* Key Application Highlights (Top 3 items) */}
                      <div className="pt-2">
                        <p className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">{copy.Key_Diagnostics}</p>
                        <ul className="space-y-1">
                          {equipment.applications.slice(0, 3).map((app, idx) => (
                            <li key={idx} className="flex items-center gap-1.5 text-xs text-slate-600">
                              <span className="w-1 h-1 rounded-full bg-[#EA5B25] shrink-0" />
                              <span className="truncate">{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="p-5 sm:p-6 pt-0 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveModalItem(equipment)}
                      className="text-xs font-semibold text-[#234075] hover:text-[#EA5B25] transition-colors inline-flex items-center gap-1 cursor-pointer py-1.5"
                    >
                      <span>{copy.Technical_Specs}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleEnquire(equipment.name)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-md bg-[#C2410C] hover:bg-[#9A3412] text-white transition-colors cursor-pointer"
                    >{copy.Enquire_Kit}</button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-12 text-center border border-slate-200">
              <p className="text-slate-600 text-sm">{copy.No_equipment_matched_your_search}{searchQuery}{copy.rdquo}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-3 text-xs font-semibold text-[#A5370C] hover:underline"
              >{copy.Reset_Filters}</button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Equipment Technical Details Modal */}
      {activeModalItem && (
        <Modal label={copy.Equipment_details} onClose={() => setActiveModalItem(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
              <div>
                <span className="text-xs font-mono font-semibold text-[#A5370C]">{copy.Equipment}{activeModalItem.number}
                </span>
                <h3 className="text-xl font-bold text-[#0F172A]">
                  {activeModalItem.name}
                </h3>
                {activeModalItem.fullForm && (
                  <p className="text-xs text-[#234075] font-semibold mt-0.5">
                    {activeModalItem.fullForm}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="p-1.5 rounded-lg text-slate-600 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label={copy.Close_modal}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Photo Display */}
              <div className="h-56 bg-white border border-slate-100 rounded-xl p-4 flex items-center justify-center">
                <img loading="lazy" decoding="async"
                  src={activeModalItem.imageUrl}
                  alt={activeModalItem.imageAlt || activeModalItem.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Manufacturer & Category Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-slate-600 uppercase tracking-wider block font-semibold mb-0.5">{copy.Manufacturer_Brand}</span>
                  <span className="text-sm font-bold text-[#234075]">
                    {activeModalItem.manufacturer}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-slate-600 uppercase tracking-wider block font-semibold mb-0.5">{copy.Testing_Category}</span>
                  <span className="text-sm font-bold text-[#0F172A]">
                    {activeModalItem.category}
                  </span>
                </div>
              </div>

              {/* Detailed Usage */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">{copy.Detailed_Operational_Scope}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeModalItem.detailedUsage || activeModalItem.shortPurpose}
                </p>
              </div>

              {/* Supported Tests */}
              {activeModalItem.supportedTests && (
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">{copy.Supported_Diagnostic_Procedures}</h4>
                  <ul className="space-y-1.5">
                    {activeModalItem.supportedTests.map((test, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#A5370C] shrink-0 mt-0.5" />
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Supported Apparatus */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">{copy.Applicable_Substation_Assets}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeModalItem.applications.map((app, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technical Notes */}
              {activeModalItem.technicalNotes && (
                <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200/80 text-xs text-amber-900">
                  <div className="font-semibold mb-0.5 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>{copy.Technical_Standard_Note}</span>
                  </div>
                  <p className="leading-relaxed">{activeModalItem.technicalNotes}</p>
                </div>
              )}
            </div>

            {/* Modal Footer Actions */}
            <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              >{copy.Close}</button>

              <button
                type="button"
                onClick={() => handleEnquire(activeModalItem.name)}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors cursor-pointer shadow-xs"
              >{copy.Request_Testing_With_This_Kit}</button>
            </div>
          </div>
        </Modal>
      )}

      {/* 5. Bottom Consultation Banner */}
      <section className="bg-gradient-to-r from-[#0B1528] via-[#16294C] to-[#234075] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs font-semibold text-[#EB962A] tracking-wider uppercase">{copy.Custom_Diagnostic_Testing_amp_Commissioning}</p>
          <h2 className="text-2xl sm:text-3xl font-bold">{copy.Need_Testing_With_Our_Advanced}</h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">{copy.Our_certified_testing_engineers_mobilize}</p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors cursor-pointer shadow-xs inline-flex items-center gap-2"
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
