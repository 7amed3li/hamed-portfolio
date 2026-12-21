import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getCaseStudyBySlug } from "@/lib/case-studies-data";
import { BuyerCTA } from "@/components/ui/BuyerCTA";
import {
  CodeBlockParagraph,
  RichText,
  isCodeBlockParagraph,
} from "@/components/ui/RichText";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";
import {
  HUB_SLUG,
  STORIES_LAST_MODIFIED,
  prMetaByNumber,
  repoUrls,
  siblingsOf,
  spokeBySlug,
  spokeDefs,
} from "@/lib/nodesecure-pr-meta";
import { getPrLocale, type SpokeSections } from "@/lib/nodesecure-pr-content";

const siteUrl = "https://www.hamedmohamed.dev";

export async function generateStaticParams() {
  return spokeDefs.map((s) => ({ slug: HUB_SLUG, story: s.slug }));
}

function resolve(lang: string, slug: string, story: string) {
  if (slug !== HUB_SLUG) return null;
  const def = spokeBySlug.get(story);
  if (!def) return null;
  const safeLang: "en" | "tr" | "ar" = lang === "ar" || lang === "tr" ? lang : "en";
  const content = getPrLocale(safeLang).spokes[story];
  if (!content) return null;
  return { def, content, safeLang };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lang: string; story: string }>;
}): Promise<Metadata> {
  const { slug, lang, story } = await params;
  const resolved = resolve(lang, slug, story);
  if (!resolved) return {};
  const { content, safeLang } = resolved;
  const base = `${siteUrl}/${safeLang}/case-studies/${HUB_SLUG}/${story}`;
  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: content.metaTitle },
    description: content.metaDescription,
    alternates: {
      canonical: base,
      languages: {
        "x-default": `${siteUrl}/en/case-studies/${HUB_SLUG}/${story}`,
        en: `${siteUrl}/en/case-studies/${HUB_SLUG}/${story}`,
        ar: `${siteUrl}/ar/case-studies/${HUB_SLUG}/${story}`,
        tr: `${siteUrl}/tr/case-studies/${HUB_SLUG}/${story}`,
      },
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: base,
      type: "article",
      images: [{ url: "/logo.png", width: 1024, height: 1024, alt: "Hamed Mohamed: Full-Stack Engineer & Security Researcher", type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: content.metaTitle,
      description: content.metaDescription,
      images: ["/logo.png"],
    },
  };
}

