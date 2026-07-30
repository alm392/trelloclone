export default function checkEnvironment(): string {
  // In the browser, a relative URL resolves against the current origin,
  // so it works regardless of domain/port.
  if (typeof window !== 'undefined') {
    return '';
  }

  // On the server (SSR, API routes) there is no implicit origin, so an
  // absolute URL is needed. Vercel sets VERCEL_URL to the deployment's
  // own domain; fall back to localhost for local dev.
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return `http://localhost:${process.env.PORT || 3000}`;
}
