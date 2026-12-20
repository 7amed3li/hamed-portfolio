"use client";

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import type { ContactFormLabels } from "@/components/sections/ContactForm";

/**
 * The interactive contact form loads when the contact section approaches
 * the viewport. Until then the server-rendered native form (children)
 * is shown and fully usable: it posts straight to Web3Forms, so the
 * form works even before, or entirely without, this JavaScript.
 * The swap only happens while the native form is still untouched, so
 * nobody loses typed text.
 */
export function LazyContactForm({
  labels,
  lang,
  children,
}: {
  labels: ContactFormLabels;
  lang: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [Form, setForm] = useState<ComponentType<{ labels: ContactFormLabels; lang: string }> | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const nativeForm = el.querySelector("form");
        const untouched =
          !nativeForm ||
          Array.from(nativeForm.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")).every(
            (field) => field.type === "hidden" || !field.value
          );
        if (!untouched || el.contains(document.activeElement)) return;
        import("@/components/sections/ContactForm").then((m) => setForm(() => m.ContactForm));
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{Form ? <Form labels={labels} lang={lang} /> : children}</div>;
}
