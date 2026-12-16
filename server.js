// Production server for moderninnovix.com (Hostinger Node.js hosting).
// Serves the Vite build from ./dist, renders per-page SEO <head> tags,
// handles canonical redirects, the XML sitemap, robots.txt and real 404s.
//
// No top-level await: Hostinger's LiteSpeed launcher loads this file with
// require(), which rejects ESM modules that use it.
import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL, BUSINESS } from './src/seo/business.js';
import {
  resolveRoute,
  getRouteMeta,
  getRedirect,
  renderHeadTags,
  getSitemapEntries,
  buildSitemapXml,
} from './src/seo/meta.js';
import { initialBlogs } from './src/data/blogPosts.js';
import { AGENT_TOOLS, buildLlmsTxt, pageMarkdown, markdownPath, pagePathFromMarkdown } from './src/seo/agent.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
const indexHtml = path.join(distDir, 'index.html');
const PORT = Number(process.env.PORT) || 3000;
const CANONICAL_HOST = new URL(SITE_URL).host;

// Optional, set in Hostinger > Node.js > Environment variables. Never hard-code.
const GA_ID = process.env.GA_MEASUREMENT_ID || '';
const GSC_TOKEN = process.env.GOOGLE_SITE_VERIFICATION || '';

// Google AdSense. The publisher ID is public (it appears in every ad tag), so
// a default is fine; override with ADSENSE_PUBLISHER_ID if it ever changes.
const ADSENSE_ID = /^ca-pub-\d{10,20}$/.test(process.env.ADSENSE_PUBLISHER_ID || '')
  ? process.env.ADSENSE_PUBLISHER_ID
  : 'ca-pub-6197573010989672';
// Subdomains with their own ads.txt (IAB ads.txt 1.1 "subdomain=" directive).
const ADS_TXT_SUBDOMAINS = ['nextnews.moderninnovix.com'];

function adsenseHeadTags() {
  return [
    `<meta name="google-adsense-account" content="${ADSENSE_ID}">`,
    `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}" crossorigin="anonymous"></script>`,
  ].join('\n    ');
}

let template = '';
try {
  template = fs.readFileSync(indexHtml, 'utf8');
} catch {
  console.error(`dist/index.html not found at ${indexHtml}. Run "npm run build" before starting.`);
}

// Blog posts: built-in posts plus any published posts readable from Firestore.
let blogCache = { posts: initialBlogs, fetchedAt: 0 };
const BLOG_TTL = 10 * 60 * 1000;

