"use client";

import { useEffect, useState, type ComponentType } from "react";

/**
 * Home page decorative widgets, loaded only when they can actually be
 * seen: the status clock renders only on 2xl screens, and the cursor
 * ring only after the first mouse move on a hover device. Neither
 * belongs in the initial bundle or hydration pass.
 */
export function LazyHomeWidgets({ lang }: { lang: "en" | "ar" | "tr" }) {
  const [Status, setStatus] = useState<ComponentType<{ lang: "en" | "ar" | "tr" }> | null>(null);
  const [Cursor, setCursor] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (window.matchMedia("(min-width: 1536px)").matches) {
      import("@/components/ui/StatusWidget").then((m) => setStatus(() => m.StatusWidget));
    }

    const onFirstMove = () => {
      window.removeEventListener("mousemove", onFirstMove);
      if (window.innerWidth < 768 || window.matchMedia("(hover: none)").matches) return;
      import("@/components/ui/CustomCursor").then((m) => setCursor(() => m.CustomCursor));
    };
    window.addEventListener("mousemove", onFirstMove, { passive: true, once: true });
    return () => window.removeEventListener("mousemove", onFirstMove);
  }, []);

  return (
    <>
      {Cursor ? <Cursor /> : null}
      {Status ? <Status lang={lang} /> : null}
    </>
  );
}
