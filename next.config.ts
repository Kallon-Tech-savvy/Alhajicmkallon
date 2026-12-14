import type { NextConfig } from 'next';

// Security headers that do not rely on nonces or unsafe Content-Security-Policy exemptions.
// A strict CSP requires auditing Next's inline runtime scripts and third-party resources.
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  ...(process.env.NODE_ENV === 'production'
    ? [{ key: 'Strict-Transport-Security', value: 'max-age=31536000' }]
    : []),
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/knowledge', destination: '/learn', permanent: true },
      { source: '/knowledge/protocols', destination: '/learn/courses/software-protocols', permanent: true },
      { source: '/knowledge/protocols-01-follow-a-request', destination: '/learn/courses/software-protocols/protocols-01-follow-a-request', permanent: true },
      { source: '/knowledge/protocols-02-http-contract', destination: '/learn/courses/software-protocols/protocols-02-http-contract', permanent: true },
      { source: '/knowledge/protocols-03-cache-and-cors', destination: '/learn/courses/software-protocols/protocols-03-cache-and-cors', permanent: true },
      { source: '/knowledge/protocols-04-design-an-api', destination: '/learn/courses/software-protocols/protocols-04-design-an-api', permanent: true },
      { source: '/knowledge/protocols-05-interface-choices', destination: '/learn/courses/software-protocols/protocols-05-interface-choices', permanent: true },
      { source: '/knowledge/protocols-06-live-updates', destination: '/learn/courses/software-protocols/protocols-06-live-updates', permanent: true },
      { source: '/knowledge/protocols-07-events-and-webhooks', destination: '/learn/courses/software-protocols/protocols-07-events-and-webhooks', permanent: true },
      { source: '/knowledge/protocols-08-identity-and-access', destination: '/learn/courses/software-protocols/protocols-08-identity-and-access', permanent: true },
      { source: '/knowledge/protocols-09-timeouts-and-retries', destination: '/learn/courses/software-protocols/protocols-09-timeouts-and-retries', permanent: true },
      { source: '/knowledge/protocols-10-safe-ai-tools', destination: '/learn/courses/software-protocols/protocols-10-safe-ai-tools', permanent: true },
      { source: '/knowledge/protocols-11-observe-and-debug', destination: '/learn/courses/software-protocols/protocols-11-observe-and-debug', permanent: true },
      { source: '/knowledge/protocols-12-capstone-review', destination: '/learn/courses/software-protocols/protocols-12-capstone-review', permanent: true },
      { source: '/knowledge/:slug', destination: '/learn/:slug', permanent: true },
    ];
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/api/chat', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
    ];
  },
};

export default nextConfig;
