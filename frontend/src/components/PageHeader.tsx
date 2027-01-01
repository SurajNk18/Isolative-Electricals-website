import { useSite } from '../data/site';
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumbCurrent: string;
  kicker?: string;
  backgroundImage?: string;
  backgroundOverlayOpacity?: number;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  breadcrumbCurrent,
  kicker,
  backgroundImage,
  backgroundOverlayOpacity = 0.6,
}) => {
  const { SITE_CONFIG, PAGE_TEXT: { PageHeader: copy } } = useSite();
  return (
    <section
      className="relative bg-[#0F2A56] text-white overflow-hidden border-b border-[#1C3D75] bg-cover bg-center bg-no-repeat"
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }
          : undefined
      }
    >
      {/* Balanced Navy Overlay for crisp text readability */}
      {backgroundImage && (
        <>
          <div
            className="absolute inset-0 bg-[#0F2A56] pointer-events-none"
            style={{ opacity: Math.max(0.55, backgroundOverlayOpacity) }}
          />
          <div
            className="absolute inset-0 pointer-events-none hidden md:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(15,42,86,0.72) 0%, rgba(15,42,86,0.45) 48%, rgba(15,42,86,0.14) 78%, transparent 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 pointer-events-none block md:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(15,42,86,0.72) 0%, rgba(15,42,86,0.38) 65%, transparent 100%)',
            }}
            aria-hidden="true"
          />
        </>
      )}

      {/* Subtle architectural grid texture when no custom image */}
      {!backgroundImage && (
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(247, 147, 30, 0.35) 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label={copy.Breadcrumb}
          className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-200 mb-3"
        >
          <Link
            to="/"
            className="hover:text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#F7931E] rounded"
          >{copy.Home}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" aria-hidden="true" />
          <span className="text-[#F7931E] font-semibold" aria-current="page">
            {breadcrumbCurrent}
          </span>
        </nav>

        {/* Corporate Kicker */}
        <p className="text-xs font-semibold text-[#F7931E] tracking-wider uppercase mb-2">
          {kicker ?? SITE_CONFIG.companyName}
        </p>

        {/* Page Title */}
        <h1 className="ie-heading-page text-white mb-2.5">
          {title}
        </h1>

        {/* Subtitle / Description */}
        <p className="max-w-2xl text-sm sm:text-base text-slate-100 leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Corporate Accent Line */}
      <div className="ie-accent-strip" />
    </section>
  );
};
