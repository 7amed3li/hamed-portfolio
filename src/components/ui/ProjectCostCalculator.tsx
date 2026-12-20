"use client";

import { useState } from "react";
import { Calculator, Check, MessageCircle, ShieldCheck } from "lucide-react";
import { tactileButtonClasses } from "./TactilePrimitives";

type Lang = "tr" | "ar" | "en";
type ProjectTypeId = "landing" | "corporate" | "custom";
type LangTierId = "single" | "multi3" | "multi10";
type AddonId = "admin" | "seo" | "ads";

const WHATSAPP_NUMBER = "905060453906";

const BASE_TRY: Record<ProjectTypeId, number> = {
  landing: 9500,
  corporate: 19500,
  custom: 35000,
};

const BASE_USD: Record<ProjectTypeId, number> = {
  landing: 350,
  corporate: 750,
  custom: 1400,
};

const LANG_TRY: Record<LangTierId, number> = {
  single: 0,
  multi3: 3000,
  multi10: 6500,
};

const LANG_USD: Record<LangTierId, number> = {
  single: 0,
  multi3: 120,
  multi10: 250,
};

const ADDON_TRY: Record<AddonId, number> = {
  admin: 4000,
  seo: 2500,
  ads: 2000,
};

const ADDON_USD: Record<AddonId, number> = {
  admin: 150,
  seo: 100,
  ads: 80,
};

const COPY: Record<
  Lang,
  {
    badge: string;
    heading: string;
    sub: string;
    step1: string;
    step2: string;
    step3: string;
    estimateLabel: string;
    includedNote: string;
    timelineLabel: string;
    cta: string;
    milestonesTitle: string;
    milestones: { pct: string; title: string; desc: string }[];
    guarantees: string[];
    types: Record<ProjectTypeId, { label: string; timeline: string }>;
    langs: Record<LangTierId, string>;
    addons: Record<AddonId, string>;
    buildMessage: (typeLabel: string, langLabel: string, addonLabels: string[], range: string) => string;
  }
