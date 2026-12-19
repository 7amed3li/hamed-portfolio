"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";

// Next does not pass route params to a not-found component, so the language
// comes from the URL the visitor typed (cycle 164 QA: params were undefined
// and every locale rendered the English rescue).
const copy = {
  en: { heading: "Page Not Found", home: "Return Home", prices: "See Prices", whatsapp: "Chat on WhatsApp", waText: "Hi Hamed, I need a website for my business and would like the scope and price." },
  tr: { heading: "Sayfa Bulunamadı", home: "Ana Sayfaya Dön", prices: "Fiyatları Gör", whatsapp: "WhatsApp'tan Yaz", waText: "Merhaba Hamed Bey, işletmem için web sitesi yaptırmak istiyorum. Kapsam ve fiyat bilgisi alabilir miyim?" },
  ar: { heading: "الصفحة غير موجودة", home: "العودة إلى الرئيسية", prices: "شوف الأسعار", whatsapp: "تواصل عبر واتساب", waText: "مرحباً حامد، أريد موقعاً لعملي وأود معرفة النطاق والسعر." },
} as const;

export default function NotFoundRescue() {
  // usePathname reported the default locale inside the not-found boundary
  // (cycle 164 QA), so read the real URL after mount.
  const [lang, setLang] = useState<"en" | "tr" | "ar">("en");
  useEffect(() => {
    const p = window.location.pathname;
    setLang(p.startsWith("/ar") ? "ar" : p.startsWith("/tr") ? "tr" : "en");
  }, []);
  const c = copy[lang];
  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center text-center px-4">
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
  );
}
