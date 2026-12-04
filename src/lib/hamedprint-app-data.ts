export type HamedPrintFeature = {
  icon: string;
  title: string;
  description: string;
};

export type HamedPrintStep = {
  title: string;
  description: string;
};

export type HamedPrintAppData = {
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  versionLabel: string;
  languagesLabel: string;
  featuresLabel: string;
  featuresHeading: string;
  features: HamedPrintFeature[];
  howLabel: string;
  howHeading: string;
  howSteps: HamedPrintStep[];
  pilotLabel: string;
  pilotText: string;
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
};

export const HAMEDPRINT_VERSION = "1.0.0";
export const HAMEDPRINT_LANGUAGES = ["Türkçe", "العربية", "English"];

export const hamedPrintAppData: Record<string, HamedPrintAppData> = {
  en: {
    metaTitle: "HamedPrint | Order Messages Print Automatically in the Kitchen",
    metaDescription:
      "HamedPrint is an Android app for restaurants and shops: order messages from messaging apps print automatically on the thermal printer in the kitchen. No monthly fee, no PC, messages never leave the phone.",
    heroTitle: "HamedPrint",
    heroSubtitle: "Order messages print themselves in the kitchen",
    heroDescription:
      "An Android app for restaurants and shops that take orders on messaging apps. Install it once on the shop phone, connect the thermal printer, and every order message prints automatically in the kitchen, without anyone touching the phone.",
    versionLabel: "Version",
    languagesLabel: "Languages",
    featuresLabel: "What it does",
    featuresHeading: "One job, done properly",
    features: [
      {
        icon: "print",
        title: "Automatic printing",
        description:
          "Every order message prints on the thermal printer the moment it arrives. No one needs to watch the phone.",
      },
      {
        icon: "dedupe",
        title: "No double prints",
        description:
          "A fingerprint of the chat, the message and the time stops the same order printing twice, even when notifications pile up.",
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
          "Its own ESC/POS engine prints over network, Bluetooth or USB. Turkish text prints correctly, and Arabic text renders when needed.",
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
          "Choose which apps and keywords count as orders, for example Yeni Sipariş.",
      },
    ],
    pilotLabel: "Pilot",
    pilotText:
      "Currently piloting at Kardeşler Kebap in Istanbul, on a Sunlux RP8020 network printer. Installation is done together with me, in person.",
    techLabel: "Built with",
    techHeading: "Technology",
    techStack: [
      "Kotlin",
      "Android",
      "ESC/POS",
      "NotificationListenerService",
      "TCP / Bluetooth / USB",
      "Supabase licence server",
    ],
    ctaTitle: "Ask me about HamedPrint",
    ctaDescription:
      "No public download yet. The app is installed personally at each shop, and the price is agreed with me directly. Message me and tell me about your shop.",
    ctaButton: "Ask on WhatsApp",
    whatsappText: "Hi Hamed, I want to ask about HamedPrint for my shop.",
    androidOnly: "Android only",
    breadcrumbHome: "Home",
    breadcrumbApps: "Apps",
  },

  ar: {
    metaTitle: "HamedPrint | رسايل الطلبات بتتطبع لوحدها في المطبخ",
    metaDescription:
      "HamedPrint تطبيق أندرويد للمطاعم والمحلات: رسايل الطلبات من تطبيقات المراسلة بتتطبع أوتوماتيك على الطابعة الحرارية في المطبخ. من غير اشتراك شهري، ومن غير كمبيوتر، والرسايل مش بتطلع من الموبايل.",
    heroTitle: "HamedPrint",
    heroSubtitle: "رسايل الطلبات بتتطبع لوحدها في المطبخ",
    heroDescription:
      "تطبيق أندرويد للمطاعم والمحلات اللي بتستقبل طلباتها على تطبيقات المراسلة. ثبته مرة واحدة على موبايل المحل، ووصله بالطابعة الحرارية، وكل رسالة طلب توصل تتطبع أوتوماتيك في المطبخ من غير ما حد يلمس الموبايل.",
    versionLabel: "الإصدار",
    languagesLabel: "اللغات",
    featuresLabel: "بيعمل إيه",
    featuresHeading: "شغلانة واحدة، معمولة صح",
    features: [
      {
        icon: "print",
        title: "طباعة أوتوماتيك",
        description:
          "كل رسالة طلب بتتطبع على الطابعة الحرارية لحظة وصولها. مش محتاج حد يفضل ماسك الموبايل.",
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
          "محرك طباعة ESC/POS خاص بيطبع عبر الشبكة أو البلوتوث أو USB. النص التركي بيطلع صح، والنص العربي بيتطبع لما تحتاجه.",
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
          "اختار أنهي تطبيقات وكلمات بتتحسب طلبات، زي Yeni Sipariş.",
      },
    ],
    pilotLabel: "تجريبي",
    pilotText:
      "شغال حاليا بشكل تجريبي في مطعم Kardeşler Kebap في إسطنبول، على طابعة شبكة Sunlux RP8020. التثبيت بيتم معايا شخصيا في كل محل.",
    techLabel: "مبني بـ",
    techHeading: "التقنيات",
    techStack: [
      "Kotlin",
      "Android",
      "ESC/POS",
      "NotificationListenerService",
      "TCP / Bluetooth / USB",
      "Supabase licence server",
    ],
    ctaTitle: "اسألني عن HamedPrint",
    ctaDescription:
      "لسه مفيش تحميل عام. التطبيق بيتثبت شخصيا في كل محل، والسعر بيتفق عليه معايا مباشرة. ابعتلي وقولي عن محلك.",
    ctaButton: "اسأل على واتساب",
    whatsappText: "أهلا حامد، عايز أسأل عن HamedPrint لمحلي.",
    androidOnly: "أندرويد بس",
    breadcrumbHome: "الرئيسية",
    breadcrumbApps: "التطبيقات",
  },

  tr: {
    metaTitle: "HamedPrint | Sipariş Mesajları Mutfakta Kendiliğinden Yazdırılır",
    metaDescription:
      "HamedPrint, restoranlar ve dükkanlar için bir Android uygulamasıdır: mesajlaşma uygulamalarından gelen siparişler mutfaktaki termal yazıcıdan otomatik olarak çıkar. Aylık ücret yok, bilgisayar yok, mesajlar telefondan çıkmaz.",
    heroTitle: "HamedPrint",
    heroSubtitle: "Sipariş mesajları mutfakta kendiliğinden yazdırılır",
    heroDescription:
      "Mesajlaşma uygulamalarından sipariş alan restoranlar ve dükkanlar için bir Android uygulaması. Dükkan telefonuna bir kez kurun, termal yazıcıya bağlayın, gelen her sipariş mesajı mutfakta otomatik olarak yazdırılsın, kimse telefona dokunmadan.",
    versionLabel: "Sürüm",
    languagesLabel: "Diller",
    featuresLabel: "Ne yapar",
    featuresHeading: "Tek iş, düzgün yapılır",
    features: [
      {
        icon: "print",
        title: "Otomatik yazdırma",
        description:
          "Her sipariş mesajı geldiği anda termal yazıcıdan çıkar. Kimsenin telefonu izlemesi gerekmez.",
      },
      {
        icon: "dedupe",
        title: "Çift yazdırma yok",
        description:
          "Sohbet, mesaj ve zaman parmak izi, bildirimler birikse bile aynı siparişin iki kez yazdırılmasını engeller.",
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
          "Kendi ESC/POS motoru ağ, Bluetooth veya USB üzerinden yazdırır. Türkçe metin doğru çıkar, gerektiğinde Arapça metin de yazdırılır.",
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
          "Her dükkan kendi etkinleştirme kodunu alır, tek cihaza bağlıdır. İnternet kesilirse 14 günlük hoşgörü süresi mutfağın çalışmasını sürdürür.",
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
          "Hangi uygulamaların ve anahtar kelimelerin sipariş sayılacağını seçin, örneğin Yeni Sipariş.",
      },
    ],
    pilotLabel: "Pilot",
    pilotText:
      "Şu anda İstanbul'da Kardeşler Kebap'ta pilot olarak çalışıyor, Sunlux RP8020 ağ yazıcısında. Kurulumu her dükkanda benimle birlikte, yüz yüze yapıyoruz.",
    techLabel: "Kullanılan Teknolojiler",
    techHeading: "Teknoloji",
    techStack: [
      "Kotlin",
      "Android",
      "ESC/POS",
      "NotificationListenerService",
      "TCP / Bluetooth / USB",
      "Supabase licence server",
    ],
    ctaTitle: "HamedPrint hakkında sorun",
    ctaDescription:
      "Henüz herkese açık indirme yok. Uygulama her dükkana bizzat kurulur, fiyatı benimle doğrudan konuşulur. Yazın, dükkanınızdan bahsedin.",
    ctaButton: "WhatsApp'tan sorun",
    whatsappText: "Merhaba Hamed, dükkanım için HamedPrint hakkında soru sormak istiyorum.",
    androidOnly: "Yalnızca Android",
    breadcrumbHome: "Ana Sayfa",
    breadcrumbApps: "Uygulamalar",
  },
};

export function getHamedPrintAppData(lang: string): HamedPrintAppData {
  return hamedPrintAppData[lang] || hamedPrintAppData.en;
}
