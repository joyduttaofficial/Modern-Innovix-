import React, { useState } from 'react';
import { Check, ExternalLink, ArrowRight, Plus, Minus, Phone } from 'lucide-react';
import { getServicePage, PROJECTS } from '../../seo/servicePages.js';
import { BUSINESS } from '../../seo/business.js';
import { AppLink } from '../AppLink';
import { PageIntro } from '../PageIntro';
import { FadeIn } from '../AnimatedSection';
import { useLanguage } from '../../context/LanguageContext';

type Faq = { q: string; a: string };
type Section = { h2: string; paragraphs?: string[]; bullets?: string[] };

export const ServicePage: React.FC<{ slug: string }> = ({ slug }) => {
  const s = getServicePage(slug);
  const { t, localize } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  if (!s) return null;

  const crumbs = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.services, path: '/services' },
    { name: localize(s.navTitle), path: `/services/${s.slug}` },
  ];
  const examples = (s.examples as string[]).map((k) => (PROJECTS as Record<string, { name: string; url: string; note: string }>)[k]).filter(Boolean);
  const related = (s.related as string[]).map((r) => getServicePage(r)).filter(Boolean);

  return (
    <>
      <PageIntro crumbs={crumbs} h1={s.h1} />

      <section className="py-10 md:py-14 bg-[#FAF6F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <article className="lg:col-span-8 space-y-10">
            <FadeIn direction="up" immediate>
              <div className="space-y-4 text-base sm:text-lg text-[#4A4740] leading-relaxed">
                {(s.intro as string[]).map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </FadeIn>

            {(s.sections as Section[]).map((sec) => (
              <FadeIn key={sec.h2} direction="up">
                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#201F1B] mb-4">{sec.h2}</h2>
                {sec.paragraphs?.map((p, i) => (
                  <p key={i} className="text-base text-[#4A4740] leading-relaxed mb-3">{p}</p>
                ))}
                {sec.bullets && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 bg-[#FDFDFB] border border-[#E3DED6] rounded-xl p-3.5 text-sm text-[#201F1B]">
                        <Check className="w-4 h-4 mt-0.5 text-[#273C8B] shrink-0" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </FadeIn>
            ))}

            <FadeIn direction="up">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#201F1B] mb-4">{t.servicePage.benefits}</h2>
              <ul className="space-y-2.5">
                {(s.benefits as string[]).map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-base text-[#4A4740]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#273C8B] mt-2.5 shrink-0" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>

            {examples.length > 0 && (
              <FadeIn direction="up">
                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#201F1B] mb-4">{t.servicePage.relatedProjects}</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {examples.map((p) => (
                    <li key={p.name} className="bg-[#FDFDFB] border border-[#E3DED6] rounded-xl p-5">
                      <h3 className="font-serif-display text-lg font-bold text-[#201F1B]">{p.name}</h3>
                      <p className="text-sm text-[#77736B] mt-1 mb-3">{p.note.charAt(0).toUpperCase() + p.note.slice(1)}</p>
                      <a href={p.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#273C8B] hover:underline">
                        {t.servicePage.viewLive} <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-[#77736B]">
                  {t.servicePage.seeMorePrefix}
                  <AppLink to="/projects" className="text-[#273C8B] underline underline-offset-2">{t.servicePage.portfolioLink}</AppLink>.
                </p>
              </FadeIn>
            )}

            <FadeIn direction="up">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#201F1B] mb-4">{t.servicePage.faqs}</h2>
              <div className="space-y-3">
                {(s.faqs as Faq[]).map((f, i) => {
                  const open = openFaq === i;
                  return (
                    <div key={f.q} className="bg-[#FDFDFB] border border-[#E3DED6] rounded-xl">
                      <h3>
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={() => setOpenFaq(open ? null : i)}
                          className="w-full flex items-center justify-between gap-4 text-left p-4 text-sm sm:text-base font-semibold text-[#201F1B] cursor-pointer"
                        >
                          {f.q}
                          {open ? <Minus className="w-4 h-4 shrink-0" aria-hidden="true" /> : <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        </button>
                      </h3>
                      <div hidden={!open} className="px-4 pb-4 text-sm text-[#4A4740] leading-relaxed">{f.a}</div>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </article>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 self-start">
            <div className="bg-[#273C8B] text-white rounded-2xl p-6">
              <h2 className="font-serif-display text-2xl font-bold mb-2">{t.servicePage.discussTitle}</h2>
              <p className="text-sm text-white/80 mb-5">
                {t.servicePage.discussText}
              </p>
              <AppLink
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#273C8B] font-semibold text-sm hover:bg-[#FAF6F1] transition-colors"
              >
                {t.servicePage.startCta} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </AppLink>
              <a
                href={`tel:${BUSINESS.phoneE164}`}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/40 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" /> {BUSINESS.phoneDisplay}
              </a>
            </div>

            {related.length > 0 && (
              <div className="bg-[#FDFDFB] border border-[#E3DED6] rounded-2xl p-6">
                <h2 className="text-xs font-mono uppercase tracking-widest text-[#201F1B] font-bold mb-3">{t.servicePage.relatedServices}</h2>
                <ul className="space-y-2">
                  {related.map((r: { slug: string; navTitle: string }) => (
                    <li key={r.slug}>
                      <AppLink to={`/services/${r.slug}`} className="text-sm text-[#273C8B] hover:underline">{localize(r.navTitle)}</AppLink>
                    </li>
                  ))}
                  <li>
                    <AppLink to="/services" className="text-sm text-[#77736B] hover:underline">{t.servicePage.allServices}</AppLink>
                  </li>
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
};
