// Agent-facing views of the site: Markdown pages, llms.txt and the read-only
// tools exposed over MCP (server.js) and WebMCP (browser). Plain JS, shared by
// both sides, so every surface returns the same facts as the HTML pages.
import { SITE_URL, BUSINESS } from './business.js';
import { STATIC_PAGES, SERVICE_PAGES, getServicePage, resolveRoute, getRouteMeta, blogPath, servicePath } from './meta.js';
import { PROJECTS } from './servicePages.js';
import { LEGAL_PAGES, legalContactLines } from './legal.js';

const abs = (p) => (p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`);

/** Path of the Markdown version of a page: / -> /index.md, /about -> /about.md */
export function markdownPath(pagePath) {
  return pagePath === '/' ? '/index.md' : `${pagePath}.md`;
}

/** Page path for a Markdown URL, or null. */
export function pagePathFromMarkdown(mdPath) {
  if (mdPath === '/index.md' || mdPath === '/.md') return '/';
  const m = mdPath.match(/^(\/.+)\.md$/);
  return m ? m[1] : null;
}

export function contactInfo() {
  return {
    name: BUSINESS.legalName,
    founder: BUSINESS.founder,
    email: BUSINESS.email,
    phone: BUSINESS.phoneDisplay,
    whatsapp: `https://wa.me/${BUSINESS.whatsapp}`,
    address: BUSINESS.addressDisplay,
    hours: BUSINESS.hoursDisplay,
    map: BUSINESS.mapsUrl,
    contactPage: abs('/contact'),
  };
}

export function listServices() {
  return SERVICE_PAGES.map((s) => ({
    slug: s.slug,
    name: s.navTitle,
    group: s.group,
    summary: s.description,
    url: abs(servicePath(s.slug)),
  }));
}

export function serviceDetails(slug) {
  const s = getServicePage(slug);
  if (!s) return null;
  return {
    slug: s.slug,
    name: s.navTitle,
    url: abs(servicePath(s.slug)),
    summary: s.description,
    overview: s.intro,
    sections: s.sections.map((sec) => ({ heading: sec.h2, text: sec.paragraphs || [], points: sec.bullets || [] })),
    benefits: s.benefits,
    examples: s.examples.map((k) => PROJECTS[k]).filter(Boolean).map((p) => ({ name: p.name, url: p.url, description: p.note })),
    faqs: s.faqs.map((f) => ({ question: f.q, answer: f.a })),
  };
}

export function listProjects() {
  return Object.values(PROJECTS).map((p) => ({ name: p.name, description: p.note, url: p.url }));
}

const bullets = (arr) => arr.map((x) => `- ${x}`).join('\n');

function footer() {
  return [
    '---',
    `${BUSINESS.legalName} · ${BUSINESS.addressDisplay} · ${BUSINESS.email} · ${BUSINESS.phoneDisplay}`,
    `Hours: ${BUSINESS.hoursDisplay}`,
  ].join('\n');
}

function servicesListMd() {
  const groups = {};
  for (const s of SERVICE_PAGES) (groups[s.group] ||= []).push(s);
  return Object.entries(groups)
    .map(([g, list]) => `### ${g}\n\n${list.map((s) => `- [${s.navTitle}](${abs(servicePath(s.slug))}): ${s.description}`).join('\n')}`)
    .join('\n\n');
}

function projectsMd() {
  return listProjects().map((p) => `- [${p.name}](${p.url}): ${p.description}`).join('\n');
}

function legalMd(doc) {
  const out = [`# ${doc.h1}`, '', `${doc.intro} Last updated: ${doc.updated}.`];
  for (const s of doc.sections) {
    out.push('', `## ${s.h2}`, '');
    if (s.paragraphs) out.push(s.paragraphs.join('\n\n'));
    if (s.items) out.push(bullets(s.items.map((i) => (i.label ? `**${i.label}:** ${i.text}` : i.text))));
  }
  out.push('', '## Contact', '', legalContactLines().join('  \n'));
  return out.join('\n');
}

/**
 * Markdown representation of a page, or null if the path is not a page.
 * @param {string} pagePath
 * @param {Array} blogs published blog posts
 */
