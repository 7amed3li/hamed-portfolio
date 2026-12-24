import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { tactileButtonClasses } from "./TactilePrimitives";

type BuyerCTAProps = {
  lang: string;
  page: "hire" | "service" | "case-study" | "home" | "services" | "faq" | "prices" | "hamedprint";
  slug?: string;
  contextTitle: string;
  variant?: "hero" | "bottom" | "sidebar" | "sticky";
  secondaryLink?: { href: string; label: string };
  showPhone?: boolean;
  hideEmail?: boolean;
  whatsappMessage?: string;
  whatsappLabel?: string;
};

const WHATSAPP_NUMBER = "905060453906";
const PHONE_NUMBER = "+905060453906";
const EMAIL = "hamed.m.abdelalim@gmail.com";

export function BuyerCTA({
  lang,
  page,
  slug,
  contextTitle,
  variant = "hero",
  secondaryLink,
  showPhone = true,
  hideEmail = false,
  whatsappMessage: whatsappMessageOverride,
  whatsappLabel,
}: BuyerCTAProps) {
  const safeLang =
    lang === "ar" || lang === "tr" || lang === "pt" || lang === "id" ? lang : "en";

  const whatsappMessage =
    whatsappMessageOverride ??
    (safeLang === "ar"
      ? `مرحباً حامد، أنا مهتم بـ "${contextTitle}". أود مناقشة تفاصيل مشروعي.`
      : safeLang === "tr"
        ? `Merhaba Hamed, "${contextTitle}" hakkında projemi görüşmek istiyorum.`
        : safeLang === "pt"
          ? `Oi Hamed, tenho interesse em "${contextTitle}". Quero falar sobre o meu projeto.`
          : safeLang === "id"
            ? `Halo Hamed, saya tertarik dengan "${contextTitle}". Saya ingin membahas proyek saya.`
            : `Hi Hamed, I'm interested in "${contextTitle}". I'd like to discuss my project.`);

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
  const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(contextTitle)}`;

  const labels = {
    en: {
      whatsapp: variant === "sidebar" ? "Message on WhatsApp" : variant === "sticky" ? "WhatsApp Quote" : "Chat on WhatsApp",
      email: "Send Email",
      call: "Call Now",
    },
    ar: {
      whatsapp: variant === "sidebar" ? "راسلني على واتساب" : variant === "sticky" ? "عرض سعر واتساب" : "تواصل عبر واتساب",
      email: "أرسل بريداً إلكترونياً",
      call: "اتصل الآن",
    },
    tr: {
      whatsapp: variant === "sidebar" ? "WhatsApp ile İletişim" : variant === "sticky" ? "WhatsApp Teklif" : "WhatsApp'tan Yaz",
      email: "E-posta Gönder",
      call: "Hemen Ara",
    },
    pt: {
      whatsapp: variant === "sidebar" ? "Falar no WhatsApp" : variant === "sticky" ? "Orçamento WhatsApp" : "Chamar no WhatsApp",
      email: "Enviar e-mail",
      call: "Ligar agora",
    },
    id: {
      whatsapp: variant === "sidebar" ? "Chat lewat WhatsApp" : variant === "sticky" ? "Tanya WhatsApp" : "Chat WhatsApp",
      email: "Kirim email",
      call: "Telepon sekarang",
    },
  }[safeLang];

  const eventProps = {
    lang: safeLang,
    page,
    slug: slug || "index",
  };

  // Tracking is delegated: DeferredEnhancements listens for
  // [data-track-event] clicks and loads the analytics tracker then,
  // so this CTA ships no client JavaScript of its own.
  const trackAttrs = (eventName: string) => ({
    "data-track-event": eventName,
    "data-track-props": JSON.stringify(eventProps),
  });

  if (variant === "sticky") {
    return (
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-border bg-background/95 backdrop-blur-md px-3.5 pt-2.5 shadow-2xl"
        style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="whatsapp"
            {...trackAttrs("cta_whatsapp_click")}
            className={tactileButtonClasses(
              "primary",
              "flex items-center justify-center gap-1.5 py-3 px-2.5 text-xs tracking-wide text-center whitespace-nowrap"
            )}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{whatsappLabel ?? labels.whatsapp}</span>
          </a>
          <a
            href={`tel:${PHONE_NUMBER}`}
            data-cta="call"
            {...trackAttrs("cta_call_click")}
            className={tactileButtonClasses(
              "outline",
              "flex items-center justify-center gap-1.5 py-3 px-3 text-xs tracking-wide text-center"
            )}
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>{labels.call}</span>
          </a>
        </div>
      </div>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className="flex flex-col gap-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="whatsapp"
          {...trackAttrs("cta_whatsapp_click")}
          className={tactileButtonClasses(
            "primary",
            "flex items-center justify-center gap-2 w-full text-center py-3 px-4 tracking-widest text-xs"
          )}
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{whatsappLabel ?? labels.whatsapp}</span>
        </a>
        <a
          href={mailtoHref}
          data-cta="email"
          {...trackAttrs("cta_email_click")}
          className={tactileButtonClasses(
            "outline",
            "flex items-center justify-center gap-2 w-full text-center py-3 px-4 tracking-widest text-xs"
          )}
        >
          <Mail className="w-3.5 h-3.5 shrink-0" />
          <span>{labels.email}</span>
        </a>
      </div>
    );
  }

  const paddingClass =
    variant === "bottom"
      ? "px-2.5 py-3.5 sm:px-9 sm:py-4"
      : "px-2.5 py-3.5 sm:px-7 sm:py-3.5";

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-4 w-full sm:w-auto">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="whatsapp"
        {...trackAttrs("cta_whatsapp_click")}
        className={tactileButtonClasses(
          "primary",
          `${paddingClass} tracking-wide sm:tracking-widest text-[11px] sm:text-sm flex sm:inline-flex items-center justify-center text-center leading-tight min-h-[46px] gap-1.5 sm:gap-2`
        )}
      >
        <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        <span>{whatsappLabel ?? labels.whatsapp}</span>
      </a>
      {showPhone && (
        <a
          href={`tel:${PHONE_NUMBER}`}
          data-cta="call"
          {...trackAttrs("cta_call_click")}
          className={tactileButtonClasses(
            "outline",
            `${paddingClass} tracking-wide sm:tracking-widest text-[11px] sm:text-sm flex sm:inline-flex items-center justify-center text-center leading-tight min-h-[46px] gap-1.5 sm:gap-2`
          )}
        >
          <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span>{labels.call}</span>
        </a>
      )}
      {!hideEmail && (
        <a
          href={mailtoHref}
          data-cta="email"
          {...trackAttrs("cta_email_click")}
          className={tactileButtonClasses(
            "outline",
            `${paddingClass} tracking-wide sm:tracking-widest text-[11px] sm:text-sm flex sm:inline-flex items-center justify-center text-center leading-tight min-h-[46px] gap-1.5 sm:gap-2`
          )}
        >
          <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span>{labels.email}</span>
        </a>
      )}
      {secondaryLink && (
        <Link
          href={secondaryLink.href}
          className={tactileButtonClasses(
            "subtle",
            `${paddingClass} col-span-2 sm:col-span-1 tracking-wide sm:tracking-widest text-[11px] sm:text-sm flex sm:inline-flex items-center justify-center text-center leading-tight min-h-[46px] gap-1.5 sm:gap-2`
          )}
        >
          <span>{secondaryLink.label}</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 rtl:-scale-x-100" />
        </Link>
      )}
    </div>
  );
}
