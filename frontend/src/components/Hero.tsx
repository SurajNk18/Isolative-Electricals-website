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
      className="relative bg-[#0B1528] text-white overflow-hidden min-h-[580px] lg:min-h-[640px] flex items-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${heroImageSrc})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* High-clarity balanced gradient overlay: darker on the left behind text (25-30% effective weight), transparent toward the right for substation & engineers */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(11, 21, 40, 0.78) 0%, rgba(11, 21, 40, 0.48) 35%, rgba(11, 21, 40, 0.15) 65%, rgba(11, 21, 40, 0.0) 100%)',
        }}
      />
      {/* Light mobile scrim to maintain contrast on narrow screens while keeping full clarity */}
      <div
        className="absolute inset-0 pointer-events-none sm:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(11, 21, 40, 0.35) 0%, rgba(11, 21, 40, 0.15) 60%, rgba(11, 21, 40, 0.05) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 w-full">
        <div className="max-w-3xl space-y-6">
          {/* Engineering Discipline Kicker */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-[#EB962A] tracking-wider uppercase">
            <Zap className="w-3.5 h-3.5 text-[#EA5B25]" />
            <span>{copy.HighVoltage_Testing_amp_Commissioning_Specialists}</span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12] drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">{copy.Isolating_Problems}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA5B25] to-[#EB962A]">{copy.Delivering_Solutions}</span>
          </h1>

          {/* Subheading / Value Proposition */}
          <p className="text-base sm:text-lg md:text-xl text-slate-100 leading-relaxed max-w-2xl font-normal drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]">{copy.We_test_transformers_protection_relays}</p>

          {/* Key Value Badges */}
          <div className="flex flex-wrap gap-y-2 gap-x-5 pt-1 text-xs sm:text-sm text-slate-300 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#EA5B25] shrink-0" />
              <span>{copy.Up_to_400_kV_Voltage}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#EA5B25] shrink-0" />
              <span>{copy.Omicron_amp_Megger_Fleet}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#EA5B25] shrink-0" />
              <span>{copy.Strict_IS_amp_IEC_Compliance}</span>
            </div>
          </div>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-3 sm:pt-4">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-all duration-150 shadow-md hover:shadow-lg cursor-pointer shrink-0"
            >
              <span>{copy.Request_a_Technical_Quotation}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors duration-150 backdrop-blur-sm cursor-pointer shrink-0"
            >
              <span>{copy.Explore_Services}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
