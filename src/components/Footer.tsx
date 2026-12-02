import React from 'react';
import { useData } from '../context/DataContext';
import { Lock } from 'lucide-react';
import { NewsletterSignup } from './NewsletterSignup';

export const Footer: React.FC = () => {
  const { companyInfo, setCurrentPage, setIsAdminOpen } = useData();

  return (
    <footer className="bg-[#FAF6F1] border-t border-[#E3DED6] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Newsletter Signup Band */}
        <NewsletterSignup />

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E3DED6]">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center">
              {companyInfo.logoUrl ? (
                <img
                  src={companyInfo.logoUrl}
                  alt={companyInfo.name}
                  className="h-10 sm:h-12 w-auto max-w-[220px] object-contain shrink-0"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              ) : (
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#273C8B] flex items-center justify-center text-white font-serif-display font-bold text-lg shrink-0">
                    M
                  </div>
                  <span className="font-serif-display text-2xl font-bold tracking-tight text-[#201F1B]">
                    {companyInfo.name}
                  </span>
                </div>
              )}
            </div>
            
            <p className="text-base font-serif-display italic text-[#273C8B] font-normal">
              "{companyInfo.tagline}"
            </p>

            <p className="text-xs text-[#77736B] leading-relaxed max-w-sm">
              Modern Innovix is a technology company building digital platforms, custom software, and AI solutions for startups, enterprises, and organizations globally.
            </p>
          </div>

          {/* Services Links Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#201F1B] font-bold">
              Services
            </h4>
            <ul className="space-y-2 text-xs text-[#77736B]">
              <li><button onClick={() => setCurrentPage('services')} className="hover:text-[#273C8B] transition-colors cursor-pointer">Custom Software Development</button></li>
              <li><button onClick={() => setCurrentPage('services')} className="hover:text-[#273C8B] transition-colors cursor-pointer">Website Development</button></li>
              <li><button onClick={() => setCurrentPage('services')} className="hover:text-[#273C8B] transition-colors cursor-pointer">WordPress & E-Commerce</button></li>
              <li><button onClick={() => setCurrentPage('services')} className="hover:text-[#273C8B] transition-colors cursor-pointer">AI Solutions & Agentic LLMs</button></li>
              <li><button onClick={() => setCurrentPage('services')} className="hover:text-[#273C8B] transition-colors cursor-pointer">Digital Marketing & SEO</button></li>
              <li><button onClick={() => setCurrentPage('services')} className="hover:text-[#273C8B] transition-colors cursor-pointer">Graphic Design & Branding</button></li>
            </ul>
          </div>

          {/* Company Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#201F1B] font-bold">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-[#77736B]">
              <li><button onClick={() => setCurrentPage('home')} className="hover:text-[#273C8B] transition-colors cursor-pointer">Home</button></li>
              <li><button onClick={() => setCurrentPage('projects')} className="hover:text-[#273C8B] transition-colors cursor-pointer">Projects</button></li>
              <li><button onClick={() => setCurrentPage('services')} className="hover:text-[#273C8B] transition-colors cursor-pointer">Services</button></li>
              <li><button onClick={() => setCurrentPage('about')} className="hover:text-[#273C8B] transition-colors cursor-pointer">About Us</button></li>
              <li><button onClick={() => setCurrentPage('blogs')} className="hover:text-[#273C8B] transition-colors cursor-pointer">Blogs & Insights</button></li>
              <li><button onClick={() => setCurrentPage('contact')} className="hover:text-[#273C8B] transition-colors cursor-pointer">Contact</button></li>
            </ul>
          </div>

          {/* Social Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#201F1B] font-bold">
              Social
            </h4>
            <ul className="space-y-2 text-xs text-[#77736B]">
              {companyInfo.facebook && <li><a href={companyInfo.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-[#273C8B] transition-colors">Facebook</a></li>}
              {companyInfo.linkedin && <li><a href={companyInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#273C8B] transition-colors">LinkedIn</a></li>}
              {companyInfo.instagram && <li><a href={companyInfo.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#273C8B] transition-colors">Instagram</a></li>}
              {companyInfo.youtube && <li><a href={companyInfo.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-[#273C8B] transition-colors">YouTube</a></li>}
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Admin trigger */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#77736B]">
          <div>
            © {new Date().getFullYear()} Modern Innovix. All rights reserved. Built with precision.
          </div>

          <div className="flex items-center gap-4">
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-[#273C8B] transition-colors">
              Privacy Policy
            </a>
            <span>·</span>
            <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-[#273C8B] transition-colors">
              Terms of Service
            </a>
            <span>·</span>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-1 hover:text-[#273C8B] transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              <span>Admin Panel</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
