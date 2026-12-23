import type { NextConfig } from "next";

// Pragmatic CSP: Next.js App Router streams inline RSC payload scripts and
// the animation stack sets inline styles, so script/style keep
// 'unsafe-inline'. Everything else is locked to the site's own origin plus
// the external endpoints the site actually uses: Web3Forms (contact form),
// Vercel telemetry (Analytics / Speed Insights), Google Ads gtag
// (script, beacons and conversion pixels), and YouTube video embeds
// (frame-src, Sila app page).
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://va.vercel-scripts.com https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://www.google.com https://googleads.g.doubleclick.net",
  "font-src 'self' data:",
  "connect-src 'self' blob: https://api.web3forms.com https://vitals.vercel-insights.com https://va.vercel-scripts.com https://www.google-analytics.com https://analytics.google.com https://www.google.com https://googleads.g.doubleclick.net",
  "media-src 'self'",
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://api.web3forms.com",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  images: {
    // Keep optimized variants cached for 30 days so repeat views do not
    // re-run image transformations.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      // Long CDN/browser cache for public static asset folders. These
      // files change rarely and a redeploy refreshes the CDN copy.
      ...["/apps/:path*", "/case-studies/:path*", "/ad-images/:path*", "/static/:path*"].map(
        (source) => ({
          source,
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=2592000, stale-while-revalidate=86400",
            },
          ],
        })
      ),
    ];
  },
  async redirects() {
    return [
      {
        source: "/apps",
        destination: "/en/apps/sila",
        permanent: true,
      },
      {
        source: "/:lang(en|ar|tr)/apps",
        destination: "/:lang/apps/sila",
        permanent: true,
      },
      // Guessed HamedPrint URLs without a locale 404ed (cycle 187).
      { source: "/apps/hamedprint", destination: "/en/apps/hamedprint", permanent: true },
      { source: "/hamedprint", destination: "/en/apps/hamedprint", permanent: true },
      // Renamed service slug: the old URL was the top Vercel page
      // (174 views/30d) and returned 404 with no redirect (cycle 137).
      {
        source: "/:lang(en|ar|tr)/services/website-development-istanbul",
        destination: "/:lang/services/website-and-landing-page-development",
        permanent: true,
      },
      // Guessed legacy URLs customers and old links try (cycle 137).
      { source: "/iletisim", destination: "/tr/hire", permanent: true },
      { source: "/contact", destination: "/en/hire", permanent: true },
      { source: "/hakkimizda", destination: "/tr", permanent: true },
      { source: "/about", destination: "/en", permanent: true },
      {
        source: "/fiyatlar",
        destination: "/tr/web-tasarim-fiyatlari",
        permanent: true,
      },
      {
        source: "/tr/fiyatlar",
        destination: "/tr/web-tasarim-fiyatlari",
        permanent: true,
      },
      // Locale-prefixed guessed URLs 404ed while root forms redirected
      // (cycle 155). Keep the visitor in the language they typed.
      { source: "/:lang(en|ar|tr)/iletisim", destination: "/:lang/hire", permanent: true },
      { source: "/:lang(en|ar|tr)/contact", destination: "/:lang/hire", permanent: true },
      { source: "/:lang(en|ar|tr)/hakkimizda", destination: "/:lang", permanent: true },
      { source: "/:lang(en|ar|tr)/about", destination: "/:lang", permanent: true },
      { source: "/:lang(en|ar|tr)/fiyatlar", destination: "/:lang/web-tasarim-fiyatlari", permanent: true },
      { source: "/:lang(en|ar|tr)/pricing", destination: "/:lang/web-tasarim-fiyatlari", permanent: true },
      { source: "/:lang(en|ar|tr)/prices", destination: "/:lang/web-tasarim-fiyatlari", permanent: true },
      { source: "/tr/web-sitesi-fiyatlari", destination: "/tr/web-tasarim-fiyatlari", permanent: true },
      { source: "/en/website-prices", destination: "/en/web-tasarim-fiyatlari", permanent: true },
      { source: "/ar/website-prices", destination: "/ar/web-tasarim-fiyatlari", permanent: true },
      { source: "/:lang(en|ar|tr)/hizmetler", destination: "/:lang/services", permanent: true },
      { source: "/pricing", destination: "/en/web-tasarim-fiyatlari", permanent: true },
      { source: "/prices", destination: "/en/web-tasarim-fiyatlari", permanent: true },
      { source: "/hizmetler", destination: "/tr/services", permanent: true },
      { source: "/projects", destination: "/en", permanent: true },
      { source: "/sss", destination: "/tr/faq", permanent: true },
      { source: "/:lang(en|ar|tr)/sss", destination: "/:lang/faq", permanent: true },
      { source: "/resume", destination: "/en/hire", permanent: true },
      { source: "/cv", destination: "/en/hire", permanent: true },
      { source: "/:lang(en|ar|tr)/resume", destination: "/:lang/hire", permanent: true },
      { source: "/:lang(en|ar|tr)/cv", destination: "/:lang/hire", permanent: true },
      // Cycle 210: guessed English price slug and CRM short URL were
      // dead ends (404 after the locale hop).
      { source: "/:lang(en|ar|tr)/web-design-prices", destination: "/:lang/web-tasarim-fiyatlari", permanent: true },
      { source: "/web-design-prices", destination: "/en/web-tasarim-fiyatlari", permanent: true },
      { source: "/crm", destination: "/en/services/custom-business-systems", permanent: true },
      { source: "/:lang(en|ar|tr)/crm", destination: "/:lang/services/custom-business-systems", permanent: true },
    ];
  },
};

export default nextConfig;
