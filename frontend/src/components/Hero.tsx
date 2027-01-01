import { useSite } from '../data/site';
import React from 'react';
import { ArrowRight, Zap, CheckCircle } from 'lucide-react';


interface HeroProps {
  onExploreServices?: () => void;
  onRequestQuote?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreServices, onRequestQuote }) => {
  const { PAGE_TEXT: { Hero: copy }, PAGE_IMAGES: { heroSubstationImg } } = useSite();
  const heroImageSrc = heroSubstationImg;

  return (
    <section
      className="relative bg-[#0F2A56] text-white overflow-hidden min-h-[460px] lg:min-h-[520px] flex items-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${heroImageSrc})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Balanced navy gradient scrim for crisp readability while keeping field machinery clear */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(15, 42, 86, 0.90) 0%, rgba(15, 42, 86, 0.65) 45%, rgba(15, 42, 86, 0.24) 75%, rgba(15, 42, 86, 0.05) 100%)',
        }}
      />
      {/* Mobile vertical navy overlay */}
      <div
        className="absolute inset-0 pointer-events-none sm:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(15, 42, 86, 0.60) 0%, rgba(15, 42, 86, 0.25) 60%, rgba(15, 42, 86, 0.08) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 w-full">
        <div className="max-w-2xl space-y-5">
          {/* Engineering Discipline Kicker */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold text-[#F7931E] tracking-wider uppercase">
            <Zap className="w-3.5 h-3.5 text-[#F7931E]" />
            <span>{copy.HighVoltage_Testing_amp_Commissioning_Specialists}</span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.16] drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">{copy.Isolating_Problems}{' '}
            <span className="text-[#F7931E]">{copy.Delivering_Solutions}</span>
          </h1>

          {/* Subheading / Short Description */}
          <p className="text-sm sm:text-base md:text-[17px] text-slate-100 leading-relaxed max-w-xl font-normal drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">{copy.We_test_transformers_protection_relays}</p>

          {/* Key Value Badges */}
          <div className="flex flex-wrap gap-y-2 gap-x-5 pt-0.5 text-xs sm:text-sm text-slate-200 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-[#F7931E] shrink-0" />
              <span>{copy.Up_to_400_kV_Voltage}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-[#F7931E] shrink-0" />
              <span>{copy.Omicron_amp_Megger_Fleet}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-[#F7931E] shrink-0" />
              <span>{copy.Strict_IS_amp_IEC_Compliance}</span>
            </div>
          </div>

          {/* Call-to-Action: One prominent main Orange button with Navy text */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-[15px] ie-btn-primary shadow-md cursor-pointer shrink-0"
            >
              <span>{copy.Request_a_Technical_Quotation}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white/95 hover:text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-colors duration-150 backdrop-blur-sm cursor-pointer shrink-0"
            >
              <span>{copy.Explore_Services}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
