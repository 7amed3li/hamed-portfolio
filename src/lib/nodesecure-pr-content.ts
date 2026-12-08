import { enContent } from "./nodesecure-pr-content-en";
import { trContent } from "./nodesecure-pr-content-tr";
import { arContent } from "./nodesecure-pr-content-ar";

export interface SpokeSections {
  problem: string[];
  role: string[];
  constraints: string[];
  approach: string[];
  review: string[];
  outcome: string[];
  lesson: string[];
}

export interface SpokeContent {
  /** H1: the problem and the technology, in a sentence a human would say. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** Two to three sentences: problem, change, outcome. Written to be quoted whole. */
  tldr: string;
  /** Fact box line: what the pull request changed. */
  changed: string;
  sections: SpokeSections;
}

export interface PrCardContent {
  /** Problem-phrased card title, not the raw commit title. */
  title: string;
  /** One outcome line. */
  outcome: string;
}

export interface PrLocaleContent {
  cards: Record<number, PrCardContent>;
  spokes: Record<string, SpokeContent>;
}

export const prContent: Record<string, PrLocaleContent> = {
  en: enContent,
  tr: trContent,
  ar: arContent,
};

export function getPrLocale(lang: string): PrLocaleContent {
  return prContent[lang] || prContent.en;
}
