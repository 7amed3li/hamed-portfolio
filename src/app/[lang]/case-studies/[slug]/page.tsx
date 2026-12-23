import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getCaseStudyBySlug, caseStudies, caseStudiesData } from "@/lib/case-studies-data";
import { servicesData } from "@/lib/services-data";
import { getPostBySlug } from "@/lib/blog";
import { BuyerCTA } from "@/components/ui/BuyerCTA";
import { RichText } from "@/components/ui/RichText";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";
import { NodeSecurePrHub } from "@/components/sections/NodeSecurePrHub";
import { prMeta, HUB_SLUG } from "@/lib/nodesecure-pr-meta";
import { getPrLocale } from "@/lib/nodesecure-pr-content";
import { variantSrcSet, variantUrl } from "@/lib/image-variants";

const siteUrl = "https://www.hamedmohamed.dev";

// Cluster wiring: each case study links back to the service it proves and,
// where a real article covers the same project, to that article. The QR case
// study is absent from the article map because it already renders its
// architectureArticle link from the case-study data.
const RELATED_SERVICES_BY_CASE_STUDY: Record<string, string[]> = {
  "qr-attendance-system": ["qr-attendance-systems"],
  "kardesler-restaurant-platform": ["restaurant-menu-websites", "website-and-landing-page-development"],
  "lucky-sushi-multi-branch-platform": ["restaurant-menu-websites"],
  "cihangir-ev-yemekleri-platform": ["restaurant-menu-websites"],
  "healix-medical-platform": ["medical-tourism-website-development"],
  "genc-group-corporate-platform": ["construction-company-websites", "website-and-landing-page-development"],
  "ulas-balikcilik-platform": ["restaurant-menu-websites"],
  "nodesecure-open-source": ["application-security-review"],
  dragonsploit: ["application-security-review"],
};

const RELATED_ARTICLE_BY_CASE_STUDY: Record<string, string> = {
  "kardesler-restaurant-platform": "migrate-wordpress-to-nextjs-without-losing-seo",
  "lucky-sushi-multi-branch-platform": "multi-branch-restaurant-whatsapp-ordering-system",
  "cihangir-ev-yemekleri-platform": "qr-restaurant-menu-without-commissions",
  "healix-medical-platform": "multilingual-medical-tourism-website-architecture",
  "genc-group-corporate-platform": "corporate-construction-3d-web-platform-nextjs",
  "nodesecure-open-source": "from-computer-repair-to-software-engineering",
  dragonsploit: "refactoring-production-backend-lessons",
};

