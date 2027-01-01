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
    <section id="about" className="ie-section bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Two-Column Editorial Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
          <div className="lg:col-span-5">
            <p className="ie-kicker mb-2">{copy.Corporate_Overview_nbspnbsp_Engineering_Practice}</p>
            <h2 className="ie-heading-section text-[#0F2A56]">
              {ABOUT_CONTENT.heading}
            </h2>
            <div className="mt-3.5 w-16 h-1 bg-gradient-to-r from-[#F7931E] to-[#E8601C] rounded-full" />
          </div>

          <div className="lg:col-span-7 space-y-4">
            {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-[#334155] leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowExtended((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F2A56] bg-[#EFF4FA] hover:bg-[#E2E8F0] border border-[#CBD5E1] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                aria-expanded={showExtended}
              >
                <span>{showExtended ? copy.collapseLabel : copy.expandLabel}</span>
                {showExtended ? (
                  <ChevronUp className="w-4 h-4 text-[#B44B10]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#B44B10]" />
                )}
              </button>

              <button
                type="button"
                onClick={handleExplore}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2A56] hover:text-[#B44B10] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.Explore_Testing_Capabilities}</span>
                <ArrowRight className="w-4 h-4 text-[#B44B10]" />
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Vision, Mission & EHS Safety Panel when "Learn More" is clicked */}
        {showExtended && (
          <div className="mb-10 p-6 sm:p-7 rounded-xl bg-[#F5F7FA] border border-[#E2E8F0] transition-all duration-150">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ABOUT_CONTENT.extendedPillars.map((pillar, idx) => (
                <div key={idx} className="space-y-1.5">
                  <p className="text-xs font-mono-tabular font-semibold text-[#B44B10]">{copy.text_0}{idx + 1} {copy.CORPORATE_COMMITMENT}</p>
                  <h3 className="text-base font-semibold text-[#0F2A56]">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Three Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_CONTENT.highlights.map((card) => (
            <div
              key={card.index}
              className="group relative ie-card bg-[#F5F7FA] hover:bg-white p-6 hover:border-[#F7931E]/60 hover:shadow-md transition-all duration-150"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono-tabular font-semibold text-[#B44B10]">
                  {card.index}.
                </span>
                <span className="w-8 h-0.5 bg-[#CBD5E1] group-hover:bg-[#F7931E] transition-colors duration-150" />
              </div>

              <h3 className="text-base sm:text-lg font-semibold text-[#0F2A56] mb-2 transition-colors duration-150">
                {card.title}
              </h3>

              <p className="text-sm text-[#334155] leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
