import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import { LazyHomeWidgets } from "@/components/ui/LazyHomeWidgets";
import { Hero } from "@/components/sections/Hero";
import { ClientTrustBar } from "@/components/ui/ClientTrustBar";
import { AutonodusCard } from "@/components/ui/AutonodusCard";
import { About } from "@/components/sections/DragonSploit";
import { EngineeringPrinciples } from "@/components/sections/EngineeringPrinciples";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/QRProject";
import { HowIWork } from "@/components/sections/HowIWork";
import { Stack } from "@/components/sections/NodeSecure";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { getFeaturedPosts } from "@/lib/blog";
import { BuyerCTA } from "@/components/ui/BuyerCTA";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ lang: "en" | "ar" | "tr" }> }): Promise<Metadata> {
  const { lang } = await params;
  const copy = {
    tr: {
      title: "İstanbul Web Tasarım ve Yazılım | ₺9.500'den Başlayan Siteler",
      description: "İstanbul'da restoran, klinik ve küçük işletmelere komisyonsuz sipariş ve rezervasyon siteleri. Başlangıç ₺9.500, kurumsal ₺19.500'den, sabit fiyat yazılı.",
    },
    en: {
      title: "Website Design in Istanbul | Sites from $350, No Commission",
      description: "Istanbul sites for restaurants, clinics and small businesses: commission-free orders, bookings. From $350 (₺9,500), corporate from $750 (₺19,500), in writing.",
    },
    ar: {
      title: "تصميم مواقع في إسطنبول | مواقع تبدأ من 350 دولاراً",
      description: "مواقع في إسطنبول للمطاعم والعيادات والشركات الصغيرة، طلبات وحجوزات بدون عمولة. البداية 350 دولاراً (9,500 ليرة)، والشركات 750 دولاراً (19,500 ليرة)، بسعر مكتوب.",
    },
  }[lang];
  return {
    title: { absolute: copy.title },
    description: copy.description,
    openGraph: { type: "website", url: `https://www.hamedmohamed.dev/${lang}`, title: copy.title, description: copy.description, images: [{ url: "/og-home.jpg", width: 1200, height: 630, alt: "Hamed Mohamed", type: "image/jpeg" }] },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description, images: ["/og-home.jpg"] },
  };
}

export default async function Home({ params }: { params: Promise<{ lang: 'en' | 'ar' | 'tr' }> }) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang;
  // Get max 3 featured posts for the home page
  const posts = getFeaturedPosts(lang).slice(0, 3);

  return (
    <>
      <SmoothScrollProvider />
      <main className="min-h-screen">
        <Hero lang={lang} />
        <ClientTrustBar lang={lang} />
        <section className="px-5 sm:px-6 md:px-10 lg:px-12 py-10 sm:py-12 border-b border-border">
          <div className="max-w-7xl mx-auto">
            <AutonodusCard lang={lang} />
          </div>
        </section>
        <About lang={lang} />
        <EngineeringPrinciples lang={lang} />
        <Experience lang={lang} />
        <Projects lang={lang} />
        <HowIWork lang={lang} />
        <Stack lang={lang} />
        <Blog initialPosts={posts} lang={lang} />
        <Contact lang={lang} />
        <LazyHomeWidgets lang={lang} />
      </main>
      <BuyerCTA
        lang={lang}
        page="home"
        contextTitle={lang === "ar" ? "باقة البداية (تبدأ من 350 دولاراً)" : lang === "tr" ? "Başlangıç Paketi (₺9.500'den başlayan)" : "the Starter Package (starting at $350)"}
        variant="sticky"
      />
    </>
  );
}
