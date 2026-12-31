"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Download, MessageCircle } from "lucide-react";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";
import { cvPathForLang } from "@/lib/cv";

export interface NavLabels {
  about: string;
  services: string;
  projects: string;
  blog: string;
  contact: string;
  resume: string;
}

export function Nav({ lang, labels }: { lang: "en" | "ar" | "tr" | "pt" | "id"; labels: NavLabels }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isRTL = lang === "ar";
  const pathname = usePathname();
  const tr = labels;

  // pt/id exist only for the HamedPrint app page; their chrome labels are
  // localized, but site pages they link to exist in en/tr/ar, so links go
  // to the English editions instead of dead /pt or /id routes.
  const linkLang = lang === "pt" || lang === "id" ? "en" : lang;

  // Language switcher (cycle 280): offer every other main language in one
  // tap. The old one-step cycle (en to tr to ar to en) forced an Arabic
  // visitor who landed on English through Turkish first.
  const langOptions = (["en", "tr", "ar"] as const)
    .filter((l) => l !== lang)
    .map((l) => {
      let path = `/${l}`;
      if (pathname) {
        const segments = pathname.split("/");
        if (segments.length >= 2 && ["en", "ar", "tr", "pt", "id"].includes(segments[1])) {
          segments[1] = l;
          path = segments.join("/");
        }
      }
      const label = l === "ar" ? "عربي" : l === "tr" ? "TR" : "EN";
      const aria = l === "ar" ? "العربية" : l === "tr" ? "Türkçe" : "English";
      return { lang: l, path, label, aria };
    });

  const hireLabel = lang === "ar" ? "وظّفني" : lang === "tr" ? "İşe Al" : lang === "pt" ? "Contrate-me" : lang === "id" ? "Rekrut Saya" : "Hire Me";

  // Ad landing pages (/hire, /services/*) get a WhatsApp CTA in the header
  // instead of the CV download: ad visitors are buyers, not recruiters.
  const isAdLandingPage = pathname
    ? pathname.includes(`/${lang}/hire`) || pathname.includes(`/${lang}/services/`)
    : false;
  const whatsappLabel =
    lang === "ar" ? "تواصل عبر واتساب" : lang === "tr" ? "WhatsApp'tan Yaz" : lang === "pt" ? "Falar no WhatsApp" : lang === "id" ? "Chat WhatsApp" : "Chat on WhatsApp";
  // Cycle 308: name the page intent in the header prefill on hire and the
  // two medical service pages, reusing their published service titles.
  const namedMessage =
    pathname && pathname.includes(`/${lang}/hire`)
      ? lang === "ar"
        ? "مرحباً حامد، أود مناقشة مشروع موقع أو نظام معك."
        : lang === "tr"
          ? "Merhaba Hamed, bir web sitesi veya sistem projesi hakkında görüşmek istiyorum."
          : "Hi Hamed, I'd like to discuss a website or system project with you."
      : pathname && pathname.includes("/services/medical-tourism-website-development")
        ? lang === "ar"
          ? "مرحباً حامد، أود الاستفسار عن \"تطوير مواقع السياحة العلاجية\"."
          : lang === "tr"
            ? "Merhaba Hamed, \"Medikal Turizm Web Sitesi Geliştirme\" hizmeti hakkında bilgi almak istiyorum."
            : "Hi Hamed, I'd like to ask about \"Medical Tourism Website Development\"."
        : pathname && pathname.includes("/services/clinic-whatsapp-assistant")
          ? lang === "ar"
            ? "مرحباً حامد، أود الاستفسار عن \"مكتب إيرادات واتساب للعيادات\"."
            : lang === "tr"
              ? "Merhaba Hamed, \"Klinikler için WhatsApp Gelir Masası\" hizmeti hakkında bilgi almak istiyorum."
              : "Hi Hamed, I'd like to ask about \"Clinic WhatsApp Revenue Desk\"."
          : null;
  const whatsappMessage =
    namedMessage ??
    (lang === "ar"
      ? "مرحباً حامد، أود مناقشة تفاصيل مشروعي."
      : lang === "tr"
        ? "Merhaba Hamed, projem hakkında görüşmek istiyorum."
        : lang === "pt"
          ? "Oi Hamed, quero falar sobre o meu projeto."
          : lang === "id"
            ? "Halo Hamed, saya ingin membahas proyek saya."
            : "Hi Hamed, I'd like to discuss my project.");
  const whatsappHref = `https://wa.me/905060453906?text=${encodeURIComponent(whatsappMessage)}`;

  const links = [
    { label: tr.about, href: `/${linkLang}#about` },
    { label: tr.services, href: `/${linkLang}#services` },
    { label: tr.projects, href: `/${linkLang}#projects` },
    { label: hireLabel, href: `/${linkLang}/hire` },
    { label: tr.blog, href: `/${linkLang}/blog` },
    { label: tr.contact, href: `/${linkLang}#contact` },
  ];

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      setTimeout(() => closeBtnRef.current?.focus(), 50);
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <>
      <header
        className="nav-header fixed top-0 left-0 w-full z-50 px-4 sm:px-6 lg:px-12 h-16 sm:h-20 flex items-center justify-between transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "rgb(9, 11, 16)" : "rgba(9, 11, 16, 0.85)",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid rgba(35, 43, 61, 0.5)",
        }}
      >
        <Link prefetch={false}
          href={`/${lang}`}
          className="block rounded-md overflow-hidden"
          aria-label={lang === "ar" ? "حامد محمد - الرئيسية" : lang === "tr" ? "Hamed Mohamed - Ana Sayfa" : lang === "pt" ? "Hamed Mohamed - Início" : lang === "id" ? "Hamed Mohamed - Beranda" : "Hamed Mohamed - Home"}
        >
          <div>
            <Image
              src="/logo.png"
              alt="Hamed Mohamed Logo"
              width={44}
              height={44}
              sizes="44px"
              className="object-contain invert mix-blend-lighten contrast-125 opacity-95 hover:opacity-100 transition-opacity"
              priority
            />
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
              <Link prefetch={false}
                key={l.href}
                href={l.href}
                className="relative px-3.5 lg:px-4 py-2 text-xs font-mono uppercase tracking-widest whitespace-nowrap transition-colors text-muted-foreground hover:text-black hover:bg-accent rounded-sm"
              >
                <span className="relative z-10">{l.label}</span>
              </Link>
          ))}
        </div>

        {/* Right side: Resume + Lang Toggle */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Resume CTA (WhatsApp on ad landing pages) */}
          {isAdLandingPage ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-widest border border-border text-muted-foreground hover:border-accent hover:text-accent transition-all duration-200 group"
            >
              {whatsappLabel}
              <MessageCircle className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-all" />
            </a>
          ) : (
            <a
              href={cvPathForLang(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-widest border border-border text-muted-foreground hover:border-accent hover:text-accent transition-all duration-200 group"
            >
              {tr.resume}
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-40 group-hover:opacity-100 group-hover:translate-y-0.5 transition-all">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </a>
          )}

          {/* Language switcher: both other languages, one tap each */}
          <div className="flex items-center border border-border" role="group" aria-label={lang === "ar" ? "تبديل اللغة" : lang === "tr" ? "Dili değiştir" : lang === "pt" ? "Trocar idioma" : lang === "id" ? "Ganti bahasa" : "Switch language"}>
            {langOptions.map((o) => (
              <Link prefetch={false}
                key={o.lang}
                href={o.path}
                hrefLang={o.lang}
                aria-label={o.aria}
                title={o.aria}
                className="px-2.5 py-2 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
              >
                {o.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile: Lang toggle + Hamburger */}
        <div className="flex lg:hidden items-center gap-3">
          <div className="flex items-center" role="group" aria-label={lang === "ar" ? "تبديل اللغة" : lang === "tr" ? "Dili değiştir" : lang === "pt" ? "Trocar idioma" : lang === "id" ? "Ganti bahasa" : "Switch language"}>
            {langOptions.map((o) => (
              <Link prefetch={false}
                key={o.lang}
                href={o.path}
                hrefLang={o.lang}
                aria-label={o.aria}
                className="flex items-center justify-center min-h-[40px] px-1.5 text-xs font-mono text-muted-foreground hover:text-accent transition-colors"
              >
                {o.label}
              </Link>
            ))}
          </div>
          <button
            ref={triggerRef}
            id="mobile-menu-trigger"
            onClick={() => setOpen(true)}
            className="flex flex-col items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] p-2 group"
            aria-label={lang === "ar" ? "فتح القائمة" : lang === "tr" ? "Menüyü Aç" : lang === "pt" ? "Abrir menu" : lang === "id" ? "Buka menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="block w-6 h-px bg-current transition-all group-hover:w-8" />
            <span className="block w-4 h-px bg-current transition-all group-hover:w-8" />
          </button>
        </div>
      </header>

      {open && (
          <>
            {/* Backdrop */}
            <div
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              className="nav-menu-backdrop fixed inset-0 z-50"
              style={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
            />

            {/* Sidebar */}
            <div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label={lang === "ar" ? "قائمة التنقل" : lang === "tr" ? "Gezinme Menüsü" : lang === "pt" ? "Menu de navegação" : lang === "id" ? "Menu navigasi" : "Navigation menu"}
              className={`nav-menu-panel fixed top-0 ${isRTL ? "left-0" : "right-0"} h-full w-[340px] max-w-[85vw] z-50 flex flex-col bg-surface-2 border-${isRTL ? "r" : "l"} border-border`}
            >
              <div className="flex items-center justify-between px-6 h-16 border-b border-border">
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent/90">
                  {lang === "ar" ? "استكشف الموقع" : lang === "tr" ? "Keşfet" : lang === "pt" ? "Explorar" : lang === "id" ? "Jelajahi" : "Directory"}
                </span>
                <button
                  ref={closeBtnRef}
                  id="mobile-menu-close"
                  onClick={() => {
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className="w-8 h-8 flex items-center justify-center hover:text-accent transition-colors"
                  aria-label={lang === "ar" ? "إغلاق القائمة" : lang === "tr" ? "Menüyü Kapat" : lang === "pt" ? "Fechar menu" : lang === "id" ? "Tutup menu" : "Close menu"}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
              </div>

              <nav
                aria-label={lang === "ar" ? "التنقل الرئيسي" : lang === "tr" ? "Ana Gezinme" : lang === "pt" ? "Navegação principal" : lang === "id" ? "Navigasi utama" : "Main navigation"}
                className="flex-1 overflow-y-auto flex flex-col justify-center px-6 gap-1"
              >
                {links.map((l, i) => (
                  <div key={l.href} className="nav-menu-item" style={{ animationDelay: `${0.08 + i * 0.05}s` }}>
                    <Link prefetch={false}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between py-3.5 border-b border-border text-xl sm:text-2xl font-bold tracking-tight text-foreground hover:text-accent transition-colors"
                    >
                      <span>{l.label}</span>
                      <span className="text-xs font-mono accent-text">
                        0{i + 1}
                      </span>
                    </Link>
                  </div>
                ))}
              </nav>

              <div className="px-6 py-5 border-t border-border space-y-4">
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={cvPathForLang(lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={tactileButtonClasses(
                      "outline",
                      "flex items-center justify-center gap-1.5 px-3 py-2.5 text-[11px] tracking-wider"
                    )}
                  >
                    <span>{tr.resume}</span>
                    <Download className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <Link prefetch={false}
                    href={`/${linkLang}/hire`}
                    onClick={() => setOpen(false)}
                    className={tactileButtonClasses(
                      "primary",
                      "flex items-center justify-center gap-1.5 px-3 py-2.5 text-[11px] tracking-wider"
                    )}
                  >
                    <Briefcase className="w-3.5 h-3.5 shrink-0" />
                    <span>{hireLabel}</span>
                  </Link>
                </div>
                <a
                  href="mailto:hamed.m.abdelalim@gmail.com"
                  className="block text-[11px] sm:text-xs font-mono tracking-normal text-muted-foreground hover:text-accent transition-colors whitespace-nowrap"
                >
                  hamed.m.abdelalim@gmail.com
                </a>
              </div>
            </div>
          </>
        )}
    </>
  );
}
