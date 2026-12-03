import React from 'react';
import { Store, Factory, GraduationCap, HeartPulse, Landmark, Briefcase } from 'lucide-react';
import { AppLink } from './AppLink';
import { FadeIn } from './AnimatedSection';
import { BUSINESS } from '../seo/business.js';

const industries = [
  { icon: Store, name: 'Retail & clothing shops', text: 'POS billing, stock and due tracking for single shops and branches.' },
  { icon: Factory, name: 'Manufacturing & factories', text: 'Production, raw material and worker records in one system.' },
  { icon: Briefcase, name: 'Service businesses & SMEs', text: 'Websites, booking and customer management, and business automation.' },
  { icon: GraduationCap, name: 'Education', text: 'Learning platforms and student-facing web apps, like Shekhar Sathi AI.' },
  { icon: HeartPulse, name: 'Health & social impact', text: 'Community platforms such as the Next Blood BD donor network.' },
  { icon: Landmark, name: 'Civic & public services', text: 'Citizen-facing service portals, such as Smart Nagorik.' },
];

// Homepage introduction: who we are, where we are and who we work with.
export const HomeSeoContent: React.FC = () => (
  <section id="it-company-jashore" className="py-16 md:py-24 bg-[#FAF6F1] border-t border-[#E3DED6]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <FadeIn direction="up" className="lg:col-span-5">
        <div className="text-xs font-semibold tracking-widest text-[#273C8B] uppercase font-mono mb-3">
          IT COMPANY IN JASHORE
        </div>
        <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#201F1B] tracking-tight mb-5">
          Software, websites and marketing from one team in Jashore
        </h2>
        <div className="space-y-4 text-base text-[#77736B] leading-relaxed">
          <p>
            Modern Innovix Company is an IT company based on {BUSINESS.address.streetAddress}, Jashore. We help businesses in
            Bangladesh and abroad replace manual work with{' '}
            <AppLink to="/services/custom-software-development" className="text-[#273C8B] underline underline-offset-2">custom software</AppLink>,
            build{' '}
            <AppLink to="/services/website-development" className="text-[#273C8B] underline underline-offset-2">professional websites</AppLink>{' '}
            and reach more customers through{' '}
            <AppLink to="/services/seo-services" className="text-[#273C8B] underline underline-offset-2">SEO</AppLink> and{' '}
            <AppLink to="/services/digital-marketing" className="text-[#273C8B] underline underline-offset-2">digital marketing</AppLink>.
          </p>
          <p>
            For shops, distributors and factories we develop{' '}
            <AppLink to="/services/erp-software-development" className="text-[#273C8B] underline underline-offset-2">ERP</AppLink>,{' '}
            <AppLink to="/services/pos-software-development" className="text-[#273C8B] underline underline-offset-2">POS</AppLink> and{' '}
            <AppLink to="/services/inventory-management-software" className="text-[#273C8B] underline underline-offset-2">inventory management</AppLink>{' '}
            systems built around how each business actually runs. Every project includes planning, development, testing, launch and ongoing support.
          </p>
          <p>
            Want to discuss a project? <AppLink to="/contact" className="text-[#273C8B] font-semibold underline underline-offset-2">Contact us</AppLink>{' '}
            or call {BUSINESS.phoneDisplay} for a free consultation.
          </p>
        </div>
      </FadeIn>

      <FadeIn direction="up" delay={0.1} className="lg:col-span-7">
        <h3 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-5">Industries we build for</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {industries.map(({ icon: Icon, name, text }) => (
            <li key={name} className="bg-[#FDFDFB] border border-[#E3DED6] rounded-xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-9 h-9 rounded-lg bg-[#273C8B]/10 text-[#273C8B] flex items-center justify-center shrink-0">
                  <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-[#201F1B]">{name}</span>
              </div>
              <p className="text-xs text-[#77736B] leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </FadeIn>
    </div>
  </section>
);