const ui = {
  en: {
    home: "Home",
    hire: "Hire",
    languagesStory: "Arabic and Turkish support",
    pullRequest: "Pull request",
    pullRequests: "Pull requests",
    repository: "Repository",
    merged: "Merged",
    to: "to",
    changed: "What it changed",
    technologies: "Technologies",
    viewOnGithub: "View PR on GitHub",
    opensInNewTab: "(opens in new tab)",
    tldr: "In short",
    sections: {
      problem: "The problem",
      role: "My role",
      constraints: "Constraints",
      approach: "The approach",
      review: "Review and iteration",
      outcome: "Outcome",
      lesson: "Lesson learned",
    } as Record<keyof SpokeSections, string>,
    evidence: "Evidence",
    evidenceText:
      "Every fact on this page comes from the public record of the pull request itself: its body, the linked issue, the review comments and the final merged diff.",
    linkedIssue: "Linked issue",
    related: "Related pull request stories",
    backToHub: "All 16 NodeSecure pull requests",
    readStory: "Read the story",
    byline: "By Hamed Mohamed",
    bylineRole: "Full-Stack Software Engineer",
  },
  tr: {
    home: "Ana Sayfa",
    hire: "Hizmetler",
    languagesStory: "Arapça ve Türkçe desteği",
    pullRequest: "Pull request",
    pullRequests: "Pull request'ler",
    repository: "Depo",
    merged: "Birleştirildi",
    to: "-",
    changed: "Neyi değiştirdi",
    technologies: "Teknolojiler",
    viewOnGithub: "PR'ı GitHub'da gör",
    opensInNewTab: "(yeni sekmede açılır)",
    tldr: "Özetle",
    sections: {
      problem: "Sorun",
      role: "Rolüm",
      constraints: "Kısıtlar",
      approach: "Yaklaşım",
      review: "İnceleme ve yineleme",
      outcome: "Sonuç",
      lesson: "Çıkarılan ders",
    } as Record<keyof SpokeSections, string>,
    evidence: "Kanıt",
    evidenceText:
      "Bu sayfadaki her olgu, pull request'in kendi herkese açık kaydından gelir: metni, bağlı issue'su, inceleme yorumları ve merge edilen son diff'i.",
    linkedIssue: "Bağlı issue",
    related: "İlgili pull request hikâyeleri",
    backToHub: "16 NodeSecure pull request'inin tamamı",
    readStory: "Hikâyeyi oku",
    byline: "Hamed Mohamed tarafından",
    bylineRole: "Full-Stack Yazılım Mühendisi",
  },
  ar: {
    home: "الرئيسية",
    hire: "وظّفني",
    languagesStory: "دعم العربية والتركية",
    pullRequest: "طلب السحب",
    pullRequests: "طلبات السحب",
    repository: "المستودع",
    merged: "دمج في",
    to: "إلى",
    changed: "ما الذي غيره",
    technologies: "التقنيات",
    viewOnGithub: "اعرض الطلب على GitHub",
    opensInNewTab: "(يفتح في تبويب جديد)",
    tldr: "باختصار",
    sections: {
      problem: "المشكلة",
      role: "دوري",
      constraints: "القيود",
      approach: "المنهج",
      review: "المراجعة والتكرار",
      outcome: "النتيجة",
      lesson: "الدرس المستفاد",
    } as Record<keyof SpokeSections, string>,
    evidence: "الدليل",
    evidenceText:
      "كل واقعة في هذه الصفحة مأخوذة من السجل العام لطلب السحب نفسه: نصه، والقضية المرتبطة به، وتعليقات المراجعة، والفرق النهائي المدمج.",
    linkedIssue: "القضية المرتبطة",
    related: "قصص طلبات سحب ذات صلة",
    backToHub: "طلبات سحب NodeSecure الستة عشر كلها",
    readStory: "اقرأ القصة",
    byline: "بقلم حامد محمد",
    bylineRole: "مهندس برمجيات Full-Stack",
  },
} as const;

const SECTION_ORDER: Array<keyof SpokeSections> = [
  "problem",
  "role",
  "constraints",
  "approach",
  "review",
  "outcome",
  "lesson",
];

