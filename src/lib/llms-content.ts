import { posts } from "#site/content";
import { sortPosts } from "@/lib/blog";
import { caseStudiesData } from "@/lib/case-studies-data";
import { CONTENT_LAST_MODIFIED, SITE_URL } from "@/lib/seo-config";
import { servicesData } from "@/lib/services-data";
import {
  SILA_DOWNLOAD_URL,
  SILA_SIZE,
  SILA_VERSION,
  silaAppData,
} from "@/lib/sila-app-data";
import {
  HAMEDPRINT_VERSION,
  hamedPrintAppData,
} from "@/lib/hamedprint-app-data";

const EMAIL = "hamed.m.abdelalim@gmail.com";
const PHONE = "+905060453906";
const WHATSAPP_URL = "https://wa.me/905060453906";
const GITHUB_URL = "https://github.com/7amed3li";
const LINKEDIN_URL = "https://www.linkedin.com/in/h-amedmohamed/";
const DEV_URL = "https://dev.to/7amed3li";
const MEDIUM_URL = "https://medium.com/@hly804541";
const HASHNODE_URL = "https://hamed-mohamed.hashnode.dev";

function getPublishedPosts() {
  return sortPosts(posts.filter((p) => p.published));
}

/**
 * Generates concise, spec-compliant Markdown for /llms.txt (llmstxt.org).
 * Dynamically reads services, case studies, blog posts, and Sila app data so it never drifts.
 */
