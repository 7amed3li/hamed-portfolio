import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import "@/app/globals.css";
import { ConsoleMessage } from "@/components/ui/ConsoleMessage";
import { GsapPageAnimator } from "@/components/providers/GsapPageAnimator";
import { Nav } from "@/components/sections/Nav";
import { Footer } from "@/components/sections/Footer";
import { DeferredAnalytics } from "@/components/providers/DeferredAnalytics";
import { Analytics } from "@vercel/analytics/next";
import { DeferredEnhancements } from "@/components/providers/DeferredEnhancements";
import { t } from "@/lib/translations";
import { GoogleAdsTracker } from "@/components/providers/GoogleAdsTracker";

// Unified Latin (EN + TR with full latin-ext Turkish glyphs): Space Grotesk (display) + Inter (body)
// Only the display family preloads: it paints the hero LCP text, and
// without preload the browser discovers it late through the CSS, which
// Lantern simulates as a multi-second LCP on slow connections. The
// body/mono/Arabic families keep preload off because next/font emits
// preload links per layout, not per locale, so preloading them made
// every page download families its locale never renders.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-display-latin",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans-latin",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

// Arabic (RTL): IBM Plex Sans Arabic (unified geometric technical display + editorial body).
// preload: false on purpose. next/font preloads are emitted per layout, not
// per locale, so with preload on, its 10 files (5 weights x 2 subsets) were
// preloaded on EN/TR pages that never render Arabic text. The @font-face
// rules still ship everywhere; AR pages load the files on first use with
// display: swap and next/font's size-adjusted fallback.
const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-sans-ar",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

// Shared Technical Monospace (with Turkish latin-ext glyphs).
// Not preload-critical: mono is used for labels and code, never the LCP text.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
});

