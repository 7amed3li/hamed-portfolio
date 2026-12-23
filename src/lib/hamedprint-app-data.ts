export type HamedPrintFeature = {
  icon: string;
  title: string;
  description: string;
};

export type HamedPrintStep = {
  title: string;
  description: string;
};

export type HamedPrintSampleTicket = {
  label: string;
  shopLine: string;
  orderNo: string;
  dateLine: string;
  sourceLine: string;
  lines: string[];
  footerLine: string;
};

export type HamedPrintCompareRow = {
  label: string;
  pos: string;
  app: string;
};

export type HamedPrintFaq = {
  q: string;
  a: string;
};

export type HamedPrintAppData = {
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroHeading: string;
  heroSubtitle: string;
  heroDescription: string;
  versionLabel: string;
  languagesLabel: string;
  videoLabel: string;
  videoHeading: string;
  videoCaption: string;
  videoPlayLabel: string;
  videoIntro: string;
  videoBullets: string[];
  featuresLabel: string;
  featuresHeading: string;
  features: HamedPrintFeature[];
  howLabel: string;
  howHeading: string;
  howSteps: HamedPrintStep[];
  pilotLabel: string;
  pilotText: string;
  ticketLabel: string;
  ticketHeading: string;
  ticketText: string;
  sampleTicket: HamedPrintSampleTicket;
  compareLabel: string;
  compareHeading: string;
  compareText: string;
  compareColPos: string;
  compareColApp: string;
  compareRows: HamedPrintCompareRow[];
  newsLabel: string;
  newsHeading: string;
  newsItems: string[];
  faqLabel: string;
  faqHeading: string;
  faq: HamedPrintFaq[];
  techLabel: string;
  techHeading: string;
  techStack: string[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  whatsappText: string;
  androidOnly: string;
  breadcrumbHome: string;
  breadcrumbApps: string;
  articleLinkText: string;
  siblingLinkText: string;
};

export const HAMEDPRINT_VERSION = "1.1.0";

export const HAMEDPRINT_LANGUAGES = ["Türkçe", "العربية", "English"];

export const HAMEDPRINT_VIDEO_ID = "cdCDd6D3IwE";
export const HAMEDPRINT_VIDEO_WATCH_URL =
  "https://youtube.com/shorts/cdCDd6D3IwE";
export const HAMEDPRINT_VIDEO_EMBED_URL =
  "https://www.youtube.com/embed/cdCDd6D3IwE";
export const HAMEDPRINT_VIDEO_POSTER_PATH =
  "/apps/hamedprint/video-poster.jpg";
export const HAMEDPRINT_VIDEO_THUMBNAIL_URL =
  "https://www.hamedmohamed.dev/apps/hamedprint/video-poster.jpg";
export const HAMEDPRINT_VIDEO_TITLE =
  "WhatsApp Siparişi Otomatik Yazdıran Uygulama | HamedPrint";
export const HAMEDPRINT_VIDEO_DESCRIPTION = `WhatsApp'tan gelen sipariş, kimse telefona bakmadan termal yazıcıdan otomatik çıkar. HamedPrint, yoğun saatte sipariş kaçıran restoran ve kafeler için geliştirildi.

Nasıl çalışır: Telefonunuza gelen WhatsApp siparişi anında yazıcıya gider, fiş mutfağa düşer. Ekstra personel yok, pahalı POS sistemi yok; sadece telefonunuz ve yazıcınız.

Detaylar ve iletişim: https://www.hamedmohamed.dev/tr/apps/hamedprint`;
export const HAMEDPRINT_VIDEO_UPLOAD_DATE = "2026-12-10";

export const hamedPrintAppData: Record<string, HamedPrintAppData> = {
  en: {
    metaTitle: "WhatsApp Order Printing App | HamedPrint",
    metaDescription:
      "HamedPrint automatically prints WhatsApp messages starting with your order word on the kitchen thermal printer. No PC, no monthly fee. Android app for shops.",
    heroTitle: "HamedPrint",
    heroHeading: "HamedPrint prints WhatsApp orders in your kitchen",
    heroSubtitle: "Messages starting with your order word go straight to the thermal printer",
    heroDescription:
      "An Android app for restaurants and shops that take orders on WhatsApp and WhatsApp Business. Install it once on the shop phone, connect the thermal printer, and every message that starts with your order word prints automatically in the kitchen, without anyone touching the phone.",
    versionLabel: "Version",
    languagesLabel: "Languages",
    videoLabel: "Watch it work",
    videoHeading: "An order starting with your word prints before anyone reaches for the phone",
    videoCaption:
      "A 41 second look at a WhatsApp order message, starting with the shop order word, landing on the kitchen printer while the phone stays untouched.",
    videoPlayLabel: "Play the HamedPrint video",
    videoIntro:
      "Peak hour is exactly when orders get missed: the phone buzzes, everyone is busy, and the kitchen never sees the order. This short video shows the whole flow, from the WhatsApp message landing to the ticket coming out of the printer.",
    videoBullets: [
      "No one has to watch the phone during the rush",
      "Works with the thermal printer already in your kitchen",
      "No expensive POS system, just the shop phone and the app",
    ],
    featuresLabel: "What it does",
    featuresHeading: "One job, done properly",
    features: [
      {
        icon: "print",
        title: "Automatic printing",
        description:
          "Every message that starts with your order word prints on the thermal printer the moment it arrives. No one needs to watch the phone.",
      },
      {
        icon: "dedupe",
        title: "No double prints",
        description:
          "Each chat, message and time is fingerprinted, so the same order never prints twice, even when notifications pile up.",
      },
      {
        icon: "queue",
        title: "Print queue with retry",
        description:
          "Every order is its own job: waiting, printing, done or failed. If the printer is off or the paper runs out, the queue retries and alerts you.",
      },
      {
        icon: "printer",
        title: "LAN, Bluetooth and USB",
        description:
          "Its own ESC/POS engine prints over network, Bluetooth or USB. Turkish text is confirmed on your printer with calibration test tickets before setup ends, and Arabic text renders when needed.",
      },
      {
        icon: "privacy",
        title: "Messages stay on the phone",
        description:
          "Order text never leaves the shop phone. The only connection is the licence check, which sends identifiers only.",
      },
      {
        icon: "licence",
        title: "One code, one device",
        description:
          "Each shop gets its own activation code, tied to one device. If the internet drops, a 14-day grace period keeps the kitchen printing.",
      },
    ],
    howLabel: "Setup",
    howHeading: "Five steps, then it runs itself",
    howSteps: [
      {
        title: "Allow notifications",
        description: "Give the app permission to read order notifications.",
      },
      {
        title: "Battery exception",
        description:
          "Set the phone so Android never kills the app in the background, with guidance for each phone brand.",
      },
      {
        title: "Find the printer",
        description:
          "Scan the network or Bluetooth for the printer, or enter its address by hand.",
      },
      {
        title: "Test print",
        description:
          "Print one test order to check the paper, the size and the text.",
      },
      {
        title: "Set the filter",
        description:
          "Choose which apps and keywords count as orders. The order keyword is matched at the very start of the message, so ordinary chat never prints.",
      },
    ],
    pilotLabel: "Pilot",
    pilotText:
      "Live today in two businesses: Kardeşler Kebap in Istanbul, on a Sunlux RP8020 network printer, and Ulaş Balıkçılık. Installation is done together with me, in person, at each shop.",
    ticketLabel: "The printed ticket",
    ticketHeading: "What comes out in the kitchen",
    ticketText:
      "The order prints with the items, notes and address from the customer's own message. The ticket below shows the app's ticket format.",
    sampleTicket: {
      label: "Sample ticket",
      shopLine: "SAMPLE SHOP",
      orderNo: "#128",
      dateLine: "07.12.2026 13:42",
      sourceLine: "WhatsApp - Sample Shop",
      lines: [
        "2 x Adana kebab (not spicy)",
        "1 x Lahmacun",
        "2 x Ayran",
        "Note: I will pay by card at the door",
      ],
      footerLine: "Printed with HamedPrint",
    },
    compareLabel: "The honest comparison",
    compareHeading: "A POS system, or HamedPrint?",
    compareText:
      "HamedPrint is not a POS and does not replace your till. POS systems move your ordering into their own system and charge a subscription every month. HamedPrint does one job: it sends the WhatsApp order to your printer, and everything else stays yours.",
    compareColPos: "POS systems",
    compareColApp: "HamedPrint",
    compareRows: [
      {
        label: "Pricing model",
        pos: "A subscription paid every month",
        app: "One-time setup, no monthly fee",
      },
      {
        label: "How the customer orders",
        pos: "Through the system's bot or order page",
        app: "With a plain WhatsApp message, as always",
      },
      {
        label: "Computer",
        pos: "A till computer or tablet is needed",
        app: "Not needed, the shop's phone is enough",
      },
      {
        label: "Printer",
        pos: "Models the system supports",
        app: "Your own ESC/POS printer (LAN, Bluetooth, USB)",
      },
      {
        label: "What changes?",
        pos: "Your ordering moves into a new system",
        app: "Customers start the message with your order word, the rest stays the same",
      },
    ],
    newsLabel: "Latest version",
    newsHeading: "What is new in version 1.1.0",
    newsItems: [
      "Orders inside WhatsApp Business group notifications are now captured too",
      "A capture log on the diagnostics screen records what the app saw and why it printed or skipped a message",
      "Full raster printing is now the default on uncalibrated printers, and calibration test tickets confirm Turkish characters on your printer before setup ends",
      "The order keyword is now matched at the very start of the message, so chat messages never print by accident",
    ],
    faqLabel: "Questions",
    faqHeading: "What shop owners ask",
    faq: [
      {
        q: "Does HamedPrint print WhatsApp orders automatically on a thermal printer?",
        a: "Yes. When a message starting with your order word arrives on the shop WhatsApp, HamedPrint sends it to the kitchen thermal printer by itself, so the ticket is on the counter before anyone picks up the phone. It works with LAN, Bluetooth and USB thermal printers.",
      },
      {
        q: "Does it work with my printer?",
        a: "It works with thermal printers that support the ESC/POS command language, which covers most printers sold for restaurant and shop use. A network printer connects over LAN; otherwise Bluetooth or USB is used. Before any install we check your printer model together; if it is not suitable, we do not install.",
      },
      {
        q: "Does it work with WhatsApp Business?",
        a: "Yes. The app watches notifications from both WhatsApp and WhatsApp Business. Version 1.1.0 also captures orders that arrive inside Business group summary notifications. In my own tests, orders sent from regular WhatsApp to the shop WhatsApp Business printed, and the reverse direction did not, so tell me which app your shop receives orders on and we test it before any install.",
      },
      {
        q: "Really no computer?",
        a: "Really. HamedPrint runs on the shop's Android phone and connects to the printer directly. There is no till computer, no server and no program that has to stay open.",
      },
      {
        q: "Do ordinary chat messages print too?",
        a: "No. Only messages that start with your order keyword are printed, and you choose the keyword. Since version 1.1.0 the keyword is matched at the very start of the message, so a word appearing mid-chat never triggers printing. A confirm-before-print mode is also available if you want it.",
      },
      {
        q: "Do Turkish characters print correctly?",
        a: "Yes. With full raster printing the ticket is rendered as an image, so letters such as ğ, ş, ı and İ are drawn as part of the image instead of depending on the printer code page. We confirm it on your printer with calibration test tickets before the install is finished.",
      },
      {
        q: "How do I get it?",
        a: "The app is not in the app stores and there is no public download. You receive the install file and an activation code for your shop from me personally, and I install it with you at the shop. Message me on WhatsApp below and we will check your phone and printer first.",
      },
      {
        q: "What does it cost to run?",
        a: "There is no monthly fee and no subscription. Once the app is set up, the only running cost is the printer paper. The setup price is agreed with me directly for each shop; ask me on WhatsApp and you will get a clear answer.",
      },
      {
        q: "I have more than one printer. Does that work?",
        a: "Yes. Separate printers can be defined for the kitchen and the counter, each with its own paper width and print mode.",
      },
    ],
    techLabel: "Built with",
    techHeading: "Technology",
    techStack: [
      "Kotlin",
      "Android",
      "ESC/POS",
      "NotificationListenerService",
      "TCP / Bluetooth / USB",
      "Cloudflare Workers + D1 licence server",
    ],
    ctaTitle: "Ask me about HamedPrint",
    ctaDescription:
      "No public download yet. The app is installed personally at each shop, and the price is agreed with me directly. Message me and tell me about your shop.",
    ctaButton: "Ask on WhatsApp",
    whatsappText: "Hi Hamed, I want to ask about HamedPrint for my shop. Country and city: . Printer model (if you do not know it, write that and send a photo of the printer): . Connection: network / Bluetooth / USB (delete the others). Orders arrive on WhatsApp / WhatsApp Business (delete one). Paper width 58 or 80 mm: .",
    androidOnly: "Android only",
    breadcrumbHome: "Home",
    breadcrumbApps: "Apps",
    articleLinkText: "Read: how WhatsApp order printing works",
    siblingLinkText: "My other app: Sila, for azkar and prayer",
  },

  ar: {
    metaTitle: "تطبيق طباعة طلبات واتساب | HamedPrint",
    metaDescription:
      "HamedPrint بيطبع أوتوماتيك رسايل واتساب اللي بتبدأ بكلمة طلب محلك على طابعة المطبخ الحرارية. من غير كمبيوتر ولا اشتراك شهري. تطبيق أندرويد للمطاعم والمحلات.",
    heroTitle: "HamedPrint",
    heroHeading: "HamedPrint بيطبع طلبات واتساب في مطبخك",
    heroSubtitle: "الرسايل اللي بتبدأ بكلمة طلب محلك بتروح على طول للطابعة الحرارية",
    heroDescription:
      "تطبيق أندرويد للمطاعم والمحلات اللي بتستقبل طلباتها على واتساب وواتساب للأعمال. ثبته مرة واحدة على موبايل المحل، ووصله بالطابعة الحرارية، وكل رسالة تبدأ بكلمة الطلب بتاعتك تتطبع أوتوماتيك في المطبخ من غير ما حد يلمس الموبايل.",
    versionLabel: "الإصدار",
    languagesLabel: "اللغات",
    videoLabel: "شوفه شغال",
    videoHeading: "الطلب اللي بيبدأ بكلمتك بيطبع قبل ما حد يمد إيده للتليفون",
    videoCaption:
      "فيديو 41 ثانية بيوريك رسالة طلب واتساب بادئة بكلمة طلب المحل وهي بتطلع من طابعة المطبخ والتليفون محدش لمسه.",
    videoPlayLabel: "شغل فيديو HamedPrint",
    videoIntro:
      "ساعة الذروة هي بالظبط الوقت اللي الطلبات بتضيع فيه: التليفون بيرن، وكل الناس مشغولة، والمطبخ مبيشوفش الطلب أصلاً. الفيديو القصير ده بيوريك الرحلة كلها، من وصول رسالة الواتساب لحد خروج إيصال المطبخ من الطابعة.",
    videoBullets: [
      "محدش محتاج يراقب التليفون وقت الزحمة",
      "بيشتغل على الطابعة الحرارية اللي عندك في المطبخ",
      "من غير نظام POS غالي، بس موبايل المحل والتطبيق",
    ],
    featuresLabel: "بيعمل إيه",
    featuresHeading: "شغلانة واحدة، معمولة صح",
    features: [
      {
        icon: "print",
        title: "طباعة أوتوماتيك",
        description:
          "كل رسالة تبدأ بكلمة الطلب بتتطبع على الطابعة الحرارية لحظة وصولها. مش محتاج حد يفضل ماسك الموبايل.",
      },
      {
        icon: "dedupe",
        title: "من غير طباعة مكررة",
        description:
          "بصمة الشات والرسالة والوقت بتمنع نفس الطلب يتطبع مرتين، حتى لو الإشعارات اتراكمت.",
      },
      {
        icon: "queue",
        title: "طابور طباعة بيعيد المحاولة",
        description:
          "كل طلب شغلانة لوحده: مستني، بيتطبع، تم، أو فشل. لو الطابعة مطفية أو الورق خلص، الطابور بيعيد المحاولة وبينبهك.",
      },
      {
        icon: "printer",
        title: "شبكة وبلوتوث وUSB",
        description:
          "محرك طباعة ESC/POS خاص بيطبع عبر الشبكة أو البلوتوث أو USB. النص التركي بنتأكد منه على طابعتك بإيصالات معايرة قبل ما التركيب يخلص، والنص العربي بيتطبع لما تحتاجه.",
      },
      {
        icon: "privacy",
        title: "الرسايل بتفضل على الموبايل",
        description:
          "نص الطلب مش بيطلع من موبايل المحل أبدا. الاتصال الوحيد هو فحص الترخيص، وده بيبعت معرّفات بس.",
      },
      {
        icon: "licence",
        title: "كود واحد، جهاز واحد",
        description:
          "كل محل بياخد كود تفعيل خاص بيه، مربوط بجهاز واحد. لو النت قطع، فترة سماح 14 يوم بتخلي المطبخ شغال.",
      },
    ],
    howLabel: "التثبيت",
    howHeading: "خمس خطوات، وبعدها بيشتغل لوحده",
    howSteps: [
      {
        title: "اسمح بالإشعارات",
        description: "ادي التطبيق إذن يقرا إشعارات الطلبات.",
      },
      {
        title: "استثناء البطارية",
        description:
          "اظبط الموبايل عشان أندرويد ما يقتلش التطبيق في الخلفية، مع إرشادات لكل ماركة موبايل.",
      },
      {
        title: "لاقي الطابعة",
        description:
          "اعمل مسح للشبكة أو البلوتوث عشان تلاقي الطابعة، أو دخل عنوانها بإيدك.",
      },
      {
        title: "طباعة تجريبية",
        description: "اطبع طلب تجريبي عشان تتأكد من الورق والمقاس والنص.",
      },
      {
        title: "اظبط الفلتر",
        description:
          "اختار أنهي تطبيقات وكلمات بتتحسب طلبات. كلمة الطلب بتتطابق في أول الرسالة بالظبط، فالمحادثات العادية عمرها ما تتطبع.",
      },
    ],
    pilotLabel: "شغال فعليا",
    pilotText:
      "شغال دلوقتي في مكانين: مطعم Kardeşler Kebap في إسطنبول على طابعة شبكة Sunlux RP8020، ومطعم Ulaş Balıkçılık. التثبيت بيتم معايا شخصيا في كل محل.",
    ticketLabel: "الإيصال المطبوع",
    ticketHeading: "اللي بيطلع في المطبخ",
    ticketText:
      "الطلب بيتطبع بالأصناف والملاحظات والعنوان اللي في رسالة العميل نفسها. الإيصال اللي تحت بيوضح شكل إيصال التطبيق.",
    sampleTicket: {
      label: "إيصال تجريبي",
      shopLine: "محل تجريبي",
      orderNo: "#128",
      dateLine: "07.12.2026 13:42",
      sourceLine: "WhatsApp - محل تجريبي",
      lines: [
        "2 x كباب أضنة (من غير شطة)",
        "1 x لحم عجين",
        "2 x عيران",
        "ملاحظة: الدفع بالبطاقة عند الباب",
      ],
      footerLine: "طُبع بواسطة HamedPrint",
    },
    compareLabel: "المقارنة بصراحة",
    compareHeading: "نظام نقاط بيع ولا HamedPrint؟",
    compareText:
      "HamedPrint مش نظام نقاط بيع ومش بيحل محل الكاشير. أنظمة نقاط البيع بتنقل طلباتك لنظامها وبتاخد اشتراك كل شهر. HamedPrint بيعمل شغلانة واحدة: بيبعت طلب واتساب لطابعتك، وكل حاجة تانية بتفضل بتاعتك.",
    compareColPos: "أنظمة نقاط البيع",
    compareColApp: "HamedPrint",
    compareRows: [
      {
        label: "نموذج السعر",
        pos: "اشتراك بيتدفع كل شهر",
        app: "تركيب مرة واحدة، من غير اشتراك شهري",
      },
      {
        label: "العميل بيطلب إزاي",
        pos: "عبر بوت النظام أو صفحة الطلب بتاعته",
        app: "برسالة واتساب عادية زي ما هو متعود",
      },
      {
        label: "الكمبيوتر",
        pos: "محتاج كمبيوتر كاشير أو تابلت",
        app: "مش محتاج، موبايل المحل كفاية",
      },
      {
        label: "الطابعة",
        pos: "الموديلات اللي النظام بيدعمها",
        app: "طابعتك الحالية ESC/POS (شبكة، بلوتوث، USB)",
      },
      {
        label: "إيه اللي بيتغير؟",
        pos: "نظام طلباتك بينتقل لنظام جديد",
        app: "العميل بيبدأ الرسالة بكلمة الطلب، والباقي زي ما هو",
      },
    ],
    newsLabel: "أحدث إصدار",
    newsHeading: "الجديد في إصدار 1.1.0",
    newsItems: [
      "الطلبات اللي جوه إشعارات مجموعات واتساب للأعمال بقت بتتلقط هي كمان",
      "سجل التقاط في شاشة التشخيص بيبين التطبيق شاف إيه وليه طبع الرسالة أو عداها",
      "الطباعة بالراستر الكامل بقت هي الافتراضية مع الطابعات غير المعايرة، وإيصالات المعايرة التجريبية بتأكد الحروف التركية على طابعتك قبل ما الإعداد يخلص",
      "كلمة الطلب بقت بتتطابق في أول الرسالة بالظبط، فالمحادثات العادية عمرها ما تتطبع بالغلط",
    ],
    faqLabel: "أسئلة",
    faqHeading: "اللي أصحاب المحلات بيسألوه",
    faq: [
      {
        q: "HamedPrint بيطبع طلبات واتساب لوحده على طابعة حرارية؟",
        a: "أيوه. لما توصل رسالة تبدأ بكلمة الطلب بتاعتك على واتساب المحل، HamedPrint بيبعتها بنفسه لطابعة المطبخ الحرارية، فالإيصال بيكون على الترابيزة قبل ما حد يمسك التليفون. بيشتغل مع طابعات حرارية عبر الشبكة والبلوتوث وUSB.",
      },
      {
        q: "هيشتغل مع الطابعة بتاعتي؟",
        a: "بيشتغل مع الطابعات الحرارية اللي بتدعم لغة أوامر ESC/POS، ودي أغلب الطابعات اللي بتتباع للمطاعم والمحلات. الطابعة الشبكية بتتوصل عبر LAN، وغير كده بلوتوث أو USB. قبل أي تركيب بنتأكد من موديل طابعتك مع بعض؛ لو مش مناسبة مش بنركب.",
      },
      {
        q: "بيشتغل مع واتساب للأعمال؟",
        a: "أيوه. التطبيق بيراقب إشعارات واتساب وواتساب للأعمال الاتنين. وإصدار 1.1.0 بيلقط كمان الطلبات اللي بتوصل جوه إشعارات ملخص مجموعات واتساب للأعمال. وفي اختباراتي، الطلبات اللي اتبعتت من واتساب العادي لواتساب الأعمال بتاع المحل اتطبعت، والعكس ما اتطبعش، فقوللي محلك بيستقبل على أنهي تطبيق ونجرب قبل أي تركيب.",
      },
      {
        q: "فعلا من غير كمبيوتر؟",
        a: "فعلا. HamedPrint بيشتغل على موبايل أندرويد بتاع المحل وبيتوصل بالطابعة مباشرة. مفيش كمبيوتر كاشير ولا خادم ولا برنامج لازم يفضل مفتوح.",
      },
      {
        q: "المحادثات العادية بتتطبع هي كمان؟",
        a: "لا. الرسايل اللي بتبدأ بكلمة الطلب بتاعتك بس هي اللي بتتطبع، وانت اللي بتختار الكلمة. ومن إصدار 1.1.0 الكلمة بتتطابق في أول الرسالة بالظبط، فكلمة في نص الشات عمرها ما تشغل الطباعة. وفي كمان وضع تأكيد قبل الطباعة لو عايزه.",
      },
      {
        q: "الحروف التركية بتطلع صح؟",
        a: "أيوه. في الطباعة بالراستر الكامل الإيصال بيترسم كصورة، فحروف زي ğ وş وı وİ بتترسم جزء من الصورة ومش معتمدة على صفحة رموز الطابعة. وبنتأكد منها على طابعتك بإيصالات معايرة تجريبية قبل ما التركيب يخلص.",
      },
      {
        q: "أحصل عليه إزاي؟",
        a: "التطبيق مش موجود في متاجر التطبيقات ومفيش تحميل عام. ملف التثبيت وكود تفعيل خاص بمحلك بتستلمهم مني شخصيا، وبثبته معاك في المحل. ابعتلي واتساب من الزر اللي تحت ونتأكد من موبايلك وطابعتك الأول.",
      },
      {
        q: "تكلفة تشغيله إيه؟",
        a: "مفيش اشتراك شهري ولا رسوم متكررة. بعد التركيب، تكلفة التشغيل الوحيدة هي ورق الطابعة. سعر التركيب بيتفق عليه معايا مباشرة لكل محل؛ اسألني على واتساب وهتاخد إجابة واضحة.",
      },
      {
        q: "عندي أكتر من طابعة، ينفع؟",
        a: "أيوه. ممكن تعريف طابعات منفصلة للمطبخ والكاشير، كل واحدة بعرض ورقها ووضع طباعتها.",
      },
    ],
    techLabel: "مبني بـ",
    techHeading: "التقنيات",
    techStack: [
      "Kotlin",
      "Android",
      "ESC/POS",
      "NotificationListenerService",
      "TCP / Bluetooth / USB",
      "خادم تراخيص على Cloudflare Workers + D1",
    ],
    ctaTitle: "اسألني عن HamedPrint",
    ctaDescription:
      "لسه مفيش تحميل عام. التطبيق بيتثبت شخصيا في كل محل، والسعر بيتفق عليه معايا مباشرة. ابعتلي وقولي عن محلك.",
    ctaButton: "اسأل على واتساب",
    whatsappText: "أهلا حامد، عايز أسأل عن HamedPrint لمحلي. البلد والمدينة: . موديل الطابعة (لو مش عارفه اكتب كده وابعت صورة الطابعة): . التوصيل: شبكة / بلوتوث / USB (امسح الباقي). الطلبات بتوصل على واتساب / واتساب للأعمال (امسح واحدة). عرض الورق 58 ولا 80 مم: .",
    androidOnly: "أندرويد بس",
    breadcrumbHome: "الرئيسية",
    breadcrumbApps: "التطبيقات",
    articleLinkText: "اقرا: طباعة طلبات واتساب بتشتغل إزاي",
    siblingLinkText: "تطبيقي التاني: Sila، للأذكار والأدعية",
  },

  tr: {
    metaTitle: "WhatsApp Sipariş Yazdırma Uygulaması | HamedPrint",
    metaDescription:
      "HamedPrint, sipariş kelimenizle başlayan WhatsApp mesajlarını termal yazıcıdan otomatik yazdırır. Bilgisayar ve aylık ücret yok. Dükkanlar için Android.",
    heroTitle: "HamedPrint",
    heroHeading: "HamedPrint, WhatsApp siparişlerini mutfağınızda yazdırır",
    heroSubtitle: "Sipariş kelimenizle başlayan mesajlar doğrudan termal yazıcıya gider",
    heroDescription:
      "WhatsApp ve WhatsApp Business üzerinden sipariş alan restoranlar ve dükkanlar için bir Android uygulaması. Dükkan telefonuna bir kez kurun, termal yazıcıya bağlayın; sipariş kelimenizle başlayan her mesaj, kimse telefona dokunmadan mutfakta otomatik yazdırılır.",
    versionLabel: "Sürüm",
    languagesLabel: "Diller",
    videoLabel: "Çalışırken izleyin",
    videoHeading: "Sipariş kelimenizle başlayan mesaj, telefona uzanmadan yazıcıdan çıkıyor",
    videoCaption:
      "41 saniyelik videoda, dükkanın sipariş kelimesiyle başlayan WhatsApp sipariş mesajının, telefona kimse dokunmadan mutfak yazıcısından çıkışını izleyin.",
    videoPlayLabel: "HamedPrint videosunu oynat",
    videoIntro:
      "Siparişlerin kaçtığı an tam da yoğun saattir: telefon çalar, herkes meşguldür ve mutfak siparişi hiç görmez. Bu kısa video, WhatsApp mesajının gelişinden fişin yazıcıdan çıkışına kadar tüm akışı gösteriyor.",
    videoBullets: [
      "Yoğun saatte kimse telefonu gözetlemek zorunda değil",
      "Mutfağınızdaki termal yazıcıyla çalışır",
      "Pahalı POS sistemi yok, sadece dükkan telefonu ve uygulama",
    ],
    featuresLabel: "Ne yapar",
    featuresHeading: "Tek iş, düzgün yapılır",
    features: [
      {
        icon: "print",
        title: "Otomatik yazdırma",
        description:
          "Sipariş kelimenizle başlayan her mesaj geldiği anda termal yazıcıdan çıkar. Kimsenin telefonu izlemesi gerekmez.",
      },
      {
        icon: "dedupe",
        title: "Çift yazdırma yok",
        description:
          "Sohbetin, mesajın ve zamanın parmak izi tutulur; bildirimler birikse bile aynı sipariş iki kez yazdırılmaz.",
      },
      {
        icon: "queue",
        title: "Tekrar denemeli yazdırma kuyruğu",
        description:
          "Her sipariş kendi işidir: bekliyor, yazdırılıyor, tamamlandı veya başarısız. Yazıcı kapalıysa veya kağıt biterse kuyruk tekrar dener ve sizi uyarır.",
      },
      {
        icon: "printer",
        title: "LAN, Bluetooth ve USB",
        description:
          "Kendi ESC/POS motoru ağ, Bluetooth veya USB üzerinden yazdırır. Türkçe metin, kurulum bitmeden kalibrasyon deneme fişleriyle yazıcınızda doğrulanır; gerektiğinde Arapça metin de yazdırılır.",
      },
      {
        icon: "privacy",
        title: "Mesajlar telefonda kalır",
        description:
          "Sipariş metni dükkan telefonundan asla çıkmaz. Tek bağlantı lisans kontrolüdür, o da yalnızca tanımlayıcı gönderir.",
      },
      {
        icon: "licence",
        title: "Tek kod, tek cihaz",
        description:
          "Her dükkan kendi aktivasyon kodunu alır, tek cihaza bağlıdır. İnternet kesilirse 14 günlük ek süre boyunca mutfak yazdırmaya devam eder.",
      },
    ],
    howLabel: "Kurulum",
    howHeading: "Beş adım, sonra kendi kendine çalışır",
    howSteps: [
      {
        title: "Bildirimlere izin verin",
        description: "Uygulamaya sipariş bildirimlerini okuma izni verin.",
      },
      {
        title: "Pil istisnası",
        description:
          "Android'in uygulamayı arka planda kapatmaması için telefonu ayarlayın, her telefon markası için yönergelerle.",
      },
      {
        title: "Yazıcıyı bulun",
        description:
          "Ağı veya Bluetooth'u tarayarak yazıcıyı bulun ya da adresini elle girin.",
      },
      {
        title: "Deneme yazdırma",
        description:
          "Kağıdı, boyutu ve metni kontrol etmek için bir deneme siparişi yazdırın.",
      },
      {
        title: "Filtreyi ayarlayın",
        description:
          "Hangi uygulamaların ve anahtar kelimelerin sipariş sayılacağını seçin. Sipariş kelimesi mesajın en başında aranır, böylece sıradan sohbetler asla yazdırılmaz.",
      },
    ],
    pilotLabel: "Pilot",
    pilotText:
      "Şu anda iki işletmede canlı çalışıyor: İstanbul'da Kardeşler Kebap (Sunlux RP8020 ağ yazıcısı) ve Ulaş Balıkçılık. Kurulum her dükkanda benimle birlikte, yüz yüze yapılır.",
    ticketLabel: "Yazdırılan fiş",
    ticketHeading: "Mutfakta çıkan fiş",
    ticketText:
      "Sipariş, müşterinin kendi mesajındaki ürünler, notlar ve adresle yazdırılır. Aşağıdaki fiş, uygulamanın fiş biçimini gösterir.",
    sampleTicket: {
      label: "Örnek fiş",
      shopLine: "ÖRNEK DÜKKAN",
      orderNo: "#128",
      dateLine: "07.12.2026 13:42",
      sourceLine: "WhatsApp - Örnek Dükkan",
      lines: [
        "2 x Adana kebap (acısız)",
        "1 x Lahmacun",
        "2 x Ayran",
        "Not: Kapıda kartla ödeyeceğim",
      ],
      footerLine: "HamedPrint ile yazdırıldı",
    },
    compareLabel: "Dürüst karşılaştırma",
    compareHeading: "POS sistemi mi, HamedPrint mi?",
    compareText:
      "HamedPrint bir POS değildir, kasanızın yerine geçmez. POS sistemleri sipariş düzeninizi kendi sistemlerine taşır ve her ay abonelik alır. HamedPrint tek iş yapar: WhatsApp siparişini yazıcınıza gönderir, gerisi sizde kalır.",
    compareColPos: "POS sistemleri",
    compareColApp: "HamedPrint",
    compareRows: [
      {
        label: "Ücret modeli",
        pos: "Her ay ödenen abonelik",
        app: "Tek seferlik kurulum, aylık ücret yok",
      },
      {
        label: "Müşteri siparişi",
        pos: "Sistemin botu ya da sipariş sayfası üzerinden verir",
        app: "Bildiği gibi, düz WhatsApp mesajıyla verir",
      },
      {
        label: "Bilgisayar",
        pos: "Kasa bilgisayarı ya da tablet gerekir",
        app: "Gerekmez, dükkanın telefonu yeter",
      },
      {
        label: "Yazıcı",
        pos: "Sistemin desteklediği modeller",
        app: "Dükkandaki ESC/POS yazıcınız (LAN, Bluetooth, USB)",
      },
      {
        label: "Ne değişir?",
        pos: "Sipariş alma düzeniniz yeni sisteme taşınır",
        app: "Müşteri mesajına sipariş kelimenizle başlar, gerisi aynı kalır",
      },
    ],
    newsLabel: "Son sürüm",
    newsHeading: "1.1.0 sürümünde neler var",
    newsItems: [
      "WhatsApp Business grup bildirimlerindeki siparişler de yakalanıyor",
      "Tanı ekranına yakalama günlüğü eklendi: uygulama neyi gördüğünü, neden yazdırdığını ya da atladığını kaydeder",
      "Kalibre edilmemiş yazıcılarda tam raster baskı varsayılan oldu; kalibrasyon deneme fişleri Türkçe karakterleri kurulum bitmeden yazıcınızda doğrular",
      "Sipariş anahtar kelimesi artık mesajın en başında aranıyor; sohbet mesajları yanlışlıkla yazdırılmıyor",
    ],
    faqLabel: "Sorular",
    faqHeading: "Dükkan sahiplerinin sordukları",
    faq: [
      {
        q: "HamedPrint WhatsApp siparişlerini termal yazıcıda otomatik yazdırır mı?",
        a: "Evet. Dükkanın WhatsApp'ına sipariş kelimenizle başlayan bir mesaj geldiğinde HamedPrint fişi kendiliğinden mutfak termal yazıcısına gönderir, fiş kimse telefonu eline almadan tezgaha çıkar. LAN, Bluetooth ve USB termal yazıcılarla çalışır.",
      },
      {
        q: "Yazıcımla çalışır mı?",
        a: "ESC/POS komut dilini destekleyen termal yazıcılarla çalışır; restoran ve dükkanlar için satılan yazıcıların çoğu bu dili destekler. Ağ yazıcısı LAN üzerinden bağlanır, değilse Bluetooth ya da USB kullanılır. Kurulumdan önce yazıcınızın modelini birlikte kontrol ederiz; uygun değilse kurulum yapmayız.",
      },
      {
        q: "WhatsApp Business ile çalışır mı?",
        a: "Evet. Uygulama WhatsApp ve WhatsApp Business bildirimlerinin ikisini de izler. 1.1.0 sürümünde Business grup özeti bildirimlerinin içindeki siparişler de yakalanıyor. Kendi testlerimde normal WhatsApp'tan dükkanın WhatsApp Business'ına gönderilen siparişler yazdırıldı, ters yön yazdırılmadı; dükkanınızın siparişi hangi uygulamadan aldığını söyleyin, kurulumdan önce birlikte test edelim.",
      },
      {
        q: "Gerçekten bilgisayar gerekmiyor mu?",
        a: "Gerçekten gerekmiyor. HamedPrint dükkanın Android telefonunda çalışır ve yazıcıya doğrudan bağlanır. Kasa bilgisayarı, sunucu ya da açık bekleyen bir program yoktur.",
      },
      {
        q: "Sıradan sohbet mesajları da yazdırılır mı?",
        a: "Hayır. Yalnızca sipariş anahtar kelimenizle başlayan mesajlar yazdırılır ve kelimeyi siz belirlersiniz. 1.1.0 sürümünde kelime mesajın en başında aranır; sohbetin ortasında geçen bir kelime yazdırmayı asla tetiklemez. Dilerseniz her fişten önce onay modu da açılır.",
      },
      {
        q: "Türkçe karakterler düzgün çıkar mı?",
        a: "Evet. Tam raster baskıda fiş bir görsel olarak basılır; ğ, ş, ı ve İ gibi harfler görselin parçası olarak basılır, yazıcının kod sayfasına bağlı kalmaz. Kurulum bitmeden kalibrasyon deneme fişleriyle yazıcınızda birlikte doğrularız.",
      },
      {
        q: "Uygulamayı nasıl alırım?",
        a: "Uygulama mağazalarda yok, herkese açık indirme de yok. Kurulum dosyasını ve dükkanınıza özel aktivasyon kodunu benden bizzat alırsınız, kurulumu da dükkanınızda birlikte yaparız. Aşağıdaki düğmeden WhatsApp'tan yazın; önce telefonunuzu ve yazıcınızı birlikte kontrol edelim.",
      },
      {
        q: "Çalıştırma maliyeti nedir?",
        a: "Aylık ücret ya da abonelik yoktur. Uygulama kurulduktan sonra tek işletme gideri yazıcı kağıdıdır. Kurulum bedeli her dükkan için benimle doğrudan konuşulur; WhatsApp'tan sorun, net cevabı alın.",
      },
      {
        q: "Birden fazla yazıcım var, olur mu?",
        a: "Olur. Mutfak ve kasa için ayrı yazıcılar tanımlanabilir, her yazıcının kağıt genişliği ve baskı biçimi ayrı ayarlanır.",
      },
    ],
    techLabel: "Kullanılan Teknolojiler",
    techHeading: "Teknoloji",
    techStack: [
      "Kotlin",
      "Android",
      "ESC/POS",
      "NotificationListenerService",
      "TCP / Bluetooth / USB",
      "Cloudflare Workers + D1 lisans sunucusu",
    ],
    ctaTitle: "HamedPrint hakkında sorun",
    ctaDescription:
      "Henüz herkese açık indirme yok. Uygulama her dükkana bizzat kurulur, fiyatı benimle doğrudan konuşulur. Yazın, dükkanınızdan bahsedin.",
    ctaButton: "WhatsApp'tan sorun",
    whatsappText: "Merhaba Hamed, dükkanım için HamedPrint hakkında soru sormak istiyorum. Ülke ve şehir: . Yazıcı modelim (bilmiyorsanız öyle yazın, yazıcının fotoğrafını gönderin): . Bağlantı: ağ / Bluetooth / USB (diğerlerini silin). Siparişler WhatsApp / WhatsApp Business üzerinden geliyor (birini silin). Kağıt genişliği 58 mi 80 mm mi: .",
    androidOnly: "Yalnızca Android",
    breadcrumbHome: "Ana Sayfa",
    breadcrumbApps: "Uygulamalar",
    articleLinkText: "Okuyun: WhatsApp sipariş yazdırma nasıl çalışır",
    siblingLinkText: "Diğer uygulamam: Sila, azkar ve dua uygulaması",
  },
};

export function getHamedPrintAppData(lang: string): HamedPrintAppData {
  return hamedPrintAppData[lang] || hamedPrintAppData.en;
}
