import { useSite } from '../data/site';
import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ClientItem } from '../data/companyData';

/**
 * Renders faithful vector brand lockups matching each of the 29 clients,
 * preserving original aspect ratio, colors, and styling without cropping.
 */
export const ClientLogoMark: React.FC<{ client: ClientItem }> = ({ client }) => {
  const { PAGE_TEXT: { ClientsSection: copy } } = useSite();
  if (client.logoUrl) {
    return (
      <img loading="lazy" decoding="async"
        src={client.logoUrl}
        alt={client.name}
        referrerPolicy="no-referrer"
        className="max-h-12 sm:max-h-14 w-auto max-w-[85%] object-contain mx-auto"
      />
    );
  }

  switch (client.id) {
    case 'tata-power':
      return (
        <div className="flex flex-col items-center justify-center text-[#0066B3] select-none">
          <svg viewBox="0 0 60 32" className="h-6 sm:h-7 w-auto mb-0.5" fill="#0066B3">
            <ellipse cx="30" cy="16" rx="24" ry="12" fill="none" stroke="#0066B3" strokeWidth="2.5" />
            <path d="M12 14 C 22 10, 38 10, 48 14 L 45 18 C 37 15, 23 15, 15 18 Z" />
            <rect x="27" y="13" width="6" height="15" rx="1" />
          </svg>
          <span className="text-[10px] sm:text-[11px] font-extrabold tracking-widest leading-none">{copy.TATA}</span>
          <span className="text-[11px] sm:text-xs font-extrabold tracking-wider mt-0.5">{copy.TATA_POWER}</span>
        </div>
      );

    case 'jsw-energy':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <div className="relative flex items-center">
            <span className="text-xl sm:text-2xl font-black italic tracking-tight text-[#1B4EA0]">{copy.JSW}</span>
            <span className="w-3.5 h-1.5 bg-[#E31E24] rounded-full -ml-2 -mt-3.5 rotate-[-18deg]" />
          </div>
          <span className="text-xs sm:text-sm font-bold text-[#1B4EA0] -mt-1">{copy.Energy}</span>
        </div>
      );

    case 'toshiba':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <span className="text-lg sm:text-xl font-black tracking-tight text-[#E60012]">{copy.TOSHIBA}</span>
          <span className="text-[9px] sm:text-[10px] font-bold text-slate-800 tracking-tight flex items-center gap-0.5">{copy.Leading_Innovation} <span className="text-[#E60012] font-black">{copy.gtgtgt}</span>
          </span>
        </div>
      );

    case 'acg':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <div className="px-3.5 py-1 rounded-full bg-[#E31837] text-white font-black text-sm sm:text-base tracking-wider italic">{copy.ACG}</div>
          <span className="text-[9.5px] sm:text-[10px] font-semibold text-[#E31837] mt-1">{copy.Make_it_better}</span>
        </div>
      );

    case 'schreiber':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <div className="flex items-center gap-1 self-end mr-1.5 -mb-1">
            <span className="w-1.5 h-1.5 bg-emerald-500 rotate-45 inline-block" />
            <span className="w-1.5 h-1.5 bg-amber-400 rotate-45 inline-block" />
            <span className="w-1.5 h-1.5 bg-orange-500 rotate-45 inline-block" />
          </div>
          <span className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight">{copy.Schreiber}</span>
        </div>
      );

    case 'schneider-electric':
      return (
        <div className="flex flex-col items-center justify-center text-[#009530] select-none">
          <span className="text-lg sm:text-xl font-extrabold tracking-tight leading-none">{copy.Schneider}</span>
          <span className="text-[11px] sm:text-xs font-semibold tracking-wider self-end">{copy.Electric}</span>
        </div>
      );

    case 'kirloskar-electric':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <div className="w-8 h-8 rounded bg-[#1F6E7A] flex items-center justify-center text-white text-[9px] font-serif italic font-bold mb-1">{copy.Kirloskar}</div>
          <span className="text-[9px] font-extrabold text-slate-800 tracking-wider">{copy.KIRLOSKAR_ELECTRIC}</span>
        </div>
      );

    case 'nipro':
      return (
        <div className="flex items-center gap-1.5 select-none">
          <svg viewBox="0 0 36 24" className="w-7 h-5 sm:w-8 sm:h-6 shrink-0" fill="none">
            <path
              d="M6 18 C 2 12, 8 4, 15 10 L 21 15 C 28 21, 34 13, 30 7"
              stroke="#004098"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M6 7 C 10 3, 16 7, 20 13 C 24 19, 30 20, 32 16"
              stroke="#004098"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <div className="text-left">
            <span className="block text-sm sm:text-base font-black text-[#004098] leading-none">{copy.NIPRO}</span>
            <span className="block text-[8px] sm:text-[8.5px] font-semibold text-[#004098] mt-0.5">{copy.Live_Longer_Live_Better}</span>
          </div>
        </div>
      );

    case 'sterling-and-wilson':
      return (
        <div className="flex items-center gap-1.5 select-none">
          <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 tracking-wider border-b-2 border-[#EA5B25] pb-0.5">{copy.STERLING_amp_WILSON}</span>
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#A5370C] shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 22 12 12 22 2 12" />
          </svg>
        </div>
      );

    case 'hoganas':
      return (
        <div className="flex items-center gap-2 select-none">
          <span className="text-base sm:text-lg font-extrabold text-[#12284C] tracking-tight">{copy.Hgans}</span>
          <div className="w-5 h-5.5 rounded-xs bg-[#12284C] text-white text-[10px] font-bold flex items-center justify-center">{copy.H}</div>
        </div>
      );

    case 'kraft-powercon':
      return (
        <div className="flex flex-col items-start justify-center select-none">
          <span className="text-[11px] sm:text-xs font-black text-slate-900 tracking-tight leading-none">{copy.KRAFT}</span>
          <span className="text-xs sm:text-sm font-black text-slate-900 tracking-tight leading-tight">{copy.POWERCON}</span>
        </div>
      );

    case 'esskay':
      return (
        <div className="flex items-center gap-2 select-none">
          <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#0095D9] text-white font-bold text-xs flex items-center justify-center rounded-xs">{copy.text_1}</div>
          <span className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">{copy.Ess}<span className="text-[#0095D9]">{copy.k}</span>{copy.ay}</span>
        </div>
      );

    case 'lnt-construction':
      return (
        <div className="flex items-center gap-2 select-none">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-slate-700 flex items-center justify-center text-[9px] sm:text-[10px] font-black text-slate-800 shrink-0">{copy.LampT}</div>
          <div className="text-left">
            <span className="block text-[11px] sm:text-xs font-bold text-slate-800 leading-tight">{copy.LampT_Construction}</span>
            <span className="block text-[7.5px] sm:text-[8px] italic text-slate-500">{copy.Water_amp_Effluent_Treatment}</span>
          </div>
        </div>
      );

    case 'skyfri-energy':
      return (
        <div className="flex items-baseline gap-1 select-none">
          <span className="text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight">{copy.Skyfri}</span>
          <span className="text-xs font-semibold text-[#0284C7]">{copy.Energy}</span>
        </div>
      );

    case 'inspire-clean-energy':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full border-2 border-[#A61C5C] flex items-center justify-center text-[9px] text-[#A61C5C] font-bold">
              ✦
            </span>
            <span className="text-base sm:text-lg font-bold text-[#A61C5C] tracking-tight">{copy.inspire}</span>
          </div>
          <span className="text-[8px] sm:text-[9px] font-semibold text-slate-500 tracking-widest uppercase">{copy.CLEAN_ENERGY}</span>
        </div>
      );

    case 'sudhir':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#E31E24] via-amber-400 to-[#1B4EA0] inline-block" />
            <span className="text-sm sm:text-base font-black text-[#12284C] tracking-wide">{copy.SUDHIR}</span>
          </div>
          <span className="text-[8px] text-slate-500 font-medium">{copy.Powering_The_Future}</span>
        </div>
      );

    case 'kec-international':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <span className="text-xl sm:text-2xl font-black text-[#1B3F8B] tracking-tight leading-none">{copy.KEC}</span>
          <span className="text-[7px] sm:text-[7.5px] font-semibold text-slate-600 tracking-wider mt-0.5">{copy.KEC_INTERNATIONAL_LIMITED}</span>
        </div>
      );

    case 'shree-renuka-sugars':
      return (
        <div className="flex items-center gap-2 select-none">
          <span className="text-xl sm:text-2xl font-black text-[#4EA63B] leading-none">श्री</span>
          <div className="text-left leading-none">
            <span className="block text-[9px] sm:text-[10px] font-bold text-[#4EA63B]">{copy.SHREE}</span>
            <span className="block text-[9px] sm:text-[10px] font-bold text-[#4EA63B]">{copy.RENUKA}</span>
            <span className="block text-[9px] sm:text-[10px] font-extrabold text-[#1E5631]">{copy.SUGARS}</span>
          </div>
        </div>
      );

    case 'bhageria-industries':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <div className="w-6 h-7 rounded-r-full bg-[#D9232A] text-white font-black text-sm sm:text-base flex items-center justify-center">{copy.B}</div>
          <span className="text-[8.5px] sm:text-[9px] font-bold text-[#D9232A] mt-1">{copy.Bhageria_Industries_Limited}</span>
        </div>
      );

    case 'volt-age-energy':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <div className="w-6 h-6 rounded-full bg-amber-300 border-2 border-emerald-600 flex items-center justify-center text-[#1B3F8B] font-black text-xs">{copy.V}</div>
          <span className="text-[9px] sm:text-[10px] font-extrabold text-[#1B3F8B] tracking-wider mt-0.5">{copy.VOLTAGE}</span>
          <span className="text-[7px] font-semibold text-emerald-700 tracking-wider">{copy.ENERGY_PVT_LTD}</span>
        </div>
      );

    case 'amplus-solar':
      return (
        <div className="flex items-center gap-2 select-none">
          <div className="w-8 h-8 bg-[#004B87] text-white flex flex-col items-center justify-center rounded-xs shrink-0">
            <span className="text-[11px] font-black leading-none">{copy.M}</span>
            <span className="text-[6.5px] tracking-wider text-amber-400 font-bold mt-0.5">{copy.SOLAR}</span>
          </div>
          <div className="text-left leading-tight">
            <span className="block text-[9.5px] sm:text-[10px] font-extrabold text-[#004B87]">{copy.AMPLUS_SOLAR}</span>
            <span className="block text-[7px] text-slate-500">{copy.A_member_of_Gentari_group}</span>
          </div>
        </div>
      );

    case 'jubilant-ingrevia':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <div className="w-6 h-4.5 rounded-t-full bg-gradient-to-r from-[#005CAB] via-amber-300 to-emerald-500 mb-1" />
          <span className="text-[10px] sm:text-[11px] font-extrabold italic text-[#004B87] leading-none">{copy.JUBILANT}</span>
          <span className="text-[9px] sm:text-[10px] font-bold text-[#12284C] tracking-wider">{copy.INGREVIA}</span>
        </div>
      );

    case 'meil':
      return (
        <div className="flex items-center gap-2 select-none">
          <div className="w-6 h-6 bg-[#E31E24] text-white font-black text-xs sm:text-sm flex items-center justify-center rounded-xs">{copy.M_}</div>
          <span className="text-xl sm:text-2xl font-black text-[#004B87] tracking-tight">{copy.meil}</span>
        </div>
      );

    case 'shreetech':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <div className="flex items-center gap-1">
            <span className="text-[#0095D9] font-black text-sm">❖</span>
            <span className="text-xs sm:text-sm font-extrabold text-[#0066B3]">{copy.Shr}<span className="text-[#E31E24]">{copy.ee}</span>{copy.Tech}</span>
          </div>
          <span className="text-[7.5px] font-semibold text-[#0066B3]">{copy.We_Engineer_Infinite_Possibilities}</span>
        </div>
      );

    case 'kalpa-taru':
      return (
        <div className="flex items-center gap-2 select-none">
          <div className="w-5 h-5 bg-[#29A8DF] rounded-xs shrink-0" />
          <div className="text-left leading-tight">
            <span className="block text-[11px] sm:text-xs font-black text-slate-800 tracking-tight">{copy.KALPATARU}</span>
            <span className="block text-[7px] font-bold text-slate-600">{copy.POWER_TRANSMISSION_LIMITED}</span>
          </div>
        </div>
      );

    case 'cleanmax':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <span className="text-base sm:text-lg font-bold tracking-tight">
            <span className="text-[#58A618]">{copy.Clean}</span>
            <span className="text-slate-600">{copy.Max}</span>
          </span>
          <span className="px-1.5 py-0.5 bg-[#58A618] text-white text-[6.5px] font-bold tracking-widest uppercase">{copy.POWERING_SUSTAINABILITY}</span>
        </div>
      );

    case 'onix-renewable':
      return (
        <div className="flex items-center gap-1.5 select-none">
          <div className="w-6 h-6 rounded-full border-2 border-[#008C72] flex items-center justify-center text-[#008C72] font-bold text-[11px]">
            ⚡
          </div>
          <div className="text-left leading-none">
            <span className="block text-base sm:text-lg font-extrabold text-[#12284C]">{copy.onix}</span>
            <span className="block text-[7.5px] font-semibold text-slate-500">{copy.Renewable_Limited}</span>
          </div>
        </div>
      );

    case 'lnw-construction':
      return (
        <div className="flex flex-col items-center justify-center select-none">
          <div className="flex items-center gap-1.5">
            <span className="text-amber-500 font-black text-xs">▲</span>
            <span className="text-base sm:text-lg font-black text-[#4A3B32] tracking-tight">{copy.LampW}</span>
          </div>
          <span className="text-[7px] font-bold text-slate-500 tracking-wider">{copy.BUILDING_WITH_INTEGRITY}</span>
        </div>
      );

    default: return <span className="font-semibold text-[#234075]">{client.name}</span>;
    case 'paranjape-autocast':
      return (
        <div className="flex items-center gap-2 select-none">
          <div className="w-6 h-7 rounded-b-full border-2 border-slate-900 flex items-center justify-center text-[9px] font-black text-[#D9232A]">{copy.PA}</div>
          <div className="text-left leading-tight">
            <span className="block text-[9px] font-black text-[#B91C1C]">{copy.PARANJAPE}</span>
            <span className="block text-[9px] font-black text-[#B91C1C]">{copy.AUTOCAST}</span>
            <span className="block text-[8px] font-extrabold text-[#B91C1C]">{copy.PVT_LTD}</span>
          </div>
        </div>
      );
  }
};

