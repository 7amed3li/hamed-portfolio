import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { servicesData } from "@/lib/services-data";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";
import { BuyerCTA } from "@/components/ui/BuyerCTA";

const siteUrl = "https://www.hamedmohamed.dev";

const copy = {
  tr: {
    metaTitle: "İstanbul Web Tasarım ve Yazılım Hizmetleri | ₺9.500'den",
    metaDesc:
      "İstanbul'dan restoran ve kurumsal siteler, Node.js backend, yönetim panelleri, hız ve güvenlik işleri. Her hizmet sayfasında kapsam ve canlı örnekler var.",
    back: "Portföye dön",
    head: "Hizmetler",
    h1: "Ne inşa ediyorum, kimin için",
    desc: "Ajans değilim, tek başıma çalışıyorum. Aşağıdaki her hizmetin kendi sayfası var: kapsamı, çalışma şekli ve canlıda duran örnekleri orada. Hangisinin işinize uyduğundan emin değilseniz yazın, birlikte netleştirelim.",
    ctaTitle: "Hangisi sizin işinize uyuyor?",
    ctaDesc:
      "Kısaca ne sattığınızı ve sitenin ne yapması gerektiğini yazın. Kapsam netleşince fiyatı yazılı olarak sabitlerim.",
    ctaButton: "E-posta gönder",
    view: "Detayı gör",
    whatsapp: "WhatsApp'tan Sor",
    validity: "Bu başlangıç fiyatları 31 Ocak 2027'ye kadar geçerlidir.",
  },
  en: {
    metaTitle: "Web Design and Software Services in Istanbul | From $350",
    metaDesc:
      "Restaurant and corporate websites, Node.js backends, admin panels, speed and security work from Istanbul. Each service page shows scope and live examples.",
    back: "Back to portfolio",
    head: "Services",
    h1: "What I build, and who it is for",
    desc: "I am not an agency, I work alone. Every service below has its own page with the scope, how the work runs, and examples that are live in production. If you are not sure which one fits your business, write to me and we will pin it down together.",
    ctaTitle: "Which one fits your business?",
    ctaDesc:
      "Tell me briefly what you sell and what the site has to do. Once the scope is clear, I fix the price in writing.",
    ctaButton: "Send an email",
    view: "View details",
    whatsapp: "Ask on WhatsApp",
    validity: "These starting prices are valid through 31 January 2027.",
  },
  ar: {
    metaTitle: "خدمات تصميم المواقع والبرمجيات في إسطنبول | من 350 دولاراً",
    metaDesc:
      "مواقع مطاعم وشركات، وأنظمة Node.js، ولوحات تحكم، وأعمال سرعة وأمان من إسطنبول. كل خدمة لها صفحتها بنطاق العمل وأمثلة حية.",
    back: "العودة إلى الملف الشخصي",
    head: "الخدمات",
    h1: "ماذا أبني، ولمن",
    desc: "أنا لست وكالة، أعمل وحدي. كل خدمة تحتها صفحتها الخاصة فيها نطاق العمل وطريقة الشغل وأمثلة حية شغالة فعليا. لو مش متأكد أي خدمة تناسب شغلك، اكتب لي ونحددها مع بعض.",
    ctaTitle: "أي خدمة تناسب شغلك؟",
    ctaDesc:
      "اكتب لي باختصار ماذا تبيع والموقع المفروض يعمل إيه. أول ما النطاق يبقى واضح، أثبت السعر كتابة.",
    ctaButton: "ابعت إيميل",
    view: "شوف التفاصيل",
    whatsapp: "اسأل على واتساب",
    validity: "هذه الأسعار الابتدائية سارية حتى 31 يناير 2027.",
  },
} as const;

type Lang = keyof typeof copy;

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }, { lang: "tr" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const data = copy[lang as Lang] || copy.en;
  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: data.metaTitle },
    description: data.metaDesc,
    robots: { index: true, follow: true },
    alternates: {
      canonical: `${siteUrl}/${lang}/services`,
      languages: {
        "x-default": `${siteUrl}/en/services`,
        en: `${siteUrl}/en/services`,
        ar: `${siteUrl}/ar/services`,
        tr: `${siteUrl}/tr/services`,
      },
    },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDesc,
      url: `${siteUrl}/${lang}/services`,
      images: [
        { url: "/og-home.jpg", width: 1200, height: 630, alt: "Hamed Mohamed", type: "image/jpeg" },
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

export default async function ServicesIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const data = copy[lang as Lang] || copy.en;
  const services = servicesData[lang] || servicesData.en;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${siteUrl}/${lang}/services/#list`,
    inLanguage: lang,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${siteUrl}/${lang}/services/${service.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main
        className="min-h-screen bg-background text-foreground"
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <div className="px-5 sm:px-6 md:px-10 lg:px-12 pt-24 sm:pt-28">
          <Link
            href={`/${lang}`}
            className="text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors flex items-center gap-2"
          >
            {data.back}
          </Link>
        </div>

        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4 sm:mb-6">
            {data.head}
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-5 sm:mb-6 text-foreground">
            {data.h1}
          </h1>
          <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
            {data.desc}
          </p>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed mt-3">
            {data.validity}
          </p>
          <div className="mt-8">
            <BuyerCTA
              lang={lang}
              page="services"
              contextTitle={lang === "ar" ? "موقع لعملي" : lang === "tr" ? "İşletmem için web sitesi" : "a website for my business"}
              variant="hero"
              hideEmail
            />
          </div>
        </section>

        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20">
          <div className="max-w-6xl mx-auto w-full grid gap-5 sm:grid-cols-2">
            {services.map((service) => {
              const whatsappMessage =
                lang === "ar"
                  ? `مرحباً حامد، أود الاستفسار عن "${service.title}".`
                  : lang === "tr"
                    ? `Merhaba Hamed, "${service.title}" hizmeti hakkında bilgi almak istiyorum.`
                    : `Hi Hamed, I'd like to ask about "${service.title}".`;
              return (
                <article
                  key={service.slug}
                  className="group flex flex-col border border-border p-6 sm:p-8 hover:border-accent transition-colors"
                >
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-3 text-foreground">
                    <Link href={`/${lang}/services/${service.slug}`} className="hover:text-accent transition-colors">
                      {service.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-3 flex-1">
                    {service.metaDescription}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/${lang}/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-accent"
                    >
                      {data.view}
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </Link>
                    <a
                      href={`https://wa.me/905060453906?text=${encodeURIComponent(whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta="whatsapp"
                      data-track-event="cta_whatsapp_click"
                      data-track-props={JSON.stringify({ lang, page: "services", slug: service.slug })}
                      className={tactileButtonClasses(
                        "primary",
                        "inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs tracking-widest"
                      )}
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{data.whatsapp}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-t border-border">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4 text-foreground">
              {data.ctaTitle}
            </h2>
            <p className="text-base text-muted-foreground mb-8">{data.ctaDesc}</p>
            <a
              href="mailto:hamed.m.abdelalim@gmail.com"
              className={tactileButtonClasses(
                "primary",
                "inline-flex items-center justify-center gap-2 w-full sm:w-auto text-center px-6 py-4 sm:px-8 tracking-widest text-xs sm:text-sm"
              )}
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{data.ctaButton}</span>
            </a>
          </div>
        </section>
      </main>
      <BuyerCTA lang={lang} page="services" contextTitle={lang === "ar" ? "موقع لعملي" : lang === "tr" ? "İşletmem için web sitesi" : "a website for my business"} variant="sticky" />
    </>
  );
}
