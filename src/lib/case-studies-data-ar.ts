import type { CaseStudy } from './types';

export const caseStudies: CaseStudy[] = [
  {
    slug: "qr-attendance-system",
    title: "نظام تسجيل الحضور بالـ QR",
    metaTitle: "دراسة حالة: نظام حضور QR | حامد محمد",
    metaDescription:
      "بنى حامد محمد نظام تسجيل حضور بـ QR لـ1,713 مستخدم (1,666 طالب و40 أكاديمي و7 مسؤولين) في 6 كليات، مع تقليل وقت الاستجابة بنسبة 98% وقاطع دائرة للحماية من التوقف.",
    category: "نظام متكامل · هندسة الأداء (Performance Engineering)",
    year: "2025–2026",
    tags: ["Node.js", "React.js", "PostgreSQL", "Redis", "Docker", "QR", "لوحة تحكم للمدير"],
    heroStat: { value: "1,713", label: "مستخدم فعلي على النظام" },
    problem:
      "كانت إحدى الجامعات بحاجة إلى تتبع حضور آلاف الطلاب عبر 6 كليات مختلفة. كانت العملية الحالية يدوية، دفاتر ورقية، وجداول بيانات، وإهدار كبير لوقت المحاضرين. كان على النظام الجديد أن يتعامل مع ذروة الاستخدام عندما يقوم مئات الطلاب بمسح الكود في نفس اللحظة بداية المحاضرة، وأن يعمل على أي هاتف بدون تطبيق، ويوفر للإدارة لوحة تحكم لعرض وتصدير السجلات، وأن يبقى متاحاً بنسبة 100% خلال ساعات العمل.",
    solution:
      "صمم حامد وبنى نظاماً متكاملاً يعتمد على الـ QR. يمسح الطلاب كود QR المعروض في القاعة، يفتح في المتصفح، يسجل حضورهم فوراً، ثم يُغلق. كل كود QR محدد بوقت قصير لمنع الغش والمشاركة. يسجل المحاضرون والمديرون الدخول إلى لوحة تحكم لرؤية السجلات، وإنشاء التقارير، وإدارة النظام. وعلى جانب الخادم، بنى حامد مسار تحقق هجين: فحوصات سريعة في الذاكرة (In-memory) للسرعة، وتأكيد من قاعدة البيانات للدقة، مع آلية احتياطية (Fallback) في حالة تعطل أي جزء. تمت إضافة التخزين المؤقت (Redis) لتقليل الحمل على قاعدة البيانات بشكل كبير في أوقات ذروة الاستخدام.",
    architectureDecisions: [
      {
        decision: "واجهة خلفية بـ Express 5 مع Opossum Circuit Breaker وفحص أمان تلقائي في CI",
        tradeOff: "تم اختيار Opossum circuit breaker وHelmet وexpress-rate-limit وفحص DAST (run-dast.js) و@nodesecure/js-x-ray بدلًا من الاكتفاء بـ middleware أساسي.",
        impact: "يمنع الانهيار المتسلسل أثناء ذروة مسح الطلاب المتزامن ويكشف الثغرات قبل النشر للإنتاج.",
      },
      {
        decision: "مخطط PostgreSQL + Prisma 6 بقيود تفرد مركبة وفهارس أداء",
        tradeOff: "تم نمذجة الكليات والأقسام والمقررات وتسجيلات الطلاب علائقيًا مع @@unique([ders_id, ogrenci_id, alinma_tipi]) وفهارس مخصصة وحذف ناعم (soft-delete) وترحيلات SQL مؤرخة بدلًا من NoSQL غير مهيكل.",
        impact: "يضمن صفر تكرار في سجلات الحضور وسرعة استعلام عالية على مستوى جامعة كاملة.",
      },
      {
        decision: "لوحة تحكم منفصلة بـ React 18 + Vite + TanStack Query + Ant Design مع هرم اختبارات كامل",
        tradeOff: "فصل لوحة الإدارة (TanStack Query، خرائط Leaflet، تقارير jsPDF/ExcelJS، اختبارات Vitest وPlaywright) عن API (اختبارات عقود وحمل Jest/Supertest + مراقبة Prometheus/Grafana/Loki).",
        impact: "تجربة سريعة ومخزنة مؤقتًا لأعضاء هيئة التدريس مع تحقق قابل لإعادة التشغيل قبل كل إصدار.",
      },
    ],
    architectureArticle: {
      label: "معمارية نظام حضور QR يتحمل مئات المسحات بالثانية: 98% سرعة أعلى وقاطع دائرة للحماية من التوقف",
      slug: "qr-attendance-system-architecture-scale",
    },
    technologies: [
      "Node.js + Express.js (واجهة الـ API الخلفية)",
      "React.js (واجهة المستخدم للطلاب)",
      "React.js + لوحة تحكم (لوحة تحكم الكادر الجامعي)",
      "PostgreSQL (قاعدة بيانات الطلاب وسجلات الحضور)",
      "Redis (طبقة التخزين المؤقت للتعامل مع ضغط الزوار)",
      "Docker (نشر النظام عبر الحاويات)",
      "JWT (رموز QR مشفرة ومؤقتة)",
      "Opossum (نمط قاطع الدائرة Circuit Breaker مع رجوع تلقائي)",
    ],
    results: [
      {
        metric: "تخفيض وقت الاستجابة 98%",
        description: "انخفض وقت استجابة الـ API من 94.91ms إلى 1.53ms فقط بعد تطبيق Redis وتحسين الاستعلامات.",
      },
      {
        metric: "+6100% زيادة في معدل المعالجة",
        description: "يتعامل النظام الآن مع 653 طلباً في الثانية، قادر على معالجة مسح مئات الطلاب للكود في نفس اللحظة.",
      },
      {
        metric: "1,713 مستخدم نشط (1,666 طالب + 40 أكاديمي + 7 مسؤولين)",
        description: "يعمل النظام حالياً للطلاب والكادر التعليمي في 6 كليات.",
      },
      {
        metric: "قاطع دائرة ورجوع تلقائي",
        description: "يضمن نمط قاطع الدائرة (Circuit Breaker) استمرار النظام في العمل حتى إذا واجهت خدمة خلفية معينة مشاكل.",
      },
      {
        metric: "38 مجموعة اختبارات",
        description: "مجموعة اختبارات شاملة تغطي مسارات التحقق، وسيناريوهات الفشل، والحالات الشاذة.",
      },
      {
        metric: "معالجة 18 نتيجة أمنية",
        description: "التقط الفحص الأمني (SAST/DAST) 18 نتيجة وتمت معالجتها قبل إطلاق النظام الفعلي.",
      },
      {
        metric: "313 اختباراً آلياً",
        description: "مجموعة من 313 اختباراً تغطي مسارات التحقق وسيناريوهات الفشل والحالات الشاذة.",
      },
      {
        metric: "نقل 25,019 سجلاً",
        description: "تم نقل سجلات الطلاب والحضور الموجودة إلى النظام الجديد ضمن عملية الإطلاق.",
      },
    ],
    clientProof:
      "هذا نظام حقيقي يعمل يومياً للطلاب وأعضاء هيئة التدريس في جامعة توقات غازي عثمان باشا، بتركيا، وليس مجرد نموذج تجريبي.",
    cta: "إذا كنت بحاجة إلى نظام حضور لمدرستك، أو شركتك، أو لفعالية تنظمها، حامد يستطيع بناءه لك.",
    liveUrl: "https://yzdd.gop.edu.tr/qr-ui/",
  },
  {
    slug: "kardesler-restaurant-platform",
    title: "كاردشلر جيهانغير: منصة المطاعم الرقمية الإنتاجية",
    metaTitle: "دراسة حالة منصة كاردشلر جيهانغير | حامد محمد",
    metaDescription: "كيف بنى حامد محمد منصة رقمية إنتاجية لمطعم تركي عريق في إسطنبول عمره 28 عاماً. 11 لغة، طلب مباشر عبر واتساب، تحويل عملات لحظي، و ~100 زائر يومياً.",
    category: "نظام متكامل · Next.js · موقع تجاري حي يعمل فعلياً",
    year: "2026",
    tags: ["Next.js 16", "React 19", "Supabase", "Tailwind CSS v4", "Schema.org SEO", "11 لغة", "تحويل عملات حي", "طلب واتساب"],
    heroStat: { value: "+100", label: "زائر يومياً على بيئة الإنتاج الحية" },
    problem: "مطعم كاردشلر كباب وكافيه هو مطعم عريق يعمل منذ 28 عاماً في حي جيهانغير بإسطنبول، أحد أكثر الأحياء السياحية حيوية قرب ميدان تقسيم. كان المطعم يعتمد على موقع ووردبريس (WordPress) قديم وبطيء وغير متوافق مع الهواتف المحمولة، وكان متاحاً باللغة التركية فقط. كانت قائمة الطعام عبارة عن ملف PDF ثابت يصعب على السياح قراءته أو التنقل فيه، ولم يكن بإمكان المالك تحديث الأسعار دون الاستعانة بمطور في كل مرة. كما افتقر الموقع تماماً للبيانات المنظمة (Structured Data) لمحركات البحث، مما جعله شبه خفي أمام السياح الأجانب الباحثين عن مطاعم في المنطقة.",
    solution: "تم بناء منصة مطاعم رقمية متكاملة وفائقة السرعة من الصفر باستخدام Next.js 16 (App Router) و React 19 و Tailwind CSS v4 مع Supabase كقاعدة بيانات ومصادقة. تم دعم التوجيه الديناميكي لـ 11 لغة (التركية، الإنجليزية، العربية، الروسية، الفرنسية، الفارسية، الألمانية، الإيطالية، الإسبانية، الصينية، الكورية) مع دعم كامل لوسوم hreflang. بناء محول عملات لحظي لـ 6 عملات (TRY, USD, EUR, GBP, RUB, SAR) عبر واجهة برمجة تطبيقات لأسعار الصرف المباشرة. تنفيذ نظام طلب مباشر عبر واتساب مع قوالب رسائل مخصصة تلقائياً بلغة الزائر وسلة مشتريات سلسة. إنشاء لوحة تحكم مخصصة للمالك لإدارة وتحديث الأسعار وتوافر الأطباق فوراً دون كتابة سطر كود واحد. إتمام عملية ترحيل كاملة من موقع WordPress القديم عبر أكثر من 25 قاعدة إعادة توجيه دائمة (301 Permanent Redirects) للحفاظ على أرشفة جوجل وروابطه. تطبيق سيو محلي متقدم وشامل: بيانات منظمة Schema.org لأنواع (Restaurant, Menu, ImageGallery, BreadcrumbList, WebSite)، ووسوم Open Graph، وبطاقات تويتر، وخريطة موقع ديناميكية (Dynamic Sitemap)، وروابط أساسية (Canonical URLs).",
    architectureDecisions: [
      {
        decision: "سياسة CSP صارمة محصورة بمسار الإدارة + حد لمحاولات تسجيل الدخول",
        tradeOff: "تطبيق Content-Security-Policy صارمة حصريًا على /admin/:path* مع مسار /api/admin/login-rate-limit بدلًا من CSP عامة تعطل أكواد تتبع إعلانات جوجل وGTM.",
        impact: "يحمي لوحة تعديل الأسعار والمنيو من هجمات XSS وتخمين كلمات المرور مع الحفاظ على تتبع التحويلات بنسبة 100%.",
      },
      {
        decision: "طلب مباشر عبر واتساب بدون عمولة + APIs لحظية للأسعار والعملات",
        tradeOff: "بناء /api/prices و/api/rates وتنسيق رسائل واتساب بلغة العميل بدلًا من ربط بوابات توصيل تقتطع عمولة 25–35%.",
        impact: "إبقاء القائمة كاملة محدثة عبر 11 لغة و6 عملات مع توجيه الطلبات مباشرة إلى واتساب المطعم.",
      },
      {
        decision: "إعادة توجيه دائمة 301 من WordPress + تخزين مؤقت غير قابل للتغيير للأصول",
        tradeOff: "إعداد قواعد 301 في next.config لمسارات WordPress القديمة (/wp-admin، /wp-content، /xmlrpc.php) مع تخزين مؤقت للخطوط لسنة وللصور لـ 30 يومًا.",
        impact: "حافظ على ترتيب الموقع التاريخي في جوجل أثناء الترحيل وأزال أخطاء 404.",
      },
    ],
    technologies: ["Next.js 16 (App Router)", "React 19", "Tailwind CSS v4", "Supabase (Auth + PostgreSQL)", "Sharp (Image Optimization)", "Schema.org (Restaurant, Menu, ImageGallery)", "WhatsApp Business API", "Real-time Currency API", "Vercel Analytics"],
    results: [
      { metric: "~100 زائر يومياً", description: "موقع تجاري حي ومستقر يخدم زواراً حقيقيين يومياً من السياح والمحليين" },
      { metric: "11 لغة كاملة", description: "تغطية لغوية عالمية شاملة لجميع السياح مع تبديل لحظي للغة" },
      { metric: "6 عملات متزامنة", description: "عرض الأسعار تلقائياً بعملة الزائر لتسهيل اتخاذ قرار الطلب" },
      { metric: "ترحيل كامل من WordPress", description: "ترحيل سلس مع أكثر من 25 قاعدة 301 لحماية أرشفة جوجل دون فقدان أي تصنيف" },
      { metric: "سيو محلي متكامل (Local SEO)", description: "بيانات Schema.org و hreflang و OG tags وخريطة موقع مفهرسة بالكامل في محركات البحث" },
      { metric: "نظام طلب واتساب مباشر", description: "إرسال وتجهيز الطلبات تلقائياً عبر واتساب بقوالب رسائل مخصصة ومترجمة فوراً بـ 11 لغة" },
      { metric: "لوحة تحكم للمالك بدون كود", description: "تمكين مالك المطعم من تعديل وتحديث الأسعار والأطباق لحظياً وبكل سهولة" },
    ],
    clientProof: "هذا موقع تجاري حقيقي على بيئة الإنتاج وليس مشروعاً تجريبياً أو شخصياً. يخدم يومياً زوار مطعم قائم منذ 28 عاماً في إسطنبول. يمكنك زيارة الموقع الحي عبر kardeslercihangir.com، وصفحة اعتماد وتوثيق المطور موثقة رسمياً على النطاق الحي في kardeslercihangir.com/tasarim-gelistirme.",
    cta: "إذا كنت بحاجة إلى موقع لمطعمك، قائمة طعام رقمية تفاعلية، أو منصة أعمال متعددة اللغات وسريعة، حامد يستطيع بناءها لك وفق أعلى المعايير.",
    liveUrl: "https://www.kardeslercihangir.com",
    statusBadge: "حي ويعمل فعلياً",
    images: [
      { src: "/case-studies/kardesler/hero.png", alt: "واجهة موقع كاردشلر جيهانغير الرئيسية", caption: "الصفحة الرئيسية المتجاوبة مع محول العملات اللحظي واختيار اللغة التفاعلي" },
      { src: "/case-studies/kardesler/menu.png", alt: "قائمة طعام كاردشلر الرقمية وسلة الطلب", caption: "المنيو الرقمي مقسم للأصناف مع الأسعار بـ 6 عملات متزامنة ونظام الطلب المباشر" },
      { src: "/case-studies/kardesler/mobile.png", alt: "تجربة الهاتف المحمول لموقع كاردشلر", caption: "واجهة الهاتف المحمولة فائقة السرعة المخصصة لمسح رمز QR من قبل السياح" },
    ],
  },
  {
    slug: "nodesecure-open-source",
    title: "مساهمات في أمان NodeSecure (مفتوح المصدر)",
    metaTitle: "مساهمات NodeSecure مفتوحة المصدر | حامد محمد",
    metaDescription:
      "ساهم حامد محمد بـ 16 طلب سحب (Pull Requests) في NodeSecure، وهي بيئة فحص أمني لـ Node.js، مما أدى لتحسين تحليل AST واكتشاف ثغرات SSRF.",
    category: "بحث أمني · مفتوح المصدر",
    year: "2026",
    tags: ["TypeScript", "تحليل AST", "اكتشاف SSRF", "Node.js", "أمان", "مفتوح المصدر"],
    heroStat: { value: "16", label: "طلب سحب تم دمجه وقبوله" },
    problem:
      "مشروع NodeSecure هو نظام للفحص الأمني يستخدمه المطورون حول العالم لتحليل أكواد JavaScript و Node.js لاكتشاف الثغرات. كانت الأدوات بحاجة إلى تحسين في مجالات عدة: اكتشاف أفضل لأنماط الأكواد غير الآمنة (مثل التوليد العشوائي غير الآمن للأرقام)، واكتشاف أذكى لثغرات SSRF (تزوير الطلبات من جانب الخادم)، وتوفير إمكانية ضبط حساسية الفحص، وإعداد نظام قياس (Benchmarking) لتتبع سرعة التحليل بمرور الوقت.",
    solution:
      "ساهم حامد بـ 16 طلب سحب (PRs) في مستودعات NodeSecure (js-x-ray و scanner و cli)، استهدف كل منها تحسيناً معيناً: بناء مجسات أمنية (Probes) جديدة تكتشف أنماط الأكواد الخطرة، تحسين تحليل الروابط للإيقاع بمخاطر SSRF، إضافة مستويات حساسية قابلة للتخصيص ليتمكن المطورون من الاختيار بين الفحص الصارم أو المرن، وتأسيس نظام لقياس الأداء لتقييم سرعة التحليل بشكل مستمر.",
    technologies: [
      "TypeScript (جميع المساهمات)",
      "تحليل شجرة البنية المجردة (AST Analysis)",
      "NodeSecure js-x-ray (محرك تحليل الكود)",
      "NodeSecure scanner (فاحص المشروع الكامل)",
      "NodeSecure cli (واجهة سطر الأوامر)",
      "mitata (مكتبة قياس الأداء Benchmarking)",
      "أنماط الأمان في بيئة عمل Node.js",
    ],
    results: [
      {
        metric: "PR #516: مجس التوليد العشوائي غير الآمن",
        description: "بناء مجس ينبه المطورين عند استخدام Math.random() في سياقات أمنية حساسة، متلافياً خطأ تشفيرياً شائعاً.",
      },
      {
        metric: "PR #452: اكتشاف ثغرات SSRF",
        description: "تحسين فاحص الروابط المشبوهة للتعرف بشكل أفضل على روابط localhost وأنماط الروابط المعرضة لثغرات SSRF.",
      },
      {
        metric: "PR #456: خيارات حساسية الفحص",
        description: "إضافة وضعيات فحص صارمة ومرنة (conservative/aggressive) عبر وحدات التحليل المختلفة، دون تعطيل السلوك الافتراضي.",
      },
      {
        metric: "PR #467: معالج isSerializeEnv المسمى",
        description: "تطبيق نمط Named Main Handlers لتنظيم الكود وجعل المجسات تتعامل مع سيناريوهات تحقق متعددة بنظافة.",
      },
      {
        metric: "PR #468: اكتشاف السلاسل النصية للبريد",
        description: "تنفيذ جامع لعناوين البريد الإلكتروني باستخدام واجهة CollectableSet، مع 5 حالات اختبار شاملة.",
      },
      {
        metric: "PR #496: البنية التحتية لقياس الأداء (Benchmarking)",
        description: "بناء إعداد قياس أداء متكامل باستخدام mitata لتتبع أداء تحليل الـ AST عبر إصدارات NodeSecure.",
      },
    ],
    pullRequests: [
      {
        repo: "js-x-ray",
        repoUrl: "https://github.com/NodeSecure/js-x-ray",
        items: [
          { number: 452, title: "feat: implement shady-url detection for local IPs and localhost (#449)", url: "https://github.com/NodeSecure/js-x-ray/pull/452", mergedLabel: "يناير 2026" },
          { number: 456, title: "feat: introduce sensitivity option and adapt isUnsafeCommand probe (#367)", url: "https://github.com/NodeSecure/js-x-ray/pull/456", mergedLabel: "يناير 2026" },
          { number: 462, title: "feat: support multiple named main handlers in probes (#460)", url: "https://github.com/NodeSecure/js-x-ray/pull/462", mergedLabel: "يناير 2026" },
          { number: 467, title: "feat(isSerializeEnv): add named handler for direct process.env detection", url: "https://github.com/NodeSecure/js-x-ray/pull/467", mergedLabel: "يناير 2026" },
          { number: 468, title: "feat(isLiteral): collect email literals using CollectableSet", url: "https://github.com/NodeSecure/js-x-ray/pull/468", mergedLabel: "يناير 2026" },
          { number: 496, title: "feat: implement benchmarks using mitata", url: "https://github.com/NodeSecure/js-x-ray/pull/496", mergedLabel: "يناير 2026" },
          { number: 517, title: "feat(i18n): add support for Arabic and Turkish languages", url: "https://github.com/NodeSecure/js-x-ray/pull/517", mergedLabel: "فبراير 2026" },
          { number: 516, title: "feat: add insecure-random probe", url: "https://github.com/NodeSecure/js-x-ray/pull/516", mergedLabel: "فبراير 2026" },
          { number: 512, title: "feat(probes): add prototype pollution detection for __proto__ usage", url: "https://github.com/NodeSecure/js-x-ray/pull/512", mergedLabel: "فبراير 2026" },
        ],
      },
      {
        repo: "scanner",
        repoUrl: "https://github.com/NodeSecure/scanner",
        items: [
          { number: 618, title: "feat: add stats tracking for pacote.extract", url: "https://github.com/NodeSecure/scanner/pull/618", mergedLabel: "يناير 2026" },
          { number: 622, title: "feat(i18n): add force option to setLocalLang", url: "https://github.com/NodeSecure/scanner/pull/622", mergedLabel: "يناير 2026" },
          { number: 627, title: "feat(i18n): add support for Arabic and Turkish languages", url: "https://github.com/NodeSecure/scanner/pull/627", mergedLabel: "فبراير 2026" },
          { number: 624, title: "fix(scanner): support string format for 'repository' field in comparePayloads", url: "https://github.com/NodeSecure/scanner/pull/624", mergedLabel: "فبراير 2026" },
          { number: 631, title: "fix(i18n): ensure CLI section loads properly by adding active class", url: "https://github.com/NodeSecure/scanner/pull/631", mergedLabel: "فبراير 2026" },
        ],
      },
      {
        repo: "cli",
        repoUrl: "https://github.com/NodeSecure/cli",
        items: [
          { number: 659, title: "feat(i18n): add Arabic and Turkish languages", url: "https://github.com/NodeSecure/cli/pull/659", mergedLabel: "فبراير 2026" },
          { number: 767, title: "fix(cli): add early Node.js version check wrapper", url: "https://github.com/NodeSecure/cli/pull/767", mergedLabel: "يونيو 2026" },
        ],
      },
    ],
    clientProof:
      "هذه المساهمات عامة ويمكن التحقق منها على GitHub ضمن منظمة NodeSecure. وهي تُثبت قدرة حامد على العمل على أدوات أمنية حقيقية، وفهم أكواد تحليل الـ AST المعقدة، وتقديم تحسينات نظيفة ومُختبرة لمشروع إنتاجي مفتوح المصدر يستخدمه مطورون في جميع أنحاء العالم.",
    cta: "إذا كنت بحاجة إلى خبرة أمنية لحماية تطبيقك (مراجعة كود، فحص ثغرات، أو هيكلة أمنية) حامد يمكنه المساعدة.",
    liveUrl: "https://github.com/NodeSecure",
  },
  {
    slug: "dragonsploit",
    title: "DragonSploit: فاحص ثغرات مدعوم بالذكاء الاصطناعي",
    metaTitle: "DragonSploit فاحص ثغرات AI | حامد محمد",
    metaDescription:
      "كيف قام حامد محمد ببناء DragonSploit، منصة فحص ثغرات مدعومة بالذكاء الاصطناعي مع توجيه ذكي واكتشاف لحزمة التقنيات يغطي 6 نواقل هجوم.",
    category: "ذكاء اصطناعي (AI) · أمان · هندسة الواجهة الخلفية",
    year: "2025",
    tags: ["Node.js", "AI Orchestration", "Vulnerability Scanning", "Stack Detection", "أمان"],
    heroStat: { value: "6", label: "نواقل هجوم يغطيها الفحص" },
    problem:
      "تقوم أدوات فحص الثغرات التقليدية بتشغيل نفس الفحوصات على كل هدف بغض النظر عن التقنية التي يستخدمها. يؤدي هذا إلى مشكلتين: تضييع الوقت في تشغيل فحوصات غير ذات صلة، وإطلاق عدد كبير من الإنذارات الكاذبة (False Positives) التي يعتاد المطورون على تجاهلها. كان التحدي هو بناء فاحص أذكى يفهم نوع النظام الذي يفحصه، ويُشغل فقط الاختبارات الأمنية المناسبة.",
    solution:
      "بنى حامد DragonSploit بمحرك توجيه مبني على النوايا (Intent-based orchestration). بدلاً من تشغيل قائمة ثابتة من الفحوصات، يقوم المحرك أولاً بتحليل الهدف لتحديد حزمة التقنيات المستخدمة (WordPress، Nginx، Node.js، إلخ) ثم يختار ديناميكياً أكثر فحوصات الثغرات ملاءمة ليقوم بتشغيلها. تساعد طبقة الذكاء الاصطناعي في تفسير نية الفحص وتوجيهه إلى الاستراتيجية الصحيحة. بينما تقوم طبقة تحقق حتمية (Deterministic validation) بالتأكد من مخرجات الذكاء الاصطناعي لمنع هلوسة النموذج من توليد نتائج خاطئة.",
    technologies: [
      "Node.js (محرك التوجيه Orchestration Engine)",
      "دمج تقنيات AI / LLM (التوجيه القائم على النوايا)",
      "وحدة اكتشاف تقنيات الموقع (WordPress, Nginx, Node.js, الخ)",
      "طبقة تحقق حتمية لضمان صحة نتائج الـ AI",
      "معمارية مجسات تركيبية (Modular probe architecture)",
    ],
    results: [
      {
        metric: "6 نواقل هجوم",
        description: "من خلال تشغيل الفحوصات ذات الصلة فقط لكل هدف، ينهي الفاحص عمله بشكل أسرع من الأساليب الثابتة المعتمدة على قوائم الانتظار.",
      },
      {
        metric: "اكتشاف حزمة التقنيات",
        description: "اكتشاف حزمة التقنيات بناءً على السياق يعني أن الفاحص لن يحذرك من مشاكل لا تخص تقنية النظام الفعلي.",
      },
      {
        metric: "توجيه مبني على النوايا",
        description: "يفسر المحرك نية الفحص ويختار الاستراتيجيات ديناميكياً، لا حاجة لإعدادات ضبط يدوية.",
      },
      {
        metric: "الحماية من هلوسة الـ AI",
        description: "تقوم طبقة التحقق الحتمية بتأكيد النتائج المولدة بالذكاء الاصطناعي قبل الإبلاغ عنها، لضمان دقتها التامة.",
      },
    ],
    clientProof:
      "يُظهر DragonSploit كيف يجمع حامد بين الذكاء الاصطناعي وهندسة الأمان العملية لبناء أنظمة أدق وأكثر فائدة في العمل اليومي من الأساليب التقليدية.",
    cta: "إذا كنت بحاجة إلى مراجعة أمنية لتطبيقك، أو تريد مناقشة أداة أمنية مخصصة، تواصل مع حامد.",
  },
  {
    slug: "genc-group-corporate-platform",
    title: "مجموعة جينش (Genç Group): منصة شركات الإنشاءات والسيارات",
    metaTitle: "دراسة حالة منصة شركات Genç Group | حامد محمد",
    metaDescription:
      "كيف صمم وبرمج حامد محمد المنصة الرقمية الموحدة لشركات مجموعة جينش (Genç Group İnşaat و AutoClub Merter) في إسطنبول بـ 3 لغات واستوديو معماري 3D.",
    category: "موقع شركات ومؤسسات · الإنشاءات والسيارات · 3D / Next.js",
    year: "2026",
    tags: [
      "Next.js 16",
      "React 19",
      "Three.js / 3D",
      "Framer Motion",
      "عربي RTL / تركي / إنجليزي",
      "سيو الشركات",
      "الإنشاءات والسيارات",
    ],
    heroStat: { value: "قطاعان", label: "منصة شركات موحدة · 3 لغات كاملة" },
    problem:
      "تدير شركة Genç Group في إسطنبول قطاعين تجاريين كبيرين: قطاع الإنشاءات والتطوير المعماري (Genç Group İnşaat في زيتون بورنو) وقطاع هندسة السيارات الفاخرة والعناية بالهيكل والـ PPF (AutoClub Merter في غونغورين). احتاجت الشركة إلى موقع مؤسسي يجمع القطاعين بهوية بصرية رفيعة، يعرض مراحل التنفيذ المعماري وهندسة السيارات بدقة تفاعلية، يدعم التركية والإنجليزية والعربية RTL بسلاسة، ويحقق تواصلًا مباشراً مع العملاء والشركات.",
    solution:
      "تم تصميم وبناء منصة مؤسسية موحدة باستخدام Next.js 16 و React 19 و Tailwind CSS v4 مع محرك Three.js و Draco للعرض ثلاثي الأبعاد. شمل البناء أقساماً متخصصة للإنشاءات (/construction بمراحل التحول والمقارنة قبل وبعد) وللسيارات (/automotive بتشريح تفاعلي من 4 مراحل). كما ضمّت المنصة مختبر 3D والذكاء الاصطناعي التفاعلي (/case-study) لتبديل الكتل المعمارية والمواد والإضاءة لحظياً، مع نماذج تواصل محققة بـ React Hook Form + Zod وبيانات Schema.org للشركات.",
    architectureDecisions: [
      {
        decision: "معمارية موحدة لعلامتين تجاريتين على Next.js 16 App Router",
        tradeOff: "دمج قطاع الإنشاءات (/construction) وقطاع السيارات (/automotive) وصفحات الخدمات ودراسات الحالة في قاعدة كود TypeScript واحدة بدلًا من موقعين منفصلين.",
        impact: "توحيد قوة الـ SEO للدومين، ومسار نشر واحد، وتجربة مؤسسية متناسقة للقطاعين.",
      },
      {
        decision: "وحدات محتوى محققة بالأنواع + التحقق بـ React Hook Form وZod",
        tradeOff: "تنظيم المحتوى متعدد اللغات في وحدات TypeScript محققة (siteData.ts وcaseStudyData.ts) بدلًا من إضافة CMS وقاعدة بيانات ثقيلة لموقع مؤسسي.",
        impact: "صفر زمن استجابة لقاعدة البيانات، وتوليد ثابت فوري، وأمان كامل للأنواع وقت البناء.",
      },
      {
        decision: "عزل مكونات الـ 3D والأنيميشن في العميل مع إبقاء الـ SEO على الخادم",
        tradeOff: "حصر Three.js وFramer Motion داخل مكونات عميل معزولة مع إبقاء التخطيط والـ metadata (seo.ts) وsitemap.ts وrobots.ts على الخادم.",
        impact: "عرض تفاعلي ثلاثي الأبعاد مميز بدون أي تأثير سلبي على أرشفة محركات البحث.",
      },
    ],
    technologies: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Three.js & Draco لضغط المجسمات 3D",
      "Framer Motion",
      "Tailwind CSS v4",
      "React Hook Form + Zod",
      "Schema.org Corporate Local SEO",
    ],
    results: [
      {
        metric: "منصة شركات موحدة لقطاعين",
        description:
          "ربط Genç Group İnşaat و AutoClub Merter تحت هوية مؤسسية واحدة على النطاق gencgroupinsaat.com.tr.",
      },
      {
        metric: "مختبر معماري تفاعلي 3D / AI",
        description:
          "منصة استكشاف حي (/case-study) تتيح تبديل الكتل المعمارية، المواد (ترافرتين، خرسانة، زجاج)، وسيناريوهات الإضاءة.",
      },
      {
        metric: "تشريح هندسي للسيارات (4 مراحل)",
        description:
          "عرض تفاعلي بدقة قياس ±0.05 مم لخدمات إصلاح الهياكل، الطلاء، الـ PDR وأفلام الحماية PPF.",
      },
      {
        metric: "تجربة مؤسسية بـ 3 لغات (TR / EN / AR)",
        description:
          "دعم كامل للغة العربية (RTL) والتركية والإنجليزية في صفحات المشاريع والخدمات ونماذج الطلبات.",
      },
    ],
    clientProof:
      "موقع شركات تجاري حي يعمل يومياً لمجموعة Genç Group في إسطنبول (زيتون بورنو ومركز مرتر). متاح على gencgroupinsaat.com.tr، مع توثيق استوديو المطور المعماري التفاعلي على gencgroupinsaat.com.tr/case-study.",
    cta: "تحتاج موقع شركة إنشاءات أو منصة 3D تفاعلية مثل هذه؟ اطلع على صفحتي خدمتي الإنشاءات والثلاثي الأبعاد وتواصل مع حامد محمد.",
    liveUrl: "https://www.gencgroupinsaat.com.tr",
    statusBadge: "حي ويعمل فعلياً",
    images: [
      {
        src: "/case-studies/genc-group/hero.png",
        alt: "الواجهة الرئيسية لمنصة شركات Genç Group",
        caption: "منصة مؤسسية موحدة تجمع قطاعي الإنشاءات والعناية بالسيارات في إسطنبول",
      },
      {
        src: "/case-studies/genc-group/case-study.png",
        alt: "مختبر التصميم المعماري 3D لمنصة Genç Group",
        caption: "استوديو تفاعلي لاستكشاف الكتل المعمارية والمواد والإضاءة",
      },
      {
        src: "/case-studies/genc-group/mobile.png",
        alt: "نسخة الجوال لموقع شركات Genç Group",
        caption: "تجربة جوال مصممة لرواد الأعمال وعملاء الشركات",
      },
    ],
  },
  {
    slug: "cihangir-ev-yemekleri-platform",
    title: "جيهانغير للأكلات المنزلية والفطائر: منصة مطعم بـ 10 لغات ولوحة تحكم",
    metaTitle: "دراسة حالة مطعم جيهانغير للأكلات المنزلية | حامد محمد",
    metaDescription:
      "كيف بنى حامد محمد منصة cihangirevyemekler.com.tr بـ960 صفحة ثابتة بـ 10 لغات، 6 عملات حية، قاعدة بيانات PostgreSQL + Prisma ولوحة تحكم محمية بـ Argon2.",
    category: "فول ستاك · Next.js 16 · منصة مطعم ولوحة إدارة متقدمة",
    year: "2026",
    tags: [
      "Next.js 16",
      "React 19",
      "PostgreSQL",
      "Prisma ORM",
      "أمان Argon2",
      "10 لغات (RTL)",
      "6 عملات حية",
      "960 صفحة SSG",
    ],
    heroStat: { value: "960", label: "صفحة ثابتة مُولّدة مسبقاً (10 لغات)" },
    problem:
      "يخدم مطعم Cihangir Ev Yemekleri & Pide في حي بيوغلو السياحي بإسطنبول يومياً مئات الزوار المحليين والسياح، مع قائمة تتغير يومياً بين الأكلات المنزلية الساخنة والفطائر المخبوزة في فرن الحطب (85 صنفاً). احتاج المطعم إلى منصة سريعة تدعم 10 لغات (منها العربية والفارسية RTL)، تعرض الأسعار لحظياً بـ 6 عملات، وتمكّن الإدارة من تحديث منيو اليوم والأسعار في PostgreSQL بأمان ودون تعقيد.",
    solution:
      "طوّرت نظاماً متكاملاً بـ Next.js 16 و Turbopack و PostgreSQL + Prisma 7 يولّد 960 صفحة ثابتة (SSG) للغات والأطباق. صممت قاعدة بيانات مترابطة من 12 جدولاً تشمل قوائم اليوم، سجل تغيّر الأسعار، العروض، وسجل التدقيق AuditLog. كما بنيت لوحة تحكم للإدارة محمية بتشفير Argon2 وصلاحيات أدوار، مع شاشة Smart Splash بطبقات WebP وانعدام وميض الشاشة، ومحول عملات حي لـ 6 عملات.",
    technologies: [
      "Next.js 16 (App Router & Turbopack SSG)",
      "React 19 & TypeScript",
      "PostgreSQL + Prisma 7 ORM (12 جدولاً)",
      "تشفير Argon2 وسجلات التدقيق AuditLog",
      "توجيه ديناميكي لـ 10 لغات + دعم RTL",
      "واجهة أسعار صرف حية لـ 6 عملات",
      "Schema.org Restaurant & Menu Rich Snippets",
      "Vercel Analytics",
    ],
    results: [
      {
        metric: "960 صفحة SSG عبر 10 لغات",
        description:
          "روابط مخصصة ومترجمة لكل طبق وتصنيف وصفحة تفاصيل بالتركية والإنجليزية والعربية والروسية والفارسية والفرنسية والألمانية والإيطالية والإسبانية والصينية.",
      },
      {
        metric: "قاعدة بيانات PostgreSQL + Prisma 7 ذاتية الإصلاح",
        description:
          "12 نموذج بيانات لإدارة منيو اليوم، العروض المخصصة، تتبع تغيّر الأسعار، وسجل نشاط المسؤولين.",
      },
      {
        metric: "لوحة تحكم إدارية محمية بـ Argon2",
        description:
          "تمكّن إدارة المطعم من تعديل وجبات اليوم، إخفاء الأصناف المنتهية، وتغيير الأسعار لحظياً.",
      },
      {
        metric: "85 صنفاً · 6 عملات عالمية لحظية",
        description:
          "تبديل فوري للأسعار بين الليرة والدولار واليورو والإسترليني والروبل والريال مع تجربة Smart Splash فائقة السرعة.",
      },
    ],
    clientProof:
      "منصة تجارية حية تعمل في الإنتاج الفعلي على النطاق cihangirevyemekler.com.tr في بيوغلو، إسطنبول، مع صفحة دراسة الحالة واعتماد المطور الرسمية على cihangirevyemekler.com.tr/tr/tasarim-gelistirme.",
    cta: "تريد منصة مطعم سريعة بـ 10 لغات ولوحة تحكم حقيقية بـ PostgreSQL؟ تواصل مع حامد الآن.",
    liveUrl: "https://www.cihangirevyemekler.com.tr",
    statusBadge: "حي ويعمل فعلياً",
    images: [
      {
        src: "/case-studies/cihangir-ev-yemekleri/hero.png",
        alt: "الواجهة الرئيسية لمطعم Cihangir Ev Yemekleri",
        caption: "منصة مطعم بـ 10 لغات مصممة لأهالي الحي والسياح في بيوغلو بإسطنبول",
      },
      {
        src: "/case-studies/cihangir-ev-yemekleri/menu.png",
        alt: "قائمة طعام جيهانغير الرقمية ومحول العملات",
        caption: "85 طبقاً وفطائر فرن حطب مع تحويل لحظي للأسعار",
      },
      {
        src: "/case-studies/cihangir-ev-yemekleri/mobile.png",
        alt: "تجربة المنيو على الجوال لمطعم جيهانغير",
        caption: "واجهة جوال سريعة مهيأة لمسح رمز QR على طاولات المطعم",
      },
    ],
  },
  {
    slug: "lucky-sushi-multi-branch-platform",
    title: "لاكي سوشي آند تشاينيز: منصة مطعم آسيوي متعددة الفروع",
    metaTitle: "دراسة حالة منصة مطاعم Lucky Sushi | حامد محمد",
    metaDescription:
      "كيف بنى حامد محمد منصة luckysushichinese.com.tr لمطعم سوشي ومطبخ آسيوي يعمل بـ 3 فروع في إسطنبول و5 لغات عبر Next.js 16 و next-intl و Supabase.",
    category: "فول ستاك · Next.js · منصة مطعم متعددة الفروع",
    year: "2026",
    tags: [
      "Next.js 16",
      "React 19",
      "next-intl",
      "Supabase",
      "5 لغات (RTL + الصينية)",
      "توجيه 3 فروع",
      "طلب واتساب مباشر",
      "JSON-LD SEO",
    ],
    heroStat: { value: "3 فروع", label: "عمليات إسطنبول الليلية · 5 لغات" },
    problem:
      "يدير مطعم Lucky Sushi & Chinese ثلاثة مطابخ في الشق الأوروبي من إسطنبول: الفرع الرئيسي في علي بي كوي (صالة وتوصيل حتى 04:00 فجراً)، فرع زيتون بورنو (استلام وتوصيل حتى 03:00)، ومطبخ رشيد باشا في ساريير (توصيل فقط حتى 03:00). كانت القوائم التقليدية تربك الزبون حول الفرع الأقرب ونطاق التوصيل، مع حاجة الجمهور الدولي إلى تصفح سلس بالتركية والإنجليزية والعربية والروسية والصينية.",
    solution:
      "صممت وبرمجت منصة طلب ذكية مرتبطة بالفروع باستخدام Next.js App Router و React 19 و next-intl و Supabase. بنيت مصدراً موحداً لبيانات الفروع وساعات العمل ومناطق التوصيل لتوجيه طلب كل عميل تلقائياً إلى واتساب المطبخ المسؤول عن منطقته. كما طبّقت توطيناً كاملاً لـ 5 لغات (مع عكس اتجاه RTL للعربية)، خرائط مواقع ديناميكية، وسم hreflang المتبادل، وبيانات Restaurant JSON-LD.",
    technologies: [
      "Next.js 16 App Router (SSG)",
      "React 19",
      "next-intl (5 لغات + دعم RTL)",
      "Supabase",
      "توجيه الطلبات وسلة الجوال حسب الفرع",
      "إرسال طلبات واتساب لكل مطبخ مباشرة",
      "JSON-LD Restaurant & Breadcrumb SEO",
      "Vercel Analytics",
    ],
    results: [
      {
        metric: "توجيه ذكي عبر 3 فروع في إسطنبول",
        description:
          "ربط فروع علي بي كوي (حتى 04:00)، زيتون بورنو، ورشيد باشا/ساريير مع أرقام واتساب ومناطق توصيل مخصصة لكل فرع.",
      },
      {
        metric: "5 لغات حية (TR / EN / AR / RU / 中文)",
        description:
          "دعم كامل لاتجاه اليمين RTL للعربية والخطوط الآسيوية للصينية والروسية والإنجليزية والتركية.",
      },
      {
        metric: "طلب واتساب مباشر بدون عمولات",
        description:
          "سلة مشتريات سريعة للجوال تجهز الطلب وتُرسله مباشرة للفرع المختار دون أي عمولات لتطبيقات الوساطة.",
      },
      {
        metric: "سيو محلي شامل لكل طبق وفرع",
        description:
          "صفحات مستقلة لكل صنف في المنيو مع روابط canonical وعلامات hreflang المتبادلة لزيادة الظهور في بحث جوجل.",
      },
    ],
    clientProof:
      "منصة تجارية حية تخدم عملاء إسطنبول يومياً على النطاق luckysushichinese.com.tr، مع توثيق دراسة الحالة ومحاكاة تجربة الجوال على luckysushichinese.com.tr/en/tasarim-gelistirme.",
    cta: "تدير سلسلة مطاعم أو مطبخ سحابي متعدد الفروع؟ تواصل مع حامد لبناء منصتك الخاصة بدون عمولات.",
    liveUrl: "https://www.luckysushichinese.com.tr",
    statusBadge: "حي ويعمل فعلياً",
    images: [
      {
        src: "/case-studies/lucky-sushi/hero.png",
        alt: "الواجهة الرئيسية لمطعم Lucky Sushi & Chinese",
        caption: "منصة طلب آسيوية بـ 5 لغات تخدم 3 فروع في إسطنبول حتى 04:00 فجراً",
      },
      {
        src: "/case-studies/lucky-sushi/menu.png",
        alt: "قائمة طعام لاكي سوشي واختيار الفروع",
        caption: "منيو السوشي والووك والرامن مع تحديد الفرع ونطاق التوصيل والطلب عبر واتساب",
      },
      {
        src: "/case-studies/lucky-sushi/mobile.png",
        alt: "تجربة الهاتف لمطعم لاكي سوشي",
        caption: "تصميم mobile-first مخصص لسرعة الطلب الليلي عبر الهاتف",
      },
    ],
  },
  {
    slug: "healix-medical-platform",
    title: "Healix Medical: منصة تنسيق المرضى الدوليين بـ 5 لغات",
    metaTitle: "دراسة حالة Healix Medical | منصة تنسيق طبي دولي بـ 5 لغات | حامد محمد",
    metaDescription:
      "دراسة حالة لمنصة تنسيق مرضى دوليين في إسطنبول بـ 5 لغات: خريطة موقع كاملة مسجلة في Search Console، دعم عربي RTL كامل، و33 منشأة صحية متعاقدة في تركيا.",
    category: "منصات الشركات والرعاية الصحية · Next.js 16 · سيو متعدد اللغات وGEO",
    year: "2026",
    tags: [
      "Next.js 16.4 (SSG)",
      "React 19 RSC",
      "TypeScript 5",
      "Tailwind CSS v4 (Logical RTL)",
      "5 لغات (AR / EN / FR / RU / TR)",
      "بوابة فحص i18n وقت البناء",
      "سيو تقني + GEO (llms.txt)",
      "نموذج تواصل يحترم الخصوصية",
    ],
    heroStat: {
      value: "خريطة موقع كاملة مسجلة في Search Console",
      label: "5 لغات (عربي RTL أصلي)، 12 تخصصاً طبياً، 11 دليلاً ودليل تفاعلي لـ 33 منشأة صحية متعاقدة",
    },
    problem:
      "كانت شركة Healix Medical لتنسيق المرضى الدوليين في إسطنبول تفتقر إلى موقع رسمي، مما جعل المرضى الباحثين عن تنسيق العلاج في تركيا يصلون إلى منصات وسيطة عامة. احتاجت الشركة إلى منصة رسمية موثوقة بـ 5 لغات (العربية RTL، الإنجليزية، الفرنسية، الروسية، والتركية) تغطي 12 تخصصاً طبياً و11 دليلاً ودليلاً لـ 33 منشأة صحية متعاقدة، لكل منها صفحتها الخاصة، مع الالتزام الصارم بعدم تقديم وعود طبية وعدم تخزين أي ملفات أو تقارير صحية حساسة.",
    solution:
      "صممت وطوّرت المنصة بالكامل من الصفر باستخدام Next.js 16.4 App Router وReact 19 Server Components وخصائص Tailwind CSS v4 المنطقية. بنيت بوابة تحقق آلي قبل البناء (validate-i18n.mjs) تفحص تطابق مفاتيح المحتوى بنسبة 100% في كل لغة من اللغات الخمس قبل السماح بالترجمة البرمجية. كما طبّقت خريطة موقع XML للصور والصفحات مع hreflang متبادل، وضبطت توحيد نطاق www للكانونيكال، وأضفت Edge Proxy يقدّم استجابة 200 OK فورية لزواحف البحث ووكلاء الذكاء الاصطناعي مع ملفات llms.txt ونموذج تواصل آمن محمي ضد الروبوتات.",
    technologies: [
      "Next.js 16.4 (App Router & Static Site Generation)",
      "React 19 Server Components",
      "TypeScript 5",
      "Tailwind CSS v4 Logical Properties (عربي RTL أصلي بـ 0.00 CLS)",
      "بوابة فحص التعدد اللغوي وقت البناء (validate-i18n.mjs · تطابق مفاتيح 100% عبر 5 لغات)",
      "خريطة موقع XML للصور + Hreflang متبادل",
      "Edge Proxy لوكلاء الذكاء الاصطناعي + /llms.txt و/llms-full.txt",
      "واجهة تواصل Resend / Webhook بدون تخزين بيانات صحية + حماية Honeypot",
    ],
    results: [
      {
        metric: "تسجيل خريطة الموقع في Search Console وBing Webmaster Tools",
        description:
          "سُجلت خريطة الموقع كاملة في Google Search Console وBing Webmaster Tools، وتغطي اللغات الخمس جميعاً.",
      },
      {
        metric: "خريطة موقع حية كاملة عبر 5 لغات",
        description:
          "تضم خريطة الموقع الحية كل الصفحات للعربية (RTL أصلي) والإنجليزية والفرنسية والروسية والتركية، تشمل 12 تخصصاً و11 دليلاً وصفحة مخصصة لكل منشأة من المنشآت الصحية المتعاقدة الـ 33.",
      },
      {
        metric: "دليل تفاعلي لـ 33 منشأة صحية متعاقدة",
        description:
          "محرك بحث وفلترة فورية لـ 33 منشأة صحية متعاقدة في تركيا (Medical Park وLiv Hospital وجامعتي إستينيا وأيدن)، لكل منها صفحتها الخاصة باللغات الخمس.",
      },
      {
        metric: "خصوصية طبية صارمة وانضباط معلوماتي",
        description:
          "فصل واضح بين دور التنسيق والقرار الطبي، صفر تخزين للملفات الطبية، تعطيل بكسلات التتبع الإعلاني، وفحص آلي للترجمات.",
      },
    ],
    clientProof:
      "منصة إنتاجية حية تعمل على healixistanbul.com.tr بـ 5 لغات، مع صفحة توثيق هندسي واعتماد رسمي للمطور منشورة مباشرة على نطاق العميل في healixistanbul.com.tr/ar/tasarim-gelistirme وhealixistanbul.com.tr/en/tasarim-gelistirme.",
    cta: "تحتاج موقع سياحة علاجية متعدد اللغات مثل هذا؟ اطلع على خدمة تطوير مواقع السياحة العلاجية وتواصل مع حامد محمد.",
    liveUrl: "https://www.healixistanbul.com.tr",
    statusBadge: "حي ويعمل فعلياً",
    images: [
      {
        src: "/case-studies/healix-medical/hero-ar.png",
        alt: "واجهة الديسكتوب العربية (RTL) لمنصة Healix Medical",
        caption: "ديسكتوب (1440×900) باللغة العربية RTL مع تصميم كحلي وذهبي وتوضيح دقيق لدور التنسيق الطبي",
      },
      {
        src: "/case-studies/healix-medical/hero-en.png",
        alt: "واجهة الديسكتوب الإنجليزية (LTR) لمنصة Healix Medical",
        caption: "ديسكتوب (1440×900) باللغة الإنجليزية LTR بتناظر معماري كامل مع النسخة العربية",
      },
      {
        src: "/case-studies/healix-medical/service-ar.png",
        alt: "صفحة خدمة تنسيق زراعة الكبد بالعربية على منصة Healix Medical",
        caption: "صفحة تخصص طبي على الديسكتوب تجمع بين الرسوم التشريحية التوضيحية والتنويه الطبي الصريح",
      },
      {
        src: "/case-studies/healix-medical/tablet-facilities.png",
        alt: "عرض التابلت لدليل المنشآت الصحية الـ 33 المتعاقدة مع Healix Medical",
        caption: "تابلت (820×1080) يعرض الدليل التفاعلي لـ 33 منشأة صحية متعاقدة في تركيا",
      },
      {
        src: "/case-studies/healix-medical/mobile-ar.jpg",
        alt: "عرض الموبايل العربي (RTL) لدليل لجنة أخلاقيات الزراعة",
        caption: "موبايل (390×844) بالعربية RTL لدليل وثائق وموافقة لجنة الأخلاقيات لزراعة الأعضاء في تركيا",
      },
      {
        src: "/case-studies/healix-medical/mobile-en.jpg",
        alt: "عرض الموبايل الإنجليزي (LTR) لدليل لجنة أخلاقيات الزراعة",
        caption: "موبايل (390×844) بالإنجليزية LTR لنفس الدليل القانوني بتجربة قراءة مريحة على الشاشات الصغيرة",
      },
    ],
  },
  {
    slug: "ulas-balikcilik-platform",
    title: "Ulaş Balıkçılık: منصة مطعم سمك بفرعين",
    metaTitle: "دراسة حالة منصة Ulaş Balıkçılık بفرعين | حامد محمد",
    metaDescription:
      "كيف بنى حامد محمد موقع ulasbalikcilik.com: منصة مطعم سمك في إسطنبول بفرعين، قائمة من 138 صنفاً، طلب وحجز طاولات عبر واتساب مباشرة لكل فرع، 10 لغات وبيانات Restaurant المنظمة للبحث المحلي.",
    category: "Full-Stack · Next.js · منصة مطعم بفرعين",
    year: "2026",
    tags: ["Next.js", "React", "توجيه فرعين", "قائمة 138 صنفاً", "10 لغات", "طلب واتساب", "حجز طاولات", "بيانات JSON-LD للبحث المحلي"],
    heroStat: { value: "فرعان", label: "جيهانغير 4.8 · ماسلاك 1453 4.9 على جوجل" },
    problem:
      "يدير Ulaş Balıkçılık مطعمي سمك عائليين من دون كحول في إسطنبول، وكلاهما مفتوح حتى منتصف الليل: الفرع المعروف في Liva Sk. No: 15/A بحي جيهانغير في بيوغلو، والفرع الجديد في Ağaoğlu Maslak 1453. الفرعان يشتركان في فكرة مطبخ واحدة، لكن العنوان والهاتف والاتجاهات وتقييم جوجل مختلفة، فإذا وصل الطلب إلى الفرع الخطأ وصل إلى المطبخ الخطأ. القائمة فيها 138 صنفاً، وكان لازم تفضل مقروءة بالصور والأسعار على الهاتف. وجيهانغير حي يستقبل زواراً من كل مكان، فلغة واحدة لم تكن تكفي أبداً. أما تمرير الطلبات عبر تطبيقات وسيطة فمعناه عمولة على كل طلب وعلاقة الضيف محبوسة داخل منصة غيره. ما احتاجه المطعم كان مكاناً واحداً يعرض القائمة كاملة، ويوجه كل ضيف إلى الفرع الصحيح، ويحجز الطاولات، ويوصل الطلب إلى الفرع مباشرة من دون عمولة في المنتصف.",
    solution:
      "بنى حامد المنصة كلها بـ Next.js. بيانات الفرعين تعيش في إعداد مركزي واحد: العنوان والهاتف والإحداثيات وساعات العمل وتقييم جوجل كلها تقرأ من مصدر واحد، فلا تتعارض الصفحات مع بعضها. قائمة الـ138 صنفاً منشورة بفئاتها وصورها وأسعارها، ولكل طبق صفحته الخاصة. يبدأ الطلب باختيار الفرع، يبني الضيف سلته، فيذهب الطلب رسالة جاهزة إلى خط واتساب الفرع الذي اختاره. وحجز الطاولات يسافر بالطريق نفسه، بالتاريخ وعدد الأشخاص. لا تنزيل تطبيق ولا إنشاء حساب. الموقع يعمل بـ10 لغات، والعربية والفارسية من اليمين إلى اليسار بالكامل. وعند جوجل، لكل فرع بيانات Restaurant المنظمة الخاصة به بتقييمه وساعاته وإحداثياته، والقائمة موسومة ببيانات Menu وMenuItem، والأسئلة الشائعة ببيانات FAQ. يفتح الضيف القائمة على هاتفه، يختار فرعه، ويرسل طلبه أو حجزه إلى المطبخ الصحيح بلمسة واحدة.",
    architectureDecisions: [
      {
        decision: "إعداد فرعين من مصدر واحد",
        tradeOff: "بدل كتابة العناوين والهواتف والساعات في كل صفحة، بيانات الفرعين كلها في وحدة إعداد واحدة، والصفحات والبيانات المنظمة وروابط واتساب تقرأ منها.",
        impact: "إذا تغير رقم أو ساعة عمل، يتحدث مكان واحد ولا تبقى معلومة قديمة في أي موضع بالموقع.",
      },
      {
        decision: "طلب وحجز واتساب مباشرة لكل فرع",
        tradeOff: "بدل تكاملات المنصات الوسيطة التي تأخذ عمولة وإتمام شراء بحساب، يبدأ المسار باختيار الفرع ويرسل الطلب رسالة جاهزة إلى خط واتساب ذلك الفرع.",
        impact: "المطعم لا يدفع عمولة، والضيف يطلب من دون تثبيت تطبيق، والطلبات لا تقع في الفرع الخطأ.",
      },
      {
        decision: "بيانات Restaurant لكل فرع وبحث محلي بـ10 لغات",
        tradeOff: "بدل سجل عمل عام واحد، لكل فرع بيانات Restaurant الخاصة به بتقييمه وساعاته وإحداثياته، والقائمة ببيانات Menu، والصفحات بمسارات 10 لغات.",
        impact: "يستطيع جوجل إظهار كل فرع بتقييمه وموقعه، والضيف الزائر يقرأ القائمة ويطلب بلغته.",
      },
    ],
    technologies: [
      "Next.js App Router",
      "React",
      "إعداد فرعين من مصدر واحد",
      "قائمة 138 صنفاً بالصور والأسعار",
      "صفحة لكل طبق",
      "طلب واتساب مباشرة للفرع",
      "حجز طاولات عبر واتساب",
      "10 لغات (العربية والفارسية RTL)",
      "بيانات JSON-LD: Restaurant وMenu وFAQ",
      "Vercel",
    ],
    results: [
      {
        metric: "فرعان وقائمة واحدة والمطبخ الصحيح",
        description:
          "جيهانغير وماسلاك 1453 يتشاركان قائمة الـ138 صنفاً نفسها، وكل طلب وحجز يذهب إلى خط الفرع الذي اختاره الضيف.",
      },
      {
        metric: "4.8 و4.9 على جوجل",
        description:
          "جيهانغير عند 4.8 من 603 تقييمات على جوجل، وماسلاك 1453 عند 4.9 من 363 تقييماً، جرى التحقق منهما في 10 ديسمبر 2026 ويظهران لكل فرع على حدة في الموقع.",
      },
      {
        metric: "طلب واتساب من دون عمولة",
        description:
          "تصل الطلبات إلى الفرع من دون منصة وسيطة، فلا تقتطع عمولة من دخل المطعم وتبقى علاقة الضيف مع المطعم نفسه.",
      },
      {
        metric: "حجز طاولات من دون تطبيق",
        description:
          "يختار الضيف التاريخ وعدد الأشخاص، فيصل الحجز رسالة جاهزة إلى خط واتساب الفرع، من دون حساب ولا تنزيل.",
      },
      {
        metric: "القائمة والطلب بـ10 لغات",
        description:
          "التركية والإنجليزية والعربية والروسية والفارسية والفرنسية والألمانية والإيطالية والإسبانية والصينية، والعربية والفارسية بواجهة كاملة من اليمين إلى اليسار.",
      },
      {
        metric: "كل طبق في صفحته",
        description:
          "لكل صنف من الـ138 صفحة بصورته وسعره، والقائمة معرفة عند جوجل ببيانات Menu وMenuItem.",
      },
      {
        metric: "مفتوح حتى منتصف الليل، مكتوب بوضوح",
        description:
          "الفرعان مطعمان عائليان من دون كحول ومفتوحان حتى منتصف الليل، والساعات والعناوين مكتوبة بوضوح في صفحة كل فرع وفي البيانات المنظمة.",
      },
    ],
    clientProof:
      "هذا ليس عرضاً تجريبياً؛ موقع تجاري حي يخدم ضيوف جيهانغير وماسلاك كل يوم على ulasbalikcilik.com. القائمة كاملة وصفحات الفرعين وطلب واتساب وحجز الطاولات كلها في الخدمة، وصفحة المطور موثقة على ulasbalikcilik.com/tasarim-gelistirme.",
    cta: "تدير مطعماً بأكثر من فرع؟ دع حامد يبني لك منصة طلب وحجز من دون عمولة.",
    liveUrl: "https://ulasbalikcilik.com",
    statusBadge: "منشور",
    images: [
      {
        src: "/case-studies/ulas-balikcilik/hero.jpg",
        alt: "سمك مشوي يقدم في Ulaş Balıkçılık",
        caption: "سمك طازج في Ulaş Balıkçılık، جيهانغير وماسلاك 1453",
      },
      {
        src: "/case-studies/ulas-balikcilik/cihangir.jpg",
        alt: "صالة فرع جيهانغير بعد التجديد في Ulaş Balıkçılık",
        caption: "صالة جيهانغير بعد التجديد، Liva Sk. No: 15/A، بتقييم 4.8 على جوجل",
      },
      {
        src: "/case-studies/ulas-balikcilik/menu.jpg",
        alt: "فرع ماسلاك 1453 في Ulaş Balıkçılık",
        caption: "فرع ماسلاك 1453، بتقييم 4.9 على جوجل",
      },
      {
        src: "/case-studies/ulas-balikcilik/interior.jpg",
        alt: "طاولة بجوار النافذة داخل فرع جيهانغير في Ulaş Balıkçılık",
        caption: "الداخلية البحرية بعد التجديد في فرع جيهانغير",
      },
      {
        src: "/case-studies/ulas-balikcilik/storefront-evening.jpg",
        alt: "فرع أولاش باليكتشيليك في جيهانغير مساءً عند ناصية شارع ليفا",
        caption: "فرع جيهانغير مساءً، Liva Sk. No: 15/A",
      },
    ],
  },
];
