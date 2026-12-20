import type { ExhaustiveDataCollection } from '@sentry/nextjs';

/**
 * What the Sentry SDK may attach to the events and spans it sends.
 *
 * The SDK's defaults collect user info, cookies, request and response bodies
 * and AI inputs and outputs. This switches all of those off. Headers and query
 * parameters whose name contains one of the fragments below keep their name,
 * and their value is replaced with "[Filtered]".
 *
 * The type requires every category, so an SDK update that adds one fails the
 * typecheck here until someone decides about it.
 */
const IDENTIFYING_KEYS = ['forwarded', 'proxied', '-ip', 'remote-', 'via', '-user'];

/**
 * Vercel platform headers that carry credentials or signatures. The SDK's own
 * list already covers names with "token" or "session" in them, such as
 * x-vercel-oidc-token and x-vercel-internal-intra-session.
 */
const PLATFORM_AUTH_KEYS = ['protection-bypass', '-signature', 'sc-headers'];

const DENIED_KEYS = [...IDENTIFYING_KEYS, ...PLATFORM_AUTH_KEYS];

export const sentryDataCollection: ExhaustiveDataCollection = {
  userInfo: false,
  cookies: false,
  httpHeaders: {
    request: { deny: DENIED_KEYS },
    response: { deny: DENIED_KEYS },
  },
  httpBodies: [],
  urlQueryParams: { deny: DENIED_KEYS },
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  stackFrameVariables: true,
  frameContextLines: 7,
};
