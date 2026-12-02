// Production server for moderninnovix.com (Hostinger Node.js hosting).
// Serves the Vite build output from ./dist with SPA fallback to index.html.
import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');
const indexHtml = path.join(distDir, 'index.html');
const PORT = Number(process.env.PORT) || 3000;

// Hostinger's build settings have no build script, so build on first start
// if the Vite output is missing.
if (!fs.existsSync(indexHtml)) {
  console.log('dist/ not found, running Vite build...');
  const { build } = await import('vite');
  await build({ root: __dirname, logLevel: 'warn' });
  console.log('Vite build complete.');
}

const app = express();
app.disable('x-powered-by');

const noCache = 'public, max-age=0, must-revalidate';

// Hashed assets are immutable; everything else is revalidated.
app.use(
  express.static(distDir, {
    index: false,
    setHeaders(res, filePath) {
      const rel = path.relative(distDir, filePath).split(path.sep).join('/');
      if (/^assets\/.+\.[0-9A-Za-z_-]{6,}\.(js|css)$/.test(rel)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else {
        res.setHeader('Cache-Control', noCache);
      }
      if (rel === 'sitemap.xml') {
        res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      }
    },
  }),
);

// Missing asset files should 404 rather than return the HTML shell.
app.use('/assets', (_req, res) => res.status(404).end());

// SPA fallback: client-side routes get index.html.
app.get('*', (_req, res) => {
  res.setHeader('Cache-Control', noCache);
  res.sendFile(indexHtml);
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
