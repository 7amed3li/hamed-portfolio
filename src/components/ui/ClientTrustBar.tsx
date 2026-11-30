import { Activity, ExternalLink, Gauge, Globe, SearchCheck } from "lucide-react";

type Lang = "tr" | "ar" | "en";

type ClientItem = {
  name: string;
  domain: string;
  liveUrl: string;
  tag: Record<Lang, string>;
};

const CLIENTS: ClientItem[] = [
  {
    name: "Kardeşler Kebap",
    domain: "kardeslercihangir.com",
    liveUrl: "https://www.kardeslercihangir.com",
    tag: {
      tr: "Restoran · 10 Dil",
      ar: "مطعم · 10 لغات",
      en: "Restaurant · 10 Languages",
    },
  },
  {
    name: "Cihangir Ev Yemekleri",
    domain: "cihangirevyemekler.com.tr",
    liveUrl: "https://www.cihangirevyemekler.com.tr",
    tag: {
      tr: "Restoran · 970+ Sayfa",
      ar: "مطعم · +970 صفحة",
      en: "Restaurant · 970+ Pages",
    },
  },
  {
    name: "Lucky Sushi",
    domain: "luckysushichinese.com.tr",
    liveUrl: "https://www.luckysushichinese.com.tr",
    tag: {
      tr: "3 Şube · 5 Dil",
      ar: "3 فروع · 5 لغات",
      en: "3 Branches · 5 Languages",
    },
  },
  {
    name: "Genç Group",
    domain: "gencgroupinsaat.com.tr",
    liveUrl: "https://www.gencgroupinsaat.com.tr",
    tag: {
      tr: "İnşaat & Otomotiv",
      ar: "إنشاءات وسيارات",
      en: "Construction & Auto",
    },
  },
  {
    name: "Healix Medical",
    domain: "healixistanbul.com.tr",
    liveUrl: "https://www.healixistanbul.com.tr",
    tag: {
      tr: "Sağlık Turizmi · 5 Dil",
      ar: "سياحة علاجية · 5 لغات",
      en: "Health Tourism · 5 Languages",
    },
  },
];

const COPY: Record<
  Lang,
  {
    label: string;
    liveLabel: string;
    visit: string;
    speedCheck: string;
    badges: { title: string; sub: string; icon: "globe" | "activity" | "search" | "gauge" }[];
  }
> = {
  tr: {
    label: "Canlı Yayın Referansları & Teknik Doğrulama",
    liveLabel: "Yayında",
    visit: "Siteyi Aç",
    speedCheck: "PageSpeed",
    badges: [
      {
        title: "5 Canlı Yayın Projesi",
        sub: "İstanbul'da aktif işletmeler",
        icon: "globe",
      },
      {
        title: "Vercel Edge & Analytics",
        sub: "Canlı hız ve trafik izleme",
        icon: "activity",
      },
      {
        title: "Google Search & Ads",
        sub: "İndeksli + dönüşüm takibi",
        icon: "search",
      },
      {
        title: "Doğrulanabilir Hız",
        sub: "Her sitede canlı PageSpeed linki",
        icon: "gauge",
      },
    ],
  },
  ar: {
    label: "مشاريع حية منشورة وتوثيق تقني مباشر",
    liveLabel: "مباشر",
    visit: "زيارة الموقع",
    speedCheck: "PageSpeed",
    badges: [
      {
        title: "5 مواقع Production حية",
        sub: "لشركات ومطاعم فعلية في إسطنبول",
        icon: "globe",
      },
      {
        title: "Vercel Edge & Analytics",
        sub: "استضافة سريعة ومراقبة أداء حية",
        icon: "activity",
      },
      {
        title: "Google Search & Ads",
        sub: "فهرسة جوجل + تتبع تحويلات",
        icon: "search",
      },
      {
        title: "أداء قابل للتحقق",
        sub: "رابط فحص PageSpeed لكل موقع",
        icon: "gauge",
      },
    ],
  },
  en: {
    label: "Live Production Clients & Verifiable Proof",
    liveLabel: "Live",
    visit: "Live Site",
    speedCheck: "PageSpeed",
    badges: [
      {
        title: "5 Live Production Sites",
        sub: "Active businesses in Istanbul",
        icon: "globe",
      },
      {
        title: "Vercel Edge & Analytics",
        sub: "Real-time speed & traffic insights",
        icon: "activity",
      },
      {
        title: "Google Search & Ads",
        sub: "Indexed + conversion tracking",
        icon: "search",
      },
      {
        title: "Verifiable Speed",
        sub: "Direct PageSpeed check per site",
        icon: "gauge",
      },
    ],
  },
};

function BadgeIcon({ type }: { type: "globe" | "activity" | "search" | "gauge" }) {
  const cls = "w-4 h-4 text-secondary shrink-0";
  if (type === "globe") return <Globe className={cls} />;
  if (type === "activity") return <Activity className={cls} />;
  if (type === "search") return <SearchCheck className={cls} />;
  return <Gauge className={cls} />;
}

export function ClientTrustBar({ lang }: { lang: string }) {
  const safeLang: Lang = lang === "ar" || lang === "tr" ? lang : "en";
  const isRTL = safeLang === "ar";
  const copy = COPY[safeLang];

  return (
    <section
      aria-label={copy.label}
      dir={isRTL ? "rtl" : "ltr"}
      className="px-5 sm:px-6 md:px-14 lg:px-24 py-10 sm:py-12 border-y border-border/80 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Row: Section Label + 4 Inline Technical Proof Signals (Zero Box Clutter) */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-border/70">
          <p className="section-label shrink-0">{copy.label}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-muted-foreground">
            {copy.badges.map((b) => (
              <span key={b.title} className="inline-flex items-center gap-1.5">
                <BadgeIcon type={b.icon} />
                <span className="text-foreground/90 font-medium">{b.title}</span>
              </span>
            ))}
          </div>
        </div>

        {/* 5 Live Production Clients: Clean Editorial Hairline Grid (Zero Floating Boxes) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:gap-x-6 sm:gap-y-6 lg:gap-0 lg:divide-x rtl:lg:divide-x-reverse divide-border/60 pt-6">
          {CLIENTS.map((client, idx) => {
            const pageSpeedUrl = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(
              client.liveUrl
            )}`;
            return (
              <div
                key={client.domain}
                className={`group flex flex-col justify-between py-4 first:pt-0 last:pb-0 sm:py-0 ${
                  idx > 0 ? "lg:ps-5" : ""
                } ${idx < CLIENTS.length - 1 ? "lg:pe-5" : ""}`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                      title={copy.liveLabel}
                    />
                    <span className="text-sm font-semibold text-foreground leading-snug">
                      {client.name}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-muted-foreground/80 truncate" dir="ltr">
                    {client.domain}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {client.tag[safeLang]}
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-3.5 text-[11px] font-mono">
                  <a
                    href={client.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground/90 hover:text-accent transition-colors"
                  >
                    <span>{copy.visit}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                  <a
                    href={pageSpeedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-secondary transition-colors"
                    title="Verify live Google PageSpeed / Lighthouse score"
                  >
                    <Gauge className="w-3 h-3 shrink-0" />
                    <span>{copy.speedCheck}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
