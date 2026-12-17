import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SITE_CONFIG, TRANSFORMER_SECTION_DATA } from '../data/companyData';
import { ServiceElectricalIcon } from './ElectricalIcons';

interface TransformerSectionProps {
  onDiscussRequirement: () => void;
}

export const TransformerSection: React.FC<TransformerSectionProps> = ({ onDiscussRequirement }) => {
  const [imgError, setImgError] = useState(false);
  const [selectedAssetIdx, setSelectedAssetIdx] = useState(0);

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold text-[#EA5B25] tracking-wider mb-2.5">
            Featured Discipline &nbsp;·&nbsp; Power &amp; Distribution Assets
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
            {TRANSFORMER_SECTION_DATA.heading}
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
            {TRANSFORMER_SECTION_DATA.subheading}
          </p>
        </div>

        {/* Main Two-Column Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Visual Showcase + 3 Asset Reference Cards */}
          <div className="lg:col-span-6 space-y-6">
            {/* High-Resolution Transformer Testing Visual Container */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-[#0B1528] aspect-4/3">
              {!imgError ? (
                <img
                  src={SITE_CONFIG.images.transformerFeature}
                  alt="Power Transformer, Distribution Transformer, and Transformer Testing Equipment in Substation"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B1528] to-[#234075] text-white">
                  <ServiceElectricalIcon name="Transformer" className="w-16 h-16 text-[#EB962A] mb-4" />
                  <p className="text-lg font-semibold">Power &amp; Distribution Transformer Diagnostics</p>
                </div>
              )}

              {/* Subtle Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1528]/95 via-[#0B1528]/70 to-transparent p-6">
                <p className="text-xs font-mono-tabular text-[#EB962A] mb-1">
                  FIELD DIAGNOSTIC COVERAGE
                </p>
                <p className="text-sm sm:text-base font-semibold text-white">
                  Power Transformer &nbsp;·&nbsp; Distribution Transformer &nbsp;·&nbsp; Transformer Testing Equipment
                </p>
              </div>
            </div>

            {/* Interactive Visual Reference Selector for Power / Distribution / Equipment */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {TRANSFORMER_SECTION_DATA.assetCategories.map((item, idx) => {
                const isSelected = selectedAssetIdx === idx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setSelectedAssetIdx(idx)}
                    className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#234075] text-white border-[#234075]'
                        : 'bg-[#F8FAFC] text-[#0F172A] border-slate-200/90 hover:border-[#234075]/40'
                    }`}
                  >
                    <p
                      className={`text-xs font-mono-tabular mb-1 ${
                        isSelected ? 'text-[#EB962A]' : 'text-[#EA5B25]'
                      }`}
                    >
                      0{idx + 1}
                    </p>
                    <h3 className="text-sm font-bold leading-snug mb-1.5">{item.title}</h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {item.scope}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Asset Context Description */}
            <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/80">
              <p className="text-xs font-semibold text-[#234075] mb-1">
                {TRANSFORMER_SECTION_DATA.assetCategories[selectedAssetIdx].title} Focus:
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {TRANSFORMER_SECTION_DATA.assetCategories[selectedAssetIdx].description}
              </p>
            </div>
          </div>

          {/* Right Column: Applicable Diagnostic Tests List & CTA */}
          <div className="lg:col-span-6 bg-[#F8FAFC] rounded-2xl border border-slate-200/90 p-6 sm:p-9">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-[#0F172A]">
                  Applicable Transformer Diagnostic Tests
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Selected according to transformer specification and testing objective
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-[#EA5B25]/10 text-[#EA5B25] flex items-center justify-center shrink-0">
                <ServiceElectricalIcon name="Transformer" className="w-5 h-5" />
              </div>
            </div>

            {/* Diagnostic Tests List */}
            <div className="divide-y divide-slate-200/75">
              {TRANSFORMER_SECTION_DATA.diagnosticTests.map((test, idx) => (
                <div key={test.name} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-md bg-[#234075] text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-mono-tabular">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-[#0F172A]">
                      {test.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                      {test.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Engineering Disclaimer Note */}
            <div className="mt-6 p-4 rounded-xl bg-white border border-slate-200/90 flex items-start gap-3">
              <Check className="w-4 h-4 text-[#EA5B25] shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 leading-relaxed">
                {TRANSFORMER_SECTION_DATA.engineeringNote}
              </p>
            </div>

            {/* CTA Button */}
            <div className="mt-7">
              <button
                type="button"
                onClick={onDiscussRequirement}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg shadow-xs transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Discuss Your Testing Requirement</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
