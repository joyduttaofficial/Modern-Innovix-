// Route table, per-page metadata, JSON-LD and sitemap entries.
// Shared by server.js (server-rendered <head>) and the React app (client navigation).
import { SITE_URL, BUSINESS, IDS } from './business.js';
import { SERVICE_PAGES, getServicePage } from './servicePages.js';

// Date the static page content was last meaningfully updated (sitemap lastmod).
export const CONTENT_UPDATED = '2026-12-03';

export const PAGE_PATHS = {
  home: '/',
  services: '/services',
  projects: '/projects',
  about: '/about',
  blogs: '/blog',
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms-of-service',
};

// Old or alternative paths that should permanently redirect.
export const REDIRECTS = {
  '/home': '/',
  '/index.html': '/',
  '/blogs': '/blog',
  '/portfolio': '/projects',
  '/about-us': '/about',
  '/contact-us': '/contact',
  '/privacy': '/privacy-policy',
  '/terms': '/terms-of-service',
  '/terms-and-conditions': '/terms-of-service',
};

// Legacy hash URLs (#services) used before path routing.
export const LEGACY_HASHES = {
  home: '/', services: '/services', projects: '/projects', about: '/about', blogs: '/blog', contact: '/contact',
};

const STATIC_PAGES = {
  home: {
    path: '/',
    title: 'IT Company in Jashore, Bangladesh | Modern Innovix',
    description: 'Modern Innovix is an IT company in Jashore, Bangladesh offering custom software, ERP and POS systems, websites, SEO, digital marketing and graphic design.',
    h1: 'Custom Software, Website Development & Digital Marketing in Bangladesh',
    keyword: 'IT company in Jashore',
    webPageType: 'WebPage',
  },
  services: {
    path: '/services',
    title: 'IT & Software Development Services | Modern Innovix',
    description: 'Software, ERP, POS, inventory and factory systems, websites, WordPress, e-commerce, SEO, digital marketing and graphic design services from Modern Innovix.',
    h1: 'Software, Web & Digital Marketing Services',
    intro: 'Everything we offer, from business software to websites and marketing. Choose a service to see what it includes, how we work and answers to common questions.',
    keyword: 'IT services in Bangladesh',
    webPageType: 'CollectionPage',
  },
  projects: {
    path: '/projects',
    title: 'Portfolio: Software & Website Projects | Modern Innovix',
    description: 'Software and web projects built by Modern Innovix, including POS and store management systems, Smart Nagorik, Shekhar Sathi AI and Next Blood BD.',
    h1: 'Our Portfolio: Software & Website Projects',
    intro: 'A selection of live products we have designed and developed. Open any project to read what it does and visit the live site.',
    keyword: 'software development portfolio Bangladesh',
    webPageType: 'CollectionPage',
  },
  about: {
    path: '/about',
    title: 'About Modern Innovix | Software Company in Jashore',
    description: 'Learn about Modern Innovix, a software development and IT solutions company in Jashore, Bangladesh founded by Joy Dutta.',
    h1: 'About Modern Innovix',
    intro: 'Modern Innovix is a software development and IT services company in Jashore, Bangladesh, founded by Joy Dutta.',
    keyword: 'software company in Jashore',
    webPageType: 'AboutPage',
  },
  blogs: {
    path: '/blog',
    title: 'Blog: Software, Web & Business Technology | Modern Innovix',
    description: 'Practical articles on business software, website development, retail automation and digital growth from the Modern Innovix team in Bangladesh.',
    h1: 'Modern Innovix Blog',
    intro: 'Articles and guides on software, websites and business technology.',
    keyword: 'software development blog Bangladesh',
    webPageType: 'CollectionPage',
  },
  contact: {
    path: '/contact',
    title: 'Contact Modern Innovix | IT Company in Jashore',
    description: `Contact Modern Innovix in Jashore, Bangladesh. Call or WhatsApp ${BUSINESS.phoneDisplay}, email ${BUSINESS.email}, or send your project details for a quotation.`,
    h1: 'Contact Modern Innovix',
    intro: `Visit us at ${BUSINESS.addressDisplay}, call or WhatsApp ${BUSINESS.phoneDisplay}, or send your project details using the form below.`,
    keyword: 'contact IT company Jashore',
    webPageType: 'ContactPage',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy | Modern Innovix',
    description: 'How Modern Innovix collects, uses and protects information submitted through moderninnovix.com.',
    h1: 'Privacy Policy',
    keyword: '',
    webPageType: 'WebPage',
  },
  terms: {
    path: '/terms-of-service',
    title: 'Terms of Service | Modern Innovix',
    description: 'Terms for using moderninnovix.com, the website of Modern Innovix, a software and IT services company in Jashore, Bangladesh.',
    h1: 'Terms of Service',
    keyword: '',
    webPageType: 'WebPage',
  },
};

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function blogSlug(post) {
  return slugify(post.title) || slugify(post.id);
}

export function blogPath(post) {
  return `/blog/${blogSlug(post)}`;
}

export function servicePath(slug) {
  return `/services/${slug}`;
}