export function generateLlmsTxt(): string {
  const allPosts = getPublishedPosts();
  const enServices = servicesData.en;
  const enCaseStudies = caseStudiesData.en;

  const serviceLines = enServices.map(
    (s) =>
      `- [${s.title}](${SITE_URL}/en/services/${s.slug}): ${s.metaDescription} (Also in [AR](${SITE_URL}/ar/services/${s.slug}) / [TR](${SITE_URL}/tr/services/${s.slug}))`
  );

  const caseStudyLines = enCaseStudies.map(
    (cs) =>
      `- [${cs.title}](${SITE_URL}/en/case-studies/${cs.slug}): ${cs.heroStat.value} ${cs.heroStat.label}. ${cs.metaDescription} ([AR](${SITE_URL}/ar/case-studies/${cs.slug}) / [TR](${SITE_URL}/tr/case-studies/${cs.slug}))`
  );

  const postLines = allPosts.map((p) => {
    const slug = p.slug.split("/").pop() || p.slug;
    return `- [${p.title} (${p.lang.toUpperCase()})](${SITE_URL}/${p.lang}/blog/${slug}): ${p.description}`;
  });

  return [
    "# Hamed Mohamed",
    "",
    `> Egyptian Full-Stack Engineer (Node.js, Next.js, TypeScript, PostgreSQL, Redis) and Application Security Researcher based in Istanbul, Turkey, available for freelance projects and full-time roles. He builds websites, backends and business systems for small businesses, and works with clients in Arabic (native) and Turkish; his English is limited (Contact: ${EMAIL} | WhatsApp: ${WHATSAPP_URL}).`,
    "",
    "## Core Pages (EN / AR / TR)",
    "",
    `- [Hire Hamed Mohamed (English)](${SITE_URL}/en/hire): Full-stack engineering services, production metrics, and project inquiry details. Websites from $350, company sites from $750, valid through 31 January 2027`,
    `- [وظّف حامد محمد (العربية)](${SITE_URL}/ar/hire): خدمات تطوير الويب والأنظمة الخلفية والأمن السيبراني باللغة العربية. مواقع من 350 دولاراً ومواقع شركات من 750 دولاراً، سارية حتى 31 يناير 2027`,
    `- [Hamed Mohamed ile Çalışın (Türkçe)](${SITE_URL}/tr/hire): Full-Stack yazılım geliştirme, performans ve güvenlik hizmetleri. Siteler ₺9.500'den, kurumsal siteler ₺19.500'den, 31 Ocak 2027'ye kadar geçerli`,
    `- [Services (EN)](${SITE_URL}/en/services) / [(AR)](${SITE_URL}/ar/services) / [(TR)](${SITE_URL}/tr/services): Index of all 14 services, from restaurant and hotel websites to backend systems and admin panels`,
    `- [Portfolio Home (EN)](${SITE_URL}/en) / [(AR)](${SITE_URL}/ar) / [(TR)](${SITE_URL}/tr): Engineering background, principles, and live systems`,
    `- [FAQ (EN)](${SITE_URL}/en/faq) / [(AR)](${SITE_URL}/ar/faq) / [(TR)](${SITE_URL}/tr/faq): Answers on hiring, the delivery process, multilingual builds, and pricing scope`,
    `- [Web Tasarım Fiyatları (TR)](${SITE_URL}/tr/web-tasarim-fiyatlari) / [(EN)](${SITE_URL}/en/web-tasarim-fiyatlari) / [(AR)](${SITE_URL}/ar/web-tasarim-fiyatlari): 2026 Turkey website price bands by project type, the 6 factors that change the price, and Hamed's starting prices: one-page and restaurant websites from ₺9,500 / $350, corporate and multilingual websites from ₺19,500 / $750, custom systems from ₺35,000 / $1,400, valid through 31 January 2027`,
    `- [Resume / CV (PDF)](${SITE_URL}/Hamed_Mohamed_CV_EN.pdf): Downloadable engineering CV (English edition; Turkish edition at ${SITE_URL}/Hamed_Mohamed_CV_TR.pdf)`,
    `- [GitHub (@7amed3li)](${GITHUB_URL}): Open-source security PRs and production repositories`,
    `- [LinkedIn](${LINKEDIN_URL}): Professional profile and work history`,
    `- [DEV (@7amed3li)](${DEV_URL}): Technical articles and engineering write-ups`,
    `- [Medium](${MEDIUM_URL}): Articles and essays`,
    `- [Hashnode](${HASHNODE_URL}): Technical blog`,
    "",
    "## Services",
    "",
    ...serviceLines,
    "",
    "## Production Case Studies",
    "",
    ...caseStudyLines,
    "",
    "## Engineering Articles",
    "",
    ...postLines,
    "",
    "## Mobile Applications",
    "",
    `- [Sila Islamic App (EN)](${SITE_URL}/en/apps/sila): ${silaAppData.en.metaDescription} ([AR](${SITE_URL}/ar/apps/sila) / [TR](${SITE_URL}/tr/apps/sila))`,
    `- [HamedPrint (EN)](${SITE_URL}/en/apps/hamedprint): ${hamedPrintAppData.en.metaDescription} ([AR](${SITE_URL}/ar/apps/hamedprint) / [TR](${SITE_URL}/tr/apps/hamedprint))`,
    "- [autonodus (npm)](https://www.npmjs.com/package/autonodus): Open-source Node.js resilience middleware by Hamed Mohamed, published on npm as version 2.0.1, born from the load problem that hit the university QR attendance system he built ([GitHub](https://github.com/7amed3li/autonodus))",
    "",
    "## Optional",
    "",
    `- [Complete Engineering Profile (llms-full.txt)](${SITE_URL}/llms-full.txt): Extended technical dossier, architecture metrics, and verification links`,
    `- [RSS Feed](${SITE_URL}/rss.xml): All published engineering articles in EN, AR, and TR`,
    "",
  ].join("\n");
}

/**
 * Generates an objective, fact-dense technical dossier for /llms-full.txt.
 * Follows GEO best practices: verifiable metrics, zero promotional superlatives, dynamically synced.
 */
