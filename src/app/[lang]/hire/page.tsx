import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import Link from "next/link";
import {
  Bug,
  Building2,
  FileText,
  Gauge,
  Globe,
  Layers,
  LayoutDashboard,
  QrCode,
  Server,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";
import { servicesData } from "@/lib/services-data";
import { hireData } from "@/lib/hire-data";
import { comparisonData, storiesData } from "@/lib/hire-proof-data";
import { cvPathForLang } from "@/lib/cv";
import { BuyerCTA } from "@/components/ui/BuyerCTA";
import { ClientTrustBar } from "@/components/ui/ClientTrustBar";
import { AutonodusCard } from "@/components/ui/AutonodusCard";
import { FreeAuditOffer } from "@/components/ui/FreeAuditOffer";
import { PricingTiers } from "@/components/ui/PricingTiers";
import { ProjectCostCalculator } from "@/components/ui/ProjectCostCalculator";

const siteUrl = "https://www.hamedmohamed.dev";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const data = hireData[lang as keyof typeof hireData] || hireData.en;
  return {
    metadataBase: new URL(siteUrl),
    // metaTitle already ends with the brand name; absolute keeps the layout
    // template from appending "| Hamed Mohamed" a second time.
    title: { absolute: data.metaTitle },
    description: data.metaDesc,
    alternates: { 
      canonical: `${siteUrl}/${lang}/hire`,
      languages: {
        "x-default": `${siteUrl}/en/hire`,
        "en": `${siteUrl}/en/hire`,
        "ar": `${siteUrl}/ar/hire`,
        "tr": `${siteUrl}/tr/hire`
      }
    },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDesc,
      url: `${siteUrl}/${lang}/hire`,
      type: "profile",
      images: [
        {
          url: "/og-home.jpg",
          width: 1200,
          height: 630,
          alt: "Hamed Mohamed",
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.metaDesc,
      images: ["/og-home.jpg"],
    },
  };
}

const serviceIcons = [
  Globe,
  UtensilsCrossed,
  Layers,
  Server,
  LayoutDashboard,
  Bug,
  Gauge,
  ShieldCheck,
  QrCode,
  Building2,
];

export default async function HirePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const data = hireData[lang as keyof typeof hireData] || hireData.en;
  const comparison = comparisonData[lang] || comparisonData.en;
  const stories = storiesData[lang] || storiesData.en;
  const moneyFirst = ["restaurant-menu-websites", "website-and-landing-page-development"];
  const langServices = [...(servicesData[lang as keyof typeof servicesData] || servicesData.en)].sort((a, b) => { const ai = moneyFirst.indexOf(a.slug); const bi = moneyFirst.indexOf(b.slug); return (ai === -1 ? 9 : ai) - (bi === -1 ? 9 : bi); });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/${lang}/hire/#profilepage`,
        name: data.hireHamed,
        url: `${siteUrl}/${lang}/hire`,
        inLanguage: lang,
        mainEntity: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/${lang}/hire/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: lang === "ar" ? "الرئيسية" : lang === "tr" ? "Ana Sayfa" : "Home", item: `${siteUrl}/${lang}` },
          { "@type": "ListItem", position: 2, name: lang === "ar" ? "وظّفني" : lang === "tr" ? "Birlikte Çalışalım" : "Hire", item: `${siteUrl}/${lang}/hire` },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/${lang}/hire/#professionalservice`,
        name: data.hireH1,
        description: data.metaDesc,
        url: `${siteUrl}/${lang}/hire`,
        founder: { "@id": `${siteUrl}/#person` },
        email: "hamed.m.abdelalim@gmail.com",
        telephone: "+905060453906",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Istanbul",
          addressCountry: "TR",
        },
        areaServed: [
          { "@type": "City", name: "Istanbul" },
          { "@type": "Country", name: "Türkiye" },
          "Worldwide",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/${lang}/hire/#faq`,
        mainEntity: data.faqs.map((f: { q: string; a: string }) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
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

      <main className="min-h-screen bg-background text-foreground" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {/* Breadcrumb */}
        <nav aria-label={lang === "ar" ? "مسار التنقل" : lang === "tr" ? "Sayfa yolu" : "Breadcrumb"} className="px-5 sm:px-6 md:px-10 lg:px-12 pt-24 sm:pt-28 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-muted-foreground">
          <Link href={`/${lang}`} className="hover:text-accent transition-colors">
            {lang === "ar" ? "الرئيسية" : lang === "tr" ? "Ana Sayfa" : "Home"}
          </Link>
          <span>/</span>
          <span className="text-foreground">{lang === "ar" ? "وظّفني" : lang === "tr" ? "Birlikte Çalışalım" : "Hire"}</span>
        </nav>
        {/* Nav back link */}
        <div className="px-5 sm:px-6 md:px-10 lg:px-12 pt-6">
          <Link
            href={`/${lang}`}
            className="text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors flex items-center gap-2"
          >
            {data.backToPortfolio}
          </Link>
        </div>

        {/* Hero */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 md:py-28 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4 sm:mb-6">
              {data.availableForHire}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight mb-6 sm:mb-8 text-foreground">
              {data.hireH1}
              <span>.</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mb-8 sm:mb-10">
              {data.introText}{" "}
              <strong className="text-foreground">{data.introBold}</strong>{" "}
              {data.introEnd}
            </p>
            <BuyerCTA
              lang={lang}
              page="hire"
              contextTitle={data.hireHamed}
              variant="hero"
              secondaryLink={{ href: `/${lang}#projects`, label: data.viewProjects }}
            />
            <p className="mt-6">
              <a
                href={cvPathForLang(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-mono text-accent hover:underline"
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>{data.cvDownload}</span>
              </a>
            </p>
          </div>
        </section>

        {/* Stats */}
        <ClientTrustBar lang={lang} />
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-10 sm:py-12 border-b border-border">
          <div className="max-w-4xl mx-auto w-full">
            <AutonodusCard lang={lang} />
          </div>
        </section>

        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 border-b border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10">
            {data.stats.map((s: { value: string; label: string }) => (
              <div key={s.label}>
                <div className="text-3xl md:text-4xl font-bold accent-text mb-2">{s.value}</div>
                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Who is Hamed */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-b border-border">
          <div className="max-w-3xl">
            <p className="section-label mb-6">
              {data.whoIs}
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-6 sm:mb-8 text-foreground">
              {data.whoIsH2}
            </h2>
            <div className="space-y-5 text-base text-muted-foreground leading-relaxed">
              <p>{data.p1}</p>
              <p>
                {data.p2_1}
                <strong className="text-foreground">{data.p2_bold1}</strong>
                {data.p2_2}
                <strong className="text-foreground">{data.p2_bold2}</strong>
                {data.p2_3}
              </p>
              <p>{data.p3}</p>
              <p>{data.p4}</p>
              <p>{data.atGlance}</p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-b border-border">
          <p className="section-label mb-4">
            {data.whatCanBuild}
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-10 sm:mb-14 text-foreground">
            {data.servicesH2}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {langServices.map((s, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              return (
                <Link
                  key={s.slug}
                  href={`/${lang}/services/${s.slug}`}
                  className="group p-5 sm:p-6 border border-border hover:border-secondary/70 transition-all duration-200 bg-surface rounded-[6px] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-2.5 mb-2.5">
                      <Icon className="w-[18px] h-[18px] text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                      <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors">
                        {s.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {s.metaDescription || s.intro}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/50 text-xs font-mono uppercase tracking-widest text-accent">
                    {data.learnMore}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Why Hire Hamed */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-b border-border">
          <div className="max-w-3xl">
            <p className="section-label mb-6">
              {data.whyHire}
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-8 sm:mb-10 text-foreground">
              {data.whyHamedH2}
            </h2>
            <div className="space-y-6 sm:space-y-8">
              {data.whyPoints.map((item: { title: string; desc: string }) => (
                <div key={item.title} className="flex gap-4 sm:gap-5">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  <div>
                    <h3 className="text-base font-bold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Local Proof: Istanbul Clients */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-b border-border">
          <p className="section-label mb-4">
            {data.localProof}
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-6 sm:mb-8 text-foreground">
            {data.localProofH2}
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed max-w-3xl mb-10 sm:mb-14">
            {data.localProofIntro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {data.localClients.map((c: { name: string; slug: string; fact: string }) => (
              <Link
                key={c.slug}
                href={`/${lang}/case-studies/${c.slug}`}
                className="group p-5 sm:p-6 border border-border hover:border-secondary/70 transition-all duration-200 bg-surface rounded-[6px] flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors mb-2.5">
                    {c.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {c.fact}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/50 text-xs font-mono uppercase tracking-widest text-accent">
                  {data.learnMore}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Freelancer vs Agency Comparison */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-b border-border">
          <p className="section-label mb-4">
            {comparison.label}
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-6 sm:mb-8 text-foreground">
            {comparison.h2}
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed max-w-3xl mb-10 sm:mb-14">
            {comparison.intro}
          </p>
          <div className="overflow-x-auto border border-border rounded-[6px]">
            <table className="w-full min-w-[640px] text-sm border-collapse">
              <thead>
                <tr className="bg-surface">
                  <th className="text-start font-mono text-xs uppercase tracking-widest text-muted-foreground font-medium p-4 sm:p-5 border-b border-border w-[18%]">
                    {""}
                  </th>
                  <th className="text-start text-base font-bold text-foreground p-4 sm:p-5 border-b border-border w-[41%]">
                    {comparison.colMe}
                  </th>
                  <th className="text-start text-base font-bold text-foreground p-4 sm:p-5 border-b border-border w-[41%]">
                    {comparison.colAgency}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row) => (
                  <tr key={row.label} className="border-b border-border last:border-b-0">
                    <th className="text-start font-bold text-foreground p-4 sm:p-5 align-top">
                      {row.label}
                    </th>
                    <td className="text-muted-foreground leading-relaxed p-4 sm:p-5 align-top">
                      {row.me}
                    </td>
                    <td className="text-muted-foreground leading-relaxed p-4 sm:p-5 align-top">
                      {row.agency}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-base text-foreground leading-relaxed max-w-3xl mt-8 sm:mt-10">
            {comparison.note}
          </p>
        </section>

        {/* Work Stories */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-b border-border">
          <p className="section-label mb-4">
            {stories.label}
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-6 sm:mb-8 text-foreground">
            {stories.h2}
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed max-w-3xl mb-10 sm:mb-14">
            {stories.intro}
          </p>
          <div className="space-y-6 sm:space-y-8 max-w-6xl mx-auto w-full">
            {stories.stories.map((story) => (
              <article
                key={story.href ?? story.name}
                className="p-5 sm:p-7 border border-border bg-surface rounded-[6px]"
              >
                <h3 className="text-lg font-bold text-foreground leading-snug mb-1.5">
                  {story.name}
                  <span className="block sm:inline text-xs font-mono uppercase tracking-widest text-muted-foreground font-medium mt-1 sm:mt-0 sm:ms-3">
                    {story.period}
                  </span>
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {story.text}
                </p>
                <p className="text-sm text-foreground leading-relaxed border-t border-border/50 pt-3 mb-4">
                  {story.metrics}
                </p>
                {story.href ? (
                  <Link
                    href={`/${lang}${story.href}`}
                    className="text-xs font-mono uppercase tracking-widest text-accent hover:underline"
                  >
                    {stories.readStory}
                  </Link>
                ) : (
                  <a
                    href={`https://wa.me/905060453906?text=${encodeURIComponent(
                      lang === 'ar'
                        ? 'مرحباً حامد، أود الاستفسار عن حزمة CRM للشركات الصغيرة.'
                        : lang === 'tr'
                          ? 'Merhaba Hamed, Küçük İşletmeler için CRM Paketi hakkında bilgi almak istiyorum.'
                          : "Hi Hamed, I'd like to ask about the CRM Package for Small Businesses."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="whatsapp"
                    data-track-event="cta_whatsapp_click"
                    data-track-props={JSON.stringify({ lang, page: "hire", slug: "crm-package" })}
                    className="text-xs font-mono uppercase tracking-widest text-accent hover:underline"
                  >
                    {lang === 'ar' ? 'اسأل عن حزمة CRM على واتساب' : lang === 'tr' ? "CRM Paketi için WhatsApp'tan sorun" : 'Ask about the CRM Package on WhatsApp'}
                  </a>
                )}
              </article>
            ))}
          </div>

          <p className="section-label mb-4 mt-14 sm:mt-20">
            {stories.appsLabel}
          </p>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight mb-6 text-foreground">
            {stories.appsH2}
          </h3>
          <p className="text-base text-muted-foreground leading-relaxed max-w-3xl mb-10">
            {stories.appsIntro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-6xl mx-auto w-full">
            {stories.appStories.map((story) => (
              <article
                key={story.href}
                className="p-5 sm:p-7 border border-border bg-surface rounded-[6px] flex flex-col"
              >
                <h4 className="text-base font-bold text-foreground leading-snug mb-1.5">
                  {story.name}
                  <span className="block text-xs font-mono uppercase tracking-widest text-muted-foreground font-medium mt-1">
                    {story.period}
                  </span>
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {story.text}
                </p>
                <p className="text-sm text-foreground leading-relaxed border-t border-border/50 pt-3 mb-4">
                  {story.metrics}
                </p>
                <Link
                  href={`/${lang}${story.href}`}
                  className="mt-auto text-xs font-mono uppercase tracking-widest text-accent hover:underline"
                >
                  {story.linkLabel}
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-b border-border">
          <p className="section-label mb-6">
            {data.commonQuestions}
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-8 sm:mb-12 text-foreground">
            {data.faqH2}
          </h2>
          <FaqAccordion items={data.faqs} className="max-w-3xl" />
          <p className="mt-8 text-sm text-muted-foreground leading-relaxed">
            {lang === 'ar' ? (
              <>
                عندك أسئلة أخرى؟{' '}
                <Link href={`/${lang}/faq`} className="font-bold text-accent hover:underline">
                  الأسئلة الشائعة الكاملة: التوظيف والمدد الزمنية وملكية الكود
                </Link>{' '}
                تجيب عن الباقي.
              </>
            ) : lang === 'tr' ? (
              <>
                Aklınızda başka sorular mı var?{' '}
                <Link href={`/${lang}/faq`} className="font-bold text-accent hover:underline">
                  Tüm SSS: çalışma süreci, teslim süreleri ve kod sahipliği
                </Link>{' '}
                geri kalan her şeyi yanıtlıyor.
              </>
            ) : (
              <>
                Still weighing it up? The{' '}
                <Link href={`/${lang}/faq`} className="font-bold text-accent hover:underline">
                  full FAQ on hiring, timelines and code ownership
                </Link>{' '}
                covers the rest.
              </>
            )}
          </p>
        </section>

        {/* Contact CTA */}
        <PricingTiers lang={lang} page="hire" />

        <ProjectCostCalculator lang={lang} page="hire" />

        <FreeAuditOffer lang={lang} page="hire" />

        <p className="px-5 sm:px-6 md:px-10 lg:px-12 pb-14 sm:pb-20 text-sm sm:text-base text-muted-foreground leading-relaxed">
          {lang === 'ar' ? (
            <>
              تحب ترى الأرقام أولاً؟ اقرأ دليل{' '}
              <Link href={`/${lang}/web-tasarim-fiyatlari`} className="font-bold text-accent hover:underline">
                أسعار تصميم المواقع في تركيا
              </Link>
              : كم تكلفة موقع إلكتروني، وما الذي يرفع السعر أو يخفضه.
            </>
          ) : lang === 'tr' ? (
            <>
              Önce rakamları mı görmek istiyorsunuz?{' '}
              <Link href={`/${lang}/web-tasarim-fiyatlari`} className="font-bold text-accent hover:underline">
                İstanbul web tasarım fiyatları
              </Link>{' '}
              rehberini okuyun: bir web sitesi Türkiye&apos;de ne kadar ve fiyatı ne belirler.
            </>
          ) : (
            <>
              Want the numbers first? Read the{' '}
              <Link href={`/${lang}/web-tasarim-fiyatlari`} className="font-bold text-accent hover:underline">
                website design prices in Istanbul
              </Link>{' '}
              guide: what a website costs in Turkey and what moves the price up or down.
            </>
          )}
        </p>

        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-16 sm:py-24">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-5 sm:mb-6 text-foreground">
              {data.readyToStart}
              <span>{data.letsTalk}</span>
            </h2>
            <p className="text-base text-muted-foreground mb-8 sm:mb-10 leading-relaxed">
              {data.contactDesc}
            </p>
            <div className="space-y-4 mb-8 sm:mb-10">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground sm:w-24 inline-block text-start">
                  WhatsApp
                </span>
                <a
                  href={`https://wa.me/905060453906?text=${encodeURIComponent(
                    lang === 'ar'
                      ? 'مرحباً حامد، جئت من صفحة العمل معك وأود مناقشة تفاصيل مشروعي.'
                      : lang === 'tr'
                        ? 'Merhaba Hamed, çalışma sayfanızdan geldim, projemi görüşmek istiyorum.'
                        : "Hi Hamed, I came from your hire page and I'd like to discuss my project."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-accent hover:underline transition-colors"
                  dir="ltr"
                >
                  +90 506 045 3906
                </a>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground sm:w-24 inline-block text-start">
                  {lang === 'ar' ? 'البريد الإلكتروني' : lang === 'tr' ? 'E-posta' : 'Email'}
                </span>
                <a
                  href="mailto:hamed.m.abdelalim@gmail.com"
                  className="text-sm text-foreground hover:text-accent transition-colors break-all sm:break-normal"
                >
                  hamed.m.abdelalim@gmail.com
                </a>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground sm:w-24 inline-block text-start">
                  {lang === 'ar' ? 'الهاتف' : lang === 'tr' ? 'Telefon' : 'Phone'}
                </span>
                <a
                  href="tel:+905060453906"
                  className="text-sm text-foreground hover:text-accent transition-colors"
                  dir="ltr"
                >
                  +90 506 045 3906
                </a>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground sm:w-24 inline-block text-start">
                  LinkedIn
                </span>
                <a
                  href="https://www.linkedin.com/in/h-amedmohamed/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-foreground hover:text-accent transition-colors break-all sm:break-normal"
                  dir="ltr"
                >
                  linkedin.com/in/h-amedmohamed
                </a>
              </div>
            </div>
            <BuyerCTA
              lang={lang}
              page="hire"
              contextTitle={data.hireHamed}
              variant="bottom"
            />
          </div>
        </section>
      </main>
      <BuyerCTA
        lang={lang}
        page="hire"
        contextTitle={data.hireHamed}
        variant="sticky"
      />
    </>
  );
}