> = {
  tr: {
    badge: "Etkileşimli Proje Hesaplayıcı",
    heading: "Projenizin Tahmini Maliyetini 15 Saniyede Hesaplayın",
    sub: "İhtiyaçlarınızı seçin, tahmini bütçe aralığını ve teslim süresini anında görün. Tek tıkla WhatsApp'tan net teklif alın.",
    step1: "1. Proje Türü",
    step2: "2. Dil Sayısı",
    step3: "3. Ek Özellikler (İsteğe Bağlı)",
    estimateLabel: "Tahmini Yatırım Aralığı",
    includedNote: "Kurumsal paket 10 dile kadar çok dillilik, yönetim paneli, teknik SEO ve Ads takibini zaten içerir; bu yüzden seçimler fiyatı artırmaz. Başlangıç sitesi ₺9.500'den başlar.",
    timelineLabel: "Tahmini Teslim Süresi",
    cta: "Bu Planı WhatsApp'tan Gönder",
    milestonesTitle: "Güvenli 3 Aşamalı Ödeme & Garanti",
    milestones: [
      { pct: "%30", title: "Başlangıç", desc: "Kapsam ve planlama onayı ile başlanır." },
      { pct: "%40", title: "Canlı Önizleme", desc: "Tasarım ve demo siteyi inceleyip onayladığınızda." },
      { pct: "%30", title: "Yayın & Teslim", desc: "Site yayına alındığında ve tüm kontroller tamamlandığında." },
    ],
    guarantees: [
      "%100 kaynak kod mülkiyeti size ait",
      "Mobil uyumluluk ve hızlı açılış garantisi",
      "Yayın sonrası 30 gün ücretsiz teknik destek",
    ],
    types: {
      landing: { label: "Landing Page / Restoran QR Menü", timeline: "Önce içerik, aşamalı yapım, canlı önizleme" },
      corporate: { label: "Kurumsal / Klinik Web Sitesi", timeline: "Yazılı kapsam, aşamalı önizleme, yayında panel" },
      custom: { label: "Özel Yazılım / E-Ticaret", timeline: "Kapsama göre kilometre taşları, yazılı plan" },
    },
    langs: {
      single: "1 Dil",
      multi3: "2–3 Dil",
      multi10: "5–10 Dil (RTL dahil)",
    },
    addons: {
      admin: "Yönetim Paneli (Fiyat/İçerik)",
      seo: "Teknik SEO & Schema.org",
      ads: "Google Ads Dönüşüm Takibi",
    },
    buildMessage: (typeLabel, langLabel, addonLabels, range) =>
      `Merhaba Hamed Bey, maliyet hesaplayıcıdan plan oluşturdum:\n- Proje: ${typeLabel}\n- Dil: ${langLabel}\n- Ekler: ${addonLabels.length ? addonLabels.join(", ") : "Yok"}\n- Tahmini Aralık: ${range}\nDetaylı kapsam ve teklif alabilir miyim?`,
  },
  ar: {
    badge: "حاسبة تكلفة المشروع التفاعلية",
    heading: "احسب التكلفة التقديرية لمشروعك في 15 ثانية",
    sub: "اختر مواصفات مشروعك لتظهر لك التكلفة التقديرية ومدة التسليم فورًا، ثم أرسل الخطة بضغطة واحدة عبر واتساب.",
    step1: "1. نوع المشروع",
    step2: "2. عدد اللغات",
    step3: "3. مزايا إضافية (اختياري)",
    estimateLabel: "النطاق السعري التقديري",
    includedNote: "باقة الشركات تشمل أصلاً حتى 10 لغات ولوحة التحكم وSEO التقني وتتبع الإعلانات، لذلك اختياراتك لا ترفع السعر. موقع البداية من 350 دولاراً (9,500 ليرة).",
    timelineLabel: "مدة التسليم المتوقعة",
    cta: "أرسل هذه الخطة عبر واتساب",
    milestonesTitle: "نظام الدفع الآمن على 3 مراحل + الضمان",
    milestones: [
      { pct: "30%", title: "عند البدء", desc: "بعد الاتفاق الواضح على النطاق وخطة العمل." },
      { pct: "40%", title: "المعاينة الحية", desc: "بعد مراجعتك وموافقتك على النسخة التجريبية." },
      { pct: "30%", title: "الإطلاق النهائي", desc: "عند نشر الموقع والتأكد من السرعة والموبايل." },
    ],
    guarantees: [
      "ملكية الكود المصدري 100% لك",
      "ضمان التوافق الكامل مع الموبايل والسرعة",
      "دعم فني مجاني لمدة 30 يومًا بعد الإطلاق",
    ],
    types: {
      landing: { label: "صفحة هبوط / موقع مطعم QR", timeline: "المحتوى أولاً، بناء على مراحل، معاينة حية" },
      corporate: { label: "موقع شركات / عيادة", timeline: "نطاق مكتوب، معاينات مرحلية، لوحة عند الإطلاق" },
      custom: { label: "نظام خاص / متجر إلكتروني", timeline: "مراحل حسب النطاق، بخطة مكتوبة" },
    },
    langs: {
      single: "لغة واحدة",
      multi3: "2–3 لغات",
      multi10: "5–10 لغات (مع RTL)",
    },
    addons: {
      admin: "لوحة تحكم للأسعار والمحتوى",
      seo: "SEO تقني وSchema.org",
      ads: "تركيب تتبع إعلانات جوجل",
    },
    buildMessage: (typeLabel, langLabel, addonLabels, range) =>
      `مرحباً حامد، قمت بحساب تكلفة مشروعي من الحاسبة:\n- النوع: ${typeLabel}\n- اللغات: ${langLabel}\n- الإضافات: ${addonLabels.length ? addonLabels.join("، ") : "بدون"}\n- النطاق التقديري: ${range}\nأود تأكيد السعر النهائي وبدء التنفيذ.`,
  },
  en: {
    badge: "Interactive Project Cost Estimator",
    heading: "Estimate Your Project Cost in 15 Seconds",
    sub: "Select your project scope to see an instant budget range and delivery timeline. Send your exact configuration on WhatsApp in one click.",
    step1: "1. Project Type",
    step2: "2. Languages",
    step3: "3. Optional Add-ons",
    estimateLabel: "Estimated Budget Range",
    includedNote: "The corporate package already includes up to 10 languages, the admin panel, technical SEO and Ads tracking, so these choices do not raise the price. Starter sites begin at $350 (₺9,500).",
    timelineLabel: "Estimated Timeline",
    cta: "Send This Plan on WhatsApp",
    milestonesTitle: "Safe 3-Stage Milestone Payment & Guarantees",
    milestones: [
      { pct: "30%", title: "Kickoff", desc: "Starts once scope and deliverables are agreed." },
      { pct: "40%", title: "Live Staging Review", desc: "Paid only after you review and approve the live preview." },
      { pct: "30%", title: "Final Launch", desc: "Released once deployed, tested, and verified." },
    ],
    guarantees: [
      "100% source code ownership",
      "Mobile UX & speed performance verified before launch",
      "30 days of free post-launch technical support",
    ],
    types: {
      landing: { label: "Landing Page / Restaurant QR Menu", timeline: "Content first, staged build, live preview" },
      corporate: { label: "Corporate / Clinic Website", timeline: "Written scope, staged previews, panel at launch" },
      custom: { label: "Custom System / E-Commerce", timeline: "Milestones planned by scope, agreed in writing" },
    },
    langs: {
      single: "1 Language",
      multi3: "2–3 Languages",
      multi10: "5–10 Languages (incl. RTL)",
    },
    addons: {
      admin: "Admin Panel (Prices/Content)",
      seo: "Technical SEO & Schema.org",
      ads: "Google Ads Conversion Tracking",
    },
    buildMessage: (typeLabel, langLabel, addonLabels, range) =>
      `Hi Hamed, I estimated my project on your site:\n- Project: ${typeLabel}\n- Languages: ${langLabel}\n- Add-ons: ${addonLabels.length ? addonLabels.join(", ") : "None"}\n- Estimate: ${range}\nCould we confirm scope and timeline?`,
  },
};

