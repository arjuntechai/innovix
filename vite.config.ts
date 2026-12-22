import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import Sitemap from 'vite-plugin-sitemap';
import { getPrerenderRoutes } from './src/content/articles';

const dynamicRoutes = getPrerenderRoutes();

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const webhookUrl = env.N8N_REVIEW_WEBHOOK_URL || '';
  let proxyTarget = '';
  let proxyRewrite = '';

  if (webhookUrl) {
    try {
      const url = new URL(webhookUrl);
      proxyTarget = url.origin;
      proxyRewrite = url.pathname + url.search;
    } catch (e) {
      console.error('Invalid webhook URL', e);
    }
  }

  return {
    plugins: [
      react(),
      Sitemap({
        hostname: 'https://innovixdesigns.com',
        dynamicRoutes,
      })
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    server: {
      proxy: proxyTarget ? {
        '/api/lead-review': {
          target: proxyTarget,
          changeOrigin: true,
          rewrite: () => proxyRewrite,
        }
      } : {},
    },
    ssgOptions: {
      // Must not be 'async': the bundle would race the inline script at the end of
      // <body> that sets the SSG hash/hydration data, and crash the app on load.
      // As a module script, 'sync' is still deferred until the HTML is parsed.
      script: 'sync',
      formatting: 'minify',
      includedRoutes(paths, routes) {
        return dynamicRoutes;
      }
    }
  };
});
