"use client";

import { variantUrl } from "./image-variants";

// Custom next/image loader: serves prebuilt WebP variants from
// public/img/{width}/ (see scripts/generate-image-variants.py) instead of
// the default /_next/image optimizer, so Vercel image transformations stay
// at zero. Anything without a prebuilt variant (remote URLs, svg, OG and
// icon images, unknown paths) is returned unchanged and served as a plain
// static file, never transformed.
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (!src.startsWith("/") || src.startsWith("//")) return src;
  return variantUrl(src, width);
}
