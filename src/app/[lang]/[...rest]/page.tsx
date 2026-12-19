import { notFound } from 'next/navigation'

// Unmatched paths under a locale (for example /ar/anything) otherwise fall
// through to the root not-found, which only localizes after hydration.
// This catch-all routes them into the [lang] not-found instead, so the
// rescue page is server-rendered in the visitor's language (cycle 164).
export default function CatchAllNotFound() {
  notFound()
}
