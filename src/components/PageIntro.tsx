import React from 'react';
import { ChevronRight } from 'lucide-react';
import { AppLink } from './AppLink';

interface Crumb { name: string; path: string }

export const Breadcrumbs: React.FC<{ items: Crumb[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="mb-4">
    <ol className="flex flex-wrap items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#77736B]">
      {items.map((c, i) => {
        const last = i === items.length - 1;
        return (
          <li key={c.path} className="flex items-center gap-1">
            {last ? (
              <span aria-current="page" className="text-[#273C8B] font-semibold">{c.name}</span>
            ) : (
              <AppLink to={c.path} className="hover:text-[#273C8B] transition-colors">{c.name}</AppLink>
            )}
            {!last && <ChevronRight className="w-3 h-3" aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  </nav>
);

// Page header for inner pages: breadcrumb trail, the page's single H1 and a short intro.
export const PageIntro: React.FC<{ crumbs: Crumb[]; h1: string; intro?: string }> = ({ crumbs, h1, intro }) => (
  <section className="pt-10 pb-2 md:pt-14 bg-[#FAF6F1]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={crumbs} />
      <h1 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#201F1B] tracking-tight max-w-4xl">
        {h1}
      </h1>
      {intro && <p className="mt-4 text-base sm:text-lg text-[#77736B] max-w-3xl leading-relaxed">{intro}</p>}
    </div>
  </section>
);
