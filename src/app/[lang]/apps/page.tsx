import type { Metadata } from "next";
import Link from "next/link";
import { getHamedPrintAppData } from "@/lib/hamedprint-app-data";
import { getSilaAppData } from "@/lib/sila-app-data";

const siteUrl = "https://www.hamedmohamed.dev";

const copy: Record<string, { title: string; heading: string }> = {
  en: { title: "Apps | Hamed Mohamed", heading: "Apps I built" },
  tr: { title: "Uygulamalar | Hamed Mohamed", heading: "Yazdığım uygulamalar" },
  ar: { title: "التطبيقات | حامد محمد", heading: "تطبيقات عملتها" },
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
    alternates: {
      canonical: `${siteUrl}/${lang}/apps`,
      languages: {
        "x-default": `${siteUrl}/en/apps`,
        en: `${siteUrl}/en/apps`,
        ar: `${siteUrl}/ar/apps`,
        tr: `${siteUrl}/tr/apps`,
      },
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
        </div>
      </div>
    </main>
  );
}
