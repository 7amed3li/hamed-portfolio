"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative cursor ring, desktop hover devices only. Plain DOM writes
 * through a ref: the framer-motion version shipped the animation library
 * and re-rendered React state on every mousemove.
 */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.innerWidth < 768 || window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let x = -100;
    let y = -100;
    let hovering = false;

    const render = () => {
      raf = 0;
      el.style.opacity = "1";
      el.style.transform = `translate(${x - 18}px, ${y - 18}px) scale(${hovering ? 1.45 : 1})`;
      el.style.borderColor = hovering ? "rgba(201, 253, 116, 0.75)" : "rgba(201, 253, 116, 0.3)";
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(render);
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      schedule();
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      hovering = Boolean(target.closest("button, a")) || window.getComputedStyle(target).cursor === "pointer";
      schedule();
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed top-0 left-0 w-9 h-9 border border-accent/40 rounded-full pointer-events-none z-[100] hidden md:block opacity-0 transition-[border-color] duration-150"
      style={{ transform: "translate(-100px, -100px)" }}
    />
  );
}
