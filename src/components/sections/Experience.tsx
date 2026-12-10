import { t } from "@/lib/translations";

export function Experience({ lang }: { lang: "en" | "ar" | "tr" }) {
  const isRTL = lang === "ar";
  const tr = t[lang].experience;

  return (
    <section id="experience" className="py-16 md:py-24 lg:py-28 px-5 sm:px-8 md:px-10 lg:px-12 border-t border-border overflow-x-clip">
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-8 md:mb-12">
          <p className="section-label mb-4">
            <span className="section-line" />
            {tr.label}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight uppercase text-foreground">
            {tr.heading}
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className={`absolute ${isRTL ? "right-1 md:right-[200px]" : "left-1 md:left-[200px]"} top-0 bottom-0 w-px bg-border`} />

          <div className="space-y-10 md:space-y-16">
            {tr.jobs.map((exp, i) => (
              <div data-gsap="reveal"
                key={i}
                className="flex flex-col md:flex-row gap-3 md:gap-0"
              >
                {/* Date column */}
                <div className={`md:w-[200px] flex-shrink-0 flex flex-wrap items-center md:items-start md:flex-col gap-x-3 gap-y-1 md:gap-1 relative ${isRTL ? "pr-6 md:pr-0 md:pl-10" : "pl-6 md:pl-0 md:pr-10"}`}>
                  {/* Dot */}
                  <div className={`absolute ${isRTL ? "right-[0.5px] md:right-[196px]" : "left-[0.5px] md:left-[196px]"} top-1.5 w-2 h-2 rounded-full border border-accent bg-background`} />
                  <span className="text-xs font-mono text-accent tracking-wider uppercase">
                    {exp.period}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {exp.type}
                  </span>
                </div>

                {/* Content */}
                <div className={`${isRTL ? "pr-6 md:pr-10" : "pl-6 md:pl-10"} flex-1`}>
                  <h3 className="text-xl font-bold tracking-tight mb-1 text-foreground">{exp.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 font-mono">
                    {exp.company} · {exp.location}
                  </p>
                  <ul className="space-y-2">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div data-gsap="reveal"
          className="mt-12 md:mt-16 pt-8 md:pt-10 border-t border-border flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-8"
        >
          <div>
            <p className="section-label mb-2">{tr.educationLabel}</p>
            <h3 className="text-xl font-bold tracking-tight text-foreground">{tr.educationDegree}</h3>
            <p className="text-sm text-muted-foreground mt-1">{tr.educationSub}</p>
          </div>
          <div className="border border-accent/30 px-6 py-3 text-sm font-mono text-accent self-start md:self-auto">
            {tr.educationBadge}
          </div>
        </div>
      </div>
    </section>
  );
}
