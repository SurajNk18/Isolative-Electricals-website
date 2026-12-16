import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CT_PT_SECTION_DATA } from '../data/companyData';
import { ServiceElectricalIcon } from './ElectricalIcons';

interface InstrumentTransformerSectionProps {
  onEnquireCTPT: (serviceName: string) => void;
}

export const InstrumentTransformerSection: React.FC<InstrumentTransformerSectionProps> = ({
  onEnquireCTPT,
}) => {
  return (
    <section className="py-20 lg:py-28 bg-circuit-navy text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold text-[#EB962A] tracking-wider mb-2.5">
            Instrument Transformer Verification &nbsp;·&nbsp; Metering &amp; Protection Cores
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {CT_PT_SECTION_DATA.heading}
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-slate-300 leading-relaxed">
            {CT_PT_SECTION_DATA.subheading}
          </p>
        </div>

        {/* Two Side-by-Side Cards: Current Transformer (CT) & Potential/Voltage Transformer (PT/VT) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-14">
          {CT_PT_SECTION_DATA.instruments.map((inst, index) => (
            <div
              key={inst.code}
              className="bg-white/5 hover:bg-white/8 border border-white/12 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#EA5B25] text-white flex items-center justify-center shrink-0">
                      <ServiceElectricalIcon
                        name={index === 0 ? 'CurrentTransformer' : 'VoltageTransformer'}
                        className="w-6 h-6"
                      />
                    </div>
                    <div>
                      <span className="text-xs font-mono-tabular text-[#EB962A] block">
                        0{index + 1} · INSTRUMENT ASSET
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">{inst.title}</h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                  {inst.summary}
                </p>

                <div className="border-t border-white/10 pt-5">
                  <h4 className="text-xs font-semibold text-[#EB962A] tracking-wider uppercase mb-3.5">
                    Core Verification Focus
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {inst.keyChecks.map((check) => (
                      <li
                        key={check}
                        className="text-xs sm:text-sm text-slate-200 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EA5B25] shrink-0" />
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  On-site testing &amp; technical reporting
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onEnquireCTPT(index === 0 ? 'CT Testing & Analysis' : 'PT / VT Testing')
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EB962A] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enquire {inst.code} Testing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Seven Key Testing Areas Explained Simply & Technically */}
        <div className="bg-white/4 border border-white/12 rounded-2xl p-6 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-7 border-b border-white/10">
            <div>
              <h3 className="text-xl font-bold text-white">
                Key Instrument Transformer Testing Areas
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                Technical parameters evaluated during pre-commissioning and routine diagnostics
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEnquireCTPT('CT Testing & Analysis')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#EA5B25] hover:bg-[#d44d1b] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <span>Schedule CT / PT Testing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CT_PT_SECTION_DATA.testingParameters.map((item, idx) => (
              <div
                key={item.parameter}
                className="p-5 rounded-xl bg-[#0B1528]/70 border border-white/10"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-xs font-mono-tabular font-semibold text-[#EA5B25]">
                    0{idx + 1}.
                  </span>
                  <h4 className="text-base font-bold text-white">{item.parameter}</h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
