import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import { tactileButtonClasses } from "./TactilePrimitives";

type Lang = "tr" | "ar" | "en";

type Tier = {
  id: string;
  name: string;
  badge?: string;
  price: string;
  priceNote: string;
  turnaround: string;
  description: string;
  features: string[];
  ctaLabel: string;
  whatsappText: string;
  featured?: boolean;
};

type PricingCopy = {
  label: string;
  heading: string;
  subheading: string;
  footnote: string;
  tiers: Tier[];
};

const WHATSAPP_NUMBER = "905060453906";

const PRICING_COPY: Record<Lang, PricingCopy> = {
  tr: {
    label: "Şeffaf Başlangıç Fiyatları",
    heading: "Ajans Komisyonu Yok. Net Kapsam, Hızlı Teslim.",
    subheading:
      "Doğrudan mühendis ile çalışarak İstanbul ajans fiyatlarının %30–40 altında, özel kodlanmış hızlı web sitelerine sahip olun.",
    footnote:
      "Kesin fiyat, sayfa ve özellik kapsamına göre WhatsApp'tan ücretsiz netleştirilir. Fiyatlara KDV eklenmez. Bu başlangıç fiyatları 31 Ocak 2027'ye kadar geçerlidir.",
    tiers: [
      {
        id: "starter",
        name: "Başlangıç Paketi",
        price: "₺9.500",
        priceNote: "'den başlayan",
        turnaround: "Önce içerik, canlı önizleme, sonra yayın",
        description:
          "Tek sayfa açılış sayfası (Landing Page), restoran QR menü veya hızlı WhatsApp sipariş sitesi için ideal.",
        features: [
          "Özel mobil uyumlu modern tasarım",
          "Komisyonsuz WhatsApp sipariş / teklif butonu",
          "Temel Google SEO ve hız optimizasyonu",
          "Google Haritalar ve telefon bağlantısı",
          "1–2 dil desteği",
        ],
        ctaLabel: "Bu Paket İçin Teklif Al",
        whatsappText:
          "Merhaba Hamed Bey, Başlangıç Paketi (₺9.500'den başlayan) hakkında bilgi ve fiyat teklifi almak istiyorum.",
      },
      {
        id: "corporate",
        name: "Kurumsal & Çok Dilli",
        badge: "En Popüler",
        price: "₺19.500",
        priceNote: "'den başlayan",
        turnaround: "Aşamalı yapım, yayında panel teslimi",
        description:
          "Şirketler, klinikler, doktorlar ve büyüyen markalar için Google'dan düzenli müşteri getiren kurumsal web sitesi.",
        features: [
          "5–15 sayfa özel Next.js kurumsal mimari",
          "10 dile kadar çoklu dil (TR / EN / AR RTL dahil)",
          "Fiyat ve içerik güncelleyebileceğiniz yönetim paneli",
          "Teknik SEO, Schema.org ve hız optimizasyonu",
          "Google Ads dönüşüm takibi kurulumu",
          "Yayın sonrası 30 gün ücretsiz teknik destek",
        ],
        ctaLabel: "Kurumsal Teklif Al",
        whatsappText:
          "Merhaba Hamed Bey, Kurumsal & Çok Dilli Paketi (₺19.500'den başlayan) hakkında bilgi ve teklif almak istiyorum.",
        featured: true,
      },
      {
        id: "custom",
        name: "Özel Yazılım & E-Ticaret",
        price: "₺35.000+",
        priceNote: "Proje Bazlı",
        turnaround: "Kapsama Göre Planlanır",
        description:
          "Özel iş sistemleri, çok şubeli platformlar, veritabanı odaklı paneller ve yüksek güvenlikli e-ticaret projeleri.",
        features: [
          "Next.js + Node.js + PostgreSQL özel mimari",
          "Gelişmiş admin paneli, roller ve raporlama",
          "Ödeme / API / CRM / WhatsApp entegrasyonları",
          "Güvenlik sertleştirme ve ölçeklenebilir altyapı",
          "Öncelikli bakım ve geliştirme desteği",
        ],
        ctaLabel: "Projeni WhatsApp'ta Konuş",
        whatsappText:
          "Merhaba Hamed Bey, Özel Yazılım / E-Ticaret Paketi (₺35.000+) için projemi görüşmek istiyorum.",
      },
    ],
  },
  ar: {
    label: "باقات وأسعار شفافة",
    heading: "بدون عمولة وكالات. نطاق واضح وتسليم سريع.",
    subheading:
      "تتعامل مباشرة مع مهندس Full-Stack للحصول على موقع مبرمج خصيصًا بسرعة عالية وجودة وكالات بتكلفة أوفر 30–40%.",
    footnote:
      "يُحدد السعر النهائي مجانًا على واتساب حسب عدد الصفحات والمزايا. لا تضاف ضريبة قيمة مضافة إلى الأسعار المعروضة. هذه الأسعار الابتدائية سارية حتى 31 يناير 2027.",
    tiers: [
      {
        id: "starter",
        name: "باقة البداية",
        price: "$350 (9,500 ليرة)",
        priceNote: "تبدأ من",
        turnaround: "المحتوى أولاً، ثم معاينة حية، ثم الإطلاق",
        description:
          "مثالية لصفحة هبوط إعلانية (Landing Page)، أو موقع مطعم مع منيو QR وطلب مباشر عبر واتساب.",
        features: [
          "تصميم عصري مخصص ومتجاوب 100% مع الموبايل",
          "ربط مباشر مع واتساب للطلبات والحجوزات بدون عمولة",
          "تهيئة SEO أساسية وسرعة تحميل فائقة",
          "ربط خرائط جوجل وأزرار الاتصال المباشر",
          "دعم لغة أو لغتين (عربي RTL / إنجليزي / تركي)",
        ],
        ctaLabel: "اطلب عرض لهذه الباقة",
        whatsappText:
          "مرحباً حامد، مهتم بباقة البداية (تبدأ من $350) وأود معرفة التفاصيل وعرض السعر.",
      },
      {
        id: "corporate",
        name: "باقة الشركات والعيادات",
        badge: "الأكثر طلبًا",
        price: "$750 (19,500 ليرة)",
        priceNote: "تبدأ من",
        turnaround: "بناء على مراحل، واللوحة تُسلَّم عند الإطلاق",
        description:
          "موقع مؤسسي متكامل للشركات والعيادات والعلامات التجارية لجلب عملاء مستمرين من جوجل والإعلانات.",
        features: [
          "5–15 صفحة مبنية بـ Next.js بسرعة فائقة",
          "دعم حتى 10 لغات (مع دعم كامل للعربية RTL)",
          "لوحة تحكم لتعديل الأسعار والمحتوى بنفسك",
          "SEO تقني متقدم وSchema.org ودرجة سرعة +95",
          "تركيب تتبع تحويلات إعلانات جوجل",
          "دعم فني مجاني لمدة 30 يومًا بعد الإطلاق",
        ],
        ctaLabel: "اطلب عرض باقة الشركات",
        whatsappText:
          "مرحباً حامد، مهتم بباقة الشركات والعيادات (تبدأ من $750) وأود مناقشة مشروعي.",
        featured: true,
      },
      {
        id: "custom",
        name: "الأنظمة الخاصة والمتاجر",
        price: "$1,400+ (35,000 ليرة)",
        priceNote: "حسب النطاق",
        turnaround: "حسب حجم المشروع",
        description:
          "أنظمة أعمال مخصصة، منصات متعددة الفروع، لوحات تحكم متقدمة، ومتاجر إلكترونية آمنة وقابلة للتوسع.",
        features: [
          "معمارية مخصصة بـ Next.js + Node.js + PostgreSQL",
          "لوحات إدارة متقدمة وصلاحيات وتقارير",
          "ربط بوابات الدفع وAPIs وأنظمة CRM وواتساب",
          "أمان عالي واختبار أداء وقابلية للتوسع",
          "أولوية في الصيانة والتطوير المستمر",
        ],
        ctaLabel: "ناقش مشروعك عبر واتساب",
        whatsappText:
          "مرحباً حامد، مهتم بباقة الأنظمة الخاصة والمتاجر ($1,400+) وأود مناقشة تفاصيل المشروع.",
      },
    ],
  },
  en: {
    label: "Transparent Starting Prices",
    heading: "No Agency Overhead. Clear Scope, Fast Delivery.",
    subheading:
      "Work directly with a full-stack engineer for custom-coded, high-speed websites at 30–40% below typical agency rates.",
    footnote:
      "Exact scope and quote are shared free on WhatsApp based on pages and features. No VAT is added to quoted prices. These starting prices are valid through 31 January 2027.",
    tiers: [
      {
        id: "starter",
        name: "Starter Package",
        price: "$350 (₺9,500)",
        priceNote: "starting at",
        turnaround: "Content first, previewed live, then launched",
        description:
          "Ideal for a high-converting ad landing page, restaurant QR menu, or commission-free WhatsApp ordering site.",
        features: [
          "Custom mobile-first responsive design",
          "Direct WhatsApp quote / ordering integration",
          "Core technical SEO & fast load performance",
          "Google Maps & direct click-to-call setup",
          "1–2 language support",
        ],
        ctaLabel: "Get Starter Quote",
        whatsappText:
          "Hi Hamed, I'm interested in the Starter Package (starting at $350). I'd like to discuss my project.",
      },
      {
        id: "corporate",
        name: "Corporate & Multi-Language",
        badge: "Most Popular",
        price: "$750 (₺19,500)",
        priceNote: "starting at",
        turnaround: "Built in stages, panel handed over at launch",
        description:
          "Built for companies, clinics, and growing brands that want steady Google Search and ad conversions.",
        features: [
          "5–15 pages built with Next.js for sub-second speed",
          "Up to 10 languages (including full Arabic RTL)",
          "Admin dashboard to update prices & content yourself",
          "Technical SEO, Schema.org & speed optimization",
          "Google Ads conversion tracking setup included",
          "30 days of free post-launch technical support",
        ],
        ctaLabel: "Get Corporate Quote",
        whatsappText:
          "Hi Hamed, I'm interested in the Corporate & Multi-Language Package (starting at $750). Let's discuss scope.",
        featured: true,
      },
      {
        id: "custom",
        name: "Custom Systems & E-Commerce",
        price: "$1,400+ (₺35,000)",
        priceNote: "Custom Scope",
        turnaround: "Scoped by Project",
        description:
          "Tailored business platforms, multi-branch systems, custom dashboards, and secure full-stack web apps.",
        features: [
          "Next.js + Node.js + PostgreSQL architecture",
          "Custom admin panels, role permissions & analytics",
          "Payment, API, CRM & WhatsApp integrations",
          "Security hardening & scalable infrastructure",
          "Priority maintenance & feature support",
        ],
        ctaLabel: "Discuss Custom Project",
        whatsappText:
          "Hi Hamed, I'm interested in the Custom Systems & E-Commerce package ($1,400+). I'd like to share my requirements.",
      },
    ],
  },
};

