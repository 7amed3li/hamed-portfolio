import type { Metadata } from 'next'
import NotFoundRescue from '@/components/NotFoundRescue'

const titles = {
  en: 'Page Not Found | Hamed Mohamed',
  tr: 'Sayfa Bulunamadı | Hamed Mohamed',
  ar: 'الصفحة غير موجودة | Hamed Mohamed',
} as const

export async function generateMetadata({
  params,
}: {
  params?: Promise<{ lang: string }>
}): Promise<Metadata> {
  const lang = (await params)?.lang
  const title = lang === 'tr' || lang === 'ar' ? titles[lang] : titles.en
  return { title: { absolute: title }, robots: { index: false, follow: true } }
}

export default function NotFound() {
  return <NotFoundRescue />
}
