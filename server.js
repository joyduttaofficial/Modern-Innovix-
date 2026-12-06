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
import { SITE_URL } from './src/seo/business.js';
import {
  resolveRoute,
  getRouteMeta,
  getRedirect,
  renderHeadTags,
  getSitemapEntries,
  buildSitemapXml,
} from './src/seo/meta.js';
import { initialBlogs } from './src/data/blogPosts.js';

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
  res.send(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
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
  const head = renderHeadTags(meta, { gaId: GA_ID, gscToken: GSC_TOKEN });
  const html = template.replace('<!--seo-head-->', `${head}\n    ${adsenseHeadTags()}`);
  res.status(meta.status).set('Cache-Control', noCache).type('html').send(html);
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