export function absoluteUrl(path) {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

/** Normalises a request path; returns a redirect target or null. */
export function getRedirect(pathname) {
  let p = pathname;
  if (p.length > 1 && p.endsWith('/')) p = p.replace(/\/+$/, '') || '/';
  const lower = p.toLowerCase();
  if (REDIRECTS[lower]) return REDIRECTS[lower];
  if (lower !== p && resolveRoute(lower, []).status === 200) return lower;
  return p !== pathname ? p : null;
}

/**
 * Resolve a pathname to a page descriptor.
 * @param {string} pathname
 * @param {Array} blogs published blog posts
 */
export function resolveRoute(pathname, blogs = []) {
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  for (const [page, info] of Object.entries(STATIC_PAGES)) {
    if (info.path === p) return { status: 200, page, path: p };
  }
  let m = p.match(/^\/services\/([a-z0-9-]+)$/);
  if (m && getServicePage(m[1])) return { status: 200, page: 'service', path: p, serviceSlug: m[1] };
  m = p.match(/^\/blog\/([a-z0-9-]+)$/);
  if (m) {
    const post = blogs.find((b) => b.published !== false && blogSlug(b) === m[1]);
    if (post) return { status: 200, page: 'blogPost', path: p, post };
  }
  return { status: 404, page: 'notFound', path: p };
}

function breadcrumbsFor(route) {
  const home = { name: 'Home', path: '/' };
  switch (route.page) {
    case 'home':
      return [home];
    case 'service': {
      const s = getServicePage(route.serviceSlug);
      return [home, { name: 'Services', path: '/services' }, { name: s.navTitle, path: route.path }];
    }
    case 'blogPost':
      return [home, { name: 'Blog', path: '/blog' }, { name: route.post ? route.post.title : 'Article', path: route.path }];
    case 'notFound':
      return [home];
    default: {
      const info = STATIC_PAGES[route.page];
      const names = { services: 'Services', projects: 'Portfolio', about: 'About', blogs: 'Blog', contact: 'Contact', privacy: 'Privacy Policy', terms: 'Terms of Service' };
      return [home, { name: names[route.page] || info.h1, path: info.path }];
    }
  }
}

function organizationNode() {
  const days = BUSINESS.hours.days;
  return {
    // Organization for agents and parsers that only look for the base type;
    // ProfessionalService (a LocalBusiness subtype) for local search.
    '@type': ['Organization', 'ProfessionalService'],
    '@id': IDS.organization,
    name: BUSINESS.legalName,
    alternateName: BUSINESS.name,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: BUSINESS.logo, width: 512, height: 512 },
    image: BUSINESS.ogImage,
    description: STATIC_PAGES.home.description,
    email: BUSINESS.email,
    telephone: BUSINESS.phoneE164,
    address: { '@type': 'PostalAddress', ...BUSINESS.address },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: BUSINESS.hours.opens, closes: BUSINESS.hours.closes },
    ],
    founder: { '@id': IDS.founder },
    areaServed: [
      { '@type': 'City', name: 'Jashore' },
      { '@type': 'Country', name: 'Bangladesh' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: BUSINESS.phoneE164,
      email: BUSINESS.email,
      availableLanguage: ['English', 'Bengali'],
    },
    knowsAbout: SERVICE_PAGES.map((s) => s.navTitle),
    ...(BUSINESS.sameAs.length ? { sameAs: BUSINESS.sameAs } : {}),
  };
}

function founderNode() {
  return {
    '@type': 'Person',
    '@id': IDS.founder,
    name: BUSINESS.founder,
    jobTitle: BUSINESS.founderTitle,
    worksFor: { '@id': IDS.organization },
    url: `${SITE_URL}/about`,
  };
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': IDS.website,
    url: `${SITE_URL}/`,
    name: BUSINESS.name,
    inLanguage: 'en',
    publisher: { '@id': IDS.organization },
  };
}

/**
 * Full metadata for a resolved route.
 */
