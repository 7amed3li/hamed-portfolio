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
  remoteLabel: string;
  remoteHeading: string;
  remoteText: string;
  remoteSteps: HamedPrintStep[];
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
  ctaShortNote: string;
  whatsappText: string;
  androidOnly: string;
  breadcrumbHome: string;
  breadcrumbApps: string;
  articleLinkText: string;
  siblingLinkText: string;
};

export const HAMEDPRINT_VERSION = "1.1.0";

export const HAMEDPRINT_LANGUAGES = [
  { code: "tr", label: "Türkçe" },
  { code: "ar", label: "العربية" },
  { code: "en", label: "English" },
  { code: "pt", label: "Português" },
  { code: "id", label: "Bahasa Indonesia" },
];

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
      "HamedPrint prints WhatsApp messages starting with your order word on your kitchen thermal printer. No PC, no monthly fee. Test on your printer before you pay.",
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
      "Live today in two businesses: Kardeşler Kebap in Istanbul, on a Sunlux RP8020 network printer, and Ulaş Balıkçılık. Installation is done together with me: in person in Istanbul, or remotely wherever your shop is.",
    remoteLabel: "Remote installation",
    remoteHeading: "Outside Istanbul? I install it with you remotely",
    remoteText:
      "You do not need to be in Istanbul, and I do not need to visit your shop. The whole setup happens over WhatsApp, step by step, on your phone and your printer.",
    remoteSteps: [
      {
        title: "Compatibility check first",
        description:
          "Send me a photo of your printer and tell me the paper width, how it connects, and which WhatsApp your orders arrive on. If your printer is not suitable, I say so before anything else.",
      },
      {
        title: "Remote setup together",
        description:
          "I send you the install file and your shop activation code, then walk you through every step on WhatsApp until the app sees your printer.",
      },
      {
        title: "Test on your printer before you pay",
        description:
          "We send a real test order and watch it print on your printer. You only pay after that test order comes out on paper in your shop.",
      },
      {
        title: "If it does not work, you pay nothing",
        description:
          "If HamedPrint does not print on your printer, the deal is off: you pay nothing, and anything already paid comes back to you.",
      },
    ],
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
        q: "WhatsApp is removing the Orders tab. Does HamedPrint still work?",
        a: "Yes. WhatsApp announced on its official help page that the Orders tab and order tools are being removed; the catalog stays, and carts still arrive as messages you confirm in chat. HamedPrint never depended on the Orders tab: it prints the order message itself when it starts with your order word, so orders confirmed in chat print the same way.",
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
        a: "The app is not in the app stores and there is no public download. You receive the install file and an activation code for your shop from me personally. In Istanbul I install it with you at the shop; anywhere else we do it remotely over WhatsApp. Either way we check your phone and printer first, and you only pay after a test order prints on your printer. Android may show a warning when you install an app from a file; that is normal for apps outside the store, so only install the file I send you personally.",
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
      "No public download yet. I install it with you in person in Istanbul or remotely over WhatsApp, and the price is agreed with me directly for each shop. Message me and tell me about your shop.",
    ctaButton: "Ask on WhatsApp",
    ctaShortNote: "The message asks five quick things so I can check your printer and give you a clear price. Skip anything you do not know, a photo of the printer helps.",
    whatsappText: "Hi Hamed, what would HamedPrint cost for my shop? Country and city: . Printer model (if you do not know it, write that and send a photo of the printer): . Connection: network / Bluetooth / USB (delete the others). Orders arrive on WhatsApp / WhatsApp Business (delete one). Paper width 58 or 80 mm: .",
    androidOnly: "Android only",
    breadcrumbHome: "Home",
    breadcrumbApps: "Apps",
    articleLinkText: "Read: how WhatsApp order printing works",
    siblingLinkText: "My other app: Sila, for azkar and prayer",
  },

  ar: {
    metaTitle: "تطبيق طباعة طلبات واتساب | HamedPrint",
    metaDescription:
      "HamedPrint بيطبع رسايل واتساب اللي بتبدأ بكلمة طلب محلك على طابعة المطبخ الحرارية. من غير كمبيوتر ولا اشتراك شهري. جرب على طابعتك قبل ما تدفع.",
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
    pilotLabel: "تشغيل تجريبي",
    pilotText:
      "شغال دلوقتي في مكانين: مطعم Kardeşler Kebap في إسطنبول على طابعة شبكة Sunlux RP8020، ومطعم Ulaş Balıkçılık. التثبيت بيتم معايا: شخصيا في إسطنبول، أو عن بعد أينما كان محلك.",
    remoteLabel: "التركيب عن بعد",
    remoteHeading: "بره إسطنبول؟ بركبه معاك عن بعد",
    remoteText:
      "مش لازم تكون في إسطنبول، ومش لازم آجي محلك. التركيب كله بيتم على واتساب خطوة بخطوة، على موبايلك وطابعتك.",
    remoteSteps: [
      {
        title: "فحص التوافق الأول",
        description:
          "ابعتلي صورة طابعتك وقولي عرض الورق وطريقة التوصيل وطلباتك بتوصل على أنهي واتساب. لو طابعتك مش مناسبة هقولك قبل أي حاجة.",
      },
      {
        title: "التركيب عن بعد مع بعض",
        description:
          "ببعتلك ملف التثبيت وكود تفعيل محلك، وبمشي معاك خطوة بخطوة على واتساب لحد ما التطبيق يشوف طابعتك.",
      },
      {
        title: "تجربة على طابعتك قبل الدفع",
        description:
          "بنبعت طلب تجريبي حقيقي ونشوفه بيطبع على طابعتك. ما بتدفعش غير بعد ما الطلب التجريبي يطلع على الورق في محلك.",
      },
      {
        title: "لو ما اشتغلش ما بتدفعش حاجة",
        description:
          "لو HamedPrint ما طبعش على طابعتك، الاتفاق بيتلغي: ما بتدفعش حاجة، وأي مبلغ اتدفع بيرجعلك.",
      },
    ],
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
        q: "واتساب بيشيل تبويب الطلبات، HamedPrint لسه هيشتغل؟",
        a: "أيوه. واتساب أعلن في صفحة المساعدة الرسمية بتاعته إنه بيشيل تبويب الطلبات وأدوات الطلب، والكتالوج مكمل، والسلة لسه بتوصل كرسالة بتأكدها في الشات. HamedPrint عمره ما اعتمد على تبويب الطلبات: هو بيطبع رسالة الطلب نفسها لما تبدأ بكلمة الطلب بتاعتك، فالطلبات اللي بتتأكد في الشات بتتطبع بنفس الطريقة.",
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
        a: "التطبيق مش موجود في متاجر التطبيقات ومفيش تحميل عام. ملف التثبيت وكود تفعيل خاص بمحلك بتستلمهم مني شخصيا. في إسطنبول بثبته معاك في المحل، وبره إسطنبول بنعمله عن بعد على واتساب. وفي الحالتين بنتأكد من موبايلك وطابعتك الأول، وما بتدفعش غير بعد ما طلب تجريبي يطبع على طابعتك. وأندرويد ممكن يطلع تحذير لما تثبت تطبيق من ملف، وده طبيعي للتطبيقات اللي بره المتجر، فما تثبتش غير الملف اللي أبعتهولك بنفسي.",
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
      "لسه مفيش تحميل عام. بركبه معاك شخصيا في إسطنبول أو عن بعد على واتساب، والسعر بيتفق عليه معايا مباشرة لكل محل. ابعتلي وقولي عن محلك.",
    ctaButton: "اسأل على واتساب",
    ctaShortNote: "الرسالة بتسأل عن خمس حاجات سريعة عشان أتأكد إن طابعتك مناسبة وأقولك سعر واضح. سيب أي حاجة متعرفهاش، وصورة الطابعة بتساعد.",
    whatsappText: "أهلا حامد، HamedPrint لمحلي هيكون بكام؟ البلد والمدينة: . موديل الطابعة (لو مش عارفه اكتب كده وابعت صورة الطابعة): . التوصيل: شبكة / بلوتوث / USB (امسح الباقي). الطلبات بتوصل على واتساب / واتساب للأعمال (امسح واحدة). عرض الورق 58 ولا 80 مم: .",
    androidOnly: "أندرويد بس",
    breadcrumbHome: "الرئيسية",
    breadcrumbApps: "التطبيقات",
    articleLinkText: "اقرا: طباعة طلبات واتساب بتشتغل إزاي",
    siblingLinkText: "تطبيقي التاني: Sila، للأذكار والأدعية",
  },

  tr: {
    metaTitle: "WhatsApp Sipariş Yazdırma | HamedPrint",
    metaDescription:
      "HamedPrint, sipariş kelimenizle başlayan WhatsApp mesajlarını termal yazıcınızdan yazdırır. Bilgisayar ve aylık ücret yok. Ödemeden önce yazıcınızda deneyin.",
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
      "Şu anda iki işletmede canlı çalışıyor: İstanbul'da Kardeşler Kebap (Sunlux RP8020 ağ yazıcısı) ve Ulaş Balıkçılık. Kurulum benimle birlikte yapılır: İstanbul'da yüz yüze, başka her yerde uzaktan.",
    remoteLabel: "Uzaktan kurulum",
    remoteHeading: "İstanbul dışında mısınız? Uzaktan birlikte kurarız",
    remoteText:
      "İstanbul'da olmanız gerekmez, benim de dükkanınıza gelmem gerekmez. Kurulumun tamamı WhatsApp üzerinden, adım adım, telefonunuzda ve yazıcınızda yapılır.",
    remoteSteps: [
      {
        title: "Önce uyumluluk kontrolü",
        description:
          "Yazıcınızın fotoğrafını gönderin; kağıt genişliğini, bağlantı biçimini ve siparişlerin hangi WhatsApp'a geldiğini söyleyin. Yazıcınız uygun değilse, her şeyden önce bunu söylerim.",
      },
      {
        title: "Uzaktan birlikte kurulum",
        description:
          "Kurulum dosyasını ve dükkanınıza özel aktivasyon kodunu gönderirim, sonra uygulama yazıcınızı görene kadar her adımı WhatsApp üzerinden birlikte yaparız.",
      },
      {
        title: "Ödemeden önce yazıcınızda deneme",
        description:
          "Gerçek bir deneme siparişi gönderir, yazıcınızdan çıkışını birlikte görürüz. Ödemeyi ancak deneme siparişi dükkanınızda kağıda çıktıktan sonra yaparsınız.",
      },
      {
        title: "Çalışmazsa hiçbir şey ödemezsiniz",
        description:
          "HamedPrint yazıcınızda yazdırmazsa anlaşma biter: hiçbir şey ödemezsiniz, ödenmiş bir tutar varsa size geri döner.",
      },
    ],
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
        q: "WhatsApp Siparişler sekmesini kaldırıyor. HamedPrint yine de çalışır mı?",
        a: "Evet. WhatsApp resmi yardım sayfasında Siparişler sekmesinin ve sipariş araçlarının kaldırıldığını duyurdu; katalog kalıyor, sepetler de sohbette onayladığınız mesajlar olarak gelmeye devam ediyor. HamedPrint hiçbir zaman Siparişler sekmesine bağlı olmadı: sipariş kelimenizle başlayan sipariş mesajının kendisini yazdırır, yani sohbette onaylanan siparişler de aynı şekilde yazdırılır.",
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
        a: "Uygulama mağazalarda yok, herkese açık indirme de yok. Kurulum dosyasını ve dükkanınıza özel aktivasyon kodunu benden bizzat alırsınız. İstanbul'da kurulumu dükkanınızda birlikte yaparız; başka her yerde WhatsApp üzerinden uzaktan yaparız. İki durumda da önce telefonunuzu ve yazıcınızı kontrol ederiz, ödemeyi ancak deneme siparişi yazıcınızdan çıktıktan sonra yaparsınız. Android, bir dosyadan uygulama kurarken uyarı gösterebilir; bu, mağaza dışındaki uygulamalar için normaldir, bu yüzden yalnızca size bizzat gönderdiğim dosyayı kurun.",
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
      "Henüz herkese açık indirme yok. İstanbul'da yüz yüze, başka her yerde WhatsApp üzerinden uzaktan birlikte kurarız; fiyat her dükkan için benimle doğrudan konuşulur. Yazın, dükkanınızdan bahsedin.",
    ctaButton: "WhatsApp'tan sorun",
    ctaShortNote: "Mesaj beş kısa şey soruyor; yazıcınızı kontrol edip net bir fiyat söyleyebilmem için. Bilmediklerinizi boş bırakın, yazıcının fotoğrafı yardımcı olur.",
    whatsappText: "Merhaba Hamed, dükkanım için HamedPrint fiyatı ne olur? Ülke ve şehir: . Yazıcı modelim (bilmiyorsanız öyle yazın, yazıcının fotoğrafını gönderin): . Bağlantı: ağ / Bluetooth / USB (diğerlerini silin). Siparişler WhatsApp / WhatsApp Business üzerinden geliyor (birini silin). Kağıt genişliği 58 mi 80 mm mi: .",
    androidOnly: "Yalnızca Android",
    breadcrumbHome: "Ana Sayfa",
    breadcrumbApps: "Uygulamalar",
    articleLinkText: "Okuyun: WhatsApp sipariş yazdırma nasıl çalışır",
    siblingLinkText: "Diğer uygulamam: Sila, azkar ve dua uygulaması",
  },
  pt: {
    metaTitle: "Imprime pedidos do WhatsApp | HamedPrint",
    metaDescription:
      "O HamedPrint imprime mensagens do WhatsApp com sua palavra de pedido na impressora térmica da cozinha. Sem computador e sem mensalidade. Teste antes de pagar.",
    heroTitle: "HamedPrint",
    heroHeading: "O HamedPrint imprime os pedidos do WhatsApp na sua cozinha",
    heroSubtitle: "As mensagens que começam com a sua palavra de pedido vão direto para a impressora térmica",
    heroDescription:
      "Um aplicativo Android para restaurantes e lojas que recebem pedidos pelo WhatsApp e pelo WhatsApp Business. Instale uma vez no celular da loja, conecte a impressora térmica, e toda mensagem que começa com a sua palavra de pedido sai impressa na cozinha, sem ninguém tocar no celular.",
    versionLabel: "Versão",
    languagesLabel: "Idiomas",
    videoLabel: "Veja funcionando",
    videoHeading: "O pedido que começa com a sua palavra imprime antes de alguém pegar o celular",
    videoCaption:
      "Um vídeo de 41 segundos mostrando uma mensagem de pedido do WhatsApp, começando com a palavra de pedido da loja, saindo na impressora da cozinha sem ninguém tocar no celular.",
    videoPlayLabel: "Reproduzir o vídeo do HamedPrint",
    videoIntro:
      "A hora do pico é exatamente quando os pedidos se perdem: o celular vibra, todo mundo está ocupado, e a cozinha nunca vê o pedido. Este vídeo curto mostra o caminho inteiro, da mensagem chegando no WhatsApp até a comanda saindo da impressora.",
    videoBullets: [
      "Ninguém precisa ficar vigiando o celular na correria",
      "Funciona com a impressora térmica que já está na sua cozinha",
      "Sem sistema de PDV caro, só o celular da loja e o aplicativo",
    ],
    featuresLabel: "O que ele faz",
    featuresHeading: "Um trabalho só, bem feito",
    features: [
      {
        icon: "print",
        title: "Impressão automática",
        description:
          "Toda mensagem que começa com a sua palavra de pedido sai na impressora térmica no momento em que chega. Ninguém precisa vigiar o celular.",
      },
      {
        icon: "dedupe",
        title: "Sem impressão duplicada",
        description:
          "Cada conversa, mensagem e horário ganha uma impressão digital, então o mesmo pedido nunca imprime duas vezes, mesmo quando as notificações se acumulam.",
      },
      {
        icon: "queue",
        title: "Fila de impressão que tenta de novo",
        description:
          "Cada pedido é um trabalho separado: aguardando, imprimindo, concluído ou com falha. Se a impressora estiver desligada ou o papel acabar, a fila tenta de novo e avisa você.",
      },
      {
        icon: "printer",
        title: "Rede, Bluetooth e USB",
        description:
          "Motor próprio ESC/POS que imprime por rede, Bluetooth ou USB. Os acentos são confirmados na sua impressora com comandas de teste de calibração antes de a instalação terminar.",
      },
      {
        icon: "privacy",
        title: "As mensagens ficam no celular",
        description:
          "O texto do pedido nunca sai do celular da loja. A única conexão é a verificação da licença, que envia só identificadores.",
      },
      {
        icon: "licence",
        title: "Um código, um aparelho",
        description:
          "Cada loja recebe o seu código de ativação, vinculado a um aparelho. Se a internet cair, um período de tolerância de 14 dias mantém a cozinha imprimindo.",
      },
    ],
    howLabel: "Instalação",
    howHeading: "Cinco passos, depois ele trabalha sozinho",
    howSteps: [
      {
        title: "Permitir notificações",
        description: "Dê ao aplicativo permissão para ler as notificações de pedido.",
      },
      {
        title: "Exceção de bateria",
        description:
          "Configure o celular para o Android nunca fechar o aplicativo em segundo plano, com orientações para cada marca de celular.",
      },
      {
        title: "Encontrar a impressora",
        description:
          "Procure a impressora na rede ou no Bluetooth, ou digite o endereço dela na mão.",
      },
      {
        title: "Impressão de teste",
        description:
          "Imprima um pedido de teste para conferir o papel, o tamanho e o texto.",
      },
      {
        title: "Ajustar o filtro",
        description:
          "Escolha quais aplicativos e palavras contam como pedido. A palavra de pedido é procurada bem no começo da mensagem, então conversa comum nunca imprime.",
      },
    ],
    pilotLabel: "Piloto",
    pilotText:
      "Funcionando hoje em dois negócios: o Kardeşler Kebap, em Istambul, numa impressora de rede Sunlux RP8020, e o Ulaş Balıkçılık. A instalação é feita comigo: pessoalmente em Istambul, ou remotamente onde a sua loja estiver.",
    remoteLabel: "Instalação remota",
    remoteHeading: "Fora de Istambul? Instalo com você remotamente",
    remoteText:
      "Você não precisa estar em Istambul, e eu não preciso ir até a sua loja. A instalação inteira acontece pelo WhatsApp, passo a passo, no seu celular e na sua impressora.",
    remoteSteps: [
      {
        title: "Primeiro, o teste de compatibilidade",
        description:
          "Me envie uma foto da sua impressora e me diga a largura do papel, como ela conecta e em qual WhatsApp os pedidos chegam. Se a sua impressora não servir, eu digo isso antes de qualquer outra coisa.",
      },
      {
        title: "Instalação remota juntos",
        description:
          "Eu envio o arquivo de instalação e o código de ativação da sua loja, e acompanho você em cada passo pelo WhatsApp até o aplicativo enxergar a sua impressora.",
      },
      {
        title: "Teste na sua impressora antes de pagar",
        description:
          "A gente envia um pedido de teste de verdade e vê ele sair na sua impressora. Você só paga depois que esse pedido de teste sair no papel, dentro da sua loja.",
      },
      {
        title: "Se não funcionar, você não paga nada",
        description:
          "Se o HamedPrint não imprimir na sua impressora, o acordo acaba: você não paga nada, e qualquer valor já pago volta para você.",
      },
    ],
    ticketLabel: "A comanda impressa",
    ticketHeading: "O que sai na cozinha",
    ticketText:
      "O pedido sai impresso com os itens, as observações e o endereço da própria mensagem do cliente. A comanda abaixo mostra o formato de comanda do aplicativo.",
    sampleTicket: {
      label: "Comanda de exemplo",
      shopLine: "LOJA DE EXEMPLO",
      orderNo: "#128",
      dateLine: "07.12.2026 13:42",
      sourceLine: "WhatsApp - Loja de Exemplo",
      lines: [
        "2 x Esfiha de carne (sem pimenta)",
        "1 x Pizza mussarela",
        "2 x Refrigerante lata",
        "Obs.: pago no cartão na entrega",
      ],
      footerLine: "Impresso com HamedPrint",
    },
    compareLabel: "A comparação honesta",
    compareHeading: "Um sistema de PDV, ou o HamedPrint?",
    compareText:
      "O HamedPrint não é um PDV e não substitui o seu caixa. Os sistemas de PDV levam os seus pedidos para dentro do sistema deles e cobram assinatura todo mês. O HamedPrint faz um trabalho só: manda o pedido do WhatsApp para a sua impressora, e todo o resto continua seu.",
    compareColPos: "Sistemas de PDV",
    compareColApp: "HamedPrint",
    compareRows: [
      {
        label: "Modelo de cobrança",
        pos: "Assinatura paga todo mês",
        app: "Instalação única, sem mensalidade",
      },
      {
        label: "Como o cliente pede",
        pos: "Pelo robô ou pela página de pedidos do sistema",
        app: "Com uma mensagem comum no WhatsApp, como sempre",
      },
      {
        label: "Computador",
        pos: "Precisa de computador de caixa ou tablet",
        app: "Não precisa, o celular da loja basta",
      },
      {
        label: "Impressora",
        pos: "Os modelos que o sistema aceita",
        app: "A sua impressora ESC/POS atual (rede, Bluetooth, USB)",
      },
      {
        label: "O que muda?",
        pos: "Os seus pedidos migram para um sistema novo",
        app: "O cliente começa a mensagem com a sua palavra de pedido, o resto continua igual",
      },
    ],
    newsLabel: "Versão mais recente",
    newsHeading: "O que há de novo na versão 1.1.0",
    newsItems: [
      "Pedidos dentro das notificações de grupo do WhatsApp Business agora também são capturados",
      "Um registro de captura na tela de diagnóstico mostra o que o aplicativo viu e por que imprimiu ou ignorou uma mensagem",
      "A impressão raster completa virou o padrão em impressoras não calibradas, e as comandas de teste de calibração confirmam os acentos na sua impressora antes de a instalação terminar",
      "A palavra de pedido agora é procurada bem no começo da mensagem, então conversa comum nunca imprime por engano",
    ],
    faqLabel: "Perguntas",
    faqHeading: "O que os donos de loja perguntam",
    faq: [
      {
        q: "O HamedPrint imprime pedidos do WhatsApp sozinho numa impressora térmica?",
        a: "Sim. Quando chega no WhatsApp da loja uma mensagem que começa com a sua palavra de pedido, o HamedPrint manda ela sozinho para a impressora térmica da cozinha, e a comanda já está no balcão antes de alguém pegar o celular. Funciona com impressoras térmicas de rede, Bluetooth e USB.",
      },
      {
        q: "Funciona com a minha impressora?",
        a: "Funciona com impressoras térmicas que aceitam a linguagem de comandos ESC/POS, que é a maioria das impressoras vendidas para restaurantes e lojas. Impressora de rede conecta pela rede local; senão, usa Bluetooth ou USB. Antes de qualquer instalação a gente confere o modelo da sua impressora juntos; se ela não servir, a gente não instala.",
      },
      {
        q: "Funciona com o WhatsApp Business?",
        a: "Sim. O aplicativo acompanha as notificações do WhatsApp e do WhatsApp Business. A versão 1.1.0 também captura pedidos que chegam dentro das notificações de resumo de grupo do Business. Nos meus testes, pedidos enviados do WhatsApp comum para o WhatsApp Business da loja imprimiram, e o sentido contrário não imprimiu, então me diga em qual aplicativo a sua loja recebe os pedidos e a gente testa antes de qualquer instalação.",
      },
      {
        q: "O WhatsApp está removendo a aba Pedidos. O HamedPrint continua funcionando?",
        a: "Continua. O WhatsApp anunciou na página oficial de ajuda que a aba Pedidos e as ferramentas de pedido estão sendo removidas; o catálogo fica, e o carrinho continua chegando como mensagem que você confirma na conversa. O HamedPrint nunca dependeu da aba Pedidos: ele imprime a própria mensagem do pedido quando ela começa com a sua palavra de pedido, então pedidos confirmados na conversa imprimem do mesmo jeito.",
      },
      {
        q: "Sem computador mesmo?",
        a: "Sem computador mesmo. O HamedPrint roda no celular Android da loja e conecta direto na impressora. Não tem computador de caixa, nem servidor, nem programa que precise ficar aberto.",
      },
      {
        q: "Conversa comum também imprime?",
        a: "Não. Só imprimem as mensagens que começam com a sua palavra de pedido, e quem escolhe a palavra é você. Desde a versão 1.1.0 a palavra é procurada bem no começo da mensagem, então uma palavra no meio da conversa nunca dispara a impressão. Também existe um modo de confirmar antes de imprimir, se você quiser.",
      },
      {
        q: "Os acentos saem certos na impressão?",
        a: "Saem. Na impressão raster completa, a comanda é desenhada como imagem, então letras como ã, ç, é e õ fazem parte do desenho e não dependem da tabela de caracteres da impressora. A gente confirma isso na sua impressora com comandas de teste de calibração antes de a instalação terminar.",
      },
      {
        q: "Como eu consigo o aplicativo?",
        a: "Ele não está nas lojas de aplicativos e não tem download público. O arquivo de instalação e o código de ativação da sua loja você recebe de mim pessoalmente. Em Istambul eu instalo com você na loja; em qualquer outro lugar a gente faz remotamente pelo WhatsApp. Dos dois jeitos, primeiro a gente confere o seu celular e a sua impressora, e você só paga depois que um pedido de teste sair na sua impressora. O Android pode mostrar um aviso ao instalar um aplicativo a partir de um arquivo; isso é normal para aplicativos fora da loja, então instale só o arquivo que eu enviar pessoalmente para você.",
      },
      {
        q: "Quanto custa para manter?",
        a: "Não tem mensalidade nem assinatura. Depois de instalado, o único custo de uso é o papel da impressora. O preço da instalação é combinado comigo diretamente para cada loja; me pergunte no WhatsApp e você recebe uma resposta clara.",
      },
      {
        q: "Tenho mais de uma impressora. Funciona?",
        a: "Funciona. Dá para cadastrar impressoras separadas para a cozinha e para o balcão, cada uma com a sua largura de papel e o seu modo de impressão.",
      },
    ],
    techLabel: "Feito com",
    techHeading: "Tecnologia",
    techStack: [
      "Kotlin",
      "Android",
      "ESC/POS",
      "NotificationListenerService",
      "TCP / Bluetooth / USB",
      "Servidor de licenças em Cloudflare Workers + D1",
    ],
    ctaTitle: "Pergunte sobre o HamedPrint",
    ctaDescription:
      "Ainda não tem download público. Eu instalo com você pessoalmente em Istambul ou remotamente pelo WhatsApp, e o preço é combinado comigo diretamente para cada loja. Me chame e me conte da sua loja.",
    ctaButton: "Perguntar no WhatsApp",
    ctaShortNote: "A mensagem pergunta cinco coisas rápidas para eu conferir a sua impressora e passar um preço claro. Pule o que você não souber, uma foto da impressora ajuda.",
    whatsappText: "Oi Hamed, quanto custaria o HamedPrint para a minha loja? País e cidade: . Modelo da impressora (se não souber, escreva isso e envie uma foto da impressora): . Conexão: rede / Bluetooth / USB (apague as outras). Os pedidos chegam no WhatsApp / WhatsApp Business (apague um). Largura do papel 58 ou 80 mm: .",
    androidOnly: "Só Android",
    breadcrumbHome: "Início",
    breadcrumbApps: "Aplicativos",
    articleLinkText: "Leia: como funciona a impressão de pedidos do WhatsApp",
    siblingLinkText: "Meu outro aplicativo: Sila, para azkar e orações",
  },

  id: {
    metaTitle: "Aplikasi Cetak Pesanan WhatsApp | HamedPrint",
    metaDescription:
      "HamedPrint mencetak pesan WhatsApp yang diawali kata pesanan Anda ke printer termal dapur. Tanpa komputer, tanpa biaya bulanan. Uji dulu sebelum membayar.",
    heroTitle: "HamedPrint",
    heroHeading: "HamedPrint mencetak pesanan WhatsApp di dapur Anda",
    heroSubtitle: "Pesan yang diawali kata pesanan Anda langsung menuju printer termal",
    heroDescription:
      "Aplikasi Android untuk restoran dan toko yang menerima pesanan lewat WhatsApp dan WhatsApp Business. Pasang sekali di HP toko, hubungkan ke printer termal, dan setiap pesan yang diawali kata pesanan Anda tercetak otomatis di dapur, tanpa ada yang menyentuh HP.",
    versionLabel: "Versi",
    languagesLabel: "Bahasa",
    videoLabel: "Lihat cara kerjanya",
    videoHeading: "Pesanan yang diawali kata Anda tercetak sebelum ada yang meraih HP",
    videoCaption:
      "Video 41 detik yang memperlihatkan pesan pesanan WhatsApp, diawali kata pesanan toko, keluar dari printer dapur sementara HP tidak disentuh siapa pun.",
    videoPlayLabel: "Putar video HamedPrint",
    videoIntro:
      "Jam sibuk adalah saat pesanan paling sering terlewat: HP bergetar, semua orang sibuk, dan dapur tidak pernah melihat pesanannya. Video singkat ini memperlihatkan seluruh alurnya, dari pesan WhatsApp masuk sampai struk keluar dari printer.",
    videoBullets: [
      "Tidak ada yang perlu mengawasi HP saat ramai",
      "Bekerja dengan printer termal yang sudah ada di dapur Anda",
      "Tanpa sistem POS mahal, cukup HP toko dan aplikasinya",
    ],
    featuresLabel: "Fungsinya",
    featuresHeading: "Satu tugas, dikerjakan dengan benar",
    features: [
      {
        icon: "print",
        title: "Cetak otomatis",
        description:
          "Setiap pesan yang diawali kata pesanan Anda tercetak di printer termal begitu tiba. Tidak ada yang perlu mengawasi HP.",
      },
      {
        icon: "dedupe",
        title: "Tidak cetak dua kali",
        description:
          "Setiap chat, pesan, dan waktu diberi sidik jari, jadi pesanan yang sama tidak pernah tercetak dua kali, bahkan saat notifikasi menumpuk.",
      },
      {
        icon: "queue",
        title: "Antrean cetak yang mencoba lagi",
        description:
          "Setiap pesanan adalah pekerjaan tersendiri: menunggu, mencetak, selesai, atau gagal. Jika printer mati atau kertas habis, antrean mencoba lagi dan memberi tahu Anda.",
      },
      {
        icon: "printer",
        title: "LAN, Bluetooth, dan USB",
        description:
          "Mesin ESC/POS-nya sendiri mencetak lewat jaringan, Bluetooth, atau USB. Teks dipastikan terbaca di printer Anda dengan struk uji kalibrasi sebelum pemasangan selesai.",
      },
      {
        icon: "privacy",
        title: "Pesan tetap di HP",
        description:
          "Teks pesanan tidak pernah keluar dari HP toko. Satu-satunya koneksi adalah pemeriksaan lisensi, yang hanya mengirim pengenal.",
      },
      {
        icon: "licence",
        title: "Satu kode, satu perangkat",
        description:
          "Setiap toko mendapat kode aktivasi sendiri, terikat pada satu perangkat. Jika internet putus, masa tenggang 14 hari membuat dapur tetap mencetak.",
      },
    ],
    howLabel: "Pemasangan",
    howHeading: "Lima langkah, lalu berjalan sendiri",
    howSteps: [
      {
        title: "Izinkan notifikasi",
        description: "Beri aplikasi izin membaca notifikasi pesanan.",
      },
      {
        title: "Pengecualian baterai",
        description:
          "Atur HP agar Android tidak pernah mematikan aplikasi di latar belakang, dengan panduan untuk tiap merek HP.",
      },
      {
        title: "Temukan printer",
        description:
          "Pindai jaringan atau Bluetooth untuk menemukan printer, atau masukkan alamatnya secara manual.",
      },
      {
        title: "Cetak uji",
        description:
          "Cetak satu pesanan uji untuk memeriksa kertas, ukuran, dan teksnya.",
      },
      {
        title: "Atur filter",
        description:
          "Pilih aplikasi dan kata apa saja yang dihitung sebagai pesanan. Kata pesanan dicocokkan tepat di awal pesan, jadi chat biasa tidak pernah tercetak.",
      },
    ],
    pilotLabel: "Pilot",
    pilotText:
      "Berjalan hari ini di dua usaha: Kardeşler Kebap di Istanbul, pada printer jaringan Sunlux RP8020, dan Ulaş Balıkçılık. Pemasangan dilakukan bersama saya: langsung di Istanbul, atau jarak jauh di mana pun toko Anda berada.",
    remoteLabel: "Pemasangan jarak jauh",
    remoteHeading: "Di luar Istanbul? Saya pasang bersama Anda dari jarak jauh",
    remoteText:
      "Anda tidak perlu berada di Istanbul, dan saya tidak perlu datang ke toko Anda. Seluruh pemasangan berlangsung lewat WhatsApp, langkah demi langkah, di HP dan printer Anda.",
    remoteSteps: [
      {
        title: "Periksa kecocokan dulu",
        description:
          "Kirimkan foto printer Anda dan beri tahu saya lebar kertasnya, cara koneksinya, dan pesanan masuk ke WhatsApp yang mana. Jika printer Anda tidak cocok, saya katakan itu sebelum hal lain.",
      },
      {
        title: "Pasang jarak jauh bersama",
        description:
          "Saya kirim berkas pemasangan dan kode aktivasi toko Anda, lalu memandu Anda di setiap langkah lewat WhatsApp sampai aplikasi melihat printer Anda.",
      },
      {
        title: "Uji di printer Anda sebelum membayar",
        description:
          "Kita kirim pesanan uji sungguhan dan melihatnya tercetak di printer Anda. Anda hanya membayar setelah pesanan uji itu keluar di kertas di toko Anda.",
      },
      {
        title: "Kalau tidak bekerja, Anda tidak membayar apa pun",
        description:
          "Jika HamedPrint tidak mencetak di printer Anda, kesepakatan batal: Anda tidak membayar apa pun, dan uang yang sudah dibayar kembali kepada Anda.",
      },
    ],
    ticketLabel: "Struk yang tercetak",
    ticketHeading: "Yang keluar di dapur",
    ticketText:
      "Pesanan tercetak lengkap dengan item, catatan, dan alamat dari pesan pelanggan itu sendiri. Struk di bawah memperlihatkan format struk aplikasi ini.",
    sampleTicket: {
      label: "Contoh struk",
      shopLine: "TOKO CONTOH",
      orderNo: "#128",
      dateLine: "07.12.2026 13:42",
      sourceLine: "WhatsApp - Toko Contoh",
      lines: [
        "2 x Nasi ayam geprek (tidak pedas)",
        "1 x Mie goreng",
        "2 x Es teh",
        "Catatan: bayar tunai saat diantar",
      ],
      footerLine: "Dicetak dengan HamedPrint",
    },
    compareLabel: "Perbandingan yang jujur",
    compareHeading: "Sistem POS, atau HamedPrint?",
    compareText:
      "HamedPrint bukan POS dan tidak menggantikan kasir Anda. Sistem POS memindahkan pemesanan Anda ke sistem mereka dan menarik langganan tiap bulan. HamedPrint mengerjakan satu tugas: mengirim pesanan WhatsApp ke printer Anda, dan sisanya tetap milik Anda.",
    compareColPos: "Sistem POS",
    compareColApp: "HamedPrint",
    compareRows: [
      {
        label: "Model biaya",
        pos: "Langganan dibayar tiap bulan",
        app: "Pemasangan sekali, tanpa biaya bulanan",
      },
      {
        label: "Cara pelanggan memesan",
        pos: "Lewat bot atau halaman pesanan sistem itu",
        app: "Dengan pesan WhatsApp biasa, seperti biasanya",
      },
      {
        label: "Komputer",
        pos: "Perlu komputer kasir atau tablet",
        app: "Tidak perlu, HP toko sudah cukup",
      },
      {
        label: "Printer",
        pos: "Model yang didukung sistem itu",
        app: "Printer ESC/POS Anda sendiri (LAN, Bluetooth, USB)",
      },
      {
        label: "Apa yang berubah?",
        pos: "Pemesanan Anda pindah ke sistem baru",
        app: "Pelanggan mengawali pesan dengan kata pesanan Anda, sisanya tetap sama",
      },
    ],
    newsLabel: "Versi terbaru",
    newsHeading: "Yang baru di versi 1.1.0",
    newsItems: [
      "Pesanan di dalam notifikasi grup WhatsApp Business kini ikut tertangkap",
      "Catatan penangkapan di layar diagnostik merekam apa yang dilihat aplikasi dan mengapa ia mencetak atau melewatkan pesan",
      "Cetak raster penuh kini menjadi bawaan pada printer yang belum terkalibrasi, dan struk uji kalibrasi memastikan teks terbaca di printer Anda sebelum pemasangan selesai",
      "Kata pesanan kini dicocokkan tepat di awal pesan, jadi pesan chat tidak pernah tercetak tanpa sengaja",
    ],
    faqLabel: "Pertanyaan",
    faqHeading: "Yang ditanyakan pemilik toko",
    faq: [
      {
        q: "Apakah HamedPrint mencetak pesanan WhatsApp otomatis di printer termal?",
        a: "Ya. Saat pesan yang diawali kata pesanan Anda tiba di WhatsApp toko, HamedPrint mengirimnya sendiri ke printer termal dapur, jadi struk sudah di meja sebelum ada yang mengambil HP. Bekerja dengan printer termal LAN, Bluetooth, dan USB.",
      },
      {
        q: "Apakah bekerja dengan printer saya?",
        a: "Bekerja dengan printer termal yang mendukung bahasa perintah ESC/POS, yang mencakup kebanyakan printer yang dijual untuk restoran dan toko. Printer jaringan terhubung lewat LAN; selain itu Bluetooth atau USB. Sebelum pemasangan apa pun kita periksa model printer Anda bersama; jika tidak cocok, kita tidak memasang.",
      },
      {
        q: "Apakah bekerja dengan WhatsApp Business?",
        a: "Ya. Aplikasi ini mengawasi notifikasi WhatsApp dan WhatsApp Business. Versi 1.1.0 juga menangkap pesanan yang tiba di dalam notifikasi ringkasan grup Business. Dalam pengujian saya sendiri, pesanan dari WhatsApp biasa ke WhatsApp Business toko tercetak, dan arah sebaliknya tidak, jadi beri tahu saya toko Anda menerima pesanan di aplikasi yang mana dan kita uji sebelum pemasangan apa pun.",
      },
      {
        q: "WhatsApp menghapus tab Pesanan. Apakah HamedPrint tetap bekerja?",
        a: "Tetap. WhatsApp mengumumkan di halaman bantuan resminya bahwa tab Pesanan dan alat pesanan dihapus; katalog tetap ada, dan keranjang tetap tiba sebagai pesan yang Anda konfirmasi di chat. HamedPrint tidak pernah bergantung pada tab Pesanan: ia mencetak pesan pesanannya sendiri saat diawali kata pesanan Anda, jadi pesanan yang dikonfirmasi di chat tercetak dengan cara yang sama.",
      },
      {
        q: "Benar-benar tanpa komputer?",
        a: "Benar-benar. HamedPrint berjalan di HP Android toko dan terhubung langsung ke printer. Tidak ada komputer kasir, tidak ada server, dan tidak ada program yang harus tetap terbuka.",
      },
      {
        q: "Apakah chat biasa ikut tercetak?",
        a: "Tidak. Hanya pesan yang diawali kata pesanan Anda yang tercetak, dan Anda yang memilih katanya. Sejak versi 1.1.0 kata itu dicocokkan tepat di awal pesan, jadi kata di tengah chat tidak pernah memicu pencetakan. Mode konfirmasi sebelum cetak juga tersedia jika Anda mau.",
      },
      {
        q: "Apakah teks Bahasa Indonesia tercetak dengan benar?",
        a: "Ya. Dengan cetak raster penuh, struk digambar sebagai gambar, jadi huruf digambar sebagai bagian dari gambar dan tidak bergantung pada halaman kode printer. Kita memastikannya di printer Anda dengan struk uji kalibrasi sebelum pemasangan selesai.",
      },
      {
        q: "Bagaimana cara mendapatkannya?",
        a: "Aplikasi ini tidak ada di toko aplikasi dan tidak ada unduhan publik. Berkas pemasangan dan kode aktivasi toko Anda terima langsung dari saya. Di Istanbul saya pasang bersama Anda di toko; di tempat lain kita lakukan jarak jauh lewat WhatsApp. Dua-duanya, kita periksa HP dan printer Anda dulu, dan Anda hanya membayar setelah pesanan uji tercetak di printer Anda. Android mungkin menampilkan peringatan saat memasang aplikasi dari berkas; itu normal untuk aplikasi di luar toko, jadi pasang hanya berkas yang saya kirimkan sendiri kepada Anda.",
      },
      {
        q: "Berapa biaya menjalankannya?",
        a: "Tidak ada biaya bulanan dan tidak ada langganan. Setelah terpasang, satu-satunya biaya berjalan adalah kertas printer. Harga pemasangan disepakati langsung dengan saya untuk tiap toko; tanyakan lewat WhatsApp dan Anda mendapat jawaban yang jelas.",
      },
      {
        q: "Saya punya lebih dari satu printer. Bisa?",
        a: "Bisa. Printer terpisah dapat didaftarkan untuk dapur dan kasir, masing-masing dengan lebar kertas dan mode cetaknya sendiri.",
      },
    ],
    techLabel: "Dibuat dengan",
    techHeading: "Teknologi",
    techStack: [
      "Kotlin",
      "Android",
      "ESC/POS",
      "NotificationListenerService",
      "TCP / Bluetooth / USB",
      "Server lisensi Cloudflare Workers + D1",
    ],
    ctaTitle: "Tanyakan tentang HamedPrint",
    ctaDescription:
      "Belum ada unduhan publik. Saya pasang bersama Anda langsung di Istanbul atau jarak jauh lewat WhatsApp, dan harganya disepakati langsung dengan saya untuk tiap toko. Kirim pesan dan ceritakan toko Anda.",
    ctaButton: "Tanya lewat WhatsApp",
    ctaShortNote: "Pesan itu menanyakan lima hal singkat supaya saya bisa memeriksa printer Anda dan memberi harga yang jelas. Lewati yang tidak Anda ketahui, foto printer akan membantu.",
    whatsappText: "Halo Hamed, berapa harga HamedPrint untuk toko saya? Negara dan kota: . Model printer (jika tidak tahu, tulis begitu dan kirim foto printernya): . Koneksi: jaringan / Bluetooth / USB (hapus yang lain). Pesanan masuk ke WhatsApp / WhatsApp Business (hapus satu). Lebar kertas 58 atau 80 mm: .",
    androidOnly: "Khusus Android",
    breadcrumbHome: "Beranda",
    breadcrumbApps: "Aplikasi",
    articleLinkText: "Baca: cara kerja cetak pesanan WhatsApp",
    siblingLinkText: "Aplikasi saya yang lain: Sila, untuk dzikir dan doa",
  },
};

export function getHamedPrintAppData(lang: string): HamedPrintAppData {
  return hamedPrintAppData[lang] || hamedPrintAppData.en;
}