export const ClientsSection: React.FC = () => {
  const { CLIENTS_LIST } = useSite();
  return CLIENTS_LIST.length ? <Carousel key={CLIENTS_LIST.length} /> : null;
};

const Carousel: React.FC = () => {
  const { CLIENTS_LIST, PAGE_TEXT: { ClientsSection: copy } } = useSite();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(5);
  const [containerWidth, setContainerWidth] = useState<number>(() => {
    return typeof window !== 'undefined' ? Math.min(window.innerWidth - 32, 1280) : 1200;
  });
  const [paused, setPaused] = useState(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Total original clients count: 29
  const totalOriginal = CLIENTS_LIST.length;

  // Programmatically duplicate the client logo sequence 3 times for a seamless, continuous infinite loop
  const duplicatedClients = useMemo(() => {
    return [...CLIENTS_LIST, ...CLIENTS_LIST, ...CLIENTS_LIST];
  }, [CLIENTS_LIST]);

  // Check reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  // Update visible count responsively: 5 on desktop, 3 on tablet, 2 on mobile
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setVisibleCount(2);
      } else if (width < 1024) {
        setVisibleCount(3);
      } else {
        setVisibleCount(5);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Measure container width accurately using ResizeObserver
  useEffect(() => {
    if (!containerRef.current) return;
    const updateSize = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Gap between cards in pixels based on viewport
  const gap = visibleCount === 2 ? 12 : visibleCount === 3 ? 16 : 20;

  // Step translation per card, ensuring visibleCount cards fit the container exactly
  const step = useMemo(() => {
    if (containerWidth <= 0) return 240;
    return (containerWidth + gap) / visibleCount;
  }, [containerWidth, visibleCount, gap]);

  // Card width derived so visibleCount cards + (visibleCount - 1) gaps === containerWidth
  const cardWidth = Math.max(step - gap, 80);

  // Advance to next logo
  const slideNext = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  // Slide to previous logo with seamless underflow boundary handling
  const slidePrev = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    if (currentIndex <= 0) {
      // If at start, jump instantly to duplicate sequence (totalOriginal) with transition disabled,
      // force layout reflow, then smoothly animate to totalOriginal - 1
      const track = trackRef.current;
      if (track) {
        track.style.transition = 'none';
        track.style.transform = `translate3d(-${totalOriginal * step}px, 0px, 0px)`;
        void track.offsetHeight; // Force synchronous browser reflow
      }
      setIsTransitioning(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (track) {
            track.style.transition = prefersReducedMotion ? 'none' : 'transform 800ms linear';
          }
          setCurrentIndex(totalOriginal - 1);
        });
      });
    } else {
      setIsTransitioning(true);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex, totalOriginal, step, prefersReducedMotion]);

  // Handle transition end: seamlessly reset to position 0 when crossing totalOriginal boundary
  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    // Only respond to transitions originating on the track element itself
    if (e.target !== trackRef.current) return;
    if (e.propertyName !== 'transform') return;

    isAnimatingRef.current = false;

    if (currentIndex >= totalOriginal) {
      const track = trackRef.current;
      if (track) {
        // Instantly snap track to 0 position without animation
        track.style.transition = 'none';
        track.style.transform = 'translate3d(0px, 0px, 0px)';
        void track.offsetHeight; // Force layout flush so browser commits 0 position immediately
      }
      setIsTransitioning(false);
      setCurrentIndex(0);

      // Re-arm smooth transition for subsequent slides
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          if (track) {
            track.style.transition = prefersReducedMotion ? 'none' : 'transform 800ms linear';
          }
        });
      });
    }
  };

  // Automatically slide the logos every 3 seconds with smooth linear movement
  useEffect(() => {
    if (paused || isHovered || prefersReducedMotion) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      slideNext();
    }, 3000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [paused, isHovered, prefersReducedMotion, slideNext]);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        slideNext();
      } else {
        slidePrev();
      }
    }
    touchStartX.current = null;
  };

  // Calculate translation offset in pixels
  const translateX = currentIndex * step;

  // Normalized active index for display badge (1 to 29)
  const displayIndex = (currentIndex % totalOriginal) + 1;

  return (
    <section
      id="clients"
      className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200/80 overflow-hidden select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsHovered(true)}
      onBlurCapture={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Controls — Tightened vertical space */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="text-xs font-semibold text-[#A5370C] tracking-wider uppercase mb-1.5">{copy.Our_Trusted_Clients_nbspnbsp_Power}</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight">{copy.Trusted_by_Leading_Industrial_amp}</h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">{copy.Serving_premier_utilities_energy_developers}</p>
          </div>

          {/* Interactive Navigation Controls & Status Indicator */}
          <div className="flex items-center gap-3 flex-wrap self-start sm:self-auto shrink-0">
            {/* Live Auto-slide Indicator Badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/80 text-xs text-slate-500 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EA5B25] animate-pulse" />
              <span>
                {displayIndex} / {totalOriginal}
              </span>
              {isHovered && <span className="text-[10px] text-amber-600 font-sans ml-1">{copy.Paused}</span>}
            </div>

            {!prefersReducedMotion && (
            <button type="button" className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#234075]"
              onClick={() => setPaused(value => !value)}>
              {paused ? 'Resume' : 'Pause'} {copy.carousel}</button>
          )}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={slidePrev}
                aria-label={copy.Slide_to_previous_logo}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white border border-slate-200 text-[#234075] hover:text-[#EA5B25] hover:border-[#EA5B25]/50 hover:bg-orange-50/40 flex items-center justify-center transition-all duration-150 cursor-pointer shadow-2xs focus-visible:outline-2 focus-visible:outline-[#EA5B25]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={slideNext}
                aria-label={copy.Slide_to_next_logo}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white border border-slate-200 text-[#234075] hover:text-[#EA5B25] hover:border-[#EA5B25]/50 hover:bg-orange-50/40 flex items-center justify-center transition-all duration-150 cursor-pointer shadow-2xs focus-visible:outline-2 focus-visible:outline-[#EA5B25]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Viewport Container */}
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Animated Sliding Multi-Item Track with Smooth Linear Movement & Zero-Jump Seamless Loop */}
          <div
            ref={trackRef}
            onTransitionEnd={handleTransitionEnd}
            className="flex will-change-transform"
            style={{
              transform: `translate3d(-${translateX}px, 0px, 0px)`,
              transition:
                isTransitioning && !prefersReducedMotion ? 'transform 800ms linear' : 'none',
              gap: `${gap}px`,
            }}
          >
            {duplicatedClients.map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                style={{
                  width: `${cardWidth}px`,
                  flexShrink: 0,
                }}
                className="group bg-[#F8FAFC] hover:bg-white rounded-xl border border-slate-200/90 hover:border-[#EA5B25]/40 h-24 sm:h-28 flex flex-col items-center justify-center p-2.5 sm:p-3 text-center transition-colors duration-200 shadow-2xs hover:shadow-xs select-none"
                title={`${client.name} — ${client.sectorLabel}`}
              >
                <ClientLogoMark client={client} />
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Progress Line */}
        <div className="mt-6 sm:mt-7 max-w-xs mx-auto">
          <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#EA5B25] to-[#EB962A] rounded-full"
              style={{
                width: `${(displayIndex / totalOriginal) * 100}%`,
                transition: isTransitioning && !prefersReducedMotion ? 'width 800ms linear' : 'none',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
