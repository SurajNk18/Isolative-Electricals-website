import { useSite } from '../data/site';
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


interface AboutSectionProps {
  onExploreServices?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onExploreServices }) => {
  const { ABOUT_CONTENT, PAGE_TEXT: { AboutSection: copy } } = useSite();
  const [showExtended, setShowExtended] = useState(false);
  const navigate = useNavigate();

  const handleExplore = () => {
    if (onExploreServices) {
      onExploreServices();
    } else {
      navigate('/services');
    }
  };

  return (
    <section id="about" className="py-20 lg:py-28 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Two-Column Editorial Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#A5370C] tracking-wider mb-2.5">{copy.Corporate_Overview_nbspnbsp_Engineering_Practice}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight">
              {ABOUT_CONTENT.heading}
            </h2>
            <div className="mt-5 w-16 h-1 bg-gradient-to-r from-[#EA5B25] to-[#EB962A] rounded-full" />
          </div>

          <div className="lg:col-span-7 space-y-5">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base sm:text-lg text-slate-600 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowExtended((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#234075] bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EA5B25]"
                aria-expanded={showExtended}
              >
                <span>{showExtended ? copy.collapseLabel : copy.expandLabel}</span>
                {showExtended ? (
                  <ChevronUp className="w-4 h-4 text-[#A5370C]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#A5370C]" />
                )}
              </button>

              <button
                type="button"
                onClick={handleExplore}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A5370C] hover:text-[#9A3412] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.Explore_Testing_Capabilities}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Vision, Mission & EHS Safety Panel when "Learn More" is clicked */}
        {showExtended && (
          <div className="mb-14 p-6 sm:p-8 rounded-xl bg-[#F8FAFC] border border-slate-200/90 transition-all duration-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {ABOUT_CONTENT.extendedPillars.map((pillar, idx) => (
                <div key={idx} className="space-y-2">
                  <p className="text-xs font-mono-tabular font-semibold text-[#A5370C]">{copy.text_0}{idx + 1} {copy.CORPORATE_COMMITMENT}</p>
                  <h3 className="text-lg font-bold text-[#234075]">{pillar.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Three Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {ABOUT_CONTENT.highlights.map((card) => (
            <div
              key={card.index}
              className="group relative bg-[#F8FAFC] hover:bg-white p-7 sm:p-8 rounded-xl border border-slate-200/90 hover:border-[#234075]/30 transition-all duration-150"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-sm font-mono-tabular font-semibold text-[#A5370C]">
                  {card.index}.
                </span>
                <span className="w-8 h-0.5 bg-slate-200 group-hover:bg-[#EB962A] transition-colors duration-150" />
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] mb-3 group-hover:text-[#234075] transition-colors duration-150">
                {card.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