export default async function PrStoryPage({
  params,
}: {
  params: Promise<{ slug: string; lang: string; story: string }>;
}) {
  const { slug, lang, story } = await params;
  const resolved = resolve(lang, slug, story);
  if (!resolved) notFound();
  const { def, content, safeLang } = resolved;
  const t = ui[safeLang];
  const isRTL = safeLang === "ar";
  const hub = getCaseStudyBySlug(HUB_SLUG, safeLang);
  const hubTitle = hub?.title || "NodeSecure Open-Source Contributions";
  const pageUrl = `${siteUrl}/${safeLang}/case-studies/${HUB_SLUG}/${story}`;
  const hubUrl = `${siteUrl}/${safeLang}/case-studies/${HUB_SLUG}`;

  const metas = def.numbers
    .map((n) => prMetaByNumber.get(n))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const repos = [...new Set(metas.map((m) => m.repo))];
  const tech = [...new Set(metas.flatMap((m) => m.tech))];
  const dates = metas.map((m) => m.mergedISO).sort();
  const dateFmt = new Intl.DateTimeFormat(
    safeLang === "ar" ? "ar-EG-u-nu-latn" : safeLang === "tr" ? "tr-TR" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }
  );
  const fmtDate = (iso: string) => dateFmt.format(new Date(`${iso}T00:00:00Z`));
  const mergedLabel =
    dates.length > 1 ? `${fmtDate(dates[0])} ${t.to} ${fmtDate(dates[dates.length - 1])}` : fmtDate(dates[0]);
  const shortLabel = def.numbers.length > 1 ? t.languagesStory : `PR #${def.numbers[0]}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}/#article`,
        headline: content.title,
        description: content.metaDescription,
        datePublished: dates[0],
        dateModified: STORIES_LAST_MODIFIED,
        author: { "@id": `${siteUrl}/#person` },
        publisher: { "@id": `${siteUrl}/#person` },
        mainEntityOfPage: { "@id": pageUrl },
        inLanguage: safeLang,
        url: pageUrl,
        isPartOf: { "@id": `${hubUrl}/#pull-requests` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home, item: `${siteUrl}/${safeLang}` },
          { "@type": "ListItem", position: 2, name: t.hire, item: `${siteUrl}/${safeLang}/hire` },
          { "@type": "ListItem", position: 3, name: hubTitle, item: hubUrl },
          { "@type": "ListItem", position: 4, name: shortLabel, item: pageUrl },
        ],
      },
    ],
  };

  const siblings = siblingsOf(story);
  const locale = getPrLocale(safeLang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-background text-foreground" dir={isRTL ? "rtl" : "ltr"}>
        {/* Breadcrumb */}
        <nav
          aria-label={safeLang === "ar" ? "مسار التنقل" : safeLang === "tr" ? "Sayfa yolu" : "Breadcrumb"}
          className="px-5 md:px-10 lg:px-12 pt-24 md:pt-28 flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground"
        >
          <Link href={`/${safeLang}`} className="hover:text-accent transition-colors">
            {t.home}
          </Link>
          <span>/</span>
          <Link href={`/${safeLang}/hire`} className="hover:text-accent transition-colors">
            {t.hire}
          </Link>
          <span>/</span>
          <Link href={`/${safeLang}/case-studies/${HUB_SLUG}`} className="hover:text-accent transition-colors">
            {hubTitle}
          </Link>
          <span>/</span>
          <span className="text-foreground" dir={def.numbers.length > 1 ? undefined : "ltr"}>
            {shortLabel}
          </span>
        </nav>

        <article className="longform px-5 md:px-10 lg:px-12 py-8 sm:py-12 max-w-6xl mx-auto w-full">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight text-foreground">
            {content.title}
          </h1>

          {/* Fact box */}
          <dl className="mt-8 border border-border bg-surface p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            <div>
              <dt className="font-mono text-xs uppercase text-muted-foreground">
                {def.numbers.length > 1 ? t.pullRequests : t.pullRequest}
              </dt>
              <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                {metas.map((m) => (
                  <a
                    key={m.number}
                    href={m.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-base font-bold text-accent hover:underline"
                    dir="ltr"
                  >
                    #{m.number}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase text-muted-foreground">{t.repository}</dt>
              <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                {repos.map((repo) => (
                  <a
                    key={repo}
                    href={repoUrls[repo]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-foreground hover:text-accent transition-colors"
                    dir="ltr"
                  >
                    NodeSecure/{repo}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase text-muted-foreground">{t.merged}</dt>
              <dd className="mt-1 text-base text-foreground">{mergedLabel}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase text-muted-foreground">{t.technologies}</dt>
              <dd className="mt-1 text-base text-foreground" dir="ltr">
                {tech.join(", ")}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-xs uppercase text-muted-foreground">{t.changed}</dt>
              <dd className="mt-1 text-base text-foreground leading-relaxed">
                <RichText text={content.changed} />
              </dd>
            </div>
            <div className="sm:col-span-2 flex flex-wrap gap-3 pt-1">
              {metas.map((m) => (
                <a
                  key={m.number}
                  href={m.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tactileButtonClasses(
                    "accentOutline",
                    "px-4 py-2 text-xs inline-flex items-center gap-2"
                  )}
                >
                  {t.viewOnGithub}
                  {def.numbers.length > 1 && <span dir="ltr">#{m.number}</span>}
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only">{t.opensInNewTab}</span>
                </a>
              ))}
            </div>
          </dl>

          {/* TL;DR */}
          <div className="mt-8 border-s-2 border-accent ps-4 sm:ps-5">
            <p className="font-mono text-xs uppercase text-muted-foreground mb-2">{t.tldr}</p>
            <p className="text-base sm:text-lg leading-relaxed text-foreground">
              <RichText text={content.tldr} />
            </p>
          </div>

          {/* Narrative sections */}
          {SECTION_ORDER.map((key) => (
            <section key={key} className="mt-10">
              <h2 className="section-label mb-4">{t.sections[key]}</h2>
              <div className="space-y-4">
                {content.sections[key].map((paragraph, i) =>
                  isCodeBlockParagraph(paragraph) ? (
                    <CodeBlockParagraph key={i} text={paragraph} />
                  ) : (
                    <p key={i} className="text-base leading-relaxed text-muted-foreground">
                      <RichText text={paragraph} />
                    </p>
                  )
                )}
              </div>
            </section>
          ))}

          {/* Evidence footer */}
          <section className="mt-12 border border-border bg-surface p-5 sm:p-6">
            <h2 className="text-base font-bold text-foreground mb-2">{t.evidence}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{t.evidenceText}</p>
            <div className="flex flex-wrap gap-3">
              {metas.map((m) => (
                <a
                  key={m.number}
                  href={m.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tactileButtonClasses(
                    "primary",
                    "px-4 py-2 text-xs inline-flex items-center gap-2"
                  )}
                >
                  {t.viewOnGithub} <span dir="ltr">#{m.number}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only">{t.opensInNewTab}</span>
                </a>
              ))}
              {metas
                .filter((m) => m.issue)
                .map((m) => (
                  <a
                    key={`issue-${m.number}`}
                    href={m.issue!.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={tactileButtonClasses(
                      "subtle",
                      "px-4 py-2 text-xs inline-flex items-center gap-2"
                    )}
                  >
                    {t.linkedIssue} <span dir="ltr">#{m.issue!.number}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                    <span className="sr-only">{t.opensInNewTab}</span>
                  </a>
                ))}
            </div>
          </section>

          {/* Related spokes */}
          <section className="mt-12">
            <h2 className="section-label mb-5">{t.related}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {siblings.map((s) => {
                const siblingContent = locale.spokes[s.slug];
                if (!siblingContent) return null;
                return (
                  <Link
                    key={s.slug}
                    href={`/${safeLang}/case-studies/${HUB_SLUG}/${s.slug}`}
                    className="border border-border bg-surface p-5 flex flex-col gap-2 hover:border-accent/50 transition-colors group"
                  >
                    <span className="font-mono text-xs text-muted-foreground" dir="ltr">
                      {s.numbers.map((n) => `#${n}`).join(" · ")} · NodeSecure/{s.repo}
                    </span>
                    <span className="text-sm font-bold text-foreground leading-snug group-hover:text-accent transition-colors">
                      {siblingContent.title}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-2 text-xs font-mono uppercase text-accent">
                      {t.readStory}
                      {isRTL ? <ArrowLeft size={14} aria-hidden="true" /> : <ArrowRight size={14} aria-hidden="true" />}
                    </span>
                  </Link>
                );
              })}
            </div>
            <Link
              href={`/${safeLang}/case-studies/${HUB_SLUG}#merged-pull-requests`}
              className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-accent hover:underline"
            >
              {isRTL ? <ArrowRight size={16} aria-hidden="true" /> : <ArrowLeft size={16} aria-hidden="true" />}
              {t.backToHub}
            </Link>
          </section>

          {/* Byline */}
          <p className="mt-12 text-sm text-muted-foreground">
            <span className="font-bold text-foreground">{t.byline}</span>
            <span aria-hidden="true"> · </span>
            {t.bylineRole}
          </p>
        </article>

        <div className="px-5 md:px-10 lg:px-12 pb-16 max-w-6xl mx-auto w-full">
          <BuyerCTA lang={safeLang} page="case-study" slug={HUB_SLUG} contextTitle={content.title} />
        </div>
      </main>
    </>
  );
}
