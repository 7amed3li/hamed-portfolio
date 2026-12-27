"use client";

import { useEffect } from "react";

const GOOGLE_ADS_ID = "AW-18422246734";

const CONVERSION_TARGETS = {
  whatsapp: `${GOOGLE_ADS_ID}/pFIzCPeRzcAdEM7atNBE`,
  call: `${GOOGLE_ADS_ID}/LNk0CPqRzcAdEM7atNBE`,
  email: `${GOOGLE_ADS_ID}/IXS5CP2RzcAdEM7atNBE`,
} as const;

type ConversionKey = keyof typeof CONVERSION_TARGETS;

const lastFiredAt: Partial<Record<ConversionKey, number>> = {};

function fireConversion(key: ConversionKey) {
  if (typeof window === "undefined") return;
  const now = Date.now();
  if (now - (lastFiredAt[key] || 0) < 500) return;
  lastFiredAt[key] = now;

  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };

  if (typeof w.gtag === "function") {
    w.gtag("event", "conversion", {
      send_to: CONVERSION_TARGETS[key],
      value: 1.0,
      currency: "TRY",
    });
  } else if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push([
      "event",
      "conversion",
      {
        send_to: CONVERSION_TARGETS[key],
        value: 1.0,
        currency: "TRY",
      },
    ]);
  }
}

let gtagLoadStarted = false;

function loadGtag() {
  if (gtagLoadStarted || typeof window === "undefined") return;
  gtagLoadStarted = true;
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== "function") {
    w.gtag = (...args: unknown[]) => {
      w.dataLayer?.push(args);
    };
  }
  w.gtag("js", new Date());
  w.gtag("config", GOOGLE_ADS_ID);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`;
  document.head.appendChild(script);
}

export function GoogleAdsTracker() {
  useEffect(() => {
    // gtag.js is ad telemetry, not content: load it on first interaction
    // so it stays off the critical path. Conversion clicks queue into
    // dataLayer (see fireConversion) and are processed once it loads;
    // pointerdown fires before click, so the load starts in time.
    const events = ["pointerdown", "keydown", "touchstart", "scroll"] as const;
    const onFirstInteraction = () => {
      events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
      loadGtag();
    };
    events.forEach((e) => window.addEventListener(e, onFirstInteraction, { passive: true, once: true }));
    // Also load when the browser goes idle (2s cap): if the visitor's
    // first act is tapping WhatsApp, gtag.js is already present and the
    // conversion is sent instead of sitting in the dataLayer queue while
    // the page navigates away. Idle loading keeps it off the critical path.
    let idleId: number | undefined;
    let timerId: number | undefined;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(onFirstInteraction, { timeout: 2000 });
    } else {
      timerId = window.setTimeout(onFirstInteraction, 2000);
    }


    const handleClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";

      if (href.includes("wa.me/") || href.includes("api.whatsapp.com/")) {
        fireConversion("whatsapp");
      } else if (href.startsWith("tel:")) {
        fireConversion("call");
      } else if (href.startsWith("mailto:")) {
        fireConversion("email");
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
      events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, []);

  return null;
}
