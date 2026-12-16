export type SilaFeature = {
  icon: string;
  title: string;
  description: string;
};

export type SilaAppData = {
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  downloadLabel: string;
  watchDemoLabel: string;
  watchPromoLabel: string;
  versionLabel: string;
  sizeLabel: string;
  languagesLabel: string;
  freeLabel: string;
  featuresLabel: string;
  featuresHeading: string;
  features: SilaFeature[];
  videosLabel: string;
  videosHeading: string;
  demoVideoTitle: string;
  promoVideoTitle: string;
  techLabel: string;
  techHeading: string;
  techStack: string[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  androidOnly: string;
  breadcrumbHome: string;
  breadcrumbApps: string;
  installTitle: string;
  installSteps: string[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  relatedTitle: string;
  relatedHire: string;
  relatedHamedPrint: string;
};

export const SILA_VERSION = "4.1.0";
export const SILA_SIZE = "~81MB";
export const SILA_LANGUAGES = ["العربية", "Türkçe", "English", "Français"];

// ──────────────────────────────────────────
// Download & Video URLs
// ──────────────────────────────────────────
export const SILA_DOWNLOAD_URL = "https://github.com/7amed3li/Sila/releases/download/4.1.0/Sila.apk";
export const SILA_DEMO_VIDEO_URL = "https://www.youtube.com/embed/8mgO8QjJ0wM";
export const SILA_PROMO_VIDEO_URL = "https://www.youtube.com/embed/9KujvcqH184";
// Canonical watch pages (schema contentUrl; the embed URLs above stay in embedUrl and the iframes)
export const SILA_DEMO_VIDEO_WATCH_URL = "https://www.youtube.com/shorts/8mgO8QjJ0wM";
export const SILA_PROMO_VIDEO_WATCH_URL = "https://www.youtube.com/watch?v=9KujvcqH184";

export const silaAppData: Record<string, SilaAppData> = {
  en: {
    metaTitle: "Download Sila Islamic App for Android | Prayer, Quran & Azkar",
    metaDescription:
      "Download Sila Islamic App: prayer times with automatic Adhan, Quran reader, interactive Hifz, AI recitation verification, daily Azkar, and Ibadah tracking.",
    heroTitle: "Sila Islamic App",
    heroSubtitle: "Your Complete Prayer Times & Quran Companion",
    heroDescription:
      "Prayer times with automatic Adhan, Quran reader, interactive Hifz memorization, AI-powered recitation verification, daily Azkar, and Ibadah tracking, all in one beautifully crafted app.",
    downloadLabel: "Download APK",
    watchDemoLabel: "Watch Demo",
    watchPromoLabel: "Watch Promo",
    versionLabel: "Version",
    sizeLabel: "Size",
    languagesLabel: "Languages",
    freeLabel: "Free",
    featuresLabel: "Features",
    featuresHeading: "Everything You Need",
    features: [
      {
        icon: "prayer",
        title: "Prayer Times & Adhan",
        description:
          "Accurate prayer times based on your GPS location with automatic Adhan notifications. Supports multiple calculation methods.",
      },
      {
        icon: "quran",
        title: "Quran Reader",
        description:
          "Full Quran with beautiful Uthmanic script, smooth page navigation, and comfortable reading experience.",
      },
      {
        icon: "hifz",
        title: "Interactive Hifz System",
        description:
          "Memorize the Quran using the Interactive Shadow Method, a proven technique that guides you word by word.",
      },
      {
        icon: "tasmi",
        title: "AI-Powered Tasmi",
        description:
          "Recite what you've memorized and let the AI verify your accuracy in real-time using Speech-to-Text technology.",
      },
      {
        icon: "azkar",
        title: "Azkar & Daily Wird",
        description:
          "Morning and evening Azkar with counter, plus customizable daily Wird to build consistent worship habits.",
      },
      {
        icon: "tracker",
        title: "Ibadah Tracker",
        description:
          "Track your daily worship activities (prayers, Quran reading, Azkar) and monitor your spiritual progress.",
      },
    ],
    videosLabel: "See It In Action",
    videosHeading: "Sila Islamic App Preview",
    demoVideoTitle: "Sila Islamic App Demo. Full Walkthrough",
    promoVideoTitle: "Sila Islamic App. Official Promo",
    techLabel: "Built With",
    techHeading: "Technology Stack",
    techStack: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Firebase",
      "Isar Database",
      "Speech-to-Text",
      "Adhan API",
      "GPS / Geolocation",
      "Local Notifications",
      "Easy Localization",
    ],
    ctaTitle: "Download Sila Now",
    ctaDescription:
      "Transform your phone into a complete Islamic companion. Free, no ads, no account required.",
    ctaButton: "Download for Android",
    androidOnly: "Currently available for Android only",
    installTitle: "Install Sila on Android",
    installSteps: [
      "Download the Sila APK from the official GitHub release.",
      "Open the downloaded file and allow installation when Android asks.",
      "Open Sila, choose your language, and allow location only if you want prayer times for your area.",
    ],
    faqTitle: "Questions before you install",
    faqs: [
      { question: "Is Sila free?", answer: "Yes. Sila is free, has no ads, and does not require an account." },
      { question: "Is Sila on Google Play?", answer: "The current Android release is distributed as an APK through GitHub Releases. Use the download button on this page." },
      { question: "What does Sila include?", answer: "Prayer times and Adhan, Quran reading, interactive Hifz, AI recitation checking, Azkar, and Ibadah tracking." },
    ],
    relatedTitle: "More from Hamed",
    relatedHire: "Hire Hamed for a website or app",
    relatedHamedPrint: "See HamedPrint",
    breadcrumbHome: "Home",
    breadcrumbApps: "Apps",
  },

  ar: {
    metaTitle: "تحميل تطبيق صِلة الإسلامي لأندرويد | الصلاة والقرآن والأذكار",
    metaDescription:
      "حمّل تطبيق صلة الإسلامي المجاني: مواقيت صلاة دقيقة مع أذان تلقائي، قارئ القرآن الكريم، حفظ تفاعلي، تسميع بالذكاء الاصطناعي، وأذكار الصباح والمساء.",
    heroTitle: "تطبيق صِلَة",
    heroSubtitle: "تطبيق صلة الإسلامي: رفيقك لصلاتك وقرآنك",
    heroDescription:
      "مواقيت الصلاة مع أذان تلقائي، قراءة القرآن الكريم، حفظ تفاعلي بطريقة الظل، تسميع بالذكاء الاصطناعي، أذكار يومية، وتتبع العبادات، كل ذلك في تطبيق واحد جميل.",
    downloadLabel: "تحميل التطبيق",
    watchDemoLabel: "شاهد الديمو",
    watchPromoLabel: "شاهد الإعلان",
    versionLabel: "الإصدار",
    sizeLabel: "الحجم",
    languagesLabel: "اللغات",
    freeLabel: "مجاني",
    featuresLabel: "المميزات",
    featuresHeading: "كل ما تحتاجه في تطبيق واحد",
    features: [
      {
        icon: "prayer",
        title: "مواقيت الصلاة والأذان",
        description:
          "مواقيت صلاة دقيقة بناءً على موقعك الجغرافي مع إشعارات أذان تلقائية. يدعم طرق حساب متعددة.",
      },
      {
        icon: "quran",
        title: "قارئ القرآن الكريم",
        description:
          "القرآن الكريم كاملاً بخط عثماني جميل، مع تنقل سلس بين الصفحات وتجربة قراءة مريحة.",
      },
      {
        icon: "hifz",
        title: "نظام الحفظ التفاعلي",
        description:
          "احفظ القرآن الكريم بطريقة الظل التفاعلية، تقنية مثبتة ترشدك كلمة بكلمة.",
      },
      {
        icon: "tasmi",
        title: "تسميع بالذكاء الاصطناعي",
        description:
          "سمّع ما حفظته ودع الذكاء الاصطناعي يتحقق من دقتك في الوقت الفعلي باستخدام تقنية تحويل الكلام إلى نص.",
      },
      {
        icon: "azkar",
        title: "الأذكار والورد اليومي",
        description:
          "أذكار الصباح والمساء مع عدّاد، بالإضافة إلى ورد يومي قابل للتخصيص لبناء عادات عبادة ثابتة.",
      },
      {
        icon: "tracker",
        title: "تتبع العبادات",
        description:
          "تتبع عباداتك اليومية (الصلوات، قراءة القرآن، الأذكار) وراقب تقدمك الروحي.",
      },
    ],
    videosLabel: "شاهد التطبيق",
    videosHeading: "معاينة تطبيق صلة الإسلامي",
    demoVideoTitle: "تطبيق صلة الإسلامي - ديمو كامل (Sila Islamic App)",
    promoVideoTitle: "تطبيق صلة الإسلامي - الإعلان الرسمي (Sila Islamic App)",
    techLabel: "مبني بـ",
    techHeading: "التقنيات المستخدمة",
    techStack: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Firebase",
      "Isar Database",
      "Speech-to-Text",
      "Adhan API",
      "GPS / تحديد الموقع",
      "إشعارات محلية",
      "Easy Localization",
    ],
    ctaTitle: "حمّل صلة الآن",
    ctaDescription:
      "حوّل هاتفك إلى رفيق إسلامي شامل. مجاني، بدون إعلانات، بدون حساب.",
    ctaButton: "تحميل لأندرويد",
    androidOnly: "متاح حالياً لأندرويد فقط",
    installTitle: "تثبيت صِلة على أندرويد",
    installSteps: [
      "حمّل ملف APK من إصدار GitHub الرسمي.",
      "افتح الملف واسمح بالتثبيت لما أندرويد يطلب.",
      "افتح صِلة واختار لغتك، واسمح بالموقع بس لو عايز مواقيت صلاة منطقتك.",
    ],
    faqTitle: "أسئلة قبل التثبيت",
    faqs: [
      { question: "هل تطبيق صِلة مجاني؟", answer: "أيوه. صِلة مجاني، من غير إعلانات، ومش محتاج حساب." },
      { question: "هل صِلة موجود على Google Play؟", answer: "الإصدار الحالي لأندرويد بيتوزع كملف APK من GitHub Releases. استخدم زر التحميل في الصفحة دي." },
      { question: "تطبيق صِلة فيه إيه؟", answer: "مواقيت الصلاة والأذان، قراءة القرآن، الحفظ التفاعلي، التسميع بالذكاء الاصطناعي، الأذكار، وتتبع العبادات." },
    ],
    relatedTitle: "شغل تاني من حامد",
    relatedHire: "اطلب موقع أو تطبيق من حامد",
    relatedHamedPrint: "شوف HamedPrint",
    breadcrumbHome: "الرئيسية",
    breadcrumbApps: "التطبيقات",
  },

  tr: {
    metaTitle: "Sıla İslami Uygulamasını Android için İndirin | Namaz, Kur'an ve Zikir",
    metaDescription:
      "Sıla İslami Uygulamasını indirin: doğru namaz vakitleri, otomatik ezan, Kur'an okuyucu, interaktif hıfz, yapay zeka ile tilavet kontrolü ve günlük zikirler.",
    heroTitle: "Sıla İslami Uygulaması",
    heroSubtitle: "Eksiksiz Namaz Vakitleri ve Kur'an Yardımcınız",
    heroDescription:
      "Otomatik ezanlı namaz vakitleri, Kur'an okuyucu, interaktif hıfz ezberleme, yapay zeka destekli tilavet doğrulama, günlük zikirler ve ibadet takibi, hepsi güzel tasarlanmış tek bir uygulamada.",
    downloadLabel: "APK İndir",
    watchDemoLabel: "Demoyu İzle",
    watchPromoLabel: "Tanıtımı İzle",
    versionLabel: "Sürüm",
    sizeLabel: "Boyut",
    languagesLabel: "Diller",
    freeLabel: "Ücretsiz",
    featuresLabel: "Özellikler",
    featuresHeading: "İhtiyacınız Olan Her Şey",
    features: [
      {
        icon: "prayer",
        title: "Namaz Vakitleri ve Ezan",
        description:
          "GPS konumunuza dayalı doğru namaz vakitleri ve otomatik ezan bildirimleri. Birden fazla hesaplama yöntemini destekler.",
      },
      {
        icon: "quran",
        title: "Kur'an Okuyucu",
        description:
          "Güzel Osmanlı hattıyla tam Kur'an, akıcı sayfa geçişleri ve konforlu okuma deneyimi.",
      },
      {
        icon: "hifz",
        title: "İnteraktif Hıfz Sistemi",
        description:
          "İnteraktif Gölge Yöntemi ile Kur'an ezberleyin, sizi kelime kelime yönlendiren kanıtlanmış bir teknik.",
      },
      {
        icon: "tasmi",
        title: "Yapay Zeka Destekli Dinleme",
        description:
          "Ezberlediğinizi okuyun ve yapay zekanın konuşmadan metne teknolojisi ile doğruluğunuzu gerçek zamanlı olarak doğrulamasına izin verin.",
      },
      {
        icon: "azkar",
        title: "Zikirler ve Günlük Vird",
        description:
          "Sayaçlı sabah ve akşam zikirleri, ayrıca tutarlı ibadet alışkanlıkları oluşturmak için özelleştirilebilir günlük vird.",
      },
      {
        icon: "tracker",
        title: "İbadet Takipçisi",
        description:
          "Günlük ibadetlerinizi takip edin (namazlar, Kur'an okuma, zikirler) ve manevi ilerlemenizi izleyin.",
      },
    ],
    videosLabel: "Uygulamayı Görün",
    videosHeading: "Sıla İslami Uygulama Önizlemesi",
    demoVideoTitle: "Sıla İslami Uygulaması Demosu. Tam İnceleme",
    promoVideoTitle: "Sıla İslami Uygulaması. Resmi Tanıtım",
    techLabel: "Kullanılan Teknolojiler",
    techHeading: "Teknoloji Yığını",
    techStack: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Firebase",
      "Isar Veritabanı",
      "Konuşmadan Metne",
      "Ezan API",
      "GPS / Konum",
      "Yerel Bildirimler",
      "Easy Localization",
    ],
    ctaTitle: "Sıla'yı Şimdi İndirin",
    ctaDescription:
      "Telefonunuzu eksiksiz bir İslami yardımcıya dönüştürün. Ücretsiz, reklamsız, hesap gerektirmez.",
    ctaButton: "Android İçin İndir",
    androidOnly: "Şu anda yalnızca Android için mevcuttur",
    installTitle: "Sıla'yı Android'e kurun",
    installSteps: [
      "Sıla APK dosyasını resmi GitHub sürümünden indirin.",
      "İndirilen dosyayı açın ve Android sorduğunda kuruluma izin verin.",
      "Sıla'yı açın, dilinizi seçin ve yalnızca bölgenizin namaz vakitlerini istiyorsanız konuma izin verin.",
    ],
    faqTitle: "Kurulumdan önce sorular",
    faqs: [
      { question: "Sıla ücretsiz mi?", answer: "Evet. Sıla ücretsizdir, reklam yoktur ve hesap gerekmez." },
      { question: "Sıla Google Play'de var mı?", answer: "Güncel Android sürümü GitHub Releases üzerinden APK olarak dağıtılıyor. Bu sayfadaki indirme düğmesini kullanın." },
      { question: "Sıla'da neler var?", answer: "Namaz vakitleri ve ezan, Kur'an okuma, interaktif hıfz, yapay zeka ile tilavet kontrolü, zikirler ve ibadet takibi." },
    ],
    relatedTitle: "Hamed'den daha fazlası",
    relatedHire: "Web sitesi veya uygulama için Hamed'i işe alın",
    relatedHamedPrint: "HamedPrint'i görün",
    breadcrumbHome: "Ana Sayfa",
    breadcrumbApps: "Uygulamalar",
  },
};

export function getSilaAppData(lang: string): SilaAppData {
  return silaAppData[lang] || silaAppData.en;
}
