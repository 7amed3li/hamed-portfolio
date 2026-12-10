"use client";

import { Eye, FileText, MessageCircle, Rocket } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { t } from "@/lib/translations";

const STEP_ICONS = [MessageCircle, FileText, Eye, Rocket];

export function HowIWork() {
  const { lang } = useLang();
  const ui = t[lang].howIWork;

  return (
    <section
      id="how-i-work"
      className="py-16 md:py-24 lg:py-28 px-5 sm:px-8 md:px-10 lg:px-12 border-t border-border overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-8 md:mb-12">
          <div className="mb-4">
            <span className="section-label">{ui.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-4">
            {ui.heading}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
            {ui.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ui.steps.map((step, i) => {
            const Icon = STEP_ICONS[i] || MessageCircle;
            return (
              <div
                key={i}
                className="group p-6 border border-border bg-surface hover:border-accent/50 transition-all duration-300 rounded-[6px]"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl font-bold tracking-tight text-foreground/20 tabular-nums">
                    0{i + 1}
                  </span>
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.text}
                </p>
              </div>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mt-8">
          {ui.note}
        </p>
      </div>
    </section>
  );
}
