import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Menu, X, Lock, ArrowUpRight } from 'lucide-react';
import { PageType } from '../types';
import { AppLink } from './AppLink';
import { PAGE_PATHS } from '../seo/meta.js';

export const Header: React.FC = () => {
  const { companyInfo, currentPage, setIsAdminOpen } = useData();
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
    { name: 'Home', page: 'home' },
    { name: 'Services', page: 'services' },
    { name: 'Projects', page: 'projects' },
    { name: 'About', page: 'about' },
    { name: 'Blogs', page: 'blogs' },
    { name: 'Contact', page: 'contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 border-b border-[#E3DED6] ${
        isScrolled ? 'bg-[#FAF6F1]/95 backdrop-blur-md shadow-xs py-3.5' : 'bg-[#FAF6F1] py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Wordmark / Full Image Logo */}
        <AppLink
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          aria-label={`${companyInfo.name} home`}
          className="flex items-center group cursor-pointer"
        >
          {companyInfo.logoUrl ? (
            <img
              src={companyInfo.logoUrl}
              alt={`${companyInfo.name} logo`}
              width={183}
              height={48}
              fetchPriority="high"
              decoding="async"
              className="h-10 sm:h-12 w-auto max-w-[220px] object-contain shrink-0 group-hover:scale-105 transition-transform"
              onError={(e) => {
                // Fallback if image fails to load
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#273C8B] flex items-center justify-center text-white font-serif-display font-bold text-lg shadow-xs group-hover:scale-105 transition-transform shrink-0">
                M
              </div>
              <div className="flex flex-col">
                <span className="font-serif-display text-xl sm:text-2xl font-bold tracking-tight text-[#201F1B] leading-none">
                  {companyInfo.name}
                </span>
                <span className="text-[10px] tracking-widest text-[#77736B] uppercase mt-0.5 font-medium">
                  Software & AI Studio
                </span>
              </div>
            </div>
          )}
        </AppLink>

        {/* Desktop Navigation Links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = currentPage === link.page || (link.page === 'services' && currentPage === 'service') || (link.page === 'blogs' && currentPage === 'blogPost');
            return (
              <AppLink
                key={link.name}
                to={PAGE_PATHS[link.page as keyof typeof PAGE_PATHS]}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium transition-colors relative py-1 cursor-pointer ${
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
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => setIsAdminOpen(true)}
            className="p-2 text-[#77736B] hover:text-[#273C8B] transition-colors rounded-full hover:bg-[#E3DED6]/50"
            title="Admin CMS Settings"
            aria-label="Admin panel"
          >
            <Lock className="w-4 h-4" />
          </button>

          <AppLink
            to="/contact"
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-xs hover:shadow-md active:scale-95 cursor-pointer ${
              currentPage === 'contact'
                ? 'bg-[#1E2F70] text-white ring-2 ring-[#273C8B]'
                : 'bg-[#273C8B] text-white hover:bg-[#1E2F70]'
            }`}
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </AppLink>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => setIsAdminOpen(true)}
            className="p-2 text-[#77736B] hover:text-[#273C8B] transition-colors"
            aria-label="Admin panel"
          >
            <Lock className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#201F1B] hover:text-[#273C8B] transition-colors"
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
                key={link.name}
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
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </AppLink>
          </div>
        </div>
      )}
    </header>
  );
};
