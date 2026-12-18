import type { Metadata } from 'next'
import NotFoundCard from '@/components/NotFoundCard'

export const metadata: Metadata = {
  title: '404 | Hamed Mohamed',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return <NotFoundCard />
}
