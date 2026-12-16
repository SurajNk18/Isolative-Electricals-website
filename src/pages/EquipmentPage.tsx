import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Zap,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Filter,
  Layers,
  Award,
  Calendar,
  AlertCircle,
  X,
  FileCheck2,
  Wrench,
  Search,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EQUIPMENT_LIST, EquipmentItem, SITE_CONFIG } from '../data/companyData';
import equipmentHeroSubstation from '../assets/images/equipment_hero_substation_golden_hour_1792663159734.jpg';

export const EquipmentPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalItem, setActiveModalItem] = useState<EquipmentItem | null>(null);

  useEffect(() => {
    document.title = 'Our Equipment | Isolative Electricals Private Limited';
  }, []);

  // Filter categories
  const categories = [
    { id: 'all', label: 'All Equipment' },
    { id: 'transformer', label: 'Transformer Diagnostics' },
    { id: 'breaker', label: 'Circuit Breaker & DCRM' },
    { id: 'insulation', label: 'Insulation & Tan Delta' },
    { id: 'ct', label: 'Current Transformer (CT)' },
    { id: 'protection', label: 'Protection & Relay' },
    { id: 'grounding', label: 'Earthing & Grounding' },
    { id: 'withstand', label: 'High-Voltage Withstand' },
  ];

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
    if (selectedCategory === 'transformer') {
      return (
        item.id === 'omicron-testrano-600' ||
        item.id === 'megger-frax99' ||
        item.id === 'scope-trm-104'
      );
    }
    if (selectedCategory === 'breaker') {
      return (
        item.id === 'dcrm-test-kit' ||
        item.id === 'time-interval-meter' ||
        item.id === 'crm-contact-resistance-kit'
      );
    }
    if (selectedCategory === 'insulation') {
      return (
        item.id === 'omicron-cp-td12' ||
        item.id === 'megger-delta-4110' ||
        item.id === '5kv-10kv-insulation-tester'
      );
    }
    if (selectedCategory === 'ct') {
      return item.id === 'omicron-ct-analyzer' || item.id === 'ske-5200-knee-point';
    }
    if (selectedCategory === 'protection') {
      return (
        item.id === 'omicron-cmc-310' ||
        item.id === 'isa-3-phase-relay-kit' ||
        item.id === 'omicron-cmc-500'
      );
    }
    if (selectedCategory === 'grounding') {
      return item.id === 'ert-metravi-1501';
    }
    if (selectedCategory === 'withstand') {
      return item.id === 'hi-pot-test-kit';
    }
    return true;
  });

  const handleEnquire = (equipmentName: string) => {
    setActiveModalItem(null);
    navigate(`/contact?service=${encodeURIComponent(equipmentName)}`);
  };

  return (
    <div>
      {/* 1. Dedicated Page Header with Breadcrumbs & Testing Instruments Substation Background */}
      <PageHeader
        title="Our Testing Equipment"
        subtitle="Calibrated high-voltage testing instruments, primary/secondary injection test sets, and non-destructive diagnostic analyzers engineered for substation pre-commissioning and routine condition monitoring."
        breadcrumbCurrent="Our Equipment"
        kicker="Tier-1 Precision Diagnostic Fleet"
        backgroundImage={equipmentHeroSubstation}
        backgroundOverlayOpacity={0.15}
      />

      {/* 2. Calibration & Technical Assurance Strip */}
      <section className="bg-white border-b border-slate-200/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="flex items-center gap-3.5 p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-orange-100 text-[#EA5B25] flex items-center justify-center shrink-0">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">Annual Traceable Calibration</p>
                <p className="text-xs text-slate-500">Every test set is certified with NABL-traceable calibration</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-[#234075] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">Global Tier-1 Manufacturers</p>
                <p className="text-xs text-slate-500">Authentic OMICRON, Megger, Scope, and specialized test sets</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">Pan-India Rapid Mobilization</p>
                <p className="text-xs text-slate-500">Field-ready transit cases ready for immediate emergency testing</p>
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
              <p className="text-xs font-semibold text-[#EA5B25] tracking-wider uppercase mb-1.5">
                Technical Instrumentation Fleet
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight">
                High-Precision Test Kits
              </h2>
              <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">
                Explore our dedicated testing equipment deployed by certified testing engineers
                across power utilities, industrial switchyards, and solar substations.
              </p>
            </div>

            {/* Quick Search Input */}
            <div className="w-full md:w-72 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search equipment or brand..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#EA5B25] focus:ring-1 focus:ring-[#EA5B25] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  Clear
                </button>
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
                      <img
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
                              'fallback-box flex flex-col items-center justify-center text-slate-400 p-4 text-center';
                            fallback.innerHTML = `<svg class="w-10 h-10 mb-2 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path></svg><span class="text-xs font-medium text-slate-500">${equipment.name}</span>`;
                            parent.appendChild(fallback);
                          }
                        }}
                      />

                      {/* Number Index Marker */}
                      <span className="absolute top-3 left-3 text-xs font-mono font-semibold text-slate-400 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded shadow-2xs">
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
                      <p className="text-xs font-medium text-[#EA5B25]">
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
                        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                          Key Diagnostics:
                        </p>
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
                      <span>Technical Specs</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleEnquire(equipment.name)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-md bg-[#EA5B25] hover:bg-[#d44d1b] text-white transition-colors cursor-pointer"
                    >
                      Enquire Kit
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-12 text-center border border-slate-200">
              <p className="text-slate-600 text-sm">
                No equipment matched your search &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-3 text-xs font-semibold text-[#EA5B25] hover:underline"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Equipment Technical Details Modal */}
      {activeModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
              <div>
                <span className="text-xs font-mono font-semibold text-[#EA5B25]">
                  Equipment #{activeModalItem.number}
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
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Photo Display */}
              <div className="h-56 bg-white border border-slate-100 rounded-xl p-4 flex items-center justify-center">
                <img
                  src={activeModalItem.imageUrl}
                  alt={activeModalItem.imageAlt || activeModalItem.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Manufacturer & Category Grid */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 uppercase tracking-wider block font-semibold mb-0.5">
                    Manufacturer / Brand
                  </span>
                  <span className="text-sm font-bold text-[#234075]">
                    {activeModalItem.manufacturer}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 uppercase tracking-wider block font-semibold mb-0.5">
                    Testing Category
                  </span>
                  <span className="text-sm font-bold text-[#0F172A]">
                    {activeModalItem.category}
                  </span>
                </div>
              </div>

              {/* Detailed Usage */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Detailed Operational Scope
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeModalItem.detailedUsage || activeModalItem.shortPurpose}
                </p>
              </div>

              {/* Supported Tests */}
              {activeModalItem.supportedTests && (
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                    Supported Diagnostic Procedures
                  </h4>
                  <ul className="space-y-1.5">
                    {activeModalItem.supportedTests.map((test, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#EA5B25] shrink-0 mt-0.5" />
                        <span>{test}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Supported Apparatus */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Applicable Substation Assets
                </h4>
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
                    <span>Technical Standard Note</span>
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
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => handleEnquire(activeModalItem.name)}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg transition-colors cursor-pointer shadow-xs"
              >
                Request Testing With This Kit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Bottom Consultation Banner */}
      <section className="bg-gradient-to-r from-[#0B1528] via-[#16294C] to-[#234075] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <p className="text-xs font-semibold text-[#EB962A] tracking-wider uppercase">
            Custom Diagnostic Testing &amp; Commissioning
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Need Testing With Our Advanced Instrumentation Fleet?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Our certified testing engineers mobilize with our calibrated test fleet pan-India to
            support routine testing, pre-commissioning verification, and emergency breakdown diagnostics.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 text-sm font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg transition-colors cursor-pointer shadow-xs inline-flex items-center gap-2"
            >
              <span>Request Equipment Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
