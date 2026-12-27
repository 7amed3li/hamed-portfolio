import { ArrowUpRight, Package } from "lucide-react";

type Lang = "en" | "tr" | "ar";

const COPY: Record<
  Lang,
  { label: string; heading: string; body: string; npm: string; github: string }
> = {
  en: {
    label: "Open source, published",
    heading: "autonodus 2.0.1 on npm",
    body: "My Node.js resilience middleware, published on npm as version 2.0.1. It was born from the load problem that hit the university QR attendance system I built.",
    npm: "npm package",
    github: "GitHub repo",
  },
  tr: {
    label: "Açık kaynak, yayında",
    heading: "autonodus 2.0.1 npm'de",
    body: "Node.js dayanıklılık ara katmanım npm'de 2.0.1 sürümüyle yayında. Üniversitede kurduğum QR yoklama sistemini vuran yük sorunundan doğdu.",
    npm: "npm paketi",
    github: "GitHub deposu",
  },
  ar: {
    label: "مفتوح المصدر، منشور",
    heading: "autonodus 2.0.1 على npm",
    body: "حزمة Node.js للمرونة تحت الضغط، منشورة على npm بالإصدار 2.0.1. وُلدت من مشكلة الحمل التي ضربت نظام حضور الجامعة بالـ QR الذي بنيته.",
    npm: "حزمة npm",
    github: "مستودع GitHub",
  },
};

export function AutonodusCard({ lang }: { lang: string }) {
  const safeLang: Lang = lang === "ar" || lang === "tr" ? lang : "en";
  const copy = COPY[safeLang];
  return (
    <div
      dir={safeLang === "ar" ? "rtl" : "ltr"}
      className="border border-border bg-surface/70 p-6 sm:p-8"
    >
      <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
        <Package className="w-3.5 h-3.5 shrink-0" />
        {copy.label}
      </p>
      <h2 className={`text-xl sm:text-2xl font-semibold mb-3 ${safeLang === "ar" ? "text-right" : ""}`} dir="ltr">
        {copy.heading}
      </h2>
      <p className="text-muted-foreground leading-relaxed mb-5 max-w-2xl">{copy.body}</p>
      <div className="flex flex-wrap gap-x-7 gap-y-2.5">
        <a
          href="https://www.npmjs.com/package/autonodus"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-accent transition-colors"
        >
          <span>{copy.npm}</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </a>
        <a
          href="https://github.com/7amed3li/autonodus"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-accent transition-colors"
        >
          <span>{copy.github}</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </div>
  );
}
