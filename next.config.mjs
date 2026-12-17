// Origins the browser is allowed to talk to directly.
// Server-side API routes proxy Appwrite/Lanyard, so those stay off this list.
const connectSources = [
  "'self'",
  'https://va.vercel-scripts.com', // Vercel Analytics beacon
  'https://github-contributions-api.jogruber.de', // react-github-calendar data
].join(' ');

const contentSecurityPolicy = [
  "default-src 'self'",
  // 'unsafe-inline' is required for the theme bootstrap script and Next.js inline scripts
  `script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  // next/image proxies remote images through /_next/image (self); i.scdn.co is Spotify album art loaded directly
  "img-src 'self' data: blob: https://i.scdn.co",
  "font-src 'self' data:",
  `connect-src ${connectSources}`,
  // patatap.com only loads after explicit user interaction (click-to-load facade)
  "frame-src https://patatap.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'cms.ramx.in',
      },
      {
        protocol: 'https',
        hostname: 'ramx.in',
      },
      {
        protocol: 'https',
        hostname: 'i.postimg.cc',
      },
    ],
  },
};

export default nextConfig;