export function PricingTiers({
  lang,
  page,
  slug,
  contextTitle,
}: {
  lang: string;
  page: "hire" | "service";
  slug?: string;
  contextTitle?: string;
}) {
  const safeLang: Lang = lang === "ar" || lang === "tr" ? lang : "en";
  const isRTL = safeLang === "ar";
  const copy = PRICING_COPY[safeLang];


  return (
    <section
      id="pricing"
      dir={isRTL ? "rtl" : "ltr"}
      className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-b border-border bg-surface/40"
    >
      <div className="max-w-6xl">
        <p className="section-label mb-4">{copy.label}</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-4 text-foreground">
          {copy.heading}
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed mb-10 sm:mb-12">
          {copy.subheading}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {copy.tiers.map((tier) => {
            const message = contextTitle
              ? `${tier.whatsappText} ${
                  safeLang === "ar"
                    ? `الخدمة: ${contextTitle}.`
                    : safeLang === "tr"
                      ? `Hizmet: ${contextTitle}.`
                      : `Service: ${contextTitle}.`
                }`
              : tier.whatsappText;
            const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              message
            )}`;
            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between p-6 sm:p-7 border transition-colors ${
                  tier.featured
                    ? "border-accent bg-surface-2 shadow-2xl"
                    : "border-border bg-surface"
                }`}
                style={
                  tier.featured
                    ? { boxShadow: "0 0 32px rgba(201, 253, 116, 0.06)" }
                    : undefined
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-lg font-bold text-foreground">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-accent text-background font-bold">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <div className="mb-3 flex flex-wrap items-baseline gap-1.5">
                    {isRTL ? (
                      <>
                        <span className="text-xs font-mono text-muted-foreground">
                          {tier.priceNote}
                        </span>
                        <span
                          dir="ltr"
                          className="text-3xl sm:text-4xl font-bold tracking-tight accent-text tabular-nums"
                        >
                          {tier.price}
                        </span>
                      </>
                    ) : (
                      <>
                        <span
                          dir="ltr"
                          className="text-3xl sm:text-4xl font-bold tracking-tight accent-text tabular-nums"
                        >
                          {tier.price}
                        </span>
                        <span className="text-xs font-mono text-muted-foreground">
                          {tier.priceNote}
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">
                    {tier.turnaround}
                  </p>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {tier.description}
                  </p>

                  <ul className="space-y-2.5 mb-8">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            tier.featured ? "text-accent" : "text-secondary"
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="whatsapp"
                  data-track-event="cta_whatsapp_click" data-track-props={JSON.stringify({ lang: safeLang, page, slug: slug || "hire", tier: tier.id })}
                  className={tactileButtonClasses(
                    tier.featured ? "primary" : "outline",
                    "w-full flex items-center justify-center gap-2 py-3.5 px-4 text-xs sm:text-sm tracking-wide text-center min-h-[46px]"
                  )}
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{tier.ctaLabel}</span>
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-muted-foreground">
          <ShieldCheck className="w-4 h-4 text-secondary shrink-0 mt-0.5 sm:mt-0" />
          <p>{copy.footnote}</p>
        </div>
      </div>
    </section>
  );
}
