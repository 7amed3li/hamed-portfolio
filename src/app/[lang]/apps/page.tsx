import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { getHamedPrintAppData } from "@/lib/hamedprint-app-data";
import { getSilaAppData } from "@/lib/sila-app-data";
import { AutonodusCard } from "@/components/ui/AutonodusCard";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";

const siteUrl = "https://www.hamedmohamed.dev";

// Title carries no brand suffix: the layout template appends
// "| Hamed Mohamed", which used to duplicate the name (cycle 250).
const copy: Record<
  string,
  { title: string; description: string; heading: string; whatsapp: string; whatsappMessage: string }
> = {
  en: {
    title: "Apps",
    description:
      "Apps and tools by Hamed Mohamed: HamedPrint for remote printing, Sila, and autonodus, a Node.js resilience middleware published on npm.",
    heading: "Apps I built",
    whatsapp: "Ask on WhatsApp",
    whatsappMessage:
      "Hi Hamed, I saw your apps page (HamedPrint, Sila, autonodus) and would like to ask about one of them.",
  },
  tr: {
    title: "Uygulamalar",
    description:
      "Hamed Mohamed'in uygulamaları: uzaktan yazdırma için HamedPrint, Sila ve npm'de yayınlanan Node.js dayanıklılık ara katmanı autonodus.",
    heading: "Yazdığım uygulamalar",
    whatsapp: "WhatsApp'tan Sor",
    whatsappMessage:
      "Merhaba Hamed, uygulamalar sayfanızı gördüm (HamedPrint, Sila, autonodus), biri hakkında bilgi almak istiyorum.",
  },
  ar: {
    title: "التطبيقات",
    description:
      "تطبيقات وأدوات حامد محمد: HamedPrint للطباعة عن بُعد، وSila، وautonodus حزمة Node.js للمرونة تحت الضغط منشورة على npm.",
    heading: "تطبيقات عملتها",
    whatsapp: "اسأل على واتساب",
    whatsappMessage:
      "مرحباً حامد، شفت صفحة تطبيقاتك (HamedPrint وSila وautonodus) وحابب أسأل عن واحد منها.",
  },
};

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }, { lang: "tr" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const text = copy[lang] ?? copy.en;
  return {
    metadataBase: new URL(siteUrl),
    title: text.title,
    description: text.description,
    alternates: {
      canonical: `${siteUrl}/${lang}/apps`,
      languages: {
        "x-default": `${siteUrl}/en/apps`,
        en: `${siteUrl}/en/apps`,
        ar: `${siteUrl}/ar/apps`,
        tr: `${siteUrl}/tr/apps`,
      },
    },
    openGraph: {
      title: text.title,
      description: text.description,
      url: `${siteUrl}/${lang}/apps`,
      images: [
        { url: "/og-home.jpg", width: 1200, height: 630, alt: "Hamed Mohamed", type: "image/jpeg" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: text.title,
      description: text.description,
      images: ["/og-home.jpg"],
    },
    robots: { index: true, follow: true },
  };
}

export default async function AppsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const text = copy[lang] ?? copy.en;
  const hamedprint = getHamedPrintAppData(lang);
  const sila = getSilaAppData(lang);
  const apps = [
    { href: `/${lang}/apps/hamedprint`, title: hamedprint.metaTitle, description: hamedprint.metaDescription },
    { href: `/${lang}/apps/sila`, title: sila.metaTitle, description: sila.metaDescription },
  ];
  return (
    <main
      className="min-h-screen bg-background text-foreground px-5 sm:px-6 md:px-10 lg:px-12 pt-28 sm:pt-32 pb-16"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-10">
          {text.heading}
        </h1>
        <div className="grid gap-6">
          {apps.map((app) => (
            <Link
              key={app.href}
              href={app.href}
              className="block border border-border p-6 sm:p-8 hover:border-accent transition-colors"
            >
              <h2 className="text-xl sm:text-2xl font-semibold mb-3">{app.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{app.description}</p>
            </Link>
          ))}
          <AutonodusCard lang={lang} />
        </div>
        <div className="mt-10">
          <a
            href={`https://wa.me/905060453906?text=${encodeURIComponent(text.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="whatsapp"
            className={tactileButtonClasses(
              "primary",
              "inline-flex items-center justify-center text-center gap-2 px-6 py-3.5 text-sm tracking-wider min-h-[46px]"
            )}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{text.whatsapp}</span>
          </a>
        </div>
      </div>
    </main>
  );
}
