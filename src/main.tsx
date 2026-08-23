import { StrictMode } from 'react';
import * as Sentry from '@sentry/react';
import './index.css';
import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './App.tsx';

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  tracesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});

export const createRoot = ViteReactSSG(
  { routes, base: import.meta.env.BASE_URL },
  ({ app, router, routes, isClient, initialState }) => {
    // Sentry error boundary can be added inside App or RootLayout if needed.
  }
);
