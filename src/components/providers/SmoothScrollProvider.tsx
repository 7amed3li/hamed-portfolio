"use client";

import { useEffect } from "react";

/**
 * Lenis smooth scrolling, desktop only, loaded on first wheel / pointer /
 * key interaction. Lenis + GSAP are pure enhancement: importing them
 * statically put both libraries in the home page's initial bundle and on
 * the main thread during load, which was a measured TBT driver.
 */
export default function SmoothScrollProvider() {
  useEffect(() => {
    if (window.innerWidth < 768) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let destroyed = false;
    let cleanup: (() => void) | undefined;
    const events = ["wheel", "pointerdown", "keydown"] as const;

    const start = async () => {
      events.forEach((e) => window.removeEventListener(e, start));
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (destroyed) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });

      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };

    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    return () => {
      destroyed = true;
      events.forEach((e) => window.removeEventListener(e, start));
      cleanup?.();
    };
  }, []);

  return null;
}
