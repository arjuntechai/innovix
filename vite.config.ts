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
      script: 'async',
      formatting: 'minify',
      includedRoutes(paths, routes) {
        return dynamicRoutes;
      }
    }
  };
});
