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
      className="relative bg-[#0B1528] text-white overflow-hidden border-b border-slate-800 bg-cover bg-center bg-no-repeat"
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
      {/* Light-to-medium Dark Navy Overlay (20-30% opacity) for high image brightness and clear equipment visibility */}
      {backgroundImage && (
        <>
          <div
            className="absolute inset-0 bg-[#0B1528] pointer-events-none"
            style={{ opacity: Math.max(0.5, backgroundOverlayOpacity) }}
          />
          {/* Subtle directional gradient only where text appears, keeping the substation and transformers bright & clearly visible */}
          <div
            className="absolute inset-0 pointer-events-none hidden md:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(11,21,40,0.55) 0%, rgba(11,21,40,0.35) 45%, rgba(11,21,40,0.08) 75%, transparent 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 pointer-events-none block md:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,21,40,0.60) 0%, rgba(11,21,40,0.30) 65%, transparent 100%)',
            }}
            aria-hidden="true"
          />
        </>
      )}

      {/* Subtle Electrical Grid Overlay (when no custom image is specified) */}
      {!backgroundImage && (
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(234, 91, 37, 0.4) 1px, transparent 1px), radial-gradient(rgba(35, 64, 117, 0.6) 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
            backgroundPosition: '0 0, 16px 16px',
          }}
          aria-hidden="true"
        />
      )}

      {/* Decorative Gradient Accents */}
      {!backgroundImage && (
        <>
          <div
            className="absolute -top-24 -right-24 w-96 h-96 bg-[#EA5B25]/10 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#234075]/30 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label={copy.Breadcrumb}
          className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 mb-4"
        >
          <Link
            to="/"
            className="hover:text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#EA5B25] rounded"
          >{copy.Home}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
          <span className="text-[#EB962A] font-medium" aria-current="page">
            {breadcrumbCurrent}
          </span>
        </nav>

        {/* Corporate Kicker */}
        <p className="text-xs font-semibold text-orange-200 tracking-wider uppercase mb-2">
          {kicker ?? SITE_CONFIG.companyName}
        </p>

        {/* Page Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
          {title}
        </h1>

        {/* Subtitle / Description */}
        <p className="max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Corporate Accent Line */}
      <div className="h-1 bg-gradient-to-r from-[#EA5B25] via-[#EB962A] to-[#234075]" />
    </section>
  );
};