export function generateLlmsFullTxt(): string {
  const allPosts = getPublishedPosts();
  const enServices = servicesData.en;
  const enCaseStudies = caseStudiesData.en;

  // Group posts by slug across languages
  const postsBySlug = new Map<string, typeof allPosts>();
  for (const post of allPosts) {
    const slug = post.slug.split("/").pop() || post.slug;
    const list = postsBySlug.get(slug) || [];
    list.push(post);
    postsBySlug.set(slug, list);
  }

  const serviceSections = enServices.map((s) =>
    [
      `### ${s.title}`,
      `- **URLs**: ${SITE_URL}/en/services/${s.slug} | ${SITE_URL}/ar/services/${s.slug} | ${SITE_URL}/tr/services/${s.slug}`,
      `- **Target Clients**: ${s.forWho}`,
      `- **Deliverables**: ${s.whatIBuild.join("; ")}`,
      `- **Stack**: ${s.technologies.join(", ")}`,
      `- **Verified Proof**: ${s.proof}`,
    ].join("\n")
  );

  const caseStudySections = enCaseStudies.map((cs) =>
    [
      `### ${cs.title} (${cs.year})`,
      `- **URLs**: ${SITE_URL}/en/case-studies/${cs.slug} | ${SITE_URL}/ar/case-studies/${cs.slug} | ${SITE_URL}/tr/case-studies/${cs.slug}`,
      cs.liveUrl ? `- **Live Production URL**: ${cs.liveUrl}` : null,
      `- **Key Metric**: ${cs.heroStat.value}, ${cs.heroStat.label}`,
      `- **Problem**: ${cs.problem}`,
      `- **Solution**: ${cs.solution}`,
      `- **Measured Results**: ${cs.results.map((r) => `${r.metric}: ${r.description}`).join(" | ")}`,
      `- **Stack**: ${cs.technologies.join(", ")}`,
    ]
      .filter(Boolean)
      .join("\n")
  );

  const articleSections = [...postsBySlug.entries()].map(([slug, variants]) => {
    const enPost = variants.find((v) => v.lang === "en") || variants[0];
    const langLinks = variants
      .map((v) => `- ${v.lang.toUpperCase()}: ${SITE_URL}/${v.lang}/blog/${slug}`)
      .join("\n");
    return [
      `### ${enPost.title}`,
      `- **Published**: ${enPost.date}${enPost.updated ? ` (Updated: ${enPost.updated})` : ""}`,
      `- **Tags**: ${enPost.tags.join(", ")}`,
      `- **Summary**: ${enPost.summary || enPost.description}`,
      langLinks,
    ].join("\n");
  });

  return [
    "# Hamed Mohamed Abdelalim. Technical Dossier",
    "",
    "> Structured factual profile of Hamed Mohamed Abdelalim Kamel (حامد محمد عبدالعليم كامل), Full-Stack Software Engineer and Application Security Researcher, generated dynamically from portfolio source data.",
    "",
    "---",
    "",
    "## Identity & Availability",
    "",
    "- **Full Name**: Hamed Mohamed Abdelalim Kamel (حامد محمد عبدالعليم كامل)",
    "- **Nationality**: Egyptian",
    "- **Base Location**: Istanbul, Turkey (UTC+3)",
    "- **Relocation**: Open to relocation (Saudi Arabia / GCC preferred, open globally and remote)",
    "- **Languages**: Arabic (Native), Turkish (Good), English (Limited)",
    "- **Education**: B.Sc. Computer Engineering, Tokat Gaziosmanpaşa University (AGNO 85.42/100)",
    "- **Availability**: Available immediately for full-time engineering roles and freelance client engagements",
    `- **Direct Contact**: Email ${EMAIL} | Phone / WhatsApp ${PHONE} (${WHATSAPP_URL})`,
    `- **Canonical Website**: ${SITE_URL}`,
    `- **GitHub**: ${GITHUB_URL}`,
    `- **LinkedIn**: ${LINKEDIN_URL}`,
    `- **DEV**: ${DEV_URL}`,
    `- **Medium**: ${MEDIUM_URL}`,
    `- **Hashnode**: ${HASHNODE_URL}`,
    `- **CV (PDF)**: ${SITE_URL}/Hamed_Mohamed_CV_EN.pdf (EN) · ${SITE_URL}/Hamed_Mohamed_CV_TR.pdf (TR)`,
    "",
    "---",
    "",
    "## Verified Production Metrics & Experience",
    "",
    "### Full-Stack Engineer & Security Researcher, AI & Digital Transformation Unit, Tokat Gaziosmanpaşa University (April 2025 – June 2026)",
    "- Primary developer in a 3-engineer team delivering a university QR attendance platform serving 1,713 active users across 6 faculties (~300 daily check-ins).",
    "- Engineered a hybrid verification pipeline (JWT / Remote / Temporary fallback) reducing API latency by 98% (from 94.91ms to 1.53ms) and increasing throughput by +6,100% (up to 653 req/s).",
    "- Implemented Circuit Breaker resilience (Opossum) with automatic fallback, keeping the system live during peak lecture check-in spikes.",
    "- Migrated 25,019 records into the platform during the production rollout.",
    "- Wrote 313 automated tests across 38 test suites, integrated SAST/DAST checks into CI/CD, and resolved 18 security findings prior to production.",
    "",
    "### Corporate & Healthcare Web Platforms. Genç Group & Healix Medical (Istanbul, 2026)",
    "- **Genç Group** (https://www.gencgroupinsaat.com.tr): Engineered the trilingual corporate holding platform (TR/EN/AR RTL) uniting Genç Group İnşaat and AutoClub Merter, featuring an interactive Three.js & Draco 3D architectural spatial workbench (/case-study) and 4-stage automotive assembly showcase.",
    "- **Healix Medical** (https://www.healixistanbul.com.tr): Designed and built a 5-language international patient coordination platform (AR native RTL, EN, FR, RU, TR) across 12 medical specialties, 11 guides, and an interactive directory of 33 contracted healthcare facilities in Türkiye, each facility with its own page, with the full sitemap registered in Google Search Console (case study: https://www.healixistanbul.com.tr/en/tasarim-gelistirme).",
    "",
    "### Restaurant & Multi-Branch Hospitality Platforms, Istanbul (2026)",
    "- **Cihangir Ev Yemekleri & Pide** (https://www.cihangirevyemekler.com.tr): Next.js 16 + PostgreSQL + Prisma 7 generating 950 static pages across 10 languages (RTL), 85 catalog dishes, 6 live currencies, and an Argon2-secured admin portal (case study: https://www.cihangirevyemekler.com.tr/tr/tasarim-gelistirme).",
    "- **Lucky Sushi & Chinese** (https://www.luckysushichinese.com.tr): 3-branch Istanbul late-night ordering platform (Alibeyköy, Zeytinburnu, Reşitpaşa/Sarıyer) in 5 languages (TR/EN/AR RTL/RU/ZH) with branch-aware WhatsApp dispatch (case study: https://www.luckysushichinese.com.tr/en/tasarim-gelistirme).",
    "- **Kardeşler Kebap & Cafe Cihangir** (https://www.kardeslercihangir.com): Migrated a 28-year-old Istanbul restaurant from legacy WordPress to Next.js 16 + Supabase with 11 languages, 6 live currencies, 25+ 301 redirects, and Schema.org Local SEO (~100 daily organic visitors).",
    "",
    "### Open Source Security Contributions, NodeSecure (`js-x-ray`, `scanner` & `cli`, January to June 2026)",
    "- 16 merged pull requests in total. Full list with links: https://www.hamedmohamed.dev/en/case-studies/nodesecure-open-source",
    "- js-x-ray (9): PR #452 shady-url detection for local IPs and localhost (https://github.com/NodeSecure/js-x-ray/pull/452), PR #456 sensitivity option and isUnsafeCommand probe adaptation (https://github.com/NodeSecure/js-x-ray/pull/456), PR #462 multiple named main handlers in probes (https://github.com/NodeSecure/js-x-ray/pull/462), PR #467 isSerializeEnv named handler for direct process.env detection (https://github.com/NodeSecure/js-x-ray/pull/467), PR #468 isLiteral email literal collection via CollectableSet (https://github.com/NodeSecure/js-x-ray/pull/468), PR #496 mitata benchmarks (https://github.com/NodeSecure/js-x-ray/pull/496), PR #517 Arabic and Turkish i18n support (https://github.com/NodeSecure/js-x-ray/pull/517), PR #516 insecure-random probe (https://github.com/NodeSecure/js-x-ray/pull/516), PR #512 prototype pollution detection for __proto__ usage (https://github.com/NodeSecure/js-x-ray/pull/512).",
    "- scanner (5): PR #618 stats tracking for pacote.extract (https://github.com/NodeSecure/scanner/pull/618), PR #622 force option for setLocalLang (https://github.com/NodeSecure/scanner/pull/622), PR #627 Arabic and Turkish i18n support (https://github.com/NodeSecure/scanner/pull/627), PR #624 string format support for the repository field in comparePayloads (https://github.com/NodeSecure/scanner/pull/624), PR #631 CLI section active class fix (https://github.com/NodeSecure/scanner/pull/631).",
    "- cli (2): PR #659 Arabic and Turkish languages (https://github.com/NodeSecure/cli/pull/659), PR #767 early Node.js version check wrapper (https://github.com/NodeSecure/cli/pull/767).",
    "- Also welcomed as a new contributor by the ZAP project in its official blog (https://www.zaproxy.org/blog/2026-02-02-zap-updates-2025-highlights-2026-plans/).",
    "",
    "---",
    "",
    "## Technical Stack",
    "",
    "- **Languages**: TypeScript, JavaScript (ES2022+), SQL, Python, Java, C#, Dart",
    "- **Frontend**: React 19, Next.js 16 (App Router, SSR/SSG/ISR, Metadata API), Tailwind CSS v4, Redux, Framer Motion",
    "- **Backend & Data**: Node.js, Express.js, PostgreSQL (Prisma ORM), Redis, Supabase, MongoDB, MySQL, REST APIs, WebSockets",
    "- **Security & Reliability**: SAST/DAST, AST Static Analysis, SSRF Prevention, STRIDE Threat Modeling, Circuit Breaker (Opossum), Docker, CI/CD",
    "- **Portfolio Architecture**: Next.js 16, TypeScript, Velite MDX, Tailwind CSS v4, RTL Arabic support, Web3Forms contact submission",
    "",
    "---",
    "",
    "## Services Offered",
    "",
    ...serviceSections,
    "",
    "---",
    "",
    "## Case Studies",
    "",
    ...caseStudySections,
    "",
    "---",
    "",
    "## Engineering Articles",
    "",
    ...articleSections,
    "",
    "---",
    "",
    "## Mobile Application, Sila Islamic App",
    "",
    `- **URLs**: ${SITE_URL}/en/apps/sila | ${SITE_URL}/ar/apps/sila | ${SITE_URL}/tr/apps/sila`,
    `- **Version & Size**: v${SILA_VERSION} (${SILA_SIZE}, Android APK: ${SILA_DOWNLOAD_URL})`,
    `- **Stack**: ${silaAppData.en.techStack.join(", ")}`,
    `- **Summary**: ${silaAppData.en.heroDescription}`,
    "",
    "---",
    "",
    "## Mobile Application, HamedPrint",
    "",
    `- **URLs**: ${SITE_URL}/en/apps/hamedprint | ${SITE_URL}/ar/apps/hamedprint | ${SITE_URL}/tr/apps/hamedprint`,
    `- **Version**: v${HAMEDPRINT_VERSION} (Android, no public download; installed personally at each shop)`,
    `- **Stack**: ${hamedPrintAppData.en.techStack.join(", ")}`,
    `- **Summary**: ${hamedPrintAppData.en.heroDescription}`,
    `- **Pilot**: ${hamedPrintAppData.en.pilotText}`,
    "",
    "---",
    "",
    "## Client Engagement & Hiring Reference",
    "",
    "- **Typical Engagement Models**: Fixed-scope project delivery (landing pages, restaurant QR platforms, custom dashboards), backend refactoring & performance audits, or full-time engineering roles.",
    "- **Starting Prices (published)**: one-page and restaurant websites from $350 (\u20ba9,500); corporate and multilingual websites from $750 (\u20ba19,500); custom software and systems from $1,400+ (\u20ba35,000+). These starting prices are valid through 31 January 2027. The exact scope and fixed price are agreed in writing before work starts. Full pricing guide: https://www.hamedmohamed.dev/en/web-tasarim-fiyatlari",
    "- **Delivery Process & Timelines**: Every project runs in stages with live previews, and its delivery time is fixed in writing before work starts. Landing pages and websites follow content-first, staged-build, live-test steps. The two full multilingual restaurant platforms on record took about two months (Kardeşler, 11 languages, July to August 2026) and about one month (Lucky Sushi, three branches, August to September 2026), on average about 6 weeks for a platform of that size. Multi-module backends and dashboards are scoped by milestone.",
    "- **Communication & Process**: Direct technical discovery via email/WhatsApp, milestone-based builds with live staging previews, and clean code/documentation handover.",
    `- **Verification Sources**: GitHub (${GITHUB_URL}), NodeSecure OSS repositories (\`NodeSecure/js-x-ray\`, \`NodeSecure/scanner\`), live corporate deployment (https://www.gencgroupinsaat.com.tr/case-study), live restaurant deployments (https://www.cihangirevyemekler.com.tr/tr/tasarim-gelistirme, https://www.luckysushichinese.com.tr/en/tasarim-gelistirme, https://www.kardeslercihangir.com/tasarim-gelistirme), and LinkedIn (${LINKEDIN_URL}).`,
    "",
    `*Content baseline last updated: ${CONTENT_LAST_MODIFIED.home}*`,
    "",
  ].join("\n");
}
