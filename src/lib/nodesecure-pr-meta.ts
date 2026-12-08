// Language-neutral metadata for the 16 merged NodeSecure pull requests.
// Every fact here comes from the documented PR study (PR body, linked issue,
// review record and final merged diff of each PR). Nothing is estimated.

export type PrType = "feature" | "fix" | "i18n" | "tooling";

export interface PrMeta {
  number: number;
  repo: "js-x-ray" | "scanner" | "cli";
  githubUrl: string;
  /** ISO merge date from the GitHub record, as documented in the study. */
  mergedISO: string;
  /** Linked issue in the same repository, where the study documents one. */
  issue?: { number: number; url: string };
  commits?: number;
  reviewComments?: number;
  types: PrType[];
  tech: string[];
  /** Slug of the story page that covers this PR. */
  spoke: string;
  featured?: boolean;
}

export const prMeta: PrMeta[] = [
  {
    number: 452,
    repo: "js-x-ray",
    githubUrl: "https://github.com/NodeSecure/js-x-ray/pull/452",
    mergedISO: "2026-01-12",
    issue: { number: 449, url: "https://github.com/NodeSecure/js-x-ray/issues/449" },
    types: ["feature"],
    tech: ["TypeScript", "ipaddr.js", "AST probes"],
    spoke: "pr-452",
    featured: true,
  },
  {
    number: 456,
    repo: "js-x-ray",
    githubUrl: "https://github.com/NodeSecure/js-x-ray/pull/456",
    mergedISO: "2026-01-15",
    issue: { number: 367, url: "https://github.com/NodeSecure/js-x-ray/issues/367" },
    commits: 6,
    types: ["feature"],
    tech: ["TypeScript", "AstAnalyser", "child_process detection"],
    spoke: "pr-456",
    featured: true,
  },
  {
    number: 462,
    repo: "js-x-ray",
    githubUrl: "https://github.com/NodeSecure/js-x-ray/pull/462",
    mergedISO: "2026-01-20",
    issue: { number: 460, url: "https://github.com/NodeSecure/js-x-ray/issues/460" },
    commits: 10,
    reviewComments: 13,
    types: ["feature"],
    tech: ["TypeScript", "ProbeRunner", "API design"],
    spoke: "pr-462",
  },
  {
    number: 467,
    repo: "js-x-ray",
    githubUrl: "https://github.com/NodeSecure/js-x-ray/pull/467",
    mergedISO: "2026-01-21",
    issue: { number: 367, url: "https://github.com/NodeSecure/js-x-ray/issues/367" },
    commits: 1,
    types: ["feature"],
    tech: ["TypeScript", "named handlers", "process.env detection"],
    spoke: "pr-467",
  },
  {
    number: 468,
    repo: "js-x-ray",
    githubUrl: "https://github.com/NodeSecure/js-x-ray/pull/468",
    mergedISO: "2026-01-21",
    issue: { number: 455, url: "https://github.com/NodeSecure/js-x-ray/issues/455" },
    commits: 5,
    types: ["feature"],
    tech: ["TypeScript", "CollectableSet", "RegExp"],
    spoke: "pr-468",
  },
  {
    number: 496,
    repo: "js-x-ray",
    githubUrl: "https://github.com/NodeSecure/js-x-ray/pull/496",
    mergedISO: "2026-01-29",
    issue: { number: 490, url: "https://github.com/NodeSecure/js-x-ray/issues/490" },
    commits: 9,
    reviewComments: 15,
    types: ["tooling"],
    tech: ["TypeScript", "mitata", "benchmarking"],
    spoke: "pr-496",
    featured: true,
  },
  {
    number: 517,
    repo: "js-x-ray",
    githubUrl: "https://github.com/NodeSecure/js-x-ray/pull/517",
    mergedISO: "2026-02-05",
    issue: { number: 510, url: "https://github.com/NodeSecure/js-x-ray/issues/510" },
    commits: 2,
    types: ["i18n"],
    tech: ["i18n", "Arabic", "Turkish"],
    spoke: "pr-languages",
  },
  {
    number: 516,
    repo: "js-x-ray",
    githubUrl: "https://github.com/NodeSecure/js-x-ray/pull/516",
    mergedISO: "2026-02-05",
    issue: { number: 506, url: "https://github.com/NodeSecure/js-x-ray/issues/506" },
    commits: 1,
    types: ["feature"],
    tech: ["TypeScript", "VariableTracer", "Math.random"],
    spoke: "pr-516",
  },
  {
    number: 512,
    repo: "js-x-ray",
    githubUrl: "https://github.com/NodeSecure/js-x-ray/pull/512",
    mergedISO: "2026-02-07",
    issue: { number: 487, url: "https://github.com/NodeSecure/js-x-ray/issues/487" },
    commits: 9,
    types: ["feature"],
    tech: ["TypeScript", "prototype pollution", "AST probes"],
    spoke: "pr-512",
    featured: true,
  },
  {
    number: 618,
    repo: "scanner",
    githubUrl: "https://github.com/NodeSecure/scanner/pull/618",
    mergedISO: "2026-01-31",
    issue: { number: 615, url: "https://github.com/NodeSecure/scanner/issues/615" },
    commits: 8,
    reviewComments: 8,
    types: ["feature"],
    tech: ["TypeScript", "pacote", "dependency injection"],
    spoke: "pr-618",
    featured: true,
  },
  {
    number: 622,
    repo: "scanner",
    githubUrl: "https://github.com/NodeSecure/scanner/pull/622",
    mergedISO: "2026-01-31",
    issue: { number: 620, url: "https://github.com/NodeSecure/scanner/issues/620" },
    commits: 1,
    types: ["i18n"],
    tech: ["TypeScript", "@nodesecure/i18n", "API design"],
    spoke: "pr-languages",
  },
  {
    number: 627,
    repo: "scanner",
    githubUrl: "https://github.com/NodeSecure/scanner/pull/627",
    mergedISO: "2026-02-01",
    issue: { number: 626, url: "https://github.com/NodeSecure/scanner/issues/626" },
    commits: 2,
    types: ["i18n"],
    tech: ["i18n", "Arabic", "Turkish"],
    spoke: "pr-languages",
  },
  {
    number: 624,
    repo: "scanner",
    githubUrl: "https://github.com/NodeSecure/scanner/pull/624",
    mergedISO: "2026-02-01",
    issue: { number: 623, url: "https://github.com/NodeSecure/scanner/issues/623" },
    commits: 1,
    types: ["fix"],
    tech: ["TypeScript", "type narrowing", "package.json"],
    spoke: "pr-624",
  },
  {
    number: 631,
    repo: "scanner",
    githubUrl: "https://github.com/NodeSecure/scanner/pull/631",
    mergedISO: "2026-02-03",
    issue: { number: 621, url: "https://github.com/NodeSecure/scanner/issues/621" },
    commits: 3,
    types: ["fix", "i18n"],
    tech: ["HTML", "@nodesecure/i18n", "changesets"],
    spoke: "pr-languages",
  },
  {
    number: 659,
    repo: "cli",
    githubUrl: "https://github.com/NodeSecure/cli/pull/659",
    mergedISO: "2026-02-03",
    issue: { number: 658, url: "https://github.com/NodeSecure/cli/issues/658" },
    commits: 3,
    types: ["i18n"],
    tech: ["i18n", "Arabic", "Turkish"],
    spoke: "pr-languages",
  },
  {
    number: 767,
    repo: "cli",
    githubUrl: "https://github.com/NodeSecure/cli/pull/767",
    mergedISO: "2026-06-16",
    issue: { number: 763, url: "https://github.com/NodeSecure/cli/issues/763" },
    commits: 3,
    types: ["fix"],
    tech: ["Node.js", "ESM", "semver"],
    spoke: "pr-767",
    featured: true,
  },
];

