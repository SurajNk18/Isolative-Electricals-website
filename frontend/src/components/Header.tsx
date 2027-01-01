import { useSite } from '../data/site';
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';



export const Header: React.FC = () => {
  const { NAV_ITEMS, PAGE_TEXT: { Header: copy } } = useSite();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    }
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [mobileMenuOpen]);

  const handleGetQuote = () => {
    setMobileMenuOpen(false);
    navigate('/contact');
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] transition-all duration-200 ${
        isScrolled ? 'py-2.5 shadow-sm' : 'py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Identity (Isolative Electricals Logo) */}
        <Link
          to="/"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2A56] rounded"
          aria-label={copy.Isolative_Electricals_Private_Limited_Home}
        >
          <BrandLogo
            className={isScrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-11'}
          />
        </Link>

        {/* Zone 2: Primary Desktop Navigation Links */}
        <nav
          className="hidden xl:flex items-center gap-4 xl:gap-6"
          aria-label={copy.Primary_Navigation}
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2A56] ${
                  isActive
                    ? 'text-[#0F2A56] font-semibold'
                    : 'text-[#334155] hover:text-[#0F2A56]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-0.5 bg-[#F7931E] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Mobile Hamburger Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleGetQuote}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm ie-btn-primary shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
          >{copy.Get_a_Quote}</button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F2A56] hover:bg-[#F5F7FA] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F2A56]"
            id="menu-toggle" aria-expanded={mobileMenuOpen} aria-controls={mobileMenuOpen ? "mobile-links" : undefined}
            aria-label={mobileMenuOpen ? copy.closeNavigation : copy.openNavigation}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden max-h-[75dvh] overflow-y-auto bg-white border-b border-[#E2E8F0] px-4 pt-2.5 pb-4 shadow-md">
          <nav id="mobile-links" className="flex flex-col space-y-1" aria-label={copy.Mobile_Navigation}>
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#FFF7ED] text-[#0F2A56] border-l-2 border-[#F7931E] font-semibold'
                      : 'text-[#334155] hover:bg-[#F5F7FA] hover:text-[#0F2A56]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2.5 mt-2 border-t border-[#E2E8F0]">
              <button
                type="button"
                onClick={handleGetQuote}
                className="w-full py-2.5 px-4 text-center text-sm ie-btn-primary cursor-pointer"
              >{copy.Get_a_Quote}</button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
