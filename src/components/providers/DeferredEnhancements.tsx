"use client";

import { useEffect } from "react";

/**
 * Small vanilla enhancements for server-rendered sections, so the home
 * page does not hydrate whole sections for two tiny behaviours:
 * - the sticky project number roller follows the card in view
 * - the contact terminal block copies its curl command on click
 * Both only do work when the visitor actually reaches or uses them.
 */
export function DeferredEnhancements() {
  useEffect(() => {
    const roller = document.querySelector<HTMLElement>("[data-project-digit-roller]");
    const cards = document.querySelectorAll<HTMLElement>("[data-project-card]");
    let observer: IntersectionObserver | undefined;

    if (roller && cards.length > 0 && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const index = Number((entry.target as HTMLElement).dataset.projectCard || 0);
              roller.style.transform = `translateY(-${index * 100}%)`;
            }
          }
        },
        { rootMargin: "-50% 0px -50% 0px" }
      );
      cards.forEach((card) => observer?.observe(card));
    }

    const onClick = (e: MouseEvent) => {
      const trackEl = (e.target as Element | null)?.closest?.("[data-track-event]") as HTMLElement | null;
      if (trackEl?.dataset.trackEvent) {
        const event = trackEl.dataset.trackEvent;
        let props: Record<string, string> = {};
        try {
          props = JSON.parse(trackEl.dataset.trackProps || "{}");
        } catch {
          props = {};
        }
        void import("@vercel/analytics")
          .then(({ track }) => track(event, props))
          .catch(() => {});
      }

      const target = (e.target as Element | null)?.closest?.("[data-copy-curl]") as HTMLElement | null;
      if (!target) return;
      navigator.clipboard
        ?.writeText(
          "curl -X POST https://api.web3forms.com/submit -H 'Content-Type: application/json' -d '{\"access_key\": \"YOUR_WEB3FORMS_ACCESS_KEY\", \"message\": \"Let\\'s build something.\"}'"
        )
        .then(() => {
          const state = target.querySelector<HTMLElement>("[data-copy-state]");
          if (!state) return;
          const original = target.dataset.copyLabel || state.textContent || "";
          state.textContent = target.dataset.copiedLabel || original;
          state.style.opacity = "1";
          window.setTimeout(() => {
            state.textContent = original;
            state.style.opacity = "";
          }, 2000);
        })
        .catch(() => {});
    };
    document.addEventListener("click", onClick);

    // Form submits reuse the same data-track pattern. Only the event
    // name, locale, page and path are sent, never field values.
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement | null;
      if (!form?.dataset?.trackEvent) return;
      let props: Record<string, string> = {};
      try {
        props = JSON.parse(form.dataset.trackProps || "{}");
      } catch {
        props = {};
      }
      void import("@vercel/analytics")
        .then(({ track }) => track(form.dataset.trackEvent as string, { ...props, path: window.location.pathname }))
        .catch(() => {});
    };
    document.addEventListener("submit", onSubmit);

    return () => {
      observer?.disconnect();
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);

  return null;
}
