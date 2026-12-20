import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Lock, ArrowUpRight, Languages } from 'lucide-react';
import { PageType } from '../types';
import { AppLink } from './AppLink';
import { PAGE_PATHS } from '../seo/meta.js';

export const Header: React.FC = () => {
  const { companyInfo, currentPage, setIsAdminOpen } = useData();
  const { lang, toggleLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string; page: PageType }[] = [
    { name: t.nav.home, page: 'home' },
    { name: t.nav.services, page: 'services' },
    { name: t.nav.projects, page: 'projects' },
    { name: t.nav.about, page: 'about' },
    { name: t.nav.blogs, page: 'blogs' },
    { name: t.nav.contact, page: 'contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 border-b border-[#E3DED6] ${
        isScrolled ? 'bg-[#FAF6F1]/95 backdrop-blur-md shadow-xs py-3.5' : 'bg-[#FAF6F1] py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo Mark */}
        <AppLink
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          aria-label={`${companyInfo.name} ${t.nav.home}`}
          className="flex items-center group cursor-pointer"
        >
          <div className="flex items-center">
            {companyInfo.logoUrl ? (
              <img
                src={companyInfo.logoUrl}
                alt={`${companyInfo.name} logo`}
                width={44}
                height={44}
                fetchPriority="high"
                decoding="async"
                className="h-10 sm:h-11 w-auto max-w-[140px] object-contain shrink-0 group-hover:scale-105 transition-transform"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            ) : (
              <div className="w-10 h-10 rounded-lg bg-[#273C8B] flex items-center justify-center text-white font-serif-display font-bold text-lg shadow-xs group-hover:scale-105 transition-transform shrink-0">
                M
              </div>
            )}
          </div>
        </AppLink>

        {/* Desktop Navigation Links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7 lg:gap-8">
          {navLinks.map((link) => {
            const isActive =
              currentPage === link.page ||
              (link.page === 'services' && currentPage === 'service') ||
              (link.page === 'blogs' && currentPage === 'blogPost');
            return (
              <AppLink
                key={link.page}
                to={PAGE_PATHS[link.page as keyof typeof PAGE_PATHS]}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium transition-colors relative py-1 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-[#273C8B] font-bold after:content-[\'\'] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#273C8B]'
                    : 'text-[#201F1B] hover:text-[#273C8B] after:content-[\'\'] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#273C8B] hover:after:w-full after:transition-all'
                }`}
              >
                {link.name}
              </AppLink>
            );
          })}
        </nav>

        {/* Header Right CTAs */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Language Switcher Button (English <-> বাংলা) */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.langSwitchAria}
            title={t.nav.langSwitchAria}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#273C8B]/30 bg-[#FDFDFB] text-xs font-semibold text-[#273C8B] hover:bg-[#273C8B] hover:text-white hover:border-[#273C8B] transition-all cursor-pointer shadow-2xs whitespace-nowrap"
          >
            <Languages className="w-3.5 h-3.5 shrink-0" />
            <span className={lang === 'en' ? 'font-bold' : 'font-mono tracking-wide'}>
              {t.nav.langSwitch}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsAdminOpen(true)}
            className="p-2 text-[#77736B] hover:text-[#273C8B] transition-colors rounded-full hover:bg-[#E3DED6]/50 cursor-pointer"
            title={t.nav.adminPanel}
            aria-label={t.nav.adminPanel}
          >
            <Lock className="w-4 h-4" />
          </button>

          <AppLink
            to="/contact"
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-xs hover:shadow-md active:scale-95 cursor-pointer whitespace-nowrap ${
              currentPage === 'contact'
                ? 'bg-[#1E2F70] text-white ring-2 ring-[#273C8B]'
                : 'bg-[#273C8B] text-white hover:bg-[#1E2F70]'
            }`}
          >
            <span>{t.nav.startProject}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </AppLink>
        </div>

        {/* Mobile Actions: Language Button + Admin + Hamburger */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.langSwitchAria}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[#273C8B]/30 bg-[#FDFDFB] text-xs font-semibold text-[#273C8B] hover:bg-[#273C8B] hover:text-white transition-colors cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 shrink-0" />
            <span>{t.nav.langSwitch}</span>
          </button>
          <button
            type="button"
            onClick={() => setIsAdminOpen(true)}
            className="p-2 text-[#77736B] hover:text-[#273C8B] transition-colors cursor-pointer"
            aria-label={t.nav.adminPanel}
          >
            <Lock className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#201F1B] hover:text-[#273C8B] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FAF6F1] border-b border-[#E3DED6] px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <AppLink
                key={link.page}
                to={PAGE_PATHS[link.page as keyof typeof PAGE_PATHS]}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-left text-base font-medium py-2 border-b border-[#E3DED6]/50 ${
                  currentPage === link.page ? 'text-[#273C8B] font-bold' : 'text-[#201F1B]'
                }`}
              >
                {link.name}
              </AppLink>
            ))}
          </div>
          <div className="pt-2">
            <AppLink
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#273C8B] text-white font-medium text-sm shadow-xs"
            >
              <span>{t.nav.startProject}</span>
              <ArrowUpRight className="w-4 h-4" />
            </AppLink>
          </div>
        </div>
      )}
    </header>
  );
};