const siteUrl = "https://www.hamedmohamed.dev";

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }, { lang: "tr" }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: langParam } = await params;
  const lang = langParam || "en";
  
  return {
    metadataBase: new URL(siteUrl),
    applicationName: lang === "ar" ? "حامد محمد" : "Hamed Mohamed",
    title: {
      default: lang === "ar" 
        ? "حامد محمد | مهندس برمجيات وباحث أمني" 
        : lang === "tr"
        ? "Hamed Mohamed | Full-Stack Mühendisi & Güvenlik Araştırmacısı"
        : "Hamed Mohamed | Full-Stack Engineer & Security Researcher",
      template: "%s | Hamed Mohamed",
    },
    description: lang === "ar"
      ? "مطور برمجيات متكامل (Node.js & React) وباحث أمني. طوّرت منصة حضور جامعية بالـ QR وخفّضت زمن الاستجابة بنسبة 98%."
      : lang === "tr"
      ? "Node.js, React ve Uygulama Güvenliği alanında uzmanlaşmış Full-Stack Mühendisi."
      : "Full-Stack Engineer in Node.js, React, and application security. Built a university QR attendance platform with 98% latency reduction. NodeSecure contributor.",

    authors: [
      {
        name: "Hamed Mohamed Abdelalim",
        url: "https://github.com/7amed3li",
      },
    ],
    creator: "Hamed Mohamed Abdelalim (حامد محمد عبدالعليم)",
    publisher: "Hamed Mohamed",

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    verification: {
      other: {
        "naver-site-verification": "7b400fb6897cd71663cb3dc113546bb00bd5c104",
        "yandex-verification": "9f67e0220ad416be",
      },
    },

    alternates: {
      canonical: `${siteUrl}/${lang}`,
      languages: {
        "x-default": `${siteUrl}/en`,
        "en": `${siteUrl}/en`,
        "ar": `${siteUrl}/ar`,
        "tr": `${siteUrl}/tr`,
      }
    },

    openGraph: {
      type: "website",
      locale: lang === "ar" ? "ar_EG" : lang === "tr" ? "tr_TR" : "en_US",
      url: `${siteUrl}/${lang}`,
      siteName: "Hamed Mohamed | حامد محمد",
      title: lang === "ar" 
        ? "حامد محمد | مهندس برمجيات وباحث أمني" 
        : lang === "tr"
        ? "Hamed Mohamed | Full-Stack Mühendisi & Güvenlik Araştırmacısı"
        : "Hamed Mohamed | Full-Stack Engineer & Security Researcher",
      description: lang === "ar" 
        ? "مطور برمجيات متكامل وباحث أمني" 
        : lang === "tr" 
        ? "Node.js, React ve Uygulama Güvenliği alanında uzmanlaşmış Full-Stack Mühendisi."
        : "Full-Stack Engineer & Security Researcher",
      images: [
        {
          url: "/og-home.jpg",
          width: 1200,
          height: 630,
          alt: "Hamed Mohamed",
          type: "image/jpeg",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: lang === "ar" 
        ? "حامد محمد | مهندس برمجيات وباحث أمني" 
        : lang === "tr"
        ? "Hamed Mohamed | Full-Stack Mühendisi"
        : "Hamed Mohamed | Full-Stack Engineer",
      description: lang === "ar" 
        ? "مطور برمجيات متكامل وباحث أمني. أبني أنظمة خلفية سريعة وآمنة."
        : lang === "tr"
        ? "Hızlı ve güvenli backend sistemleri inşa ediyorum."
        : "I build fast, secure backends. Open-source contributor to NodeSecure.",
      images: ["/og-home.jpg"],
    },

    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: { url: '/apple-icon.png', type: 'image/png', sizes: '180x180' },
    },

    category: "technology",
  };
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang: langParam } = await params;
  const lang = langParam || "en";
  const isRTL = lang === "ar";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Hamed Mohamed Abdelalim",
        alternateName: [
          "حامد محمد",
          "حامد محمد عبدالعليم كامل",
          "Hamed Mohamed"
        ],
        url: siteUrl,
        image: `${siteUrl}/logo.png`,
        jobTitle: ["Full-Stack Engineer", "Security Researcher", "مطور ويب", "مطور نود جي اس", "مهندس برمجيات"],
        nationality: {
          "@type": "Country",
          name: "Egypt"
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Tokat Gaziosmanpaşa University",
          location: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressCountry: "Turkey"
            }
          }
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Bachelor of Science",
          educationalLevel: "B.Sc. Computer Engineering",
          recognizedBy: {
            "@type": "CollegeOrUniversity",
            name: "Tokat Gaziosmanpaşa University"
          }
        },
        knowsLanguage: [
          { "@type": "Language", name: "Arabic", alternateName: "ar" },
          { "@type": "Language", name: "English", alternateName: "en" },
          { "@type": "Language", name: "Turkish", alternateName: "tr" }
        ],
        knowsAbout: [
          "Node.js", "React.js", "Next.js", "TypeScript", "JavaScript",
          "Express.js", "PostgreSQL", "Redis", "MongoDB", "MySQL",
          "Application Security", "Cybersecurity", "SAST", "DAST",
          "Performance Engineering", "AST Analysis", "Circuit Breaker",
          "SSRF Detection", "Threat Modeling", "Docker", "CI/CD",
          "RESTful API Design", "Python", "Java", "C#",
          "Full-Stack Web Development", "Backend Engineering",
          "Open Source Security", "High-Throughput Systems"
        ],
        hasOccupation: [
          {
            "@type": "Occupation",
            name: "Full-Stack Engineer",
            occupationLocation: { "@type": "Country", name: "Turkey" },
            skills: "Node.js, React, TypeScript, PostgreSQL, Redis, Express.js, Next.js, Docker, CI/CD"
          },
          {
            "@type": "Occupation",
            name: "Security Researcher",
            skills: "SAST, DAST, SSRF Detection, AST Analysis, Threat Modeling, Circuit Breaker"
          }
        ],
        sameAs: [
          "https://github.com/7amed3li",
          "https://www.linkedin.com/in/h-amedmohamed/",
          "https://dev.to/7amed3li",
          "https://medium.com/@hly804541",
          "https://hamed-mohamed.hashnode.dev"
        ],
        email: "hamed.m.abdelalim@gmail.com",
        telephone: "+905060453906",
        homeLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Istanbul",
            addressCountry: "TR"
          }
        },
        description: lang === "ar"
          ? "حامد محمد مهندس برمجيات متكامل (Full-Stack) وباحث أمني متخصص في Node.js وReact وبناء الأنظمة عالية الأداء. طوّر منصة حضور جامعية بالـ QR مع تقليل زمن الاستجابة بنسبة 98%، وساهم بـ 16 طلب دمج في NodeSecure."
          : lang === "tr"
          ? "Hamed Mohamed; Node.js, React ve uygulama güvenliği alanında uzmanlaşmış Full-Stack yazılım mühendisidir. Bir üniversite için yüksek performanslı bir QR yoklama platformu geliştirdi (%98 gecikme azaltımı) ve NodeSecure açık kaynak ekosistemine 16 PR ile katkıda bulundu."
          : "Hamed Mohamed is an Egyptian Full-Stack Engineer and Security Researcher who studied in Turkey. He specializes in Node.js, React, and building highly secure, scalable backend architectures. He shipped a QR attendance platform used by 1,713 active users at a Turkish university, cutting latency by 98%. He is an active open-source contributor to the NodeSecure ecosystem with 16 merged pull requests.",
        makesOffer: [
          { "@id": `${siteUrl}/#service` }
        ]
      },
      // Service: the flagship offer. One canonical node for the whole site;
      // each dedicated service page carries its own detailed Service node.
      {
        "@type": "Service",
        "@id": `${siteUrl}/#service`,
        name: lang === "ar"
          ? "حلول وأنظمة برمجية متكاملة"
          : lang === "tr"
          ? "Komple Yazılım Çözümleri ve Sistemler"
          : "Complete Software Solutions and Systems",
        description: lang === "ar"
          ? "حلول وأنظمة برمجية متكاملة للشركات والعملاء: تطبيقات ويب وأنظمة خلفية ولوحات تحكم مبنية بـ Node.js وReact وNext.js وPostgreSQL، من تصميم قاعدة البيانات حتى التشغيل الفعلي."
          : lang === "tr"
          ? "Şirketler ve müşteriler için komple yazılım çözümleri ve sistemler: Node.js, React, Next.js ve PostgreSQL ile geliştirilen web uygulamaları, arka uç sistemleri ve yönetim panelleri; veritabanı tasarımından canlı kullanıma."
          : "Complete software solutions and systems for companies and clients: web applications, backend systems and admin platforms built with Node.js, React, Next.js and PostgreSQL, from database design to production.",
        provider: { "@id": `${siteUrl}/#person` },
        serviceType: "Software Development",
        areaServed: [
          { "@type": "City", name: "Istanbul" },
          { "@type": "Country", name: "Türkiye" },
          "Worldwide"
        ],
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: `${siteUrl}/${lang === "ar" || lang === "tr" ? lang : "en"}#contact`,
          servicePhone: "+905060453906"
        }
      },

      // WebSite
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: lang === "ar" ? "حامد محمد" : "Hamed Mohamed",
        description: lang === "ar"
          ? "الموقع الشخصي لحامد محمد عبدالعليم، مهندس برمجيات متكامل وباحث أمني متخصص في Node.js وReact وأمن التطبيقات."
          : lang === "tr"
          ? "Hamed Mohamed Abdelalim portföyü, Node.js, React ve uygulama güvenliği alanında uzmanlaşmış Full-Stack yazılım mühendisi."
          : "Portfolio of Hamed Mohamed Abdelalim. Full-Stack Engineer & Security Researcher specializing in Node.js, React, and Application Security.",
        inLanguage: ["en", "ar", "tr"],
        publisher: {
          "@id": `${siteUrl}/#person`
        }
      }
    ]
  };

  // Load only the font families this locale actually renders with (see
  // globals.css --lang-font-* stacks). Applying every family's variable on
  // every page made the browser preload all 16 font files everywhere,
  // including the 5-weight Arabic family on Latin pages and vice versa.
  const fontVars = (
    lang === "ar"
      ? [ibmPlexArabic.variable, jetbrainsMono.variable]
      : [spaceGrotesk.variable, inter.variable, jetbrainsMono.variable]
  ).join(" ");

  return (
    <html lang={lang} dir={isRTL ? "rtl" : "ltr"} data-scroll-behavior="smooth" suppressHydrationWarning className={`${fontVars} h-full antialiased dark`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <GsapPageAnimator />
        <ConsoleMessage />
        <Nav
          lang={lang === "ar" || lang === "tr" || lang === "pt" || lang === "id" ? lang : "en"}
          labels={
            lang === "pt"
              ? { about: "Sobre", services: "Serviços", projects: "Projetos", blog: "Blog", contact: "Contato", resume: "Currículo" }
              : lang === "id"
                ? { about: "Tentang", services: "Layanan", projects: "Proyek", blog: "Blog", contact: "Kontak", resume: "CV" }
                : t[lang === "ar" || lang === "tr" ? lang : "en"].nav
          }
        />
        <div className="flex-1 flex flex-col">
          {children}
        </div>
        <Footer lang={lang === "ar" || lang === "tr" || lang === "pt" || lang === "id" ? lang : "en"} />
        <Analytics />
        <DeferredAnalytics />
        <DeferredEnhancements />
        <GoogleAdsTracker />
      </body>
    </html>
  );
}
