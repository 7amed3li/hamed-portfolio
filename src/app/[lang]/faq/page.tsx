import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { faqData } from "@/lib/faq-data";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";
import FaqAccordion from "@/components/FaqAccordion";
import { BuyerCTA } from "@/components/ui/BuyerCTA";

const siteUrl = "https://www.hamedmohamed.dev";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const data = faqData[lang as keyof typeof faqData] || faqData.en;
  return {
    metadataBase: new URL(siteUrl),
    // metaTitle already contains the brand name; absolute keeps the layout
    // template from appending "| Hamed Mohamed" a second time.
    title: { absolute: data.metaTitle },
    description: data.metaDesc,
    openGraph: {
      title: data.metaTitle,
      description: data.metaDesc,
      url: `${siteUrl}/${lang}/faq`,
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
      canonical: `${siteUrl}/${lang}/faq`,
      languages: {
        "x-default": `${siteUrl}/en/faq`,
        "en": `${siteUrl}/en/faq`,
        "ar": `${siteUrl}/ar/faq`,
        "tr": `${siteUrl}/tr/faq`
      }
    },
  };
}

export default async function FAQPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const data = faqData[lang as keyof typeof faqData] || faqData.en;

  type Question = { q: string; a: string };
  type Group = { category: string; questions: Question[] };

  const allQuestions = data.groups.flatMap((g: Group) => g.questions);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/${lang}/faq/#faq`,
    inLanguage: lang,
    mainEntity: allQuestions.map((q: Question) => ({
      "@type": "Question",
      name: q.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-background text-foreground" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {/* Nav back link */}
        <div className="px-5 sm:px-6 md:px-10 lg:px-12 pt-24 sm:pt-28">
          <Link
            href={`/${lang}`}
            className="text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors flex items-center gap-2"
          >
            {data.backToPortfolio}
          </Link>
        </div>

        {/* Header */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4 sm:mb-6">{data.faqHead}</p>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-5 sm:mb-6 text-foreground">
            {data.h1}
          </h1>
          <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
            {data.desc}{" "}
            <a
              href="mailto:hamed.m.abdelalim@gmail.com"
              className="text-accent hover:underline"
            >
              {data.emailDirectly}
            </a>
          </p>
        </section>

        {/* FAQ Groups */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20">
          <div className="max-w-6xl mx-auto w-full space-y-12 sm:space-y-16">
            {data.groups.map((group: Group) => (
              <div key={group.category}>
                <h2 className="section-label mb-6 sm:mb-8">
                  {group.category}
                </h2>
                <FaqAccordion items={group.questions} />
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-t border-border">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4 text-foreground">
              {data.stillQuestion}
            </h2>
            <p className="text-base text-muted-foreground mb-8">
              {data.stillDesc}
            </p>
            <a
              href="mailto:hamed.m.abdelalim@gmail.com"
              className={tactileButtonClasses(
                "primary",
                "inline-flex items-center justify-center gap-2 w-full sm:w-auto text-center px-6 py-4 sm:px-8 tracking-widest text-xs sm:text-sm"
              )}
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{data.contactHamed}</span>
            </a>
          </div>
        </section>
      </main>
      <BuyerCTA lang={lang} page="faq" contextTitle={lang === "ar" ? "موقع لعملي" : lang === "tr" ? "İşletmem için web sitesi" : "a website for my business"} variant="sticky" />
    </>
  );
}
