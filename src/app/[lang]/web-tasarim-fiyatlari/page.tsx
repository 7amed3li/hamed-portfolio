import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import Link from "next/link";
import { MessageCircle, Calculator } from "lucide-react";
import { pricingGuideData } from "@/lib/pricing-guide-data";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";
import { BuyerCTA } from "@/components/ui/BuyerCTA";
import { Contact } from "@/components/sections/Contact";

const siteUrl = "https://www.hamedmohamed.dev";
const WHATSAPP_NUMBER = "905060453906";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const data =
    pricingGuideData[lang as keyof typeof pricingGuideData] ||
    pricingGuideData.en;
  return {
    metadataBase: new URL(siteUrl),
    // metaTitle already ends with the brand name; absolute keeps the layout
    // template from appending "| Hamed Mohamed" a second time.
    title: { absolute: data.metaTitle },
    description: data.metaDesc,
    openGraph: {
      title: data.metaTitle,
      description: data.metaDesc,
      url: `${siteUrl}/${lang}/web-tasarim-fiyatlari`,
      type: "website",
      images: [{ url: "/og-home.jpg", width: 1200, height: 630, alt: "Hamed Mohamed", type: "image/jpeg" }],
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.metaDesc,
      images: ["/og-home.jpg"],
    },
    alternates: {
      canonical: `${siteUrl}/${lang}/web-tasarim-fiyatlari`,
      languages: {
        "x-default": `${siteUrl}/en/web-tasarim-fiyatlari`,
        en: `${siteUrl}/en/web-tasarim-fiyatlari`,
        ar: `${siteUrl}/ar/web-tasarim-fiyatlari`,
        tr: `${siteUrl}/tr/web-tasarim-fiyatlari`,
      },
    },
  };
}

export default async function PricingGuidePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang = lang === "ar" || lang === "tr" ? lang : "en";
  const data = pricingGuideData[safeLang];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/${safeLang}/web-tasarim-fiyatlari/#faq`,
    inLanguage: safeLang,
    mainEntity: data.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    data.whatsappGeneric
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main
        className="min-h-screen bg-background text-foreground"
        dir={safeLang === "ar" ? "rtl" : "ltr"}
      >
        {/* Nav back link */}
        <div className="px-5 sm:px-6 md:px-10 lg:px-12 pt-24 sm:pt-28">
          <Link prefetch={false}
            href={`/${safeLang}`}
            className="text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors flex items-center gap-2"
          >
            {data.backToPortfolio}
          </Link>
        </div>

        {/* Header */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4 sm:mb-6">
            {data.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-5 sm:mb-6 text-foreground max-w-3xl">
            {data.h1}
          </h1>
          <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
            {data.intro}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={tactileButtonClasses(
                "primary",
                "inline-flex items-center justify-center gap-2 px-6 py-4 text-xs sm:text-sm tracking-widest"
              )}
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{data.ctaWhatsapp}</span>
            </a>
            <Link prefetch={false}
              href={`/${safeLang}/hire#calculator`}
              className={tactileButtonClasses(
                "outline",
                "inline-flex items-center justify-center gap-2 px-6 py-4 text-xs sm:text-sm tracking-widest"
              )}
            >
              <Calculator className="w-4 h-4 shrink-0" />
              <span>{data.ctaCalculator}</span>
            </Link>
          </div>
        </section>

        {/* Market bands */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="section-label mb-6 sm:mb-8">{data.marketTitle}</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              {data.marketIntro}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[560px]">
                <tbody>
                  {data.marketRows.map((row) => (
                    <tr key={row.type} className="border-b border-border">
                      <td className="py-4 pe-4 font-bold text-foreground align-top w-1/3">
                        {row.type}
                      </td>
                      <td className="py-4 pe-4 text-accent font-mono whitespace-nowrap align-top">
                        {row.band}
                      </td>
                      <td className="py-4 text-muted-foreground leading-relaxed align-top">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mt-6">
              {data.sourcesLine}
            </p>
          </div>
        </section>

        {/* My prices */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="section-label mb-6 sm:mb-8">{data.myPricesTitle}</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-10">
              {data.myPricesIntro}
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {data.tiers.map((tier) => (
                <div
                  key={tier.name}
                  className="border border-border p-6 flex flex-col"
                >
                  <h3 className="text-base font-bold text-foreground mb-2">
                    {tier.name}
                  </h3>
                  <p className="mb-1">
                    <span className="text-3xl font-bold text-foreground">
                      {tier.price}
                    </span>{" "}
                    <span className="text-xs text-muted-foreground">
                      {tier.priceNote}
                    </span>
                  </p>
                  <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
                    {tier.turnaround}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {tier.desc}
                  </p>
                  <ul className="space-y-2 mb-6 flex-1">
                    {tier.features.map((f) => (
                      <li
                        key={f}
                        className="text-sm text-muted-foreground leading-relaxed flex gap-2"
                      >
                        <span className="text-accent shrink-0">+</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      tier.whatsappText
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={tactileButtonClasses(
                      "primary",
                      "inline-flex items-center justify-center gap-2 w-full text-center px-4 py-3 text-xs tracking-wider"
                    )}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{tier.ctaLabel}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Price factors */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="section-label mb-6 sm:mb-8">{data.factorsTitle}</h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-10">
              {data.factorsIntro}
            </p>
            <div className="space-y-6">
              {data.factors.map((f) => (
                <div key={f.title} className="border-b border-border pb-6">
                  <h3 className="text-base font-bold text-foreground mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="section-label mb-6 sm:mb-8">{data.faqTitle}</h2>
            <FaqAccordion items={data.faqs} />
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4 text-foreground">
              {data.ctaTitle}
            </h2>
            <p className="text-base text-muted-foreground mb-8">
              {data.ctaDesc}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={tactileButtonClasses(
                  "primary",
                  "inline-flex items-center justify-center gap-2 px-6 py-4 text-xs sm:text-sm tracking-widest"
                )}
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{data.ctaWhatsapp}</span>
              </a>
              <Link prefetch={false}
                href={`/${safeLang}/hire#calculator`}
                className={tactileButtonClasses(
                  "outline",
                  "inline-flex items-center justify-center gap-2 px-6 py-4 text-xs sm:text-sm tracking-widest"
                )}
              >
                <Calculator className="w-4 h-4 shrink-0" />
                <span>{data.ctaCalculator}</span>
              </Link>
            </div>
          </div>
        </section>
        <Contact lang={safeLang} />
      </main>
      <BuyerCTA lang={safeLang} page="prices" contextTitle={safeLang === "ar" ? "موقع لعملي" : safeLang === "tr" ? "İşletmem için web sitesi" : "a website for my business"} variant="sticky" />
    </>
  );
}
