import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Third parties: Google Analytics (gtag) and Microsoft Clarity, loaded by analytics-consent.tsx.
// aura-newsletter.vercel.app: newsletter signup of the Aura Network group (newsletter-signup.tsx).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms https://connect.facebook.net`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com https://*.clarity.ms https://c.bing.com https://www.facebook.com",
  "font-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.clarity.ms https://c.bing.com https://www.facebook.com https://connect.facebook.net https://aura-newsletter.vercel.app",
  "object-src 'none'",
  "frame-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

// Files in /public are not content-hashed.
// Photos and videos: cached for 30 days, so returning visitors do not download them again.
// ALWAYS rename a photo or video when replacing it (e.g. add a suffix), or old copies stay in browsers for up to a month.
// Menus and SVGs change more often: one week.
const mediaCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
const staticAssetCache = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Two root layouts ((it) with lang="it", (en) with lang="en") need a global 404 page.
  experimental: {
    globalNotFound: true,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: mediaCache },
      { source: "/videos/:path*", headers: mediaCache },
      { source: "/menus/:path*", headers: staticAssetCache },
      { source: "/:file*.svg", headers: staticAssetCache },
    ];
  },
  async redirects() {
    const legacyRoutes = [
      ["/beach", "/beach-club"],
      ["/lido", "/beach-club"],
      ["/fior-d-acqua-piscina-bambini-varcaturo", "/piscina"],
      ["/piscina-fior-d-acqua", "/piscina"],
      ["/menu-ristorante-playa-vecchio", "/ristorante-sul-mare"],
      ["/menu-ristorante-playa-v2", "/ristorante-sul-mare"],
      ["/ristorante", "/ristorante-sul-mare"],
      ["/eventi-privati", "/eventi"],
      ["/sala-eventi", "/eventi"],
      ["/en/event", "/eventi"],
      ["/en/menuplaya-ristorante", "/en/menu"],
      ["/matrimoni", "/wedding"],
      ["/contatti-playa-luna", "/contatti"],
      ["/privacy-policy", "/privacy"],
    ];

    // The old production alias on vercel.app duplicates the site for search engines:
    // send it to the real domain. Preview URLs (other *.vercel.app hosts) are unaffected.
    const canonicalHost = {
      source: "/:path*",
      has: [{ type: "host" as const, value: "playa-luna-varcaturo-delta.vercel.app" }],
      destination: "https://playaluna.it/:path*",
      permanent: true,
    };

    return [
      canonicalHost,
      ...legacyRoutes.flatMap(([source, destination]) => [
        { source, destination, permanent: true },
        { source: `${source}/`, destination, permanent: true },
      ]),
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
  },
};

export default nextConfig;
