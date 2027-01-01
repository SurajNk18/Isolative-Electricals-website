import { useSite } from '../data/site';
import React from 'react';
import {
  Compass,
  ClipboardCheck,
  Cpu,
  FileText,
  ShieldAlert,
  Users,
} from 'lucide-react';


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
  const { WHY_CHOOSE_US_DATA, PAGE_TEXT: { WhyChooseUsSection: copy } } = useSite();
  return (
    <section className="relative ie-section bg-[#0F2A56] text-white border-b border-[#1C3D75] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#F7931E] tracking-wider uppercase mb-2">{copy.Engineering_Standards_nbspnbsp_Operational_Discipline}</p>
          <h2 className="ie-heading-section text-white">{copy.Why_Partner_With_Isolative_Electricals}</h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-200 leading-relaxed">{copy.Our_testing_and_commissioning_methodology}</p>
        </div>

        {/* Numbered Pillars Grid: 1 col on mobile, 2 cols on tablet, 3 cols on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {WHY_CHOOSE_US_DATA.map((item) => (
            <div
              key={item.number}
              className="group relative h-full flex flex-col justify-between bg-white/[0.06] hover:bg-white/[0.11] border border-white/15 hover:border-[#F7931E]/60 rounded-xl p-5 sm:p-6 transition-all duration-150 shadow-xs"
            >
              <div>
                {/* Top Row: Icon and Number Indicator */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F7931E] group-hover:bg-[#E8601C] text-[#0F2A56] flex items-center justify-center transition-colors duration-150 shrink-0 shadow-xs">
                    {renderPillarIcon(item.icon)}
                  </div>
                  <span className="text-lg font-mono font-bold text-[#F7931E] transition-colors duration-150 tracking-wider">
                    {item.number}
                  </span>
                </div>

                {/* Standardized Card Heading */}
                <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight leading-snug mb-2 break-words">
                  {item.title}
                </h3>
              </div>

              {/* Card Description */}
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal mt-1">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