export function getRouteMeta(route) {
  const url = absoluteUrl(route.path);
  let title, description, h1, intro, webPageType = 'WebPage', ogType = 'website', image = BUSINESS.ogImage;
  const extraNodes = [];

  if (route.page === 'service') {
    const s = getServicePage(route.serviceSlug);
    ({ title, description, h1 } = s);
    extraNodes.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: s.navTitle,
      serviceType: s.navTitle,
      description: s.description,
      url,
      provider: { '@id': IDS.organization },
      areaServed: [{ '@type': 'Country', name: 'Bangladesh' }],
    });
    if (s.faqs.length) {
      extraNodes.push({
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      });
    }
  } else if (route.page === 'blogPost') {
    const post = route.post;
    if (post) {
      title = post.title.length <= 48 ? `${post.title} | Modern Innovix` : post.title;
      description = post.shortDescription;
      h1 = post.title;
      ogType = 'article';
      if (post.imageUrl && /^https?:/.test(post.imageUrl)) image = post.imageUrl;
      extraNodes.push({
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.shortDescription,
        ...(post.isoDate ? { datePublished: post.isoDate } : {}),
        ...(post.isoDate ? { dateModified: post.updatedIsoDate || post.isoDate } : {}),
        image,
        author: { '@id': IDS.organization },
        publisher: { '@id': IDS.organization },
        mainEntityOfPage: { '@id': `${url}#webpage` },
        articleSection: post.category,
        inLanguage: 'en',
      });
    } else {
      title = 'Article | Modern Innovix Blog';
      description = STATIC_PAGES.blogs.description;
      h1 = 'Article';
    }
  } else if (route.page === 'notFound') {
    title = 'Page Not Found | Modern Innovix';
    description = 'The page you requested could not be found on moderninnovix.com.';
    h1 = 'Page not found';
  } else {
    const info = STATIC_PAGES[route.page];
    ({ title, description, h1, intro } = info);
    webPageType = info.webPageType;
  }

  const breadcrumbs = breadcrumbsFor(route);
  const graph = [organizationNode(), founderNode(), websiteNode()];

  if (route.status === 200) {
    const webPage = {
      '@type': webPageType,
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'en',
      isPartOf: { '@id': IDS.website },
      about: { '@id': IDS.organization },
    };
    if (breadcrumbs.length > 1) {
      webPage.breadcrumb = { '@id': `${url}#breadcrumb` };
      graph.push({
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: absoluteUrl(b.path),
        })),
      });
    }
    graph.push(webPage, ...extraNodes);
  }

  return {
    status: route.status,
    page: route.page,
    path: route.path,
    url,
    canonical: route.status === 200 ? url : null,
    robots: route.status === 200 ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, follow',
    title,
    description,
    h1,
    intro,
    ogType,
    image,
    breadcrumbs,
    jsonLd: { '@context': 'https://schema.org', '@graph': graph },
  };
}

/** Sitemap entries for all indexable URLs. */
export function getSitemapEntries(blogs = []) {
  const entries = Object.values(STATIC_PAGES).map((p) => ({ loc: absoluteUrl(p.path), lastmod: CONTENT_UPDATED }));
  for (const s of SERVICE_PAGES) entries.push({ loc: absoluteUrl(servicePath(s.slug)), lastmod: CONTENT_UPDATED });
  for (const b of blogs) {
    if (b.published === false) continue;
    entries.push({ loc: absoluteUrl(blogPath(b)), lastmod: b.updatedIsoDate || b.isoDate || CONTENT_UPDATED });
  }
  return entries;
}

export function buildSitemapXml(entries) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const urls = entries.map((e) => `  <url>\n    <loc>${esc(e.loc)}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function escAttr(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Head tags as an HTML string (server rendering). Every tag carries data-seo
 * so the client can replace them on navigation.
 * @param {object} meta from getRouteMeta
 * @param {{gaId?: string, gscToken?: string}} opts
 */
export function renderHeadTags(meta, opts = {}) {
  const t = [];
  t.push(`<title data-seo>${escAttr(meta.title)}</title>`);
  t.push(`<meta data-seo name="description" content="${escAttr(meta.description)}" />`);
  t.push(`<meta data-seo name="robots" content="${meta.robots}" />`);
  if (meta.canonical) t.push(`<link data-seo rel="canonical" href="${meta.canonical}" />`);
  t.push(`<meta data-seo property="og:type" content="${meta.ogType}" />`);
  t.push(`<meta data-seo property="og:site_name" content="${BUSINESS.name}" />`);
  t.push(`<meta data-seo property="og:locale" content="en_US" />`);
  t.push(`<meta data-seo property="og:title" content="${escAttr(meta.title)}" />`);
  t.push(`<meta data-seo property="og:description" content="${escAttr(meta.description)}" />`);
  if (meta.canonical) t.push(`<meta data-seo property="og:url" content="${meta.canonical}" />`);
  t.push(`<meta data-seo property="og:image" content="${escAttr(meta.image)}" />`);
  if (meta.image === BUSINESS.ogImage) {
    t.push(`<meta data-seo property="og:image:width" content="1200" />`);
    t.push(`<meta data-seo property="og:image:height" content="630" />`);
  }
  t.push(`<meta data-seo property="og:image:alt" content="${escAttr(BUSINESS.name)} logo" />`);
  t.push(`<meta data-seo name="twitter:card" content="summary_large_image" />`);
  t.push(`<meta data-seo name="twitter:title" content="${escAttr(meta.title)}" />`);
  t.push(`<meta data-seo name="twitter:description" content="${escAttr(meta.description)}" />`);
  t.push(`<meta data-seo name="twitter:image" content="${escAttr(meta.image)}" />`);
  const json = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
  t.push(`<script data-seo type="application/ld+json">${json}</script>`);
  if (opts.gscToken) t.push(`<meta name="google-site-verification" content="${escAttr(opts.gscToken)}" />`);
  if (opts.gaId && /^G-[A-Z0-9]+$/.test(opts.gaId)) {
    t.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${opts.gaId}"></script>`);
    t.push(`<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${opts.gaId}');</script>`);
  }
  return t.join('\n    ');
}

export { STATIC_PAGES, SERVICE_PAGES, getServicePage };