export async function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>;
}): Promise<Metadata> {
  const { slug, lang } = await params;
  const cs = getCaseStudyBySlug(slug, lang);
  if (!cs) return {};
  return {
    metadataBase: new URL(siteUrl),
    // metaTitle already ends with the brand name; absolute keeps the layout
    // template from appending "| Hamed Mohamed" a second time.
    title: { absolute: cs.metaTitle },
    description: cs.metaDescription,
    alternates: {
      canonical: `${siteUrl}/${lang}/case-studies/${slug}`,
      languages: {
        "x-default": `${siteUrl}/en/case-studies/${slug}`,
        en: `${siteUrl}/en/case-studies/${slug}`,
        ar: `${siteUrl}/ar/case-studies/${slug}`,
        tr: `${siteUrl}/tr/case-studies/${slug}`,
      },
    },
    openGraph: {
      title: cs.metaTitle,
      description: cs.metaDescription,
      url: `${siteUrl}/${lang}/case-studies/${slug}`,
      images: cs.images && cs.images.length > 0
        ? [{ url: cs.images[0].src, alt: cs.images[0].alt }]
        : [{ url: "/logo.png", width: 1024, height: 1024, alt: "Hamed Mohamed: Full-Stack Engineer & Security Researcher", type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: cs.metaTitle,
      description: cs.metaDescription,
      images: cs.images && cs.images.length > 0 ? [cs.images[0].src] : ["/logo.png"],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>;
}) {
  const { slug, lang } = await params;
  const cs = getCaseStudyBySlug(slug, lang);
  if (!cs) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${siteUrl}/${lang}/case-studies/${slug}/#article`,
        headline: cs.title,
        description: cs.metaDescription,
        author: { "@id": `${siteUrl}/#person` },
        publisher: { "@id": `${siteUrl}/#person` },
        mainEntityOfPage: { "@id": `${siteUrl}/${lang}/case-studies/${slug}` },
        inLanguage: lang,
        url: `${siteUrl}/${lang}/case-studies/${slug}`,
        image: cs.images ? cs.images.map((img) => `${siteUrl}${img.src}`) : undefined,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/${lang}/case-studies/${slug}/#breadcrumb`,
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
            name: lang === "ar" ? "وظّفني" : lang === "tr" ? "Hizmetler" : "Hire",
            item: `${siteUrl}/${lang}/hire`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: cs.title,
            item: `${siteUrl}/${lang}/case-studies/${slug}`,
          },
        ],
      },
    ],
  };

  // The NodeSecure hub carries an ItemList of its story pages so the set of
  // 16 pull requests and their stories is machine-readable as one collection.
  const mergedLabels: Record<number, string> = {};
  if (slug === HUB_SLUG && cs.pullRequests) {
    cs.pullRequests.forEach((group) =>
      group.items.forEach((item) => {
        mergedLabels[item.number] = item.mergedLabel;
      })
    );
    const locale = getPrLocale(lang === "ar" || lang === "tr" ? lang : "en");
    (jsonLd["@graph"] as unknown[]).push({
      "@type": "ItemList",
      "@id": `${siteUrl}/${lang}/case-studies/${slug}/#pull-requests`,
      name:
        lang === "ar"
          ? "طلبات السحب المدمجة في NodeSecure"
          : lang === "tr"
            ? "NodeSecure'da Birleştirilmiş Pull Request'ler"
            : "Merged Pull Requests in NodeSecure",
      numberOfItems: prMeta.length,
      itemListElement: prMeta.map((m, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: locale.cards[m.number]?.title,
        url: `${siteUrl}/${lang}/case-studies/${slug}/${m.spoke}`,
      })),
    });
  }

  const safeLang = lang === "ar" || lang === "tr" ? lang : "en";
  const isRTL = safeLang === "ar";
  const ui = {
    en: {
      home: "Home",
      hire: "Hire",
      caseStudyLabel: "Case Study",
      visitLive: "Visit Live Website",
      theProblem: "The Problem",
      theSolution: "The Solution",
      architectureDecisions: "Architecture & Engineering Trade-offs",
      architectureArticle: "Related Reading",
      tradeOffLabel: "Trade-off",
      impactLabel: "Verified Impact",
      technologiesUsed: "Technologies Used",
      results: "Results",
      visualShowcase: "Visual Showcase",
      whatThisProves: "What This Proves",
      viewAllServices: "View All Services",
      otherCaseStudies: "Other Case Studies",
      relatedService: "Related Service",
      relatedArticle: "Related Article",
      mergedPullRequests: "Merged Pull Requests",
    },
    ar: {
      home: "الرئيسية",
      hire: "وظّفني",
      caseStudyLabel: "دراسة حالة",
      visitLive: "زيارة الموقع الحي",
      theProblem: "المشكلة",
      theSolution: "الحل الهندسي",
      architectureDecisions: "القرارات المعمارية والمفاضلات الهندسية",
      architectureArticle: "قراءات ذات صلة",
      tradeOffLabel: "المفاضلة والبديل",
      impactLabel: "الأثر الفعلي",
      technologiesUsed: "التقنيات المستخدمة",
      results: "النتائج بالأرقام",
      visualShowcase: "معرض الشاشات الحية للمشروع",
      whatThisProves: "ما يثبته هذا المشروع",
      viewAllServices: "عرض جميع الخدمات",
      otherCaseStudies: "دراسات حالة أخرى",
      relatedService: "الخدمة المرتبطة",
      relatedArticle: "المقال المرتبط",
      mergedPullRequests: "طلبات السحب المدمجة",
    },
    tr: {
      home: "Ana Sayfa",
      hire: "Hizmetler",
      caseStudyLabel: "Vaka Analizi",
      visitLive: "Canlı Siteyi Ziyaret Et",
      theProblem: "Problem",
      theSolution: "Çözüm",
      architectureDecisions: "Mimari Kararlar ve Mühendislik Tercihleri",
      architectureArticle: "İlgili Yazılar",
      tradeOffLabel: "Tercih & Alternatif",
      impactLabel: "Ölçülen Etki",
      technologiesUsed: "Kullanılan Teknolojiler",
      results: "Ölçülen Sonuçlar",
      visualShowcase: "Canlı Görsel Vitrin",
      whatThisProves: "Bu Proje Neyi Kanıtlar?",
      viewAllServices: "Tüm Hizmetler",
      otherCaseStudies: "Diğer Vaka Analizleri",
      relatedService: "İlgili Hizmet",
      relatedArticle: "İlgili Yazı",
      mergedPullRequests: "Birleştirilmiş Pull Request'ler",
    },
  }[safeLang];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-background text-foreground" dir={isRTL ? "rtl" : "ltr"}>
        {/* Breadcrumb */}
        <div className="px-5 md:px-10 lg:px-12 pt-24 md:pt-28 flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground">
          <Link href={`/${lang}`} className="hover:text-accent transition-colors">
            {ui.home}
          </Link>
          <span>/</span>
          <Link href={`/${lang}/hire`} className="hover:text-accent transition-colors">
            {ui.hire}
          </Link>
          <span>/</span>
          <span className="text-foreground">{cs.title}</span>
        </div>

        {/* Hero */}
        <section className="px-5 md:px-10 lg:px-12 py-8 sm:py-12 md:py-20 border-b border-border">
          <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="text-xs font-mono uppercase tracking-widest text-accent">
                {ui.caseStudyLabel} · {cs.year}
              </p>
              {cs.statusBadge && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {cs.statusBadge}
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-3 sm:mb-4 text-foreground">
              {cs.title}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-mono mb-6 md:mb-8">{cs.category}</p>

            {/* Hero stat and live site action */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 md:gap-5 mb-6 md:mb-8">
              <div className="inline-flex flex-col border border-accent/30 px-5 py-3.5 sm:px-6 sm:py-4 md:px-8 md:py-5 bg-accent/5">
                <span className="text-2xl sm:text-3xl md:text-5xl font-bold accent-text tracking-tight">
                  {cs.heroStat.value.replace(/^#1/, "\u200E#1")}
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mt-1">
                  {cs.heroStat.label}
                </span>
              </div>
              {cs.liveUrl && (
                <a
                  href={cs.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tactileButtonClasses(
                    "live",
                    "inline-flex items-center justify-center gap-2 px-5 py-3.5 md:px-6 md:py-4 text-xs tracking-widest w-full sm:w-auto"
                  )}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {ui.visitLive}
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {cs.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 sm:px-3 text-[11px] sm:text-xs font-mono border border-border bg-surface text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Content */}
        <div className="px-5 md:px-10 lg:px-12 py-12 md:py-20">
          <div className="longform max-w-6xl mx-auto w-full space-y-12 md:space-y-16">
            {/* Problem */}
            <div>
              <h2 className="section-label mb-5">
                {ui.theProblem}
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                <RichText text={cs.problem} />
              </p>
            </div>

            {/* Solution */}
            <div>
              <h2 className="section-label mb-5">
                {ui.theSolution}
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                <RichText text={cs.solution} />
              </p>
            </div>

            {/* Technologies */}
            {/* Architecture & Engineering Trade-offs */}
            {cs.architectureDecisions && cs.architectureDecisions.length > 0 && (
              <div>
                <h2 className="section-label mb-6">
                  {ui.architectureDecisions}
                </h2>
                <div className="space-y-4">
                  {cs.architectureDecisions.map((item, idx) => (
                    <div
                      key={item.decision}
                      className="p-5 sm:p-6 border border-border bg-surface hover:border-accent/40 transition-colors"
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <span className="text-xs font-mono text-accent shrink-0 mt-1">
                          0{idx + 1}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                          {item.decision}
                        </h3>
                      </div>
                      <div className="space-y-2.5 ps-6 text-sm leading-relaxed">
                        <p className="text-muted-foreground">
                          <span className="font-mono text-xs uppercase tracking-wider text-foreground/80 me-2">
                            {ui.tradeOffLabel}:
                          </span>
                          {item.tradeOff}
                        </p>
                        <p className="text-foreground/90">
                          <span className="font-mono text-xs uppercase tracking-wider text-accent me-2">
                            {ui.impactLabel}:
                          </span>
                          {item.impact}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Deep-dive article */}
            {cs.architectureArticle && (
              <div>
                <h2 className="section-label mb-5">
                  {ui.architectureArticle}
                </h2>
                <Link
                  href={`/${lang}/blog/${cs.architectureArticle.slug}`}
                  className="text-sm font-bold text-accent hover:underline"
                >
                  {isRTL ? `← ${cs.architectureArticle.label}` : `${cs.architectureArticle.label} →`}
                </Link>
              </div>
            )}

            <div>
              <h2 className="section-label mb-6">
                {ui.technologiesUsed}
              </h2>
              <ul className="space-y-2">
                {cs.technologies.map((tech) => (
                  <li key={tech} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Results */}
            <div>
              <h2 className="section-label mb-6">
                {ui.results}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {cs.results.map((r) => (
                  <div
                    key={r.metric}
                    className="p-5 border border-border bg-surface hover:border-accent/50 transition-colors"
                  >
                    <div className="text-base font-bold accent-text mb-2">{r.metric}</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{r.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Merged pull requests: stats, featured cards, filterable full list */}
            {cs.pullRequests && cs.pullRequests.length > 0 && (
              <div id="merged-pull-requests">
                <h2 className="section-label mb-6">
                  {ui.mergedPullRequests}
                </h2>
                <NodeSecurePrHub lang={safeLang} mergedLabels={mergedLabels} />
              </div>
            )}

            {/* Visual Showcase */}
            {cs.images && cs.images.length > 0 && (
              <div>
                <h2 className="section-label mb-6">
                  {ui.visualShowcase}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                  {cs.images.map((img, idx) => {
                    const isMobile = img.src.includes("mobile");
                    return (
                      <div
                        key={img.src}
                        className={`border border-border bg-surface overflow-hidden group hover:border-accent/50 transition-colors flex flex-col ${
                          idx === 0 ? "md:col-span-2" : ""
                        }`}
                      >
                        <div
                          className={`relative w-full overflow-hidden flex-1 ${
                            idx === 0
                              ? "aspect-video"
                              : "aspect-[4/3] md:aspect-auto md:min-h-[360px]"
                          } ${
                            isMobile
                              ? "bg-gradient-to-b from-[#141414] to-[#0a0a0a]"
                              : "bg-muted/20"
                          }`}
                        >
                          {isMobile ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={variantUrl(img.src, 384)}
                              srcSet={variantSrcSet(img.src)}
                              sizes="(max-width: 768px) 45vw, 200px"
                              alt={img.alt}
                              loading="lazy"
                              decoding="async"
                              className="absolute inset-0 m-auto w-auto h-auto max-w-[calc(100%-2rem)] max-h-[calc(100%-2rem)] transition-transform duration-500 group-hover:scale-[1.02] object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)] rounded-lg border border-white/10"
                            />
                          ) : (
                            <Image
                              src={img.src}
                              alt={img.alt}
                              fill
                              sizes={
                                idx === 0
                                  ? "(max-width: 768px) 100vw, 1100px"
                                  : "(max-width: 768px) 100vw, 540px"
                              }
                              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                          )}
                        </div>
                        {img.caption && (
                          <div className="p-4 border-t border-border/60 bg-background/50">
                            <p className="text-xs font-mono text-muted-foreground">{img.caption}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Client Proof */}
            <div className="p-6 border-s-2 border-accent bg-accent/5">
              <p className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
                {ui.whatThisProves}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                <RichText text={cs.clientProof} />
              </p>
            </div>

            {/* CTA */}
            <div className="border-t border-border pt-10 md:pt-12">
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">{cs.cta}</p>
              <div className="space-y-4">
                {cs.liveUrl && (
                  <a
                    href={cs.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={tactileButtonClasses(
                      "live",
                      "inline-flex items-center justify-center gap-2.5 px-6 py-4 text-xs md:text-sm tracking-widest w-full sm:w-auto"
                    )}
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    {ui.visitLive}
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
                <BuyerCTA
                  lang={lang}
                  page="case-study"
                  slug={slug}
                  contextTitle={cs.title}
                  variant="bottom"
                  secondaryLink={{ href: `/${lang}/hire`, label: ui.viewAllServices }}
                />
              </div>
            </div>

            {/* Related service and article: close the cluster loop */}
            {(() => {
              const localeServices = servicesData[safeLang] || servicesData.en;
              const relatedServices = (RELATED_SERVICES_BY_CASE_STUDY[slug] || [])
                .map((serviceSlug) => localeServices.find((s) => s.slug === serviceSlug))
                .filter((s): s is NonNullable<typeof s> => Boolean(s));
              const articleSlug = RELATED_ARTICLE_BY_CASE_STUDY[slug];
              const relatedPost = articleSlug ? getPostBySlug(safeLang, articleSlug) : undefined;
              if (relatedServices.length === 0 && !relatedPost) return null;
              return (
                <div className="border-t border-border pt-10 md:pt-12 space-y-4">
                  {relatedServices.map((s) => (
                    <p key={s.slug} className="text-sm text-muted-foreground">
                      <span className="font-mono uppercase tracking-widest text-xs">{ui.relatedService}: </span>
                      <Link
                        href={`/${lang}/services/${s.slug}`}
                        className="text-base font-bold text-accent hover:underline"
                      >
                        {s.title}
                      </Link>
                    </p>
                  ))}
                  {relatedPost && articleSlug && (
                    <p className="text-sm text-muted-foreground">
                      <span className="font-mono uppercase tracking-widest text-xs">{ui.relatedArticle}: </span>
                      <Link
                        href={`/${lang}/blog/${articleSlug}`}
                        className="text-base font-bold text-accent hover:underline"
                      >
                        {relatedPost.title}
                      </Link>
                    </p>
                  )}
                </div>
              );
            })()}

            {/* Other case studies */}
            <div className="border-t border-border pt-10 md:pt-12">
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
                {ui.otherCaseStudies}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(caseStudiesData[lang] || caseStudiesData.en)
                  .filter((c) => c.slug !== slug)
                  .map((c) => (
                    <Link
                      key={c.slug}
                      href={`/${lang}/case-studies/${c.slug}`}
                      className="p-5 border border-border hover:border-accent transition-colors group"
                    >
                      <p className="text-xs font-mono text-accent mb-2">{c.year}</p>
                      <h3 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                        {c.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">{c.category}</p>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
