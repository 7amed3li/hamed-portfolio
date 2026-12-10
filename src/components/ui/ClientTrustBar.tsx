import { ArrowUpRight } from "lucide-react";

type Lang = "en" | "tr" | "ar";

interface ClientItem {
  name: string;
  liveUrl: string;
}

const CLIENTS: ClientItem[] = [
  {
    name: "Kardeşler Kebap",
    liveUrl: "https://www.kardeslercihangir.com",
  },
  {
    name: "Cihangir Ev Yemekleri",
    liveUrl: "https://www.cihangirevyemekler.com.tr",
  },
  {
    name: "Lucky Sushi & Chinese",
    liveUrl: "https://www.luckysushichinese.com.tr",
  },
  {
    name: "Genç Group",
    liveUrl: "https://www.gencgroupinsaat.com.tr",
  },
  {
    name: "Ulaş Balıkçılık",
    liveUrl: "https://ulasbalikcilik.com",
  },
  {
    name: "Healix Medical",
    liveUrl: "https://www.healixistanbul.com.tr",
  },
];

const LABEL: Record<Lang, string> = {
  tr: "İstanbul'da Canlı Müşteri Projeleri",
  ar: "مشاريع عملاء شغالة في إسطنبول",
  en: "Live Production Clients in Istanbul",
};

export function ClientTrustBar({ lang }: { lang: string }) {
  const safeLang: Lang = lang === "ar" || lang === "tr" ? lang : "en";
  const isRTL = safeLang === "ar";
  const label = LABEL[safeLang];

  return (
    <section
      aria-label={label}
      dir={isRTL ? "rtl" : "ltr"}
      className="px-5 sm:px-6 md:px-14 lg:px-24 py-6 sm:py-7 border-b border-border/60 bg-background"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row md:items-center md:justify-between gap-3.5 md:gap-8">
        <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground/70 shrink-0">
          {label}
        </p>

        <div className="flex flex-wrap items-center gap-x-7 sm:gap-x-9 gap-y-2.5">
          {CLIENTS.map((client) => (
            <a
              key={client.liveUrl}
              href={client.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground/75 hover:text-foreground transition-colors"
            >
              <span>{client.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/45 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
