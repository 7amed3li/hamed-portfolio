import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import Image from "next/image";
import {
  Bell,
  Check,
  Copy,
  KeyRound,
  ListOrdered,
  MessageSquare,
  Play,
  Printer,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  getHamedPrintAppData,
  HAMEDPRINT_VERSION,
  HAMEDPRINT_LANGUAGES,
  HAMEDPRINT_VIDEO_ID,
  HAMEDPRINT_VIDEO_POSTER_PATH,
  HAMEDPRINT_VIDEO_WATCH_URL,
  HAMEDPRINT_VIDEO_EMBED_URL,
  HAMEDPRINT_VIDEO_THUMBNAIL_URL,
  HAMEDPRINT_VIDEO_TITLE,
  HAMEDPRINT_VIDEO_UPLOAD_DATE,
} from "@/lib/hamedprint-app-data";
import {
  tactileButtonClasses,
  TactileIconBadge,
} from "@/components/ui/TactilePrimitives";
import LiteYouTubeEmbed from "@/components/ui/LiteYouTubeEmbed";
import { BuyerCTA } from "@/components/ui/BuyerCTA";

const HAMEDPRINT_FEATURE_ICONS = {
  print: Printer,
  dedupe: Copy,
  queue: ListOrdered,
  printer: Printer,
  privacy: ShieldCheck,
  licence: KeyRound,
} as const;

const WHATSAPP_NUMBER = "905060453906";

const siteUrl = "https://www.hamedmohamed.dev";

// ────────────────────────────────────────
// Static Params: generate for all 3 langs
// ────────────────────────────────────────
export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }, { lang: "tr" }, { lang: "pt" }, { lang: "id" }];
}

