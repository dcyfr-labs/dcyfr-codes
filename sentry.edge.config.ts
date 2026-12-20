import * as Sentry from '@sentry/nextjs';
import { sentryDataCollection } from '@/lib/sentry-data-collection';

Sentry.init({
  dsn: process.env.SENTRY_DSN ?? process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.VERCEL_ENV ?? 'development',
  tracesSampleRate: process.env.VERCEL_ENV === 'production' ? 0.1 : 1.0,
  dataCollection: sentryDataCollection,
  // The SDK default is on; off keeps plain messages without a stack trace.
  attachStacktrace: false,
  debug: false,
});
