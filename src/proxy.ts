import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["en", "ar", "tr"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Uppercase locale prefix (/TR, /EN/services) 404ed after the /en hop.
  // Redirect rules match case-insensitively and would self-loop /tr, so
  // handle the exact uppercase form here instead (cycle 210).
  const upperLocale = pathname.match(/^\/(EN|AR|TR|PT|ID)(\/.*)?$/);
  if (upperLocale) {
    request.nextUrl.pathname = `/${upperLocale[1].toLowerCase()}${upperLocale[2] ?? ""}`;
    return NextResponse.redirect(request.nextUrl, 308);
  }

  // Handle Chrome DevTools workspace inspection gracefully
  if (pathname.includes("com.chrome.devtools.json")) {
    return NextResponse.json({}, { status: 200 });
  }

  // Skip static files and API routes
  const skipPaths = [
    "/llms.txt",
    "/llms-full.txt",
    "/robots.txt",
    "/sitemap.xml",
    "/favicon.ico",
    "/logo.png",
    "/google25a857f9c98e0560.html",
    "/BingSiteAuth.xml",
    "/8f4c2e19a7b64d309e51c8a2f7b4d6e3.txt",
    "/Hamed_Mohamed_CV_EN.pdf",
    "/Hamed_Mohamed_CV_TR.pdf",
    "/Hamed_Mohamed_Frontend_CV_TR.pdf",
    "/icon.png",
    "/rss.xml",
    "/manifest.webmanifest",
  ];

  if (skipPaths.some((p) => pathname === p)) return;
  
  // Skip any path that starts with /apps/ or /case-studies/ or /.well-known/ (for static assets)
  if (
    pathname.startsWith("/apps/") ||
    pathname.startsWith("/case-studies/") ||
    pathname.startsWith("/ad-images/") ||
    pathname.startsWith("/three-demo/") ||
    pathname.startsWith("/.well-known/")
  ) {
    return;
  }

  // Check if there is any supported locale in the pathname
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // HamedPrint product page also exists in Portuguese and Indonesian;
  // the rest of the site stays en/ar/tr, so only this exact path passes.
  if (/^\/(pt|id)\/apps\/hamedprint\/?$/.test(pathname)) return;

  // PT/ID exist only as the HamedPrint landing (cycle 220): the language
  // root used to hop to /en/pt and 404 in English. Send it to the one
  // page that exists in that language instead.
  // /pt/crm and /id/crm fell through to /en/pt/crm and 404ed (cycle 250).
  // CRM content exists in en/ar/tr only; send them to the English target
  // the root /crm rule uses.
  if (/^\/(pt|id)\/crm\/?$/.test(pathname)) {
    request.nextUrl.pathname = "/en/services/custom-business-systems";
    return NextResponse.redirect(request.nextUrl, 308);
  }

  const ptIdRoot = pathname.match(/^\/(pt|id)\/?$/);
  if (ptIdRoot) {
    request.nextUrl.pathname = `/${ptIdRoot[1]}/apps/hamedprint`;
    return NextResponse.redirect(request.nextUrl, 308);
  }

  // Redirect if there is no locale (permanent: the locale prefix is canonical)
  request.nextUrl.pathname = `/en${pathname}`;
  return NextResponse.redirect(request.nextUrl, 308);
}

export const config = {
  // CPU saving: only page-like paths need the locale redirect. Any path
  // with a file extension is a static asset served by the CDN.
  matcher: [
    "/((?!_next|static|api|apps|case-studies|ad-images|three-demo|\\.well-known|.*\\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico|txt|xml|json|pdf|html|woff|woff2|css|js|map|webmanifest|glb)$).*)",
  ],
};
