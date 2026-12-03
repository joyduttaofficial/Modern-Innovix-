import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

// Custom Vite plugin to append build version hash tag into HTML
function buildVersionPlugin(): Plugin {
  return {
    name: 'vite-plugin-build-version',
    transformIndexHtml(html) {
      const buildVersion = Date.now().toString(36);
      return html.replace(
        '</head>',
        `  <meta name="build-version" content="${buildVersion}" />\n  </head>`
      );
    },
  };
}

// Custom Vite plugin to serve dynamic sitemap.xml with application/xml header
function dynamicSitemapPlugin(): Plugin {
  return {
    name: 'vite-plugin-dynamic-sitemap',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), buildVersionPlugin(), dynamicSitemapPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      manifest: true,
      rollupOptions: {
        output: {
          // Separate rarely-changing vendor code so it stays cached between deploys.
          manualChunks(id) {
            if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) return 'firebase';
            if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion')) return 'motion';
            if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react';
          },
          // Explicit content hash in file output names for JS entry points, chunks, and CSS/assets
          entryFileNames: 'assets/[name].[hash].js',
          chunkFileNames: 'assets/[name].[hash].js',
          assetFileNames: (assetInfo) => {
            if (assetInfo.name && assetInfo.name.endsWith('.css')) {
              return 'assets/[name].[hash].css';
            }
            return 'assets/[name].[hash].[ext]';
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

