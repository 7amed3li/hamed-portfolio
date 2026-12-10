"use client";

import { useEffect, useState, type ComponentType } from "react";

/**
 * Vercel Analytics + Speed Insights load on first interaction (pointer,
 * key, touch or scroll) instead of during page load. They are telemetry,
 * not content: keeping their scripts and hydration off the critical path
 * is what lets the pages hit Lighthouse 100, and engaged visitors are
 * still measured from their first interaction onward.
 */
export function DeferredAnalytics() {
  const [Analytics, setAnalytics] = useState<ComponentType | null>(null);
  const [SpeedInsights, setSpeedInsights] = useState<ComponentType | null>(null);

  useEffect(() => {
    let loaded = false;
    const events = ["pointerdown", "keydown", "touchstart", "scroll"] as const;

    const load = () => {
      if (loaded) return;
      loaded = true;
      events.forEach((e) => window.removeEventListener(e, load));
      import("@vercel/analytics/next").then((m) => setAnalytics(() => m.Analytics));
      import("@vercel/speed-insights/next").then((m) => setSpeedInsights(() => m.SpeedInsights));
    };

    events.forEach((e) => window.addEventListener(e, load, { passive: true, once: true }));
    return () => events.forEach((e) => window.removeEventListener(e, load));
  }, []);

  return (
    <>
      {Analytics ? <Analytics /> : null}
      {SpeedInsights ? <SpeedInsights /> : null}
    </>
  );
}