function refreshBlogs() {
  if (Date.now() - blogCache.fetchedAt < BLOG_TTL) return;
  blogCache.fetchedAt = Date.now();
  let cfg;
  try {
    cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8'));
  } catch {
    return;
  }
  // A plain REST "list" is refused by the security rules (403), so use runQuery
  // with an explicit limit, which the rules allow (limit <= 200).
  const url = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/${cfg.firestoreDatabaseId || '(default)'}/documents:runQuery?key=${cfg.apiKey}`;
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'blog_posts' }], limit: 200 } }),
  })
    .then((r) => (r.ok ? r.json() : null))
    .then((rows) => {
      const documents = Array.isArray(rows) ? rows.map((row) => row.document).filter(Boolean) : [];
      if (!documents.length) return;
      const data = { documents };
      const val = (f) => (f ? f.stringValue ?? f.booleanValue ?? f.timestampValue ?? null : null);
      const remote = data.documents.map((d) => {
        const f = d.fields || {};
        const created = val(f.createdAt) || d.createTime;
        return {
          id: d.name.split('/').pop(),
          title: val(f.title) || '',
          category: val(f.category) || '',
          shortDescription: val(f.shortDescription) || val(f.excerpt) || '',
          content: val(f.content) || '',
          date: val(f.date) || '',
          imageUrl: val(f.imageUrl) || '',
          published: val(f.published) !== false,
          isoDate: created ? String(created).slice(0, 10) : undefined,
          updatedIsoDate: d.updateTime ? String(d.updateTime).slice(0, 10) : undefined,
        };
      }).filter((p) => p.title);
      if (remote.length) blogCache.posts = remote;
    })
    .catch(() => {});
}
refreshBlogs();

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);

// Canonical host and protocol, plus path normalisation (301).
app.use((req, res, next) => {
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();
  const proto = (req.headers['x-forwarded-proto'] || '').toString().split(',')[0].trim();
  const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
  const wrongHost = host && host.replace(/:\d+$/, '') === `www.${CANONICAL_HOST}`;
  const wrongProto = proto === 'http' && host.includes(CANONICAL_HOST);
  const fixedPath = req.method === 'GET' || req.method === 'HEAD' ? getRedirect(req.path) : null;
  if (wrongHost || wrongProto || (fixedPath && !req.path.startsWith('/assets/'))) {
    const target = `${SITE_URL}${fixedPath || req.path}${query}`;
    return res.redirect(301, target);
  }
  next();
});

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

app.get('/ads.txt', (_req, res) => {
  res.type('text/plain').set('Cache-Control', 'public, max-age=3600');
  const pub = ADSENSE_ID.replace(/^ca-/, '');
  res.send(
    [`google.com, ${pub}, DIRECT, f08c47fec0942fa0`, ...ADS_TXT_SUBDOMAINS.map((d) => `subdomain=${d}`)].join('\n') + '\n',
  );
});

app.get('/robots.txt', (_req, res) => {
  res.type('text/plain').set('Cache-Control', 'public, max-age=3600');
  // Content Signals (https://contentsignals.org): allow search indexing and
  // use as AI answer input (with a link back), but not AI model training.
  res.send(
    [
      '# Content-Signal: search = index and show in search results; ai-input = use in AI answers;',
      '# ai-train = use to train or fine-tune AI models.',
      'User-agent: *',
      'Content-Signal: search=yes, ai-input=yes, ai-train=no',
      'Allow: /',
      '',
      `Sitemap: ${SITE_URL}/sitemap.xml`,
      '',
    ].join('\n'),
  );
});

// ---- Agent-facing resources -------------------------------------------------

// Read-only, cookie-less resources: any origin may read them.
function agentCors(req, res, next) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
}

app.get('/llms.txt', agentCors, (_req, res) => {
  refreshBlogs();
  res.type('text/plain; charset=utf-8').set('Cache-Control', 'public, max-age=3600');
  res.send(buildLlmsTxt(blogCache.posts));
});

// Markdown versions of pages: /index.md, /about.md, /services/seo-services.md ...
app.get(/\.md$/, agentCors, (req, res, next) => {
  const pagePath = pagePathFromMarkdown(req.path);
  if (!pagePath) return next();
  refreshBlogs();
  const md = pageMarkdown(pagePath, blogCache.posts);
  if (!md) return next();
  sendMarkdown(res, md, pagePath);
});

function sendMarkdown(res, md, pagePath) {
  res
    .status(200)
    .set('Cache-Control', noCache)
    .set('Vary', 'Accept')
    .set('Link', `<${SITE_URL}${pagePath === '/' ? '/' : pagePath}>; rel="canonical"; type="text/html"`)
    .set('X-Robots-Tag', 'noindex')
    .type('text/markdown; charset=utf-8')
    .send(md);
}

const MCP_PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];
const MCP_SERVER_INFO = { name: 'moderninnovix-site', title: 'Modern Innovix', version: '1.0.0' };

app.get('/.well-known/mcp/server-card.json', agentCors, (_req, res) => {
  res.set('Cache-Control', 'public, max-age=3600').json({
    name: MCP_SERVER_INFO.name,
    title: MCP_SERVER_INFO.title,
    version: MCP_SERVER_INFO.version,
    description:
      'Read-only tools for Modern Innovix, a software and IT services company in Jashore, Bangladesh: services, portfolio projects, contact details and any page as Markdown.',
    websiteUrl: `${SITE_URL}/`,
    serverInfo: MCP_SERVER_INFO,
    protocolVersion: MCP_PROTOCOL_VERSIONS[1],
    supportedProtocolVersions: MCP_PROTOCOL_VERSIONS,
    endpoint: `${SITE_URL}/mcp`,
    transport: { type: 'streamable-http', url: `${SITE_URL}/mcp` },
    remotes: [{ type: 'streamable-http', url: `${SITE_URL}/mcp` }],
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false },
    tools: AGENT_TOOLS.map(({ name, title, description, inputSchema }) => ({ name, title, description, inputSchema })),
    contact: { email: BUSINESS.email, url: `${SITE_URL}/contact` },
    documentation: `${SITE_URL}/llms.txt`,
  });
});

// Minimal stateless MCP server (Streamable HTTP, JSON responses, tools only).
app.options('/mcp', agentCors);
app.get('/mcp', agentCors, (_req, res) => {
  res.status(405).set('Allow', 'POST, OPTIONS').json({ error: 'Use POST with a JSON-RPC 2.0 message. See /.well-known/mcp/server-card.json.' });
});
app.post('/mcp', agentCors, express.json({ limit: '32kb' }), (req, res) => {
  const msg = req.body;
  const reply = (id, payload) => res.set('Cache-Control', 'no-store').json({ jsonrpc: '2.0', id, ...payload });
  const fail = (id, code, message) => reply(id ?? null, { error: { code, message } });

  if (!msg || typeof msg !== 'object' || Array.isArray(msg) || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return fail(null, -32600, 'Invalid Request: send one JSON-RPC 2.0 message.');
  }
  // Notifications and responses get no body.
  if (msg.id === undefined || msg.id === null) return res.sendStatus(202);

  const { id, method, params = {} } = msg;
  switch (method) {
    case 'initialize': {
      const asked = params.protocolVersion;
      return reply(id, {
        result: {
          protocolVersion: MCP_PROTOCOL_VERSIONS.includes(asked) ? asked : MCP_PROTOCOL_VERSIONS[1],
          capabilities: { tools: { listChanged: false } },
          serverInfo: MCP_SERVER_INFO,
          instructions:
            'Read-only information about Modern Innovix (moderninnovix.com). To contact the company, give the user the details from get_contact_info; these tools cannot send messages.',
        },
      });
    }
    case 'ping':
      return reply(id, { result: {} });
    case 'tools/list':
      return reply(id, {
        result: { tools: AGENT_TOOLS.map(({ name, title, description, inputSchema }) => ({ name, title, description, inputSchema, annotations: { readOnlyHint: true, openWorldHint: false } })) },
      });
    case 'tools/call': {
      const tool = AGENT_TOOLS.find((t) => t.name === params.name);
      if (!tool) return fail(id, -32602, `Unknown tool: ${params.name}`);
      refreshBlogs();
      try {
        const out = tool.run(params.arguments || {}, { blogs: blogCache.posts });
        const text = typeof out.markdown === 'string' ? out.markdown : JSON.stringify(out, null, 2);
        return reply(id, { result: { content: [{ type: 'text', text }], structuredContent: out, isError: false } });
      } catch (err) {
        return reply(id, { result: { content: [{ type: 'text', text: String(err.message || err) }], isError: true } });
      }
    }
    default:
      return fail(id, -32601, `Method not found: ${method}`);
  }
});
app.use('/mcp', (err, _req, res, _next) => {
  res.status(400).json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
});

app.get('/sitemap.xml', (_req, res) => {
  refreshBlogs();
  res.type('application/xml').set('Cache-Control', 'public, max-age=3600');
  res.send(buildSitemapXml(getSitemapEntries(blogCache.posts)));
});

const noCache = 'public, max-age=0, must-revalidate';

// Hashed assets are immutable; everything else is revalidated.
app.use(
  express.static(distDir, {
    index: false,
    setHeaders(res, filePath) {
      const rel = path.relative(distDir, filePath).split(path.sep).join('/');
      if (/^assets\/.+\.[0-9A-Za-z_-]{6,}\.(js|css)$/.test(rel)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (/^(brand\/|favicon|apple-touch-icon)/.test(rel)) {
        res.setHeader('Cache-Control', 'public, max-age=604800');
      } else {
        res.setHeader('Cache-Control', noCache);
      }
    },
  }),
);

// Missing static files should 404 rather than return the HTML shell.
app.use((req, res, next) => {
  if (req.path.startsWith('/assets/') || /\.[a-z0-9]{2,5}$/i.test(req.path)) {
    return res.status(404).type('text/plain').send('Not found');
  }
  next();
});

// Every other GET is a page: render index.html with route-specific head tags.
app.get('*', (req, res) => {
  refreshBlogs();
  const route = resolveRoute(req.path, blogCache.posts);
  const meta = getRouteMeta(route);

  // Content negotiation: agents that ask for Markdown get it instead of HTML.
  if (route.status === 200 && req.accepts(['text/html', 'text/markdown']) === 'text/markdown') {
    const md = pageMarkdown(route.path, blogCache.posts);
    if (md) return sendMarkdown(res, md, route.path);
  }

  const head = renderHeadTags(meta, { gaId: GA_ID, gscToken: GSC_TOKEN });
  const alt = route.status === 200 ? `\n    <link rel="alternate" type="text/markdown" href="${markdownPath(route.path)}" />` : '';
  const html = template
    .replace('<!--seo-head-->', `${head}${alt}\n    <link rel="describedby" type="text/plain" href="/llms.txt" />\n    ${adsenseHeadTags()}`)
    .replace('<div id="root"></div>', `<div id="root">${renderFallbackBody(meta)}</div>`);

  const links = [`</llms.txt>; rel="describedby"; type="text/plain"`, `</.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"`];
  if (route.status === 200) links.unshift(`<${markdownPath(route.path)}>; rel="alternate"; type="text/markdown"`);
  res.status(meta.status).set('Cache-Control', noCache).set('Vary', 'Accept').set('Link', links.join(', ')).type('html').send(html);
});

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Plain HTML shown until React mounts (createRoot replaces it). Gives crawlers
// and agents that do not run JavaScript the page heading, summary and links.
function renderFallbackBody(meta) {
  const nav = [
    ['/', 'Home'], ['/services', 'Services'], ['/projects', 'Portfolio'], ['/about', 'About'],
    ['/blog', 'Blog'], ['/contact', 'Contact'], ['/privacy-policy', 'Privacy Policy'], ['/terms-of-service', 'Terms of Service'],
  ];
  return [
    '<div style="max-width:42rem;margin:0 auto;padding:6rem 1.5rem;text-align:center;font-family:\'DM Sans\',system-ui,sans-serif;color:#201F1B">',
    `<h1 style="font-family:\'DM Serif Display\',Georgia,serif;font-size:2rem;line-height:1.2;margin:0 0 1rem">${esc(meta.h1)}</h1>`,
    `<p style="color:#4A4740;line-height:1.6;margin:0 0 1.5rem">${esc(meta.description)}</p>`,
    `<nav aria-label="Site" style="font-size:.875rem;line-height:2">${nav.map(([href, label]) => `<a href="${href}" style="color:#273C8B;margin:0 .5rem">${label}</a>`).join(' ')}</nav>`,
    '</div>',
  ].join('');
}

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
