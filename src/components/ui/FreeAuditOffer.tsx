"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, SearchCheck } from "lucide-react";
import { tactileButtonClasses } from "./TactilePrimitives";

type Lang = "tr" | "ar" | "en";

const WHATSAPP_NUMBER = "905060453906";

const COPY: Record<
  Lang,
  {
    badge: string;
    heading: string;
    desc: string;
    placeholder: string;
    cta: string;
    points: string[];
    buildMessage: (input: string) => string;
  }
> = {
  tr: {
    badge: "Ücretsiz Ön İnceleme · Bağlayıcı Değil",
    heading: "Ücretsiz Site & Hız Analizi + 10 Dakikada Fiyat Teklifi",
    desc: "Mevcut web sitenizin adresini yazın (veya sıfırdan site istiyorsanız sektörünüzü belirtin). Hız, mobil uyumluluk, Google SEO eksiklerini ve net kapsam teklifini WhatsApp'tan ücretsiz göndereyim.",
    placeholder: "Örn: siteniz.com veya 'Klinik web sitesi istiyorum'",
    cta: "WhatsApp'tan Ücretsiz Analiz Al",
    points: [
      "%100 Ücretsiz · Karar zorunluluğu yok",
      "10 dakika içinde doğrudan mühendis yanıtı",
      "Hız, mobil UX ve SEO kontrol listesi",
    ],
    buildMessage: (input) =>
      input
        ? `Merhaba Hamed Bey, ücretsiz site & hız analizi ve fiyat teklifi almak istiyorum. Site/Proje: ${input}`
        : "Merhaba Hamed Bey, ücretsiz site & hız analizi ve 10 dakikada fiyat teklifi almak istiyorum.",
  },
  ar: {
    badge: "فحص مبدئي مجاني · بدون أي التزام",
    heading: "فحص مجاني لسرعة ومشاكل موقعك + عرض سعر خلال 10 دقائق",
    desc: "اكتب رابط موقعك الحالي (أو نوع مشروعك الجديد إذا كنت تبدأ من الصفر)، وسأرسل لك عبر واتساب تقريرًا سريعًا لمشاكل السرعة والموبايل والـ SEO مع عرض سعر واضح مجانًا.",
    placeholder: "مثال: yoursite.com أو 'أريد موقع لعيادة / مطعم'",
    cta: "احصل على الفحص المجاني عبر واتساب",
    points: [
      "مجاني 100% بدون أي التزام",
      "رد مباشر من المهندس خلال 10 دقائق",
      "فحص السرعة والموبايل وتهيئة جوجل SEO",
    ],
    buildMessage: (input) =>
      input
        ? `مرحباً حامد، أريد الحصول على الفحص المجاني وعرض السعر. الموقع/المشروع: ${input}`
        : "مرحباً حامد، أريد الحصول على الفحص المجاني لسرعة ومشاكل الموقع وعرض السعر خلال 10 دقائق.",
  },
  en: {
    badge: "Free Pre-Project Audit · No Obligation",
    heading: "Free Website Speed & SEO Audit + 10-Min Quote on WhatsApp",
    desc: "Drop your current website URL (or tell me your business type if building from scratch). I'll send a free mobile, speed, and SEO check plus a clear project estimate on WhatsApp.",
    placeholder: "e.g. yoursite.com or 'New clinic website'",
    cta: "Get Free Audit on WhatsApp",
    points: [
      "100% Free · Zero commitment",
      "Direct engineer reply within 10 minutes",
      "Speed, mobile UX & Google SEO checklist",
    ],
    buildMessage: (input) =>
      input
        ? `Hi Hamed, I'd like a free website speed & SEO audit plus a quick quote. Site/Project: ${input}`
        : "Hi Hamed, I'd like a free website speed & SEO audit plus a quick quote.",
  },
};

export function FreeAuditOffer({
  lang,
  page,
  slug,
}: {
  lang: string;
  page: "hire" | "service";
  slug?: string;
}) {
  const [projectInput, setProjectInput] = useState("");
  const safeLang: Lang = lang === "ar" || lang === "tr" ? lang : "en";
  const isRTL = safeLang === "ar";
  const copy = COPY[safeLang];

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    copy.buildMessage(projectInput.trim())
  )}`;

  const handleClick = () => {
    try {
      void import("@vercel/analytics").then(({ track }) => track("cta_whatsapp_click", {
        lang: safeLang,
        page,
        slug: slug || "hire",
        offer: "free_audit",
      }));
    } catch {
      // Analytics must never block navigation
    }
  };

  return (
    <section
      id="free-audit"
      dir={isRTL ? "rtl" : "ltr"}
      className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 border-b border-border"
    >
      <div className="max-w-7xl mx-auto w-full border border-secondary/40 bg-surface-2 p-6 sm:p-8 md:p-10">
        <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-secondary mb-4">
          <SearchCheck className="w-4 h-4 shrink-0" />
          <span>{copy.badge}</span>
        </div>

        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-3">
          {copy.heading}
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl mb-6">
          {copy.desc}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            value={projectInput}
            onChange={(e) => setProjectInput(e.target.value)}
            placeholder={copy.placeholder}
            aria-label={copy.placeholder}
            className="flex-1 min-w-0 bg-background border border-border px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-accent transition-colors"
          />
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="whatsapp"
            onClick={handleClick}
            className={tactileButtonClasses(
              "primary",
              "flex items-center justify-center gap-2 px-5 py-3.5 text-xs sm:text-sm tracking-wide whitespace-nowrap min-h-[48px]"
            )}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{copy.cta}</span>
          </a>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
          {copy.points.map((point) => (
            <span key={point} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0" />
              <span>{point}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
