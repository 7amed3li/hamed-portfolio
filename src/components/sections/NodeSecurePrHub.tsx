import { prMeta, repoOrder, repoUrls, HUB_SLUG } from "@/lib/nodesecure-pr-meta";
import { getPrLocale } from "@/lib/nodesecure-pr-content";
import { NodeSecurePrCard, type HubCardData } from "./NodeSecurePrCard";
import { NodeSecurePrFilter } from "./NodeSecurePrFilter";

const hubUi = {
  en: {
    stats: [
      { value: "16", label: "Merged pull requests" },
      { value: "3", label: "Repositories" },
      { value: "12", label: "Story pages" },
      { value: "2", label: "Languages added: Arabic and Turkish" },
    ],
    featured: "Featured pull requests",
    fullList: "All 16 pull requests",
    typeLabels: { feature: "Feature", fix: "Fix", i18n: "Languages", tooling: "Tooling" } as Record<string, string>,
    readStory: "Read the story",
    viewOnGithub: "View PR on GitHub",
    opensInNewTab: "(opens in new tab)",
    filterByRepo: "Repository",
    filterByType: "Type",
    all: "All",
    noResults: "No pull requests match this filter.",
  },
  tr: {
    stats: [
      { value: "16", label: "Birleştirilmiş pull request" },
      { value: "3", label: "Depo" },
      { value: "12", label: "Hikâye sayfası" },
      { value: "2", label: "Eklenen dil: Arapça ve Türkçe" },
    ],
    featured: "Öne çıkan pull request'ler",
    fullList: "16 pull request'in tamamı",
    typeLabels: { feature: "Özellik", fix: "Düzeltme", i18n: "Diller", tooling: "Araçlar" } as Record<string, string>,
    readStory: "Hikâyeyi oku",
    viewOnGithub: "PR'ı GitHub'da gör",
    opensInNewTab: "(yeni sekmede açılır)",
    filterByRepo: "Depo",
    filterByType: "Tür",
    all: "Tümü",
    noResults: "Bu filtreye uyan pull request yok.",
  },
  ar: {
    stats: [
      { value: "16", label: "طلب سحب مدمج" },
      { value: "3", label: "مستودعات" },
      { value: "12", label: "صفحة قصة" },
      { value: "2", label: "لغتان مضافتان: العربية والتركية" },
    ],
    featured: "طلبات سحب مختارة",
    fullList: "طلبات السحب الستة عشر كلها",
    typeLabels: { feature: "ميزة", fix: "إصلاح", i18n: "لغات", tooling: "أدوات" } as Record<string, string>,
    readStory: "اقرأ القصة",
    viewOnGithub: "اعرض الطلب على GitHub",
    opensInNewTab: "(يفتح في تبويب جديد)",
    filterByRepo: "المستودع",
    filterByType: "النوع",
    all: "الكل",
    noResults: "لا توجد طلبات سحب تطابق هذا المرشح.",
  },
} as const;

/**
 * The merged pull requests section of the NodeSecure case study hub:
 * a summary stats strip, the featured pull requests as large cards, then
 * the full list of all 16 grouped by repository behind a client-side
 * filter that never changes the URL.
 */
export function NodeSecurePrHub({
  lang,
  mergedLabels,
}: {
  lang: string;
  mergedLabels: Record<number, string>;
}) {
  const safeLang = lang === "ar" || lang === "tr" ? lang : "en";
  const ui = hubUi[safeLang];
  const locale = getPrLocale(safeLang);

  const cards: HubCardData[] = prMeta.map((m) => {
    const content = locale.cards[m.number];
    return {
      number: m.number,
      repoKey: m.repo,
      typeKeys: m.types,
      typeLabels: m.types.map((t) => ui.typeLabels[t] || t),
      title: content.title,
      outcome: content.outcome,
      mergedLabel: mergedLabels[m.number] || "",
      githubUrl: m.githubUrl,
      storyHref: `/${safeLang}/case-studies/${HUB_SLUG}/${m.spoke}`,
      featured: Boolean(m.featured),
    };
  });

  const featured = cards.filter((c) => c.featured);
  const labels = {
    readStory: ui.readStory,
    viewOnGithub: ui.viewOnGithub,
    opensInNewTab: ui.opensInNewTab,
  };

  return (
    <div>
      {/* Summary stats strip */}
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border mb-10">
        {ui.stats.map((stat) => (
          <div key={stat.label} className="bg-surface p-4 sm:p-5">
            <dd className="text-2xl sm:text-3xl font-bold text-foreground" dir="ltr">
              {stat.value}
            </dd>
            <dt className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</dt>
          </div>
        ))}
      </dl>

      {/* Featured pull requests */}
      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-5">{ui.featured}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
        {featured.map((card) => (
          <NodeSecurePrCard key={card.number} card={card} labels={labels} large />
        ))}
      </div>

      {/* Full list with a URL-free filter */}
      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-5">{ui.fullList}</h3>
      <NodeSecurePrFilter
        cards={cards}
        groups={repoOrder.map((repo) => ({ repo, repoUrl: repoUrls[repo] }))}
        labels={labels}
        ui={{
          filterByRepo: ui.filterByRepo,
          filterByType: ui.filterByType,
          all: ui.all,
          typeLabels: ui.typeLabels,
          noResults: ui.noResults,
        }}
      />
    </div>
  );
}
