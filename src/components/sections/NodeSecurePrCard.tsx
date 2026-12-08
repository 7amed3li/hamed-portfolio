import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";

export interface HubCardData {
  number: number;
  repoKey: string;
  typeKeys: string[];
  typeLabels: string[];
  title: string;
  outcome: string;
  mergedLabel: string;
  githubUrl: string;
  storyHref: string;
  featured: boolean;
}

export interface HubCardLabels {
  readStory: string;
  viewOnGithub: string;
  opensInNewTab: string;
}

/**
 * One pull request card: problem-phrased title, one outcome line, and two
 * actions. The GitHub button is always present and never hidden behind the
 * story button; the story button leads to the on-site story page.
 */
export function NodeSecurePrCard({
  card,
  labels,
  large = false,
}: {
  card: HubCardData;
  labels: HubCardLabels;
  large?: boolean;
}) {
  return (
    <article className="border border-border bg-surface p-5 flex flex-col gap-3 hover:border-accent/50 transition-colors">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
        <span className="font-bold text-accent" dir="ltr">
          #{card.number}
        </span>
        <span aria-hidden="true">·</span>
        <span dir="ltr">NodeSecure/{card.repoKey}</span>
        <span aria-hidden="true">·</span>
        <span>{card.mergedLabel}</span>
        {card.typeLabels.map((label) => (
          <span
            key={label}
            className="border border-border bg-background px-2 py-0.5 text-[11px] uppercase tracking-wide"
          >
            {label}
          </span>
        ))}
      </div>
      <p className={`font-bold text-foreground leading-snug ${large ? "text-lg sm:text-xl" : "text-base"}`}>
        {card.title}
      </p>
      <p className="text-sm text-muted-foreground leading-relaxed flex-1">{card.outcome}</p>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link
          href={card.storyHref}
          className={tactileButtonClasses("primary", "px-4 py-2 text-xs inline-flex items-center gap-2")}
        >
          {labels.readStory}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <a
          href={card.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={tactileButtonClasses("accentOutline", "px-4 py-2 text-xs inline-flex items-center gap-2")}
        >
          {labels.viewOnGithub}
          <ExternalLink size={14} aria-hidden="true" />
          <span className="sr-only">{labels.opensInNewTab}</span>
        </a>
      </div>
    </article>
  );
}