export const prMetaByNumber = new Map<number, PrMeta>(prMeta.map((m) => [m.number, m]));

/** Display order on the hub: repository groups, study order inside each group. */
export const repoOrder: Array<PrMeta["repo"]> = ["js-x-ray", "scanner", "cli"];

export const repoUrls: Record<PrMeta["repo"], string> = {
  "js-x-ray": "https://github.com/NodeSecure/js-x-ray",
  scanner: "https://github.com/NodeSecure/scanner",
  cli: "https://github.com/NodeSecure/cli",
};

export interface SpokeDef {
  slug: string;
  /** PR numbers this story covers, in reading order. */
  numbers: number[];
  repo: PrMeta["repo"];
  flagship: boolean;
}

/** Story pages, in hub reading order. The five i18n PRs share one combined
 *  story (pr-languages): their individual records are thin, but the study
 *  documents one connected thread across the three repositories. */
export const spokeDefs: SpokeDef[] = [
  { slug: "pr-452", numbers: [452], repo: "js-x-ray", flagship: true },
  { slug: "pr-456", numbers: [456], repo: "js-x-ray", flagship: true },
  { slug: "pr-462", numbers: [462], repo: "js-x-ray", flagship: true },
  { slug: "pr-467", numbers: [467], repo: "js-x-ray", flagship: false },
  { slug: "pr-468", numbers: [468], repo: "js-x-ray", flagship: false },
  { slug: "pr-496", numbers: [496], repo: "js-x-ray", flagship: true },
  { slug: "pr-516", numbers: [516], repo: "js-x-ray", flagship: false },
  { slug: "pr-512", numbers: [512], repo: "js-x-ray", flagship: true },
  { slug: "pr-618", numbers: [618], repo: "scanner", flagship: true },
  { slug: "pr-624", numbers: [624], repo: "scanner", flagship: false },
  { slug: "pr-languages", numbers: [517, 627, 659, 622, 631], repo: "scanner", flagship: false },
  { slug: "pr-767", numbers: [767], repo: "cli", flagship: true },
];

export const spokeBySlug = new Map<string, SpokeDef>(spokeDefs.map((s) => [s.slug, s]));

export function siblingsOf(slug: string): SpokeDef[] {
  const def = spokeBySlug.get(slug);
  if (!def) return [];
  const idx = spokeDefs.indexOf(def);
  const ordered: SpokeDef[] = [];
  // Previous and next in reading order first.
  if (idx > 0) ordered.push(spokeDefs[idx - 1]);
  if (idx < spokeDefs.length - 1) ordered.push(spokeDefs[idx + 1]);
  // Then same-repository stories until we hold three links.
  for (const s of spokeDefs) {
    if (ordered.length >= 3) break;
    if (s.slug !== slug && s.repo === def.repo && !ordered.includes(s)) ordered.push(s);
  }
  // Then any remaining stories until three.
  for (const s of spokeDefs) {
    if (ordered.length >= 3) break;
    if (s.slug !== slug && !ordered.includes(s)) ordered.push(s);
  }
  return ordered;
}

export const HUB_SLUG = "nodesecure-open-source";
export const STORIES_LAST_MODIFIED = "2026-12-09";