export function ProjectCostCalculator({
  lang,
  page,
  slug,
}: {
  lang: string;
  page: "hire" | "service";
  slug?: string;
}) {
  const safeLang: Lang = lang === "ar" || lang === "tr" ? lang : "en";
  const isRTL = safeLang === "ar";
  const copy = COPY[safeLang];

  const [projectType, setProjectType] = useState<ProjectTypeId>("corporate");
  const [langTier, setLangTier] = useState<LangTierId>("single");
  const [addons, setAddons] = useState<AddonId[]>([]);

  const toggleAddon = (id: AddonId) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isTRY = safeLang === "tr";
  // The published corporate package already includes up to 10 languages,
  // admin panel, technical SEO/Schema and Ads tracking, so the calculator
  // must not charge those again on top of the ₺19,500 / $750 starting price.
  const corporateIncludesExtras = projectType === "corporate";
  const totalFor = (currency: "try" | "usd") => {
    const base = currency === "try" ? BASE_TRY[projectType] : BASE_USD[projectType];
    const langCost = corporateIncludesExtras ? 0 : currency === "try" ? LANG_TRY[langTier] : LANG_USD[langTier];
    const addonsCost = corporateIncludesExtras ? 0 : addons.reduce(
      (sum, id) => sum + (currency === "try" ? ADDON_TRY[id] : ADDON_USD[id]),
      0
    );
    return base + langCost + addonsCost;
  };
  const fmt = (n: number, currency: "try" | "usd") => {
    if (currency === "usd") return `$${n.toLocaleString("en-US")}`;
    if (safeLang === "tr") return `₺${n.toLocaleString("tr-TR")}`;
    if (safeLang === "ar") return `${n.toLocaleString("en-US")} ليرة`;
    return `₺${n.toLocaleString("en-US")}`;
  };
  const startingWord = safeLang === "ar" ? "تبدأ من " : safeLang === "tr" ? "" : "from ";
  const startingSuffix = safeLang === "tr" ? "'den başlayan" : "";
  const rangeFor = (currency: "try" | "usd") => {
    const min = totalFor(currency);
    const base = currency === "try" ? BASE_TRY[projectType] : BASE_USD[projectType];
    if (min === base) return `${startingWord}${fmt(min, currency)}${startingSuffix}`;
    const max = Math.round((min * 1.25) / (currency === "try" ? 500 : 50)) * (currency === "try" ? 500 : 50);
    return `${fmt(min, currency)} – ${fmt(max, currency)}`;
  };
  const rangeText = isTRY
    ? rangeFor("try")
    : `${rangeFor("usd")} (${rangeFor("try")})`;
  const selectedType = copy.types[projectType];
  const selectedLangLabel = copy.langs[langTier];
  const selectedAddonLabels = addons.map((a) => copy.addons[a]);

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    copy.buildMessage(
      selectedType.label,
      selectedLangLabel,
      selectedAddonLabels,
      rangeText
    )
  )}`;

  const handleSendPlan = () => {
    try {
      void import("@vercel/analytics").then(({ track }) => {
        track("cta_whatsapp_click", {
          lang: safeLang,
          page,
          slug: slug || "hire",
          source: "cost_calculator",
          projectType,
        });
        track("calculator_whatsapp_send", {
          lang: safeLang,
          page,
          slug: slug || "hire",
          path: window.location.pathname,
          projectType,
        });
      });
    } catch {
      // Analytics must never block navigation
    }
  };

  return (
    <section
      id="calculator"
      dir={isRTL ? "rtl" : "ltr"}
      className="px-5 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 border-b border-border"
    >
      <div className="max-w-7xl mx-auto w-full space-y-10">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-secondary mb-3">
            <Calculator className="w-4 h-4 shrink-0" />
            <span>{copy.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            {copy.heading}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
            {copy.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-6 p-5 sm:p-7 border border-border bg-surface">
            {/* Step 1 */}
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
                {copy.step1}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(["landing", "corporate", "custom"] as ProjectTypeId[]).map((id) => {
                  const active = projectType === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setProjectType(id)}
                      className={`p-3.5 text-start border text-xs sm:text-sm font-medium transition-colors min-h-[48px] ${
                        active
                          ? "border-secondary bg-secondary/15 text-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-secondary/50"
                      }`}
                    >
                      {copy.types[id].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
                {copy.step2}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(["single", "multi3", "multi10"] as LangTierId[]).map((id) => {
                  const active = langTier === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setLangTier(id)}
                      className={`p-3 text-start border text-xs sm:text-sm font-medium transition-colors min-h-[44px] ${
                        active
                          ? "border-secondary bg-secondary/15 text-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-secondary/50"
                      }`}
                    >
                      {copy.langs[id]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
                {copy.step3}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(["admin", "seo", "ads"] as AddonId[]).map((id) => {
                  const active = addons.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleAddon(id)}
                      className={`flex items-center gap-2 p-3 text-start border text-xs sm:text-sm font-medium transition-colors min-h-[44px] ${
                        active
                          ? "border-secondary bg-secondary/15 text-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-secondary/50"
                      }`}
                    >
                      <span
                        className={`w-4 h-4 flex items-center justify-center border shrink-0 ${
                          active ? "border-secondary bg-secondary text-background" : "border-border"
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                      </span>
                      <span>{copy.addons[id]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Estimate Output */}
          <div className="lg:col-span-5 p-6 sm:p-7 border border-accent bg-surface-2 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">
                {copy.estimateLabel}
              </p>
              <div
                dir={isRTL ? "rtl" : "ltr"}
                className="text-2xl sm:text-3xl font-bold tracking-tight accent-text tabular-nums mb-4"
              >
                {rangeText}
              </div>

              {corporateIncludesExtras && (
                <p className="text-xs sm:text-sm text-muted-foreground mb-4">{copy.includedNote}</p>
              )}

              <div className="flex items-center justify-between py-3 border-y border-border/70 text-xs sm:text-sm">
                <span className="text-muted-foreground">{copy.timelineLabel}</span>
                <span className="font-mono font-semibold text-foreground">
                  {selectedType.timeline}
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>{selectedType.label}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>{selectedLangLabel}</span>
                </li>
                {selectedAddonLabels.map((lbl) => (
                  <li key={lbl} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                    <span>{lbl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="whatsapp"
              onClick={handleSendPlan}
              className={tactileButtonClasses(
                "primary",
                "w-full flex items-center justify-center gap-2 py-3.5 px-4 text-xs sm:text-sm tracking-wide text-center min-h-[48px]"
              )}
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{copy.cta}</span>
            </a>
          </div>
        </div>

        {/* 3-Stage Milestone Payment & Risk Reversal */}
        <div className="p-5 sm:p-7 border border-border bg-surface/80">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-secondary mb-5">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{copy.milestonesTitle}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {copy.milestones.map((m) => (
              <div key={m.title} className="p-4 border border-border bg-background/60">
                <div className="flex items-baseline gap-2 mb-1.5">
                  <span dir="ltr" className="text-xl font-bold text-secondary">
                    {m.pct}
                  </span>
                  <span className="text-sm font-bold text-foreground">{m.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
            {copy.guarantees.map((g) => (
              <span key={g} className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-secondary shrink-0" />
                <span>{g}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
