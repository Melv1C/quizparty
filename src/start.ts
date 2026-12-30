import { createMiddleware, createStart } from '@tanstack/react-start';
import { setResponseHeader } from '@tanstack/react-start/server';

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

const contentPolicy = (nonce: string) =>
  [
    `script-src 'self' 'nonce-${nonce}'`,
    "object-src 'none'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
  ].join('; ');

const responseHeadersMiddleware = createMiddleware().server(async ({ next }) => {
  const nonce = crypto.randomUUID();

  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    setResponseHeader(name, value);
  }

  setResponseHeader('Content-Security-Policy', contentPolicy(nonce));

  return next({ context: { nonce } });
});

export const startInstance = createStart(() => ({
  requestMiddleware: [responseHeadersMiddleware],
}));
