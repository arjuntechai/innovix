import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import Sitemap from 'vite-plugin-sitemap';

const dynamicRoutes = [
  '/',
  '/insights',
  '/insights/the-trap-of-more-traffic',
  '/insights/stop-designing-brochures'
];

// https://vitejs.dev/config/
export default defineConfig({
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
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    includedRoutes(paths, routes) {
      return dynamicRoutes;
    }
  }
});
