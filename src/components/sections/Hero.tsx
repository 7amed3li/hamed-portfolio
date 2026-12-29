import { ArrowDownRight, Briefcase, Download, ExternalLink, MapPin, MessageCircle, Send } from "lucide-react";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";
import { t } from "@/lib/translations";
import { cvPathForLang } from "@/lib/cv";

export function Hero({ lang }: { lang: "en" | "ar" | "tr" }) {
  const tr = t[lang].hero;


  return (
    <section
      className="flex flex-col justify-center px-5 sm:px-6 md:px-10 lg:px-12 pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 relative overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Dual-Audience Positioning Line (Recruiters + B2B Clients) */}
        <div className="hero-copy inline-flex items-center gap-2.5 ps-3 py-0.5 mb-5 sm:mb-6 border-s-2 border-accent text-[11px] sm:text-xs font-mono text-muted-foreground max-w-full">
          <span className="leading-snug">
            {lang === "ar" ? (
              <>
                مهندس برمجيات{" "}
                <bdi dir="ltr" className="text-foreground/90">
                  Full-Stack (Next.js · Node.js · PostgreSQL)
                </bdi>
                . أبني مواقع وأنظمة للشركات والمطاعم والعيادات في إسطنبول.
              </>
            ) : lang === "tr" ? (
              "Full-Stack Mühendis (Next.js · Node.js · PostgreSQL · Güvenlik). İstanbul'da şirketler, restoranlar ve klinikler için web siteleri ve sistemler kuruyorum."
            ) : (
              "Full-Stack Engineer (Next.js · Node.js · PostgreSQL · Security). I build websites and systems for companies, restaurants and clinics in Istanbul."
            )}
          </span>
        </div>

        {lang === "ar" ? (
          <h1
            className="font-bold leading-[1.12] mb-4 sm:mb-5 text-foreground"
            style={{ fontSize: "clamp(2.5rem, min(7.8vw, 10vh), 6rem)" }}
          >
            <span className="block overflow-hidden py-0.5">
              <span className="hero-title-line block">حامد</span>
            </span>
            <span className="block overflow-hidden py-0.5">
              <span className="hero-title-line block">محمد</span>
            </span>
          </h1>
        ) : (
          <h1
            className="font-bold leading-[0.9] tracking-[-0.03em] uppercase mb-4 sm:mb-5 text-foreground"
            style={{ fontSize: "clamp(2.5rem, min(8.2vw, 10.5vh), 6.75rem)" }}
          >
            <span className="block overflow-hidden pb-1">
              <span className="hero-title-line block">
                Hamed
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-title-line block">
                <span>Mohamed</span>
                <span className="text-foreground">.</span>
              </span>
            </span>
          </h1>
        )}

        {/* Tagline */}
        <p className="hero-copy text-base sm:text-lg md:text-xl font-light max-w-xl mb-3 sm:mb-4 text-muted-foreground relative z-20">
          {tr.tagline}{" "}
          <span className="text-foreground font-medium">{tr.taglineSub}</span>
        </p>

        <div className="hero-copy mb-5 sm:mb-7 max-w-2xl border border-border bg-surface/70 px-4 py-3.5 text-sm leading-relaxed text-muted-foreground relative z-20">
          {lang === "ar" ? (
            <>مواقع تبدأ من <strong className="text-foreground">350 دولاراً (9,500 ليرة)</strong>، وموقع شركات متعدد الصفحات واللغات من <strong className="text-foreground">750 دولاراً (19,500 ليرة)</strong>. النطاق والسعر الثابت يصلك كتابة قبل بدء العمل. لا تضاف ضريبة قيمة مضافة إلى الأسعار المعروضة. هذه الأسعار الابتدائية سارية حتى 31 يناير 2027.</>
          ) : lang === "tr" ? (
            <>Web siteleri <strong className="text-foreground">₺9.500'den</strong>, çok sayfalı ve çok dilli kurumsal siteler <strong className="text-foreground">₺19.500'den</strong> başlar. Kapsam ve sabit fiyat işe başlamadan yazılı verilir; fiyatlara KDV eklenmez. Bu başlangıç fiyatları 31 Ocak 2027'ye kadar geçerlidir.</>
          ) : (
            <>Websites from <strong className="text-foreground">$350 (₺9,500)</strong>; multi-page, multilingual company sites from <strong className="text-foreground">$750 (₺19,500)</strong>. Written scope and fixed price before work starts. No VAT is added to quoted prices. These starting prices are valid through 31 January 2027.</>
          )}
        </div>

        {/* Client-focused description: visible to users and AI crawlers */}
        {lang === "en" && (
          <p className="hero-copy text-xs sm:text-sm max-w-2xl mb-5 sm:mb-7 text-muted-foreground leading-relaxed relative z-20">
            Hamed Mohamed helps clients build <strong className="text-muted-foreground">websites</strong>, <strong className="text-muted-foreground">landing pages</strong>, <strong className="text-muted-foreground">dashboards</strong>, <strong className="text-muted-foreground">backend APIs</strong>, <strong className="text-muted-foreground">QR attendance systems</strong>, and secure full-stack web applications using React, Next.js, Node.js, and PostgreSQL.
          </p>
        )}
        {lang === "ar" && (
          <p className="hero-copy text-xs sm:text-sm max-w-2xl mb-5 sm:mb-7 text-muted-foreground leading-relaxed relative z-20">
            حامد محمد يبني للعملاء <strong className="text-muted-foreground">المواقع الإلكترونية</strong> و<strong className="text-muted-foreground">صفحات الهبوط</strong> و<strong className="text-muted-foreground">لوحات التحكم</strong> و<strong className="text-muted-foreground">واجهات برمجة التطبيقات</strong> وأنظمة <strong className="text-muted-foreground">الحضور بـ QR</strong> وتطبيقات ويب كاملة وآمنة.
          </p>
        )}
        {lang === "tr" && (
          <p className="hero-copy text-xs sm:text-sm max-w-2xl mb-5 sm:mb-7 text-muted-foreground leading-relaxed relative z-20">
            Hamed Mohamed, şirketler, klinikler ve restoranlar için <strong className="text-muted-foreground">kurumsal web siteleri</strong>, <strong className="text-muted-foreground">açılış sayfaları</strong>, <strong className="text-muted-foreground">QR yoklama sistemleri</strong>, <strong className="text-muted-foreground">yönetim panelleri</strong> ve güvenli full-stack web uygulamaları geliştirir.
          </p>
        )}

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:flex lg:flex-wrap lg:gap-3.5 mb-7 sm:mb-10 relative z-20 max-w-2xl lg:max-w-none">
          <div className="hero-cta-item w-full lg:w-auto">
            <div className="w-full lg:w-auto">
              <a
                href={`https://wa.me/905060453906?text=${encodeURIComponent(lang === "ar" ? "مرحباً حامد، مهتم بباقة البداية (تبدأ من 350 دولاراً) وأود معرفة التفاصيل وعرض السعر لموقع عملي." : lang === "tr" ? "Merhaba Hamed Bey, Başlangıç Paketi (₺9.500'den başlayan) hakkında bilgi ve fiyat teklifi almak istiyorum." : "Hi Hamed, I'm interested in the Starter Package (starting at $350). I'd like details and a quote for my business website.")}`}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="whatsapp"
                className={tactileButtonClasses(
                  "primary",
                  "w-full lg:w-auto flex items-center justify-center text-center gap-1.5 sm:gap-2 px-3 py-3.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm tracking-wider sm:tracking-widest leading-tight min-h-[46px] whitespace-nowrap"
                )}
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === "ar" ? "راسلني واتساب" : lang === "tr" ? "WhatsApp'tan Yaz" : "Message on WhatsApp"}</span>
              </a>
            </div>
          </div>
          <div className="hero-cta-item w-full lg:w-auto">
            <div className="w-full lg:w-auto">
              <a
                href="#projects"
                className={tactileButtonClasses(
                  "outline",
                  "w-full lg:w-auto flex items-center justify-center text-center gap-1.5 sm:gap-2 px-3 py-3.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm tracking-wider sm:tracking-widest leading-tight min-h-[46px] whitespace-nowrap"
                )}
              >
                <ArrowDownRight className="w-3.5 h-3.5 shrink-0 rtl:rotate-90" />
                <span>{tr.cta_work}</span>
              </a>
            </div>
          </div>
          <div className="hero-cta-item w-full lg:w-auto">
            <div className="w-full lg:w-auto">
              <a
                href={`/${lang}/hire`}
                className={tactileButtonClasses(
                  "accentOutline",
                  "w-full lg:w-auto flex items-center justify-center text-center gap-1.5 sm:gap-2 px-3 py-3.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm tracking-wider sm:tracking-widest leading-tight min-h-[46px] whitespace-nowrap"
                )}
              >
                <Briefcase className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === "ar" ? "وظّفني" : lang === "tr" ? "İşe Al" : "Hire Me"}</span>
              </a>
            </div>
          </div>
          <div className="hero-cta-item w-full lg:w-auto">
            <div className="w-full lg:w-auto">
              <a
                href="#contact"
                className={tactileButtonClasses(
                  "outline",
                  "w-full lg:w-auto flex items-center justify-center text-center gap-1.5 sm:gap-2 px-3 py-3.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm tracking-wider sm:tracking-widest leading-tight min-h-[46px] whitespace-nowrap"
                )}
              >
                <Send className="w-3.5 h-3.5 shrink-0" />
                <span>{tr.cta_contact}</span>
              </a>
            </div>
          </div>
          <div className="hero-cta-item w-full lg:w-auto">
            <div className="w-full lg:w-auto">
              <a
                href={cvPathForLang(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className={tactileButtonClasses(
                  "subtle",
                  "w-full lg:w-auto flex items-center justify-center text-center gap-1.5 sm:gap-2 px-3 py-3.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm tracking-wider sm:tracking-widest leading-tight min-h-[46px] whitespace-nowrap"
                )}
              >
                <span>{tr.cta_resume}</span>
                <Download className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* One-Click Recruiter & Client Verification Links */}
        <div className="hero-copy flex flex-wrap items-center gap-x-5 gap-y-2 mb-6 sm:mb-8 text-xs font-mono text-muted-foreground relative z-20">
          <a
            href="https://github.com/7amed3li"
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
          >
            <span>GitHub (@7amed3li)</span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
          <a
            href="https://www.linkedin.com/in/h-amedmohamed/"
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
          >
            <span>LinkedIn</span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
          <a
            href="https://dev.to/7amed3li"
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
          >
            <span>DEV (@7amed3li)</span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
          <a
            href="https://medium.com/@hly804541"
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
          >
            <span>Medium</span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
          <a
            href="https://hamed-mohamed.hashnode.dev"
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
          >
            <span>Hashnode</span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="w-3 h-3 text-secondary shrink-0" />
            <span>
              {lang === "ar"
                ? "إسطنبول · عن بُعد (عالمي)"
                : lang === "tr"
                ? "İstanbul · Uzaktan (Global)"
                : "Istanbul · Remote Worldwide"}
            </span>
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 pt-6 sm:pt-8 border-t border-border">
          {tr.stats.map((s) => (
            <div key={s.label} className="hero-stat-item">
              <div className="text-3xl md:text-4xl font-bold tracking-tight mb-1 accent-text tabular-nums">
                <span data-counter={s.to} data-suffix={s.suffix}>{lang === "tr" && s.suffix === "%" ? `%${s.to.toLocaleString("tr-TR")}` : `${s.to.toLocaleString(lang === "tr" ? "tr-TR" : "en-US")}${s.suffix}`}</span>
              </div>
              <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
