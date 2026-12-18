"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Unmatched routes render without the [lang] root layout, so no global CSS
// reaches this card. Inline styles keep it branded on its own. The language
// comes from the URL the visitor typed, so an Arabic or Turkish visitor is
// rescued in their own language instead of English (cycle 155).
const copy = {
  en: {
    title: "Page Not Found",
    home: "Return Home",
    prices: "See Prices",
    whatsapp: "Chat on WhatsApp",
    message: "Hi Hamed, I want a website for my business. Can I get scope and price details?",
  },
  tr: {
    title: "Sayfa Bulunamadı",
    home: "Ana Sayfaya Dön",
    prices: "Fiyatları Gör",
    whatsapp: "WhatsApp'tan Yaz",
    message: "Merhaba Hamed Bey, işletmem için web sitesi yaptırmak istiyorum. Kapsam ve fiyat bilgisi alabilir miyim?",
  },
  ar: {
    title: "الصفحة غير موجودة",
    home: "العودة للرئيسية",
    prices: "شوف الأسعار",
    whatsapp: "كلمني واتساب",
    message: "مرحباً حامد، عايز موقع لعملي. ممكن أعرف النطاق والسعر؟",
  },
} as const;

const linkStyle = {
  padding: "14px 32px",
  border: "1px solid #f5f5f7",
  borderRadius: "999px",
  color: "#f5f5f7",
  textDecoration: "none",
  fontSize: "14px",
  letterSpacing: "2px",
  textTransform: "uppercase",
} as const;

export default function NotFoundCard() {
  const pathname = usePathname() || "";
  const lang = pathname.startsWith("/ar") ? "ar" : pathname.startsWith("/tr") ? "tr" : "en";
  const t = copy[lang];
  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      style={{
        minHeight: "100vh",
        margin: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "24px",
        background: "#0a0a0f",
        color: "#f5f5f7",
        fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <h1 style={{ fontSize: "72px", fontWeight: 700, margin: "0 0 16px", letterSpacing: "2px" }}>404</h1>
      <p style={{ fontSize: "18px", margin: "0 0 32px", color: "#a1a1aa", textTransform: "uppercase", letterSpacing: "3px" }}>
        {t.title}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
        <Link href={`/${lang}`} style={linkStyle}>{t.home}</Link>
        <Link href={`/${lang}/web-tasarim-fiyatlari`} style={linkStyle}>{t.prices}</Link>
        <a
          href={`https://wa.me/905060453906?text=${encodeURIComponent(t.message)}`}
          style={linkStyle}
        >
          {t.whatsapp}
        </a>
      </div>
    </main>
  );
}
