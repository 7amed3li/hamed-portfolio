import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["en", "ar", "tr"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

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
