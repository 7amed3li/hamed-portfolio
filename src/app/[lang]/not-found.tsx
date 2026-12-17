import type { Metadata } from 'next'
import Link from 'next/link'
import { tactileButtonClasses } from '@/components/ui/TactilePrimitives'

const copy = {
  en: { title: 'Page Not Found | Hamed Mohamed', heading: 'Page Not Found', home: 'Return Home', prices: 'See Prices', whatsapp: 'Chat on WhatsApp', waText: 'Hi Hamed, I need a website for my business and would like the scope and price.' },
  tr: { title: 'Sayfa Bulunamadı | Hamed Mohamed', heading: 'Sayfa Bulunamadı', home: 'Ana Sayfaya Dön', prices: 'Fiyatları Gör', whatsapp: "WhatsApp'tan Yaz", waText: 'Merhaba Hamed Bey, işletmem için web sitesi yaptırmak istiyorum. Kapsam ve fiyat bilgisi alabilir miyim?' },
  ar: { title: 'الصفحة غير موجودة | Hamed Mohamed', heading: 'الصفحة غير موجودة', home: 'العودة إلى الرئيسية', prices: 'شوف الأسعار', whatsapp: 'تواصل عبر واتساب', waText: 'مرحباً حامد، أريد موقعاً لعملي وأود معرفة النطاق والسعر.' },
} as const

type Lang = keyof typeof copy

function pick(lang: string | undefined): Lang {
  return lang === 'tr' || lang === 'ar' ? lang : 'en'
}

export async function generateMetadata({
  params,
}: {
  params?: Promise<{ lang: string }>
}): Promise<Metadata> {
  const lang = pick((await params)?.lang)
  return { title: copy[lang].title, robots: { index: false, follow: true } }
}

export default async function NotFound({
  params,
}: {
  params?: Promise<{ lang: string }>
}) {
  const lang = pick((await params)?.lang)
  const c = copy[lang]
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 font-mono accent-text">404</h1>
      <p className="text-xl text-muted-foreground mb-8 uppercase tracking-widest font-mono">{c.heading}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href={`/${lang}`} className={tactileButtonClasses("outline", "px-8 py-4 text-sm tracking-widest")}>
          {c.home}
        </Link>
        <Link href={`/${lang}/web-tasarim-fiyatlari`} className={tactileButtonClasses("outline", "px-8 py-4 text-sm tracking-widest")}>
          {c.prices}
        </Link>
        <a
          href={`https://wa.me/905060453906?text=${encodeURIComponent(c.waText)}`}
          className={tactileButtonClasses("primary", "px-8 py-4 text-sm tracking-widest")}
        >
          {c.whatsapp}
        </a>
      </div>
    </div>
  )
}
