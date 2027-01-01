import type { Metadata } from "next";
import FaqAccordion from "@/components/FaqAccordion";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, MessageCircle, ShieldCheck } from "lucide-react";
import { getServiceBySlug, servicesData } from "@/lib/services-data";
import { serviceLocalContent } from "@/lib/service-local-content";
import { BuyerCTA } from "@/components/ui/BuyerCTA";
import { ClientTrustBar } from "@/components/ui/ClientTrustBar";
import { FreeAuditOffer } from "@/components/ui/FreeAuditOffer";
import { PricingTiers } from "@/components/ui/PricingTiers";
import { ProjectCostCalculator } from "@/components/ui/ProjectCostCalculator";
import { ProjectProofStrip, HowItWorks } from "@/components/ui/LandingProof";
import QrArchitectureDiagram from "@/components/QrArchitectureDiagram";
import { clinicLanding } from "@/lib/clinic-landing-content";

const siteUrl = "https://www.hamedmohamed.dev";

export async function generateStaticParams() {
  const locales = ["en", "ar", "tr"];
  return servicesData.en.flatMap((s) =>
    locales.map((lang) => ({ lang, slug: s.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>;
}): Promise<Metadata> {
  const { slug, lang } = await params;
  const service = getServiceBySlug(slug, lang);
  if (!service) return {};

  return {
    metadataBase: new URL(siteUrl),
    // metaTitle already ends with the brand name; absolute keeps the layout
    // template from appending "| Hamed Mohamed" a second time.
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    robots: { index: true, follow: true },
    alternates: {
      canonical: `${siteUrl}/${lang}/services/${slug}`,
      languages: {
        "x-default": `${siteUrl}/en/services/${slug}`,
        "en": `${siteUrl}/en/services/${slug}`,
        "ar": `${siteUrl}/ar/services/${slug}`,
        "tr": `${siteUrl}/tr/services/${slug}`,
      },
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${siteUrl}/${lang}/services/${slug}`,
      images: [
        slug === "clinic-whatsapp-assistant"
          ? { url: "/clinic-whatsapp/og-intake.jpg", width: 1200, height: 630, alt: service.title, type: "image/jpeg" }
          : { url: "/og-home.jpg", width: 1200, height: 630, alt: "Hamed Mohamed", type: "image/jpeg" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [slug === "clinic-whatsapp-assistant" ? "/clinic-whatsapp/og-intake.jpg" : "/og-home.jpg"],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>;
}) {
  const { slug, lang } = await params;
  const service = getServiceBySlug(slug, lang);
  if (!service) notFound();

  const isLandingPage = slug === "website-and-landing-page-development";
  const isClinic = slug === "clinic-whatsapp-assistant";
  const clinic = clinicLanding[lang === "ar" || lang === "tr" ? lang : "en"];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${siteUrl}/${lang}/services/${slug}/#service`,
        name: service.title,
        description: service.intro,
        provider: { "@id": `${siteUrl}/#person` },
        serviceType: service.title,
        areaServed: [
          { "@type": "City", name: "Istanbul" },
          ...["Beyoğlu","Fatih","Beşiktaş","Şişli","Kadıköy","Üsküdar","Bakırköy","Zeytinburnu","Sarıyer","Ataşehir","Ümraniye"].map((name)=>({ "@type": "AdministrativeArea", name, containedInPlace: { "@type": "City", name: "Istanbul" } })),
          { "@type": "Country", name: "Türkiye" },
          "Worldwide",
        ],
        url: `${siteUrl}/${lang}/services/${slug}`,
        inLanguage: lang,
        offers:
          slug === "clinic-whatsapp-assistant"
            ? {
                "@type": "Offer",
                priceCurrency: "TRY",
                priceSpecification: { "@type": "PriceSpecification", minPrice: "15000", maxPrice: "35000", priceCurrency: "TRY" },
                availability: "https://schema.org/InStock",
                url: `${siteUrl}/${lang}/services/${slug}`,
              }
            : {
                "@type": "Offer",
                priceCurrency: lang === "tr" ? "TRY" : "USD",
                price: lang === "tr" ? "9500" : "350",
                priceValidUntil: "2027-01-31",
                availability: "https://schema.org/InStock",
                url: `${siteUrl}/${lang}/services/${slug}`,
              },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/${lang}/services/${slug}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: lang === "ar" ? "الرئيسية" : lang === "tr" ? "Ana Sayfa" : "Home",
            item: `${siteUrl}/${lang}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: lang === "ar" ? "الخدمات" : lang === "tr" ? "Hizmetler" : "Services",
            item: `${siteUrl}/${lang}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `${siteUrl}/${lang}/services/${slug}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/${lang}/services/${slug}/#faq`,
        mainEntity: service.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const safeLang = lang === "ar" || lang === "tr" ? lang : "en";
  const local = serviceLocalContent[safeLang];
  const isMoneyPage = slug === "restaurant-menu-websites" || slug === "website-and-landing-page-development";
  const moneyDistricts = isMoneyPage
    ? (slug === "restaurant-menu-websites" ? [0, 4, 5] : [0, 1, 2, 7]).map((i) => local.districts[i])
    : local.districts;
  const moneyCompareRows = isMoneyPage ? local.compareRows.slice(0, 3) : local.compareRows;
  const proofShots = [
    { name: "Kardeşler Kebap", img: "/case-studies/kardesler/hero.png", live: "https://www.kardeslercihangir.com", cs: "kardesler-restaurant-platform", cap: { tr: "Cihangir kebapçısı, 11 dil ve WhatsApp siparişi", en: "Cihangir kebab restaurant, 11 languages and WhatsApp ordering", ar: "مطعم كباب في جيهانغير، 11 لغة وطلب واتساب" } },
    { name: "Lucky Sushi & Chinese", img: "/case-studies/lucky-sushi/hero.png", live: "https://www.luckysushichinese.com.tr", cs: "lucky-sushi-multi-branch-platform", cap: { tr: "3 şube, şubeye giden WhatsApp siparişi ve yönetim paneli", en: "3 branches, branch-routed WhatsApp ordering and an admin panel", ar: "3 فروع وطلب واتساب يصل للفرع الصحيح ولوحة تحكم" } },
    { name: "Cihangir Ev Yemekleri", img: "/case-studies/cihangir-ev-yemekleri/hero.png", live: "https://www.cihangirevyemekler.com.tr", cs: "cihangir-ev-yemekleri-platform", cap: { tr: "Ev yemekleri, 10 dil ve günlük menü", en: "Home cooking restaurant, 10 languages and a daily menu", ar: "مطعم أكلات منزلية، 10 لغات وقائمة يومية" } },
    { name: "Ulaş Balıkçılık", img: "/case-studies/ulas-balikcilik/hero.jpg", live: "https://ulasbalikcilik.com", cs: "ulas-balikcilik-platform", cap: { tr: "Cihangir ve Maslak balık restoranı, 10 dil, şubeye WhatsApp siparişi ve rezervasyon", en: "Fish restaurant in Cihangir and Maslak, 10 languages, branch WhatsApp ordering and reservations", ar: "مطعم سمك في جيهانغير ومسلك، 10 لغات وطلب وحجز واتساب لكل فرع" } },
  ];
  const proofUi = {
    tr: { title: "Canlı restoran siteleri: kendiniz açıp bakın", live: "Canlı site", study: "Vaka analizi", priceNote: slug === "restaurant-menu-websites" ? "Restoran kapsamı: QR menü ve tek sayfa ₺9.500 ($350) başlangıç, çok şubeli ve çok dilli panel ₺19.500 ($750), özel sipariş sistemi ₺35.000 ($1.400). Kesin fiyat kapsamla yazılı sabitlenir." : "Site kapsamı: tek sayfa ₺9.500 ($350) başlangıç, çok sayfalı ve çok dilli kurumsal site ₺19.500 ($750), özel sistem ₺35.000 ($1.400). Kesin fiyat kapsamla yazılı sabitlenir." },
    en: { title: "Live restaurant websites: open them and check", live: "Live site", study: "Case study", priceNote: slug === "restaurant-menu-websites" ? "Restaurant scope: QR menu and one page from $350 (₺9,500), multi-branch multilingual panel from $750 (₺19,500), custom ordering system from $1,400 (₺35,000). Exact price fixed in writing with scope." : "Website scope: one page from $350 (₺9,500), multi-page multilingual company site from $750 (₺19,500), custom system from $1,400 (₺35,000). Exact price fixed in writing with scope." },
    ar: { title: "مواقع مطاعم حية: افتحها وعاينها بنفسك", live: "الموقع الحي", study: "دراسة الحالة", priceNote: slug === "restaurant-menu-websites" ? "نطاق المطعم: منيو QR وصفحة واحدة من 350 دولاراً (9,500 ليرة)، وفروع متعددة ولغات متعددة مع لوحة من 750 دولاراً (19,500 ليرة)، ونظام طلب خاص من 1,400 دولار (35,000 ليرة). السعر النهائي يثبت كتابة مع النطاق." : "نطاق الموقع: صفحة واحدة من 350 دولاراً (9,500 ليرة)، وموقع شركة متعدد الصفحات واللغات من 750 دولاراً (19,500 ليرة)، ونظام خاص من 1,400 دولار (35,000 ليرة). السعر النهائي يثبت كتابة مع النطاق." },
  }[safeLang];
  const conversionUi = {
    tr: { title: "Nasıl başlıyoruz?", steps: ["WhatsApp'tan işletmenizi ve ihtiyacınızı birkaç cümleyle anlatın", "Kapsam ve kesin fiyat yazılı sabitlenir, önizlemeler canlı linkle paylaşılır", "Teslimde kod, alan adı ve panel girişi sizindir"], cta: "WhatsApp'tan yazın", msg: slug === "restaurant-menu-websites" ? "Merhaba, restoranım için web sitesi ve QR menü hakkında bilgi almak istiyorum." : `Merhaba Hamed, "${service.title}" hizmeti hakkında bilgi almak istiyorum.` },
    en: { title: "How we start", steps: ["Describe your business and what you need in a few lines on WhatsApp", "Scope and exact price are fixed in writing, previews shared as live links", "At delivery the code, domain and panel login are yours"], cta: "Message on WhatsApp", msg: slug === "restaurant-menu-websites" ? "Hello, I want a website and QR menu for my restaurant." : `Hi Hamed, I'd like to ask about "${service.title}".` },
    ar: { title: "كيف نبدأ؟", steps: ["اشرح نشاطك وما تحتاجه في سطور قليلة على واتساب", "يثبت نطاق العمل والسعر النهائي كتابة، وتصلك المعاينات بروابط حية", "عند التسليم يكون الكود والنطاق وبيانات لوحة التحكم لك"], cta: "راسلني على واتساب", msg: slug === "restaurant-menu-websites" ? "مرحباً، أريد موقعاً ومنيو QR لمطعمي." : `مرحباً حامد، أود الاستفسار عن "${service.title}".` },
  }[safeLang];
  const isRTL = safeLang === "ar";
  const ui = {
    en: {
      home: "Home",
      hire: "Services",
      serviceLabel: "Service",
      allServices: "All Services",
      whoThisIsFor: "Who This Is For",
      whatHamedCanBuild: "What Hamed Can Build",
      businessValue: "Business Value",
      processTitle: "How the Project Runs",
      realWorldProof: "Real-World Experience",
      relatedReading: "Related Reading",
      commonQuestions: "Common Questions",
      technologiesUsed: "Technologies Used",
      getInTouch: "Get in Touch",
      otherServices: "Other Services",
      viewAllServices: "View all services →",
      readyTitle: "Ready to get started?",
      readyDesc:
        "Describe your project in plain language on WhatsApp. You get a written scope, the exact price for that scope, and what the build involves before any work starts.",
      quickResponseLabel: "Contact",
      quickResponseValue: "WhatsApp, direct",
      quickWorkflowLabel: "Execution",
      quickWorkflowValue: "Direct Engineer · No Middlemen",
      quickLanguagesLabel: "Communication",
      quickLanguagesValue: "AR native · TR good · EN basic",
    },
    ar: {
      home: "الرئيسية",
      hire: "الخدمات",
      serviceLabel: "الخدمة",
      allServices: "جميع الخدمات",
      whoThisIsFor: "لمن هذه الخدمة؟",
      whatHamedCanBuild: "ما الذي سأبنيه لك",
      businessValue: "القيمة التجارية",
      processTitle: "كيف يجري تنفيذ المشروع؟",
      realWorldProof: "خبرة حقيقية ومشاريع حية",
      relatedReading: "قراءات ذات صلة",
      commonQuestions: "أسئلة شائعة",
      technologiesUsed: "التقنيات المستخدمة",
      getInTouch: "تواصل مباشر",
      otherServices: "خدمات أخرى",
      viewAllServices: "عرض جميع الخدمات ←",
      readyTitle: "جاهز لبدء مشروعك؟",
      readyDesc:
        "اشرح فكرتك أو مشكلتك ببساطة على واتساب. يصلك نطاق العمل مكتوباً والسعر النهائي لهذا النطاق وما يشمله التنفيذ قبل بدء أي عمل.",
      quickResponseLabel: "التواصل",
      quickResponseValue: "واتساب مباشر",
      quickWorkflowLabel: "آلية العمل",
      quickWorkflowValue: "تواصل مباشر مع المهندس",
      quickLanguagesLabel: "لغات التواصل",
      quickLanguagesValue: "العربية الأم · التركية جيدة · الإنجليزية أساسية",
    },
    tr: {
      home: "Ana Sayfa",
      hire: "Hizmetler",
      serviceLabel: "Hizmet",
      allServices: "Tüm Hizmetler",
      whoThisIsFor: "Kimler İçin Uygun?",
      whatHamedCanBuild: "Neler Geliştirebilirim?",
      businessValue: "İş Değeri",
      processTitle: "Süreç Nasıl İşliyor?",
      realWorldProof: "Gerçek Dünya Deneyimi",
      relatedReading: "İlgili Yazılar",
      commonQuestions: "Sıkça Sorulan Sorular",
      technologiesUsed: "Kullanılan Teknolojiler",
      getInTouch: "İletişime Geçin",
      otherServices: "Diğer Hizmetler",
      viewAllServices: "Tüm hizmetleri gör →",
      readyTitle: "Başlamaya hazır mısınız?",
      readyDesc:
        "Projenizi sade bir dille WhatsApp'tan anlatın. Kapsamı, o kapsamın kesin fiyatını ve işin içinde ne olduğunu iş başlamadan önce yazılı alırsınız.",
      quickResponseLabel: "İletişim",
      quickResponseValue: "WhatsApp, doğrudan",
      quickWorkflowLabel: "Çalışma Modeli",
      quickWorkflowValue: "Doğrudan Mühendis · Aracısız",
      quickLanguagesLabel: "İletişim Dilleri",
      quickLanguagesValue: "AR ana dil · TR iyi · EN temel",
    },
  }[safeLang];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-background text-foreground pb-20 md:pb-0" dir={isRTL ? "rtl" : "ltr"}>
        {/* Breadcrumb */}
        <div className="px-5 sm:px-6 md:px-10 lg:px-12 pt-24 sm:pt-28 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-muted-foreground">
          <Link href={`/${lang}`} className="hover:text-accent transition-colors">
            {ui.home}
          </Link>
          <span>/</span>
          <Link href={`/${lang}/services`} className="hover:text-accent transition-colors">
            {ui.hire}
          </Link>
          <span>/</span>
          <span className="text-foreground">{service.title}</span>
        </div>

        {/* Hero */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4 sm:mb-6">
              {ui.serviceLabel}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6 sm:mb-8 text-foreground">
              {service.h1}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mb-8 sm:mb-10">
              {service.intro}
            </p>
            <BuyerCTA
              lang={lang}
              page="service"
              slug={slug}
              contextTitle={service.title}
              variant="hero"
              showPhone={isLandingPage}
              secondaryLink={{ href: `/${lang}/services`, label: ui.allServices }}
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-border">
              <div className="order-1">
                <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
                  {ui.quickResponseLabel}
                </p>
                <p className="text-sm font-mono font-bold text-foreground">{ui.quickResponseValue}</p>
              </div>
              <div className="order-3 sm:order-2 col-span-2 sm:col-span-1">
                <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
                  {ui.quickWorkflowLabel}
                </p>
                <p className="text-sm font-mono font-bold text-foreground">{ui.quickWorkflowValue}</p>
              </div>
              <div className="order-2 sm:order-3">
                <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
                  {ui.quickLanguagesLabel}
                </p>
                <p className="text-sm font-mono font-bold text-foreground">{ui.quickLanguagesValue}</p>
              </div>
            </div>
          </div>
        </section>

        <ClientTrustBar lang={lang} />

        {isClinic && (
          <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 border-b border-border">
            <div className="max-w-6xl mx-auto w-full">
              <p className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-accent border border-accent px-3 py-1.5 mb-6">
                <MessageCircle className="w-3.5 h-3.5" /> {clinic.pilotBadge}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-3">{clinic.shotsTitle}</h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl mb-8">{clinic.shotsIntro}</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {clinic.shots.map((shot) => (
                  <figure key={shot.src} className="border border-border bg-surface p-2.5">
                    <Image src={shot.src} alt={shot.alt} width={390} height={844} className="w-full h-auto" sizes="(max-width: 1024px) 45vw, 260px" />
                    <figcaption className="text-xs text-muted-foreground leading-relaxed pt-2.5 px-1 pb-1">{shot.cap}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 mt-12">
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-bold text-foreground mb-4">
                    <ShieldCheck className="w-5 h-5 text-accent shrink-0" /> {clinic.safetyTitle}
                  </h3>
                  <ul className="space-y-2.5">
                    {clinic.safety.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-accent flex-shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-bold text-foreground mb-4">
                    <MessageCircle className="w-5 h-5 text-accent shrink-0" /> {clinic.pilotTitle}
                  </h3>
                  <ol className="space-y-3 mb-5">
                    {clinic.pilotSteps.map((step, i) => (
                      <li key={step} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full border border-accent text-accent text-xs font-mono font-bold">{i + 1}</span> {step}
                      </li>
                    ))}
                  </ol>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{clinic.pilotNote}</p>
                  <a
                    href={`https://wa.me/905060453906?text=${encodeURIComponent(clinic.msg)}`}
                    target="_blank" rel="noopener noreferrer"
                    data-track-event="cta_whatsapp_click"
                    data-track-props={JSON.stringify({ lang, page: "service", slug })}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold bg-accent text-background hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" /> {clinic.cta}
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Landing page conversion sections: live proof + how it works */}
        {isLandingPage && (
          <>
            <ProjectProofStrip lang={lang} />
            <HowItWorks lang={lang} />
          </>
        )}

        {/* Main Content */}
        <div className="px-5 sm:px-6 md:px-10 lg:px-12 py-12 sm:py-16 md:py-20">
          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
            {/* Left: main info */}
            <div className="lg:col-span-2 space-y-12 sm:space-y-16">
              {/* For who */}
              <div>
                <h2 className="section-label mb-5">
                  {ui.whoThisIsFor}
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">{service.forWho}</p>
              </div>

              {/* What I build */}
              <div>
                <h2 className="section-label mb-6">
                  {ui.whatHamedCanBuild}
                </h2>
                <ul className="space-y-3">
                  {service.whatIBuild.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Business Value */}
              <div>
                <h2 className="section-label mb-5">
                  {ui.businessValue}
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {service.businessValue}
                </p>
              </div>

              {/* Process */}
              {service.processSteps && service.processSteps.length > 0 && (
                <div>
                  <h2 className="section-label mb-6">
                    {ui.processTitle}
                  </h2>
                  <ol className="space-y-5">
                    {service.processSteps.map((step, i) => (
                      <li key={step.title} className="flex items-start gap-4">
                        <span className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full border border-accent text-accent text-xs font-mono font-bold">
                          {i + 1}
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-foreground mb-1">{step.title}</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">{step.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Proof */}
              <div className="p-6 border-s-2 border-accent bg-accent/5">
                <p className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
                  {ui.realWorldProof}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">{service.proof}</p>

                {slug === "restaurant-menu-websites" && (
                  <div className="mt-5 pt-4 border-t border-accent/20 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Link
                      href={`/${lang}/case-studies/cihangir-ev-yemekleri-platform`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline font-bold"
                    >
                      {lang === 'ar' ? '← دراسة حالة جيهانغير للأكلات المنزلية' : lang === 'tr' ? 'Cihangir Ev Yemekleri Vaka Analizi →' : 'Cihangir Ev Yemekleri Case Study →'}
                    </Link>
                    <Link
                      href={`/${lang}/case-studies/lucky-sushi-multi-branch-platform`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline font-bold"
                    >
                      {lang === 'ar' ? '← دراسة حالة لاكي سوشي (3 فروع)' : lang === 'tr' ? 'Lucky Sushi (3 Şube) Vaka Analizi →' : 'Lucky Sushi (3 Branches) Case Study →'}
                    </Link>
                    <Link
                      href={`/${lang}/case-studies/kardesler-restaurant-platform`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline font-bold"
                    >
                      {lang === 'ar' ? '← دراسة حالة كاردشلر جيهانغير' : lang === 'tr' ? 'Kardeşler Cihangir Vaka Analizi →' : 'Kardeşler Cihangir Case Study →'}
                    </Link>
                  </div>
                )}

                {(slug === "full-stack-web-development" || slug === "custom-business-systems") && (
                  <div className="mt-5 pt-4 border-t border-accent/20 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Link
                      href={`/${lang}/case-studies/genc-group-corporate-platform`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline font-bold"
                    >
                      {lang === 'ar' ? '← دراسة حالة شركة Genç Group' : lang === 'tr' ? 'Genç Group Kurumsal Vaka Analizi →' : 'Genç Group Corporate Case Study →'}
                    </Link>
                    <Link
                      href={`/${lang}/case-studies/healix-medical-platform`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline font-bold"
                    >
                      {lang === 'ar' ? '← دراسة حالة شركة Healix Medical (5 لغات)' : lang === 'tr' ? 'Healix Medical (5 Dil) Vaka Analizi →' : 'Healix Medical (5 Languages) Case Study →'}
                    </Link>
                    <a
                      href="https://www.gencgroupinsaat.com.tr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground hover:underline"
                    >
                      <span>{lang === 'ar' ? 'زيارة gencgroupinsaat.com.tr' : lang === 'tr' ? 'gencgroupinsaat.com.tr' : 'Visit gencgroupinsaat.com.tr'}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                    <a
                      href="https://www.healixistanbul.com.tr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground hover:underline"
                    >
                      <span>{lang === 'ar' ? 'زيارة healixistanbul.com.tr' : lang === 'tr' ? 'healixistanbul.com.tr' : 'Visit healixistanbul.com.tr'}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                )}

                {(slug === "qr-code-systems" || slug === "attendance-tracking-systems" || slug === "qr-attendance-systems") && (
                  <div className="mt-5 pt-4 border-t border-accent/20 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/${lang}/case-studies/qr-attendance-system`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline font-bold"
                    >
                      {lang === 'ar' ? '← قراءة دراسة حالة نظام الحضور' : lang === 'tr' ? 'QR Yoklama Vaka Analizini İncele →' : 'Read QR Case Study →'}
                    </Link>
                  </div>
                )}

                {slug === "wordpress-to-nextjs-migration" && (
                  <div className="mt-5 pt-4 border-t border-accent/20 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/${lang}/case-studies/kardesler-restaurant-platform`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline font-bold"
                    >
                      {lang === 'ar' ? '← دراسة حالة منصة كاردشلر (نقل ووردبريس)' : lang === 'tr' ? 'Kardeşler Platformu Vaka Analizi (WordPress Geçişi) →' : 'Kardeşler Platform Case Study (WordPress Migration) →'}
                    </Link>
                  </div>
                )}

                {slug === "medical-tourism-website-development" && (
                  <div className="mt-5 pt-4 border-t border-accent/20 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Link
                      href={`/${lang}/case-studies/healix-medical-platform`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline font-bold"
                    >
                      {lang === 'ar' ? '← دراسة حالة Healix Medical (5 لغات)' : lang === 'tr' ? 'Healix Medical (5 Dil) Vaka Analizi →' : 'Healix Medical (5 Languages) Case Study →'}
                    </Link>
                    <a
                      href="https://www.healixistanbul.com.tr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground hover:underline"
                    >
                      <span>{lang === 'ar' ? 'زيارة healixistanbul.com.tr' : lang === 'tr' ? 'healixistanbul.com.tr' : 'Visit healixistanbul.com.tr'}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                )}

                {(slug === "construction-company-websites" || slug === "interactive-3d-websites") && (
                  <div className="mt-5 pt-4 border-t border-accent/20 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Link
                      href={`/${lang}/case-studies/genc-group-corporate-platform`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline font-bold"
                    >
                      {lang === 'ar' ? '← دراسة حالة شركة Genç Group' : lang === 'tr' ? 'Genç Group Kurumsal Vaka Analizi →' : 'Genç Group Corporate Case Study →'}
                    </Link>
                    <a
                      href="https://www.gencgroupinsaat.com.tr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground hover:underline"
                    >
                      <span>{lang === 'ar' ? 'زيارة gencgroupinsaat.com.tr' : lang === 'tr' ? 'gencgroupinsaat.com.tr' : 'Visit gencgroupinsaat.com.tr'}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                )}

                {slug === "website-and-landing-page-development" && (
                  <div className="mt-5 pt-4 border-t border-accent/20 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/${lang}/web-tasarim-fiyatlari`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline font-bold"
                    >
                      {lang === 'ar' ? '← أسعار تصميم المواقع 2027: الدليل الكامل' : lang === 'tr' ? 'İstanbul Web Tasarım Fiyatları 2027: Tam Rehber →' : 'Website Design Prices in Istanbul: The Full Guide →'}
                    </Link>
                  </div>
                )}
              </div>

              {isMoneyPage && (
                <div>
                  <h2 className="section-label mb-6">{proofUi.title}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {proofShots.map((s) => (
                      <figure key={s.name} className="border border-border bg-surface overflow-hidden">
                        <a href={s.live} target="_blank" rel="noopener noreferrer">
                          <Image src={s.img} alt={s.name} width={800} height={500} className="w-full h-44 object-cover" sizes="(max-width: 768px) 100vw, 540px" />
                        </a>
                        <figcaption className="p-4">
                          <p className="text-sm font-bold text-foreground">{s.name}</p>
                          <p className="text-sm text-muted-foreground leading-relaxed mt-1">{s.cap[safeLang]}</p>
                          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono uppercase tracking-wider">
                            <a href={s.live} target="_blank" rel="noopener noreferrer" className="text-accent font-bold hover:underline">{proofUi.live}</a>
                            <Link href={`/${lang}/case-studies/${s.cs}`} className="text-accent font-bold hover:underline">{proofUi.study}</Link>
                          </p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-4">{proofUi.priceNote}</p>
                  <div className="mt-8 border border-border bg-surface p-5">
                    <h3 className="text-sm font-bold text-foreground mb-4">{conversionUi.title}</h3>
                    <ol className="space-y-3">
                      {conversionUi.steps.map((step, i) => (
                        <li key={step} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                          <span className="font-mono font-bold text-accent">{i + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                    <a href={`https://wa.me/905060453906?text=${encodeURIComponent(conversionUi.msg)}`} target="_blank" rel="noopener noreferrer" className="inline-flex mt-5 px-5 py-3 bg-accent text-background text-sm font-bold hover:opacity-90 transition-opacity">{conversionUi.cta}</a>
                  </div>
                </div>
              )}

              {/* QR architecture flow diagram */}
              {slug === "qr-attendance-systems" && (
                <QrArchitectureDiagram lang={lang} />
              )}

              {/* Istanbul districts, price table, comparison */}
              <div>
                <h2 className="section-label mb-5">{local.localTitle}</h2>
                <p className="text-base text-muted-foreground leading-relaxed mb-6">{local.localIntro}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {moneyDistricts.map((d) => (
                    <div key={d.name} className="p-5 border border-border bg-surface">
                      <h3 className="text-sm font-bold text-foreground mb-2">{d.name}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{d.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="section-label mb-5">{local.priceTitle}</h2>
                <p className="text-base text-muted-foreground leading-relaxed mb-6">{local.priceIntro}</p>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-surface text-start">
                        {local.priceCols.map((c) => (
                          <th key={c} className="p-4 text-start font-bold text-foreground border-b border-border">{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {local.priceRows.map((row) => (
                        <tr key={row[0]} className="border-b border-border last:border-0">
                          <td className="p-4 font-bold text-foreground">{row[0]}</td>
                          <td className="p-4 text-accent font-bold whitespace-nowrap">{row[1]}</td>
                          <td className="p-4 text-muted-foreground">{row[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                  {local.priceNote}{" "}
                  <Link href={`/${lang}/web-tasarim-fiyatlari`} className="text-accent font-bold hover:underline">
                    {lang === "ar" ? "دليل أسعار تصميم المواقع 2027" : lang === "tr" ? "İstanbul Web Tasarım Fiyatları 2027 Rehberi" : "Website Design Prices Guide 2027"}
                  </Link>
                </p>
              </div>

              <div>
                <h2 className="section-label mb-5">{local.compareTitle}</h2>
                <div className="overflow-x-auto border border-border">
                  <table className="w-full text-sm min-w-[560px]">
                    <thead>
                      <tr className="bg-surface">
                        {local.compareCols.map((c) => (
                          <th key={c} className="p-4 text-start font-bold text-foreground border-b border-border">{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {moneyCompareRows.map((row) => (
                        <tr key={row[0]} className="border-b border-border last:border-0">
                          <td className="p-4 font-bold text-foreground">{row[0]}</td>
                          <td className="p-4 text-muted-foreground">{row[1]}</td>
                          <td className="p-4 text-muted-foreground">{row[2]}</td>
                          <td className="p-4 text-muted-foreground">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Related Reading */}
              {service.relatedReading && service.relatedReading.length > 0 && (
                <div>
                  <h2 className="section-label mb-5">
                    {ui.relatedReading}
                  </h2>
                  <ul className="space-y-3">
                    {service.relatedReading.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={`/${lang}${link.href}`}
                          className="text-sm font-bold text-accent hover:underline"
                        >
                          {lang === "ar" ? `← ${link.label}` : `${link.label} →`}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* FAQ */}
              <div>
                <h2 className="section-label mb-8">
                  {ui.commonQuestions}
                </h2>
                <FaqAccordion items={service.faq} />
              </div>
            </div>

            {/* Right: sidebar */}
            <div className="space-y-8">
              {/* Technologies */}
              <div className="p-6 border border-border bg-surface">
                <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-5">
                  {ui.technologiesUsed}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono border border-border text-muted-foreground hover:border-accent hover:text-accent transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contact card */}
              <div className="p-6 border border-border bg-surface">
                <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-5">
                  {ui.getInTouch}
                </h2>
                <div className="space-y-3 mb-6">
                  <a
                    href="mailto:hamed.m.abdelalim@gmail.com"
                    className="block text-sm text-foreground hover:text-accent transition-colors"
                  >
                    hamed.m.abdelalim@gmail.com
                  </a>
                  <a
                    href="tel:+905060453906"
                    className="block text-sm text-foreground hover:text-accent transition-colors"
                    dir="ltr"
                  >
                    +90 506 045 3906
                  </a>
                </div>
                <BuyerCTA
                  lang={lang}
                  page="service"
                  slug={slug}
                  contextTitle={service.title}
                  variant="sidebar"
                />
              </div>

              {/* Other services */}
              <div className="p-6 border border-border bg-surface">
                <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-5">
                  {ui.otherServices}
                </h2>
                <div className="space-y-2">
                  {(() => {
                    const allServices = servicesData[lang] || servicesData.en;
                    const currentIndex = allServices.findIndex((s) => s.slug === slug);
                    const rotated =
                      currentIndex >= 0
                        ? [...allServices.slice(currentIndex + 1), ...allServices.slice(0, currentIndex)]
                        : allServices.filter((s) => s.slug !== slug);
                    return [...rotated].sort((a,b)=>{const m=["restaurant-menu-websites","website-and-landing-page-development"];return (m.indexOf(a.slug)===-1?9:m.indexOf(a.slug))-(m.indexOf(b.slug)===-1?9:m.indexOf(b.slug));}).slice(0, 5).map((s) => (
                      <Link
                        key={s.slug}
                        href={`/${lang}/services/${s.slug}`}
                        className="block text-sm text-muted-foreground hover:text-accent transition-colors py-1"
                      >
                        {isRTL ? "←" : "→"} {s.title}
                      </Link>
                    ));
                  })()}
                  <Link
                    href={`/${lang}/services`}
                    className="block text-sm text-accent hover:underline py-1 mt-2"
                  >
                    {ui.viewAllServices}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {!isClinic && (
          <>
            <PricingTiers lang={lang} page="service" slug={slug} contextTitle={service.title} />
            <ProjectCostCalculator lang={lang} page="service" slug={slug} />
            <FreeAuditOffer lang={lang} page="service" slug={slug} />
          </>
        )}

        {/* Bottom CTA */}
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-t border-border">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-5 sm:mb-6 text-foreground">
              {ui.readyTitle}
            </h2>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed">
              {ui.readyDesc}
            </p>
            <BuyerCTA
              lang={lang}
              page="service"
              slug={slug}
              contextTitle={service.title}
              variant="bottom"
              showPhone={isLandingPage}
            />
          </div>
        </section>
      </main>
      <BuyerCTA
        lang={lang}
        page="service"
        slug={slug}
        contextTitle={service.title}
        variant="sticky"
      />
    </>
  );
}