export function pageMarkdown(pagePath, blogs = []) {
  const route = resolveRoute(pagePath, blogs);
  if (route.status !== 200) return null;
  const meta = getRouteMeta(route);
  const head = `# ${meta.h1}\n\n> ${meta.description}\n\nSource: ${meta.url}`;
  let body = '';

  switch (route.page) {
    case 'home':
      body = [
        `${BUSINESS.legalName} is a software development and IT services company in Jashore, Bangladesh, founded by ${BUSINESS.founder}. We build custom software, ERP, POS, inventory and factory management systems, websites and e-commerce stores, and provide SEO, digital marketing and graphic design for businesses in Bangladesh and abroad.`,
        '## Services',
        servicesListMd(),
        '## Selected projects',
        projectsMd(),
        '## Pages',
        bullets([
          `[Services](${abs('/services')})`,
          `[Portfolio](${abs('/projects')})`,
          `[About](${abs('/about')})`,
          `[Blog](${abs('/blog')})`,
          `[Contact](${abs('/contact')})`,
          `[Privacy Policy](${abs('/privacy-policy')})`,
          `[Terms of Service](${abs('/terms-of-service')})`,
        ]),
      ].join('\n\n');
      break;
    case 'services':
      body = `${STATIC_PAGES.services.intro}\n\n${servicesListMd()}`;
      break;
    case 'service': {
      const d = serviceDetails(route.serviceSlug);
      const parts = [d.overview.join('\n\n')];
      for (const sec of d.sections) {
        parts.push(`## ${sec.heading}`);
        if (sec.text.length) parts.push(sec.text.join('\n\n'));
        if (sec.points.length) parts.push(bullets(sec.points));
      }
      if (d.benefits.length) parts.push('## Benefits', bullets(d.benefits));
      if (d.examples.length) parts.push('## Related work', bullets(d.examples.map((e) => `[${e.name}](${e.url}): ${e.description}`)));
      if (d.faqs.length) parts.push('## Frequently asked questions', d.faqs.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n'));
      parts.push(`To discuss a project, see ${abs('/contact')}.`);
      body = parts.join('\n\n');
      break;
    }
    case 'projects':
      body = `${STATIC_PAGES.projects.intro}\n\n${projectsMd()}`;
      break;
    case 'about':
      body = [
        STATIC_PAGES.about.intro,
        `The company provides ${SERVICE_PAGES.map((s) => s.navTitle.toLowerCase()).join(', ')}.`,
        `Address: ${BUSINESS.addressDisplay}. Hours: ${BUSINESS.hoursDisplay}`,
      ].join('\n\n');
      break;
    case 'blogs': {
      const posts = blogs.filter((b) => b.published !== false);
      body = `${STATIC_PAGES.blogs.intro}\n\n${posts.length ? bullets(posts.map((b) => `[${b.title}](${abs(blogPath(b))}): ${b.shortDescription || ''}`)) : 'No articles have been published yet.'}`;
      break;
    }
    case 'blogPost': {
      const p = route.post;
      body = [p.category ? `Category: ${p.category}${p.date ? ` · ${p.date}` : ''}` : '', p.content || p.shortDescription || '']
        .filter(Boolean)
        .join('\n\n');
      break;
    }
    case 'contact':
      body = [
        STATIC_PAGES.contact.intro,
        bullets([
          `Email: ${BUSINESS.email}`,
          `Phone / WhatsApp: ${BUSINESS.phoneDisplay} (https://wa.me/${BUSINESS.whatsapp})`,
          `Address: ${BUSINESS.addressDisplay} (${BUSINESS.mapsUrl})`,
          `Hours: ${BUSINESS.hoursDisplay}`,
        ]),
        'Project enquiries can be sent with the form on the contact page.',
      ].join('\n\n');
      break;
    case 'privacy':
      return `${legalMd(LEGAL_PAGES.privacy)}\n\nSource: ${meta.url}\n`;
    case 'terms':
      return `${legalMd(LEGAL_PAGES.terms)}\n\nSource: ${meta.url}\n`;
    default:
      body = meta.intro || '';
  }
  return `${head}\n\n${body}\n\n${footer()}\n`;
}

/** llms.txt (https://llmstxt.org) */
export function buildLlmsTxt(blogs = []) {
  const md = (p) => abs(markdownPath(p));
  const posts = blogs.filter((b) => b.published !== false);
  return [
    `# ${BUSINESS.legalName}`,
    '',
    `> ${STATIC_PAGES.home.description}`,
    '',
    `${BUSINESS.legalName} is based at ${BUSINESS.addressDisplay} and was founded by ${BUSINESS.founder}. Contact: ${BUSINESS.email}, ${BUSINESS.phoneDisplay} (phone and WhatsApp). Hours: ${BUSINESS.hoursDisplay}`,
    '',
    'Every page is also available as Markdown: add .md to the path (the home page is /index.md) or request it with "Accept: text/markdown".',
    `Read-only MCP tools: ${SITE_URL}/mcp (see ${SITE_URL}/.well-known/mcp/server-card.json).`,
    '',
    '## Company',
    '',
    `- [Home](${md('/')}): overview of services and projects`,
    `- [About](${md('/about')}): who we are`,
    `- [Contact](${md('/contact')}): email, phone, WhatsApp, address and hours`,
    `- [Portfolio](${md('/projects')}): live software and web projects`,
    '',
    '## Services',
    '',
    `- [All services](${md('/services')})`,
    ...SERVICE_PAGES.map((s) => `- [${s.navTitle}](${md(servicePath(s.slug))}): ${s.description}`),
    '',
    ...(posts.length
      ? ['## Blog', '', ...posts.map((b) => `- [${b.title}](${md(blogPath(b))}): ${b.shortDescription || ''}`), '']
      : []),
    '## Optional',
    '',
    `- [Privacy Policy](${md('/privacy-policy')})`,
    `- [Terms of Service](${md('/terms-of-service')})`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    '',
  ].join('\n');
}

/**
 * Read-only tools, shared by the MCP endpoint and WebMCP.
 * `run(args, ctx)` returns plain JSON; ctx.blogs holds published posts.
 */
export const AGENT_TOOLS = [
  {
    name: 'list_services',
    title: 'List services',
    description: 'List the software, web, marketing and design services Modern Innovix offers, with a summary and page URL for each.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () => ({ services: listServices() }),
  },
  {
    name: 'get_service_details',
    title: 'Get service details',
    description: 'Get the full description of one Modern Innovix service: what it includes, benefits, related projects and FAQs.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', enum: SERVICE_PAGES.map((s) => s.slug), description: 'Service slug from list_services.' },
      },
      required: ['slug'],
      additionalProperties: false,
    },
    run: (args) => {
      const d = serviceDetails(String(args?.slug || ''));
      if (!d) throw new Error(`Unknown service slug. Valid slugs: ${SERVICE_PAGES.map((s) => s.slug).join(', ')}`);
      return d;
    },
  },
  {
    name: 'list_projects',
    title: 'List portfolio projects',
    description: 'List live software and website projects built by Modern Innovix, with links.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () => ({ projects: listProjects() }),
  },
  {
    name: 'get_contact_info',
    title: 'Get contact information',
    description: 'Get Modern Innovix contact details: email, phone/WhatsApp, address in Jashore, Bangladesh, business hours and map link.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () => contactInfo(),
  },
  {
    name: 'get_page_markdown',
    title: 'Read a page as Markdown',
    description: 'Get any moderninnovix.com page as Markdown, by its path (for example "/", "/about" or "/services/pos-software-development").',
    inputSchema: {
      type: 'object',
      properties: { path: { type: 'string', description: 'Page path starting with "/".' } },
      required: ['path'],
      additionalProperties: false,
    },
    run: (args, ctx = {}) => {
      let p = String(args?.path || '/');
      try {
        if (/^https?:\/\//.test(p)) p = new URL(p).pathname;
      } catch {
        /* keep as given */
      }
      if (!p.startsWith('/')) p = `/${p}`;
      const md = pageMarkdown(p, ctx.blogs || []);
      if (!md) throw new Error(`No page at ${p}. See ${SITE_URL}/llms.txt for the list of pages.`);
      return { path: p, markdown: md };
    },
  },
];
