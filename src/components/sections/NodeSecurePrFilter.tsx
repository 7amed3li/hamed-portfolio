"use client";

import { useState } from "react";
import { NodeSecurePrCard, type HubCardData, type HubCardLabels } from "./NodeSecurePrCard";

export interface HubFilterUi {
  filterByRepo: string;
  filterByType: string;
  all: string;
  typeLabels: Record<string, string>;
  noResults: string;
}

export interface HubGroup {
  repo: string;
  repoUrl: string;
}

/**
 * Filterable full list of the 16 pull requests, grouped by repository.
 * Filtering is client state only: it never changes the URL, so no filter
 * combination can become an indexable page.
 */
export function NodeSecurePrFilter({
  cards,
  groups,
  labels,
  ui,
}: {
  cards: HubCardData[];
  groups: HubGroup[];
  labels: HubCardLabels;
  ui: HubFilterUi;
}) {
  const [repo, setRepo] = useState<string>("all");
  const [type, setType] = useState<string>("all");

  const typeKeys = Object.keys(ui.typeLabels);
  const visible = cards.filter(
    (c) => (repo === "all" || c.repoKey === repo) && (type === "all" || c.typeKeys.includes(type))
  );

  const filterButton = (active: boolean) =>
    `px-3 py-1.5 font-mono text-xs uppercase border transition-colors ${
      active
        ? "border-accent bg-accent text-black font-bold"
        : "border-border bg-surface text-muted-foreground hover:text-foreground hover:border-accent/50"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-3 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs uppercase text-muted-foreground me-1">{ui.filterByRepo}</span>
          <button type="button" onClick={() => setRepo("all")} className={filterButton(repo === "all")} aria-pressed={repo === "all"}>
            {ui.all}
          </button>
          {groups.map((g) => (
            <button
              key={g.repo}
              type="button"
              onClick={() => setRepo(g.repo)}
              className={filterButton(repo === g.repo)}
              aria-pressed={repo === g.repo}
              dir="ltr"
            >
              {g.repo}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs uppercase text-muted-foreground me-1">{ui.filterByType}</span>
          <button type="button" onClick={() => setType("all")} className={filterButton(type === "all")} aria-pressed={type === "all"}>
            {ui.all}
          </button>
          {typeKeys.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setType(key)}
              className={filterButton(type === key)}
              aria-pressed={type === key}
            >
              {ui.typeLabels[key]}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 && <p className="text-sm text-muted-foreground">{ui.noResults}</p>}

      <div className="space-y-10">
        {groups.map((group) => {
          const groupCards = visible.filter((c) => c.repoKey === group.repo);
          if (groupCards.length === 0) return null;
          return (
            <div key={group.repo}>
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-4">
                <a
                  href={group.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                  dir="ltr"
                >
                  NodeSecure/{group.repo}
                </a>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {groupCards.map((card) => (
                  <NodeSecurePrCard key={card.number} card={card} labels={labels} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
