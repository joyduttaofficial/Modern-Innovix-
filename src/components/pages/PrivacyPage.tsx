import React from 'react';
import { BUSINESS } from '../../seo/business.js';
import { LEGAL_PAGES } from '../../seo/legal.js';
import { PageIntro } from '../PageIntro';

type LegalKey = keyof typeof LEGAL_PAGES;

const linkify = (text: string) =>
  text.split(/(https?:\/\/[^\s]+?)(?=[.,]?(?:\s|$))/g).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} className="text-[#273C8B] underline" href={part} target={part.startsWith('https://moderninnovix.com') ? undefined : '_blank'} rel="noopener noreferrer">
        {part}
      </a>
    ) : (
      part
    ),
  );

// Text lives in src/seo/legal.js so the Markdown and llms.txt versions match.
export const LegalPage: React.FC<{ page: LegalKey; crumb: string }> = ({ page, crumb }) => {
  const doc = LEGAL_PAGES[page];
  return (
    <>
      <PageIntro
        crumbs={[{ name: 'Home', path: '/' }, { name: crumb, path: doc.path }]}
        h1={doc.h1}
        intro={`${doc.intro} Last updated: ${doc.updated}.`}
      />
      <section className="py-10 bg-[#FAF6F1]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-base text-[#4A4740] leading-relaxed">
          {doc.sections.map((s) => (
            <div key={s.h2}>
              <h2 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-3">{s.h2}</h2>
              {'paragraphs' in s && s.paragraphs?.map((p) => <p key={p} className="mb-3 last:mb-0">{linkify(p)}</p>)}
              {'items' in s && s.items && (
                <ul className="list-disc pl-5 space-y-2">
                  {s.items.map((it) => (
                    <li key={it.text}>
                      {'label' in it && it.label ? <strong>{it.label}:</strong> : null} {linkify(it.text)}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <div>
            <h2 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-3">Contact</h2>
            <p>
              {BUSINESS.legalName}, {BUSINESS.addressDisplay}<br />
              Email: <a className="text-[#273C8B] underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a><br />
              Phone: <a className="text-[#273C8B] underline" href={`tel:${BUSINESS.phoneE164}`}>{BUSINESS.phoneDisplay}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export const PrivacyPage: React.FC = () => <LegalPage page="privacy" crumb="Privacy Policy" />;
export const TermsPage: React.FC = () => <LegalPage page="terms" crumb="Terms of Service" />;
