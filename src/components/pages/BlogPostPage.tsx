import React from 'react';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { blogPath } from '../../seo/meta.js';
import { BUSINESS } from '../../seo/business.js';
import { AppLink } from '../AppLink';
import { Breadcrumbs } from '../PageIntro';
import { BlogPost } from '../../types';

const SERVICE_HINTS: { match: RegExp; slug: string; name: string }[] = [
  { match: /retail|store|pos|inventory/i, slug: 'pos-software-development', name: 'POS Software Development' },
  { match: /retail|store|inventory|stock/i, slug: 'inventory-management-software', name: 'Inventory Management Software' },
  { match: /web|website|react|ui/i, slug: 'website-development', name: 'Website Development' },
  { match: /ai|automation|software/i, slug: 'custom-software-development', name: 'Custom Software Development' },
  { match: /erp|business/i, slug: 'erp-software-development', name: 'ERP & Business Management Software' },
  { match: /seo|search/i, slug: 'seo-services', name: 'SEO Services' },
  { match: /marketing/i, slug: 'digital-marketing', name: 'Digital Marketing' },
];

export const BlogPostPage: React.FC<{ post: BlogPost }> = ({ post }) => {
  const { blogs } = useData();
  const { t, localize } = useLanguage();
  const path = blogPath(post);
  const crumbs = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.blogs, path: '/blog' },
    { name: post.title, path },
  ];
  const haystack = `${post.category} ${post.title}`;
  const services = SERVICE_HINTS.filter((h) => h.match.test(haystack))
    .filter((h, i, arr) => arr.findIndex((x) => x.slug === h.slug) === i)
    .slice(0, 3);
  const related = blogs.filter((b) => b.published !== false && b.id !== post.id).slice(0, 3);

  return (
    <article className="bg-[#FAF6F1]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-14 pb-16">
        <Breadcrumbs items={crumbs} />

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
          <span className="px-3 py-1 rounded-full bg-[#273C8B] text-white text-xs font-semibold">{localize(post.category)}</span>
          <span className="text-xs text-[#77736B] font-mono flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            {post.isoDate ? <time dateTime={post.isoDate}>{post.date}</time> : post.date}
          </span>
          <span className="text-xs text-[#77736B] font-mono flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {localize(post.readTime)}
          </span>
        </div>

        <h1 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#201F1B] leading-tight tracking-tight mb-4">
          {post.title}
        </h1>
        <p className="text-sm text-[#77736B] mb-8">
          {t.blog.by} <AppLink to="/about" className="text-[#273C8B] hover:underline">{BUSINESS.name}</AppLink>
        </p>

        {post.imageUrl && (
          <div className="rounded-2xl border border-[#E3DED6] overflow-hidden aspect-16/9 bg-[#FDFDFB] mb-8">
            <img
              src={post.imageUrl}
              alt={post.title}
              width={1200}
              height={675}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <p className="text-lg text-[#4A4740] leading-relaxed mb-6 font-medium">{post.shortDescription}</p>
        <div className="text-base text-[#201F1B] leading-relaxed whitespace-pre-line">{post.content}</div>

        {services.length > 0 && (
          <aside className="mt-12 bg-[#FDFDFB] border border-[#E3DED6] rounded-2xl p-6">
            <h2 className="font-serif-display text-xl font-bold text-[#201F1B] mb-3">{t.blog.relatedServices}</h2>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <AppLink to={`/services/${s.slug}`} className="inline-flex items-center gap-1.5 text-sm text-[#273C8B] hover:underline">
                    {localize(s.name)} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </AppLink>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="font-serif-display text-2xl font-bold text-[#201F1B] mb-4">{t.blog.moreArticles}</h2>
            <ul className="space-y-3">
              {related.map((b) => (
                <li key={b.id}>
                  <AppLink to={blogPath(b)} className="block bg-[#FDFDFB] border border-[#E3DED6] rounded-xl p-4 hover:border-[#273C8B] transition-colors">
                    <span className="block text-sm font-semibold text-[#201F1B]">{b.title}</span>
                    <span className="block text-xs text-[#77736B] mt-1 line-clamp-2">{b.shortDescription}</span>
                  </AppLink>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
};
