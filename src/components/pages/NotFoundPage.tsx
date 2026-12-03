import React from 'react';
import { AppLink } from '../AppLink';

export const NotFoundPage: React.FC = () => (
  <section className="py-24 bg-[#FAF6F1]">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="text-xs font-mono uppercase tracking-widest text-[#273C8B] mb-3">404</div>
      <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#201F1B] mb-4">Page not found</h1>
      <p className="text-base text-[#77736B] mb-8">The page you are looking for doesn&apos;t exist or has moved.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <AppLink to="/" className="px-6 py-3 rounded-full bg-[#273C8B] text-white text-sm font-semibold">Go to homepage</AppLink>
        <AppLink to="/services" className="px-6 py-3 rounded-full border border-[#E3DED6] text-[#201F1B] text-sm font-semibold">View services</AppLink>
        <AppLink to="/contact" className="px-6 py-3 rounded-full border border-[#E3DED6] text-[#201F1B] text-sm font-semibold">Contact us</AppLink>
      </div>
    </div>
  </section>
);
