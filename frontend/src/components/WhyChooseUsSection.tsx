import React from 'react';
import {
  Compass,
  ClipboardCheck,
  Cpu,
  FileText,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_US_DATA } from '../data/companyData';

const renderPillarIcon = (iconName: string) => {
  const props = { className: 'w-6 h-6 transition-transform duration-200 group-hover:scale-110' };
  switch (iconName) {
    case 'Compass':
      return <Compass {...props} />;
    case 'ClipboardCheck':
      return <ClipboardCheck {...props} />;
    case 'Cpu':
      return <Cpu {...props} />;
    case 'FileText':
      return <FileText {...props} />;
    case 'ShieldAlert':
      return <ShieldAlert {...props} />;
    case 'Users':
    default:
      return <Users {...props} />;
  }
};

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-28 bg-circuit-navy text-white border-b border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12 lg:mb-14">
          <p className="text-xs font-semibold text-[#EB962A] tracking-wider uppercase mb-2.5">
            Engineering Standards &nbsp;·&nbsp; Operational Discipline
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            Why Partner With Isolative Electricals
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-slate-300 leading-relaxed">
            Our testing and commissioning methodology is structured around technical accuracy,
            transparent reporting, and disciplined field safety.
          </p>
        </div>

        {/* Numbered Pillars Grid: 1 col on mobile, 2 cols on tablet, 3 cols on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {WHY_CHOOSE_US_DATA.map((item) => (
            <div
              key={item.number}
              className="group relative h-full min-h-[220px] sm:min-h-[240px] flex flex-col justify-between bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#EB962A]/40 rounded-xl p-6 sm:p-7 transition-all duration-200 shadow-sm"
            >
              <div>
                {/* Top Row: Icon and Number Indicator */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#EA5B25]/20 group-hover:bg-[#EA5B25] text-[#EB962A] group-hover:text-white flex items-center justify-center transition-colors duration-200 shrink-0">
                    {renderPillarIcon(item.icon)}
                  </div>
                  <span className="text-2xl font-mono font-bold text-[#EB962A]/80 group-hover:text-[#EB962A] transition-colors duration-200 tracking-wider">
                    {item.number}
                  </span>
                </div>

                {/* Standardized Card Heading */}
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2.5 break-words">
                  {item.title}
                </h3>
              </div>

              {/* Card Description */}
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed font-normal mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
