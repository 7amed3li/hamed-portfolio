import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import { LazyHomeWidgets } from "@/components/ui/LazyHomeWidgets";
import { Hero } from "@/components/sections/Hero";
import { ClientTrustBar } from "@/components/ui/ClientTrustBar";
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
      description: "İstanbul'da restoranlar, klinikler ve küçük işletmeler için komisyonsuz sipariş ve rezervasyon alan web siteleri. Başlangıç ₺9.500, kurumsal site ₺19.500'den. Kapsam ve sabit fiyat yazılı verilir.",
    },
    en: {
      title: "Website Design in Istanbul | Sites from $350, No Commission",
      description: "Websites for restaurants, clinics and small businesses in Istanbul that take orders and bookings directly. Starter sites from $350 (₺9,500), corporate sites from $750 (₺19,500), with written scope and fixed price.",
    },
    ar: {
      title: "تصميم مواقع في إسطنبول | مواقع تبدأ من 350 دولاراً",
      description: "أبني في إسطنبول مواقع للمطاعم والعيادات والشركات الصغيرة تستقبل الطلبات والحجوزات مباشرة بدون عمولة. البداية من 350 دولاراً (9,500 ليرة)، وموقع الشركات من 750 دولاراً (19,500 ليرة)، بنطاق وسعر ثابتين كتابة.",
    },
  }[lang];
  return {
    title: { absolute: copy.title },
    description: copy.description,
    openGraph: { title: copy.title, description: copy.description, images: [{ url: "/logo.png", width: 1024, height: 1024, alt: "Hamed Mohamed", type: "image/png" }] },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description, images: ["/logo.png"] },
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
        contextTitle={lang === "ar" ? "موقع لعملي" : lang === "tr" ? "İşletmem için web sitesi" : "a website for my business"}
        variant="sticky"
      />
    </>
  );
}
