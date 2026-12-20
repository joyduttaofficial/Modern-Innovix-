import React from 'react';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import { Lock } from 'lucide-react';
import { NewsletterSignup } from './NewsletterSignup';
import { AppLink } from './AppLink';
import { BUSINESS } from '../seo/business.js';

export const Footer: React.FC = () => {
  const { companyInfo, setIsAdminOpen } = useData();
  const { t, localize, digits } = useLanguage();

  return (
    <footer className="bg-[#FAF6F1] border-t border-[#E3DED6] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Newsletter Signup Band */}
        <NewsletterSignup />

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E3DED6]">

          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {companyInfo.logoUrl ? (
                <img
                  src={companyInfo.logoUrl}
                  alt={`${companyInfo.name} logo`}
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="h-11 sm:h-12 w-auto max-w-[140px] object-contain shrink-0"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              ) : (
                <div className="w-9 h-9 rounded-lg bg-[#273C8B] flex items-center justify-center text-white font-serif-display font-bold text-lg shrink-0">
                  M
                </div>
              )}
              <span className="font-serif-display text-2xl font-bold tracking-tight text-[#201F1B]">
                {companyInfo.name}
              </span>
            </div>

            <p className="text-base font-serif-display italic text-[#273C8B] font-normal">
              "{localize(companyInfo.tagline)}"
            </p>

            <p className="text-xs text-[#77736B] leading-relaxed max-w-sm">
              {t.footer.blurb}
            </p>

            <address className="not-italic text-xs text-[#77736B] leading-relaxed space-y-1">
              <div className="font-semibold text-[#201F1B]">{BUSINESS.legalName}</div>
              <div>{BUSINESS.addressDisplay}</div>
              <div>
                <a href={`tel:${BUSINESS.phoneE164}`} className="hover:text-[#273C8B]">{BUSINESS.phoneDisplay}</a>
                {' · '}
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-[#273C8B]">{BUSINESS.email}</a>
              </div>
              <div>{localize(BUSINESS.hoursDisplay)}</div>
            </address>
          </div>

          {/* Services Links Column */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#201F1B] font-bold">
              {t.footer.servicesHeading}
            </h2>
            <ul className="space-y-2 text-xs text-[#77736B]">
              {[
                ['custom-software-development', 'Custom Software Development'],
                ['erp-software-development', 'ERP & Business Software'],
                ['pos-software-development', 'POS Software'],
                ['inventory-management-software', 'Inventory Management Software'],
                ['website-development', 'Website Development'],
                ['ecommerce-website-development', 'E-commerce Websites'],
                ['seo-services', 'SEO Services'],
                ['digital-marketing', 'Digital Marketing'],
                ['graphic-design', 'Graphic Design'],
              ].map(([slug, name]) => (
                <li key={slug}>
                  <AppLink to={`/services/${slug}`} className="hover:text-[#273C8B] transition-colors">
                    {localize(name)}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#201F1B] font-bold">
              {t.footer.companyHeading}
            </h2>
            <ul className="space-y-2 text-xs text-[#77736B]">
              <li><AppLink to="/" className="hover:text-[#273C8B] transition-colors">{t.footer.links.home}</AppLink></li>
              <li><AppLink to="/projects" className="hover:text-[#273C8B] transition-colors">{t.footer.links.portfolio}</AppLink></li>
              <li><AppLink to="/services" className="hover:text-[#273C8B] transition-colors">{t.footer.links.services}</AppLink></li>
              <li><AppLink to="/about" className="hover:text-[#273C8B] transition-colors">{t.footer.links.about}</AppLink></li>
              <li><AppLink to="/blog" className="hover:text-[#273C8B] transition-colors">{t.footer.links.blog}</AppLink></li>
              <li><AppLink to="/contact" className="hover:text-[#273C8B] transition-colors">{t.footer.links.contact}</AppLink></li>
            </ul>
          </div>

          {/* Social Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#201F1B] font-bold">
              {t.footer.socialHeading}
            </h2>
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
            © {digits(new Date().getFullYear())} {BUSINESS.legalName}. {t.footer.rights}
          </div>

          <div className="flex items-center gap-4">
            <AppLink to="/privacy-policy" className="hover:text-[#273C8B] transition-colors">
              {t.footer.privacy}
            </AppLink>
            <span>·</span>
            <AppLink to="/terms-of-service" className="hover:text-[#273C8B] transition-colors">
              Terms of Service
            </AppLink>
            <span>·</span>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="inline-flex items-center gap-1 hover:text-[#273C8B] transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              <span>{t.footer.adminPanel}</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
