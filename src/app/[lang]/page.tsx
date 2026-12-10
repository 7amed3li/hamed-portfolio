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
    </>
  );
}