// ────────────────────────────────────────
// Metadata: SEO title, description, OG, etc.
// ────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const data = getHamedPrintAppData(lang);

  return {
    metadataBase: new URL(siteUrl),
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: {
      canonical: `${siteUrl}/${lang}/apps/hamedprint`,
      languages: {
        "x-default": `${siteUrl}/en/apps/hamedprint`,
        en: `${siteUrl}/en/apps/hamedprint`,
        ar: `${siteUrl}/ar/apps/hamedprint`,
        tr: `${siteUrl}/tr/apps/hamedprint`,
        pt: `${siteUrl}/pt/apps/hamedprint`,
        id: `${siteUrl}/id/apps/hamedprint`,
      },
    },
    openGraph: {
      type: "website",
      locale: lang === "ar" ? "ar_EG" : lang === "tr" ? "tr_TR" : lang === "pt" ? "pt_BR" : lang === "id" ? "id_ID" : "en_US",
      url: `${siteUrl}/${lang}/apps/hamedprint`,
      title: data.metaTitle,
      description: data.metaDescription,
      siteName: "Hamed Mohamed | حامد محمد",
      images: [
        {
          url: "/apps/hamedprint/og.jpg",
          width: 1200,
          height: 630,
          alt: data.heroTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.metaDescription,
      images: ["/apps/hamedprint/og.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

// ────────────────────────────────────────
// Page Component
// ────────────────────────────────────────
export default async function HamedPrintAppPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const data = getHamedPrintAppData(lang);
  const isRTL = lang === "ar";
  const chromeLang = lang === "pt" || lang === "id" ? "en" : lang;

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    data.whatsappText
  )}`;

  // ── JSON-LD Structured Data ──
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. SoftwareApplication: THE key schema for app visibility in Google
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/${lang}/apps/hamedprint/#app`,
        name: data.heroTitle,
        description: data.metaDescription,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Android",
        softwareVersion: HAMEDPRINT_VERSION,
        inLanguage: ["tr", "ar", "en", "pt", "id"],
        author: { "@id": `${siteUrl}/#person` },
        creator: { "@id": `${siteUrl}/#person` },
        image: `${siteUrl}/apps/hamedprint/og.jpg`,
        featureList:
          lang === "ar"
            ? [
                "طباعة أوتوماتيك للرسايل اللي بتبدأ بكلمة طلب محلك",
                "تقليل الطباعة المكررة",
                "طابور طباعة بيعيد المحاولة",
                "شبكة وبلوتوث وUSB",
                "معالجة رسايل الطلب على الموبايل",
                "كود تفعيل مربوط بجهاز واحد",
                "تركيب عن بعد مع تجربة طباعة على طابعتك قبل الدفع",
              ]
            : lang === "pt"
              ? [
                  "Impressão automática das mensagens que começam com a sua palavra de pedido",
                  "Feito para evitar impressão duplicada",
                  "Fila de impressão que tenta de novo",
                  "Rede, Bluetooth e USB",
                  "Mensagens de pedido processadas no celular",
                  "Código de ativação vinculado a um aparelho",
                  "Instalação remota com teste na sua impressora antes do pagamento",
                ]
              : lang === "id"
                ? [
                    "Cetak otomatis pesan yang diawali kata pesanan Anda",
                    "Dirancang agar tidak cetak dua kali",
                    "Antrean cetak yang mencoba lagi",
                    "LAN, Bluetooth, dan USB",
                    "Pesan pesanan diproses di HP",
                    "Kode aktivasi terikat pada satu perangkat",
                    "Pemasangan jarak jauh dengan uji di printer Anda sebelum membayar",
                  ]
                : lang === "tr"
              ? [
                  "Sipariş kelimenizle başlayan mesajların otomatik yazdırılması",
                  "Çift yazdırmayı önlemeye yardımcı olur",
                  "Tekrar denemeli yazdırma kuyruğu",
                  "LAN, Bluetooth ve USB",
                  "Sipariş mesajları telefonda işlenir",
                  "Tek cihaza bağlı aktivasyon kodu",
                  "Ödemeden önce yazıcınızda deneme baskısıyla uzaktan kurulum",
                ]
              : [
                  "Automatic printing of messages starting with your order word",
                  "Designed to avoid double prints",
                  "Print queue with retry",
                  "LAN, Bluetooth and USB",
                  "Order messages processed on the phone",
                  "Activation code tied to one device",
                  "Remote installation with a test print on your printer before payment",
                ],
        releaseNotes: `Version ${HAMEDPRINT_VERSION}`,
      },
      // 2. BreadcrumbList: helps Google understand site hierarchy
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/${lang}/apps/hamedprint/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: data.breadcrumbHome,
            item: `${siteUrl}/${chromeLang}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: data.breadcrumbApps,
            item: `${siteUrl}/${chromeLang}/apps`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: data.heroTitle,
            item: `${siteUrl}/${lang}/apps/hamedprint`,
          },
        ],
      },
      // 3. VideoObject: the public HamedPrint product video
      {
        "@type": "VideoObject",
        "@id": `${siteUrl}/${lang}/apps/hamedprint/#video`,
        name: HAMEDPRINT_VIDEO_TITLE,
        description:
          lang === "ar"
            ? "رسالة طلب واتساب بتبدأ بكلمة طلب المحل بتتطبع على طابعة المطبخ الحرارية والموبايل محدش بيلمسه."
            : lang === "tr"
              ? "Sipariş kelimenizle başlayan WhatsApp sipariş mesajı, telefona dokunulmadan mutfaktaki termal yazıcıdan çıkar."
              : lang === "pt"
                ? "Uma mensagem de pedido do WhatsApp que começa com a palavra de pedido da loja sai na impressora térmica da cozinha sem ninguém tocar no celular."
                : lang === "id"
                  ? "Pesan pesanan WhatsApp yang diawali kata pesanan toko tercetak di printer termal dapur tanpa ada yang menyentuh HP."
                  : "A WhatsApp order message starting with the shop order word prints on the kitchen thermal printer while the phone stays untouched.",
        thumbnailUrl: HAMEDPRINT_VIDEO_THUMBNAIL_URL,
        uploadDate: HAMEDPRINT_VIDEO_UPLOAD_DATE,
        duration: "PT41S",
        contentUrl: HAMEDPRINT_VIDEO_WATCH_URL,
        embedUrl: HAMEDPRINT_VIDEO_EMBED_URL,
        inLanguage: "tr",
        publisher: { "@id": `${siteUrl}/#person` },
        about: { "@id": `${siteUrl}/${lang}/apps/hamedprint/#app` },
      },
      // 4. FAQPage: the owner questions, in the words owners search with
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/${lang}/apps/hamedprint/#faq`,
        mainEntity: data.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-background text-foreground" dir={isRTL ? "rtl" : "ltr"}>
        {/* ───── Breadcrumb ───── */}
        <div className="px-5 sm:px-6 md:px-10 lg:px-12 pt-24 sm:pt-28 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-muted-foreground">
          <Link
            href={`/${chromeLang}`}
            className="hover:text-accent transition-colors"
          >
            {data.breadcrumbHome}
          </Link>
          <span>/</span>
          <Link
            href={`/${chromeLang}/apps`}
            className="hover:text-accent transition-colors"
          >
            {data.breadcrumbApps}
          </Link>
          <span>/</span>
          <span className="text-foreground">{data.heroTitle}</span>
        </div>

        {/* ───── HERO SECTION ───── */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-start gap-8 md:gap-16">
            {/* App Icon */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-[24px] sm:rounded-[32px] overflow-hidden border border-border/50 bg-white flex items-center justify-center p-2.5 sm:p-3 shadow-2xl shadow-accent/10">
                <Image
                  src="/logo.png"
                  alt={`${data.heroTitle} App Icon`}
                  width={160}
                  height={160}
                  sizes="(max-width: 640px) 96px, (max-width: 768px) 128px, 160px"
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </div>

            {/* Hero Text */}
            <div className="flex-1 w-full">
              <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
                {data.versionLabel}: {HAMEDPRINT_VERSION} · Android
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-4 text-foreground">
                {data.heroHeading}
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl font-light text-muted-foreground mb-4">
                {data.heroSubtitle}
              </p>

              <p className="text-sm text-[#a8a8a2] leading-relaxed max-w-2xl mb-4">
                {data.heroDescription}
              </p>

              <p className="text-sm font-medium text-accent leading-relaxed max-w-2xl mb-8">
                {data.remoteSteps[2].title}
              </p>

              {/* CTA Buttons */}
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-4 mb-8 sm:mb-10">
                <a
                  id="hamedprint-ask-hero"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tactileButtonClasses(
                    "primary",
                    "flex sm:inline-flex items-center justify-center text-center gap-2 sm:gap-3 px-3 py-3.5 sm:px-8 sm:py-4 tracking-wide sm:tracking-widest text-[11px] sm:text-sm leading-tight min-h-[46px]"
                  )}
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>{data.ctaButton}</span>
                </a>
                <a
                  id="hamedprint-how-hero"
                  href="#setup"
                  className={tactileButtonClasses(
                    "outline",
                    "flex sm:inline-flex items-center justify-center text-center gap-2 sm:gap-3 px-3 py-3.5 sm:px-8 sm:py-4 tracking-wide sm:tracking-widest text-[11px] sm:text-sm leading-tight min-h-[46px]"
                  )}
                >
                  <Bell className="w-4 h-4 shrink-0" />
                  <span>{data.howLabel}</span>
                </a>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl -mt-4 mb-8 sm:mb-10">
                {data.ctaShortNote}
              </p>

              {/* App Info Pills */}
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 text-xs font-mono border border-border text-muted-foreground">
                  {data.versionLabel}: {HAMEDPRINT_VERSION}
                </span>
                {HAMEDPRINT_LANGUAGES.map((l) => (
                  <a
                    key={l.code}
                    href={`/${l.code}/apps/hamedprint`}
                    hrefLang={l.code}
                    aria-current={l.code === lang ? "page" : undefined}
                    className="px-3 py-2 text-xs font-mono border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
                <span className="px-4 py-2 text-xs font-mono border border-border text-muted-foreground">
                  {data.androidOnly}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ───── PRODUCT VIDEO ───── */}
        <section
          id="video"
          className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border"
        >
          <div className="mx-auto grid max-w-6xl w-full grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14 lg:gap-20">
            <div className="max-w-xl">
              <h2 className="section-label mb-4">{data.videoLabel}</h2>
              <p className="flex items-start gap-3 font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-5">
                <Play className="mt-1 h-8 w-8 shrink-0 text-foreground" aria-hidden="true" />
                <span>{data.videoHeading}</span>
              </p>
              <p className="text-base leading-relaxed text-muted-foreground mb-7">
                {data.videoIntro}
              </p>
              <ul className="space-y-3">
                {data.videoBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-foreground">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-foreground" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <figure className="w-full max-w-[360px] justify-self-center md:w-[315px] md:max-w-none lg:w-[340px]">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-border bg-black shadow-2xl shadow-black/30">
                <LiteYouTubeEmbed
                  videoId={HAMEDPRINT_VIDEO_ID}
                  title={HAMEDPRINT_VIDEO_TITLE}
                  playLabel={data.videoPlayLabel}
                  posterUrl={HAMEDPRINT_VIDEO_POSTER_PATH}
                  posterAlt={data.videoCaption}
                />
              </div>
              <figcaption className="mt-3 text-center text-xs font-mono text-muted-foreground">
                {data.videoCaption}
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ───── FEATURES GRID ───── */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="section-label mb-4">
              {data.featuresLabel}
            </h2>
            <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-12">
              {data.featuresHeading}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.features.map((feature, i) => {
                const Icon =
                  HAMEDPRINT_FEATURE_ICONS[
                    feature.icon as keyof typeof HAMEDPRINT_FEATURE_ICONS
                  ] || Sparkles;
                return (
                  <div
                    key={i}
                    className="group p-6 border border-border bg-surface hover:border-accent/50 transition-all duration-300 hover:shadow-[0_0_0_1px_var(--accent),0_8px_32px_-8px_rgba(201,253,116,0.15)] rounded-[6px]"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <TactileIconBadge>
                        <Icon className="w-5 h-5" />
                      </TactileIconBadge>
                      <h3 className="text-base font-bold text-foreground group-hover:text-accent transition-colors">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ───── SETUP STEPS ───── */}
        <section
          id="setup"
          className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border"
        >
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="section-label mb-4">
              {data.howLabel}
            </h2>
            <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-12">
              {data.howHeading}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {data.howSteps.map((step, i) => (
                <div
                  key={i}
                  className="p-6 border border-border bg-surface rounded-[6px]"
                >
                  <div className="text-3xl font-bold tracking-tight text-foreground/50 tabular-nums mb-4">
                    0{i + 1}
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mt-8">
              <span className="text-foreground font-medium">{data.pilotLabel}: </span>
              {data.pilotText}
            </p>
          </div>
        </section>

        {/* ───── REMOTE INSTALLATION ───── */}
        <section
          id="remote-installation"
          className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border"
        >
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="section-label mb-4">{data.remoteLabel}</h2>
            <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
              {data.remoteHeading}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mb-10">
              {data.remoteText}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {data.remoteSteps.map((step, i) => (
                <div key={i} className="p-6 border border-border bg-surface rounded-[6px]">
                  <div className="text-3xl font-bold tracking-tight text-foreground/50 tabular-nums mb-4">
                    0{i + 1}
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
            <a
              id="hamedprint-ask-remote"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={tactileButtonClasses(
                "primary",
                "mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-4 sm:px-10 sm:py-5 tracking-widest text-xs sm:text-sm"
              )}
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>{data.ctaButton}</span>
            </a>
          </div>
        </section>

        {/* ───── SAMPLE TICKET ───── */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-start gap-10 md:gap-16">
            <div className="flex-1">
              <h2 className="section-label mb-4">
                {data.ticketLabel}
              </h2>
              <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
                {data.ticketHeading}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                {data.ticketText}
              </p>
            </div>

            <div className="w-full max-w-xs shrink-0">
              <div className="bg-white text-neutral-900 rounded-[4px] shadow-2xl shadow-black/40 px-5 py-6 font-mono">
                <p className="text-center text-sm font-bold tracking-wide">
                  {data.sampleTicket.shopLine}
                </p>
                <div className="flex items-center justify-between text-[11px] mt-3">
                  <span>{data.sampleTicket.orderNo}</span>
                  <span>{data.sampleTicket.dateLine}</span>
                </div>
                <p className="text-[11px] mt-1">{data.sampleTicket.sourceLine}</p>
                <div className="border-t border-dashed border-neutral-400 my-3" />
                <div className="space-y-1.5">
                  {data.sampleTicket.lines.map((line, i) => (
                    <p key={i} dir="auto" className="text-[13px] leading-snug">
                      {line}
                    </p>
                  ))}
                </div>
                <div className="border-t border-dashed border-neutral-400 my-3" />
                <p className="text-center text-[11px]">{data.sampleTicket.footerLine}</p>
              </div>
              <p className="text-xs font-mono text-muted-foreground mt-3 text-center">
                {data.sampleTicket.label}
              </p>
            </div>
          </div>
        </section>

        {/* ───── COMPARISON ───── */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="section-label mb-4">
              {data.compareLabel}
            </h2>
            <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
              {data.compareHeading}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mb-10">
              {data.compareText}
            </p>

            <div className="border border-border rounded-[6px] overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-[180px_1fr_1fr] bg-surface">
                <div className="hidden md:block p-4 border-b border-border" />
                <div className="p-4 border-b border-border text-sm font-bold text-muted-foreground">
                  {data.compareColPos}
                </div>
                <div className="p-4 border-b border-border text-sm font-bold text-foreground">
                  {data.compareColApp}
                </div>
              </div>
              {data.compareRows.map((row, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-1 md:grid-cols-[180px_1fr_1fr] ${i > 0 ? "border-t border-border" : ""}`}
                >
                  <div className="px-4 pt-4 md:py-4 text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    {row.label}
                  </div>
                  <div className="px-4 py-2 md:py-4 text-sm text-muted-foreground leading-relaxed">
                    {row.pos}
                  </div>
                  <div className="px-4 pb-4 md:py-4 text-sm text-foreground leading-relaxed">
                    {row.app}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───── WHAT IS NEW ───── */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="section-label mb-4">
              {data.newsLabel}
            </h2>
            <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-10">
              {data.newsHeading}
            </p>

            <ul className="space-y-4 max-w-3xl">
              {data.newsItems.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 shrink-0 text-accent mt-0.5" />
                  <span className="text-sm text-muted-foreground leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───── FAQ ───── */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="section-label mb-4">
              {data.faqLabel}
            </h2>
            <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-12">
              {data.faqHeading}
            </p>

            <FaqAccordion items={data.faq} className="max-w-6xl" />
          </div>
        </section>

        {/* ───── TECH STACK ───── */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="section-label mb-4">
              {data.techLabel}
            </h2>
            <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-10">
              {data.techHeading}
            </p>

            <div className="flex flex-wrap gap-3">
              {data.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 text-xs font-mono border border-border text-muted-foreground hover:border-accent hover:text-accent transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ───── BOTTOM CTA ───── */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 md:py-24">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-5 sm:mb-6 text-foreground">
              {data.ctaTitle}
            </h2>
            <p className="text-base text-muted-foreground mb-8 sm:mb-10 leading-relaxed max-w-xl">
              {data.ctaDescription}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                id="hamedprint-ask-cta"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={tactileButtonClasses(
                  "primary",
                  "w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-4 sm:px-10 sm:py-5 tracking-widest text-xs sm:text-sm"
                )}
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>{data.ctaButton}</span>
              </a>
              <span className="text-xs font-mono text-[#a8a8a2] self-start sm:self-center">
                {data.androidOnly}
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-xl mt-5">
              {data.ctaShortNote}
            </p>

            {/* Related links: the article and the sibling app */}
            <div className="mt-16 pt-8 border-t border-border flex flex-col gap-3">
              <Link
                href={`/${chromeLang}/blog/whatsapp-order-printing`}
                className="text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                {data.articleLinkText}
              </Link>
              <Link
                href={`/${chromeLang}/apps/sila`}
                className="text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                {data.siblingLinkText}
              </Link>
            </div>

            {/* Back to portfolio link */}
            <div className="mt-8">
              <Link
                href={`/${chromeLang}`}
                className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground hover:text-accent transition-colors uppercase tracking-widest"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={isRTL ? "rotate-180" : ""}
                >
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" />
                </svg>
                {lang === "ar"
                  ? "العودة إلى الموقع الشخصي"
                  : lang === "tr"
                    ? "Portföye Dön"
                    : lang === "pt"
                      ? "Voltar ao portfólio"
                      : lang === "id"
                        ? "Kembali ke portofolio"
                        : "Back to Portfolio"}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <BuyerCTA
        lang={lang}
        page="hamedprint"
        slug="hamedprint"
        contextTitle={data.heroTitle}
        variant="sticky"
        whatsappMessage={data.whatsappText}
        whatsappLabel={
          lang === "ar"
            ? "اسأل على واتساب"
            : lang === "tr"
              ? "WhatsApp'tan sor"
              : lang === "pt"
                ? "Falar no WhatsApp"
                : lang === "id"
                  ? "Tanya WhatsApp"
                  : "Ask on WhatsApp"
        }
      />
    </>
  );
}
