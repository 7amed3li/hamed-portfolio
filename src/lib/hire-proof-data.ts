export type ComparisonRow = { label: string; me: string; agency: string };
export type Story = {
  name: string;
  period: string;
  text: string;
  metrics: string;
  href?: string;
  linkLabel?: string;
};

export const comparisonData: Record<
  string,
  {
    label: string;
    h2: string;
    intro: string;
    colMe: string;
    colAgency: string;
    rows: ComparisonRow[];
    note: string;
  }
> = {
  en: {
    label: "Freelancer or Agency?",
    h2: "One accountable developer, or an agency team?",
    intro:
      "When you need a website or a system built, what matters is who plans it, who writes the code and who answers for the result. This comparison is an honest one, including the cases where an agency is the better fit.",
    colMe: "Working with Hamed",
    colAgency: "A typical agency",
    rows: [
      {
        label: "Who you talk to",
        me: "The same person who designs, builds and launches your system",
        agency: "An account manager or project lead who relays your requests to the team",
      },
      {
        label: "Who writes the code",
        me: "Hamed writes all of it, in one consistent codebase",
        agency: "Several developers share the work, and parts are sometimes outsourced",
      },
      {
        label: "Accountability",
        me: "One person answers for the scope, the price and the delivery date, agreed in writing before work starts",
        agency: "Responsibility is shared across a team and passes through more hands",
      },
      {
        label: "Cost structure",
        me: "You pay for the work itself. No office, sales team or account management overhead. Starting prices are published on this page",
        agency: "The price carries office, management and sales overhead on top of the build",
      },
      {
        label: "How fast work starts",
        me: "Work starts as soon as you approve the written quote. No internal queue to wait in",
        agency: "The project waits in a team schedule until the right staff are free",
      },
      {
        label: "Ownership and handover",
        me: "The source code is 100% yours, handed over with documentation at launch",
        agency: "Depends on the contract. Some agencies keep the code or the accounts under their own name",
      },
      {
        label: "Support after launch",
        me: "You keep talking to the person who built the system, and 30 days of technical support are included",
        agency: "Support usually runs through a ticket queue or a separate support contract",
      },
      {
        label: "Team capacity",
        me: "One person. If your project needs many specialists working in parallel, or round-the-clock cover, an agency fits better",
        agency: "Teams can run design, content and development in parallel and staff support rotations",
      },
    ],
    note: "Most websites and business systems do not need a full team. They need one accountable builder who stays reachable after launch.",
  },
  tr: {
    label: "Freelancer mı, Ajans mı?",
    h2: "Tek sorumlu geliştirici mi, ajans ekibi mi?",
    intro:
      "Eksiksiz bir yazılım çözümü veya sistem için asıl soru şudur: kim planlıyor, kodu kim yazıyor ve sonuçtan kim sorumlu? İşte dürüst bir karşılaştırma; ajansın daha doğru seçim olduğu yerler dahil.",
    colMe: "Hamed ile çalışmak",
    colAgency: "Tipik bir ajans",
    rows: [
      {
        label: "Kiminle konuşursunuz",
        me: "Sisteminizi tasarlayan, yapan ve yayına alan kişinin kendisiyle",
        agency: "İsteklerinizi ekibe ileten bir müşteri temsilcisi veya proje yöneticisiyle",
      },
      {
        label: "Kodu kim yazar",
        me: "Tamamını Hamed yazar; tek ve tutarlı bir kod tabanı",
        agency: "İşi birkaç geliştirici paylaşır, bazı kısımlar bazen dışarıya yaptırılır",
      },
      {
        label: "Sorumluluk",
        me: "Kapsamdan, fiyattan ve teslim tarihinden tek kişi sorumlu; hepsi iş başlamadan yazılı olarak netleşir",
        agency: "Sorumluluk ekip içinde paylaşılır ve daha çok elden geçer",
      },
      {
        label: "Maliyet yapısı",
        me: "Yalnızca işin kendisini ödersiniz. Ofis, satış ekibi ve hesap yönetimi yükü yok. Başlangıç fiyatları bu sayfada açıkça yazılı",
        agency: "Fiyata, yapımın üstüne ofis, yönetim ve satış giderleri biner",
      },
      {
        label: "İşe başlama hızı",
        me: "Yazılı teklifi onayladığınız an iş başlar; içeride sıra beklemezsiniz",
        agency: "Proje, uygun ekip üyeleri boşa çıkana kadar takım programında bekler",
      },
      {
        label: "Mülkiyet ve teslim",
        me: "Kaynak kodun %100'ü sizindir; yayında dokümantasyonla birlikte teslim edilir",
        agency: "Sözleşmeye bağlı. Bazı ajanslar kodu veya hesapları kendi adına tutar",
      },
      {
        label: "Yayın sonrası destek",
        me: "Sistemi yapan kişiyle konuşmaya devam edersiniz ve 30 gün teknik destek dahildir",
        agency: "Destek genellikle bir talep kuyruğu veya ayrı bir destek sözleşmesiyle yürür",
      },
      {
        label: "Ekip kapasitesi",
        me: "Tek kişi. Projeniz aynı anda paralel çalışan birçok uzman veya 7/24 nöbet gerektiriyorsa ajans daha uygun olur",
        agency: "Ekipler tasarım, içerik ve geliştirmeyi paralel yürütebilir ve destek nöbetleri düzenleyebilir",
      },
    ],
    note: "Çoğu web sitesi ve iş sisteminin koca bir ekibe ihtiyacı yoktur. İhtiyacı olan şey, yayından sonra da ulaşılabilir kalan, tek sorumlu bir yapımcıdır.",
  },
  ar: {
    label: "مستقل أم وكالة؟",
    h2: "مطوّر واحد مسؤول، أم فريق وكالة؟",
    intro:
      "عندما يكون المطلوب حلاً برمجياً أو نظاماً كاملاً، فالسؤال الحقيقي: من يخطط، ومن يكتب الكود، ومن يتحمل مسؤولية النتيجة؟ هذه مقارنة صادقة، تشمل الحالات التي تكون فيها الوكالة هي الخيار الأفضل.",
    colMe: "العمل مع حامد",
    colAgency: "وكالة تقليدية",
    rows: [
      {
        label: "من تتحدث معه",
        me: "الشخص نفسه الذي يصمم نظامك ويبنيه ويطلقه",
        agency: "مدير حساب أو قائد مشروع ينقل طلباتك إلى الفريق",
      },
      {
        label: "من يكتب الكود",
        me: "حامد يكتب الكود كاملاً، في قاعدة كود واحدة متسقة",
        agency: "عدة مطورين يتقاسمون العمل، وأجزاء منه تُسند أحياناً إلى جهات خارجية",
      },
      {
        label: "المسؤولية",
        me: "شخص واحد مسؤول عن النطاق والسعر وموعد التسليم، وكلها مكتوبة ومتفق عليها قبل بدء العمل",
        agency: "المسؤولية موزعة على فريق وتمر عبر أيدٍ أكثر",
      },
      {
        label: "هيكل التكلفة",
        me: "تدفع ثمن العمل نفسه فقط. لا مكاتب ولا فريق مبيعات ولا إدارة حسابات فوق السعر. أسعار البداية منشورة في هذه الصفحة",
        agency: "يُضاف إلى تكلفة البناء مصاريف المكتب والإدارة والمبيعات",
      },
      {
        label: "سرعة البدء",
        me: "يبدأ العمل فور الاتفاق على العرض المكتوب. لا توجد قائمة انتظار داخلية",
        agency: "ينتظر المشروع في جدول الفريق حتى يتفرغ الأشخاص المناسبون",
      },
      {
        label: "الملكية والتسليم",
        me: "الكود المصدري ملكك بنسبة 100%، ويُسلَّم مع التوثيق عند الإطلاق",
        agency: "حسب العقد. بعض الوكالات تحتفظ بالكود أو بالحسابات باسمها",
      },
      {
        label: "الدعم بعد الإطلاق",
        me: "تستمر في الحديث مع من بنى النظام نفسه، ويشمل العمل 30 يوماً من الدعم الفني",
        agency: "الدعم يتم عادة عبر قائمة طلبات أو عقد دعم منفصل",
      },
      {
        label: "قدرة الفريق",
        me: "شخص واحد. إذا كان مشروعك يحتاج مختصين كثيرين يعملون بالتوازي، أو تغطية على مدار الساعة، فالوكالة أنسب",
        agency: "الفرق تستطيع تشغيل التصميم والمحتوى والتطوير بالتوازي وتنظيم مناوبات دعم",
      },
    ],
    note: "أغلب المواقع وأنظمة الأعمال لا تحتاج فريقاً كاملاً. تحتاج بانياً واحداً مسؤولاً يبقى متاحاً للتواصل بعد الإطلاق.",
  },
};

export const storiesData: Record<
  string,
  {
    label: string;
    h2: string;
    intro: string;
    readStory: string;
    stories: Story[];
    appsLabel: string;
    appsH2: string;
    appsIntro: string;
    appStories: Story[];
  }
> = {
  en: {
    label: "Work Stories",
    h2: "Systems and platforms, delivered",
    intro:
      "Not a list of logos. Each story below is a real job: where things stood, what Hamed built, the measured result and when it shipped.",
    readStory: "Read the full case study →",
    stories: [
      {
        name: "QR Attendance System",
        period: "Apr 2025 to Jun 2026 · Tokat Gaziosmanpaşa University",
        text: "Attendance across 6 university faculties was kept on paper registers and spreadsheets, and hundreds of students had to be marked present in the first minutes of a lecture. Hamed designed and built the complete system: time-limited QR codes students scan from their phones, a faculty dashboard for records and reports, and a backend built to stay fast at peak load. It runs in production today.",
        metrics:
          "1,713 active users (1,666 students, 40 academics, 7 admins) · API latency from 94.91ms to 1.53ms · 313 automated tests · 18 security findings fixed · 25,019 records migrated",
        href: "/case-studies/qr-attendance-system",
      },
      {
        name: "Kardeşler Kebap",
        period: "Jul to Aug 2026 · Cihangir, Istanbul",
        text: "A 28-year-old restaurant near Taksim was stuck with a slow, Turkish-only WordPress site and a PDF menu tourists could not read. Hamed rebuilt it as a complete platform: 11 languages, live prices in 6 currencies, WhatsApp ordering, and an admin panel the owner uses to change prices without calling a developer.",
        metrics:
          "11 languages live · 6 currencies with live rates · WordPress migration with 25+ redirects preserved",
        href: "/case-studies/kardesler-restaurant-platform",
      },
      {
        name: "Lucky Sushi & Chinese",
        period: "Aug to Sep 2026 · Three Istanbul branches",
        text: "Three kitchens across European Istanbul, each with different hours and delivery zones, were sharing one confusing menu. Hamed built a branch-aware platform in 5 languages that shows each customer the right branch, its hours and its WhatsApp ordering line.",
        metrics:
          "3 branches on one platform · 5 languages including Arabic RTL and Chinese · Zero-commission WhatsApp orders",
        href: "/case-studies/lucky-sushi-multi-branch-platform",
      },
      {
        name: "Cihangir Ev Yemekleri",
        period: "Oct 2026 · Beyoğlu, Istanbul",
        text: "A home-cooking restaurant needed its changing daily menu online in the languages its guests actually speak. Hamed built a 10-language platform backed by PostgreSQL, with an admin panel where the owner updates the daily menu, prices and offers herself.",
        metrics:
          "10 languages · 960 pages generated · Owner-run admin panel with price history",
        href: "/case-studies/cihangir-ev-yemekleri-platform",
      },
      {
        name: "Genç Group",
        period: "Nov 2026, ongoing · Istanbul",
        text: "A construction company and an automotive business needed one corporate presence instead of two disconnected sites. Hamed built a single platform in Turkish, English and Arabic that presents both divisions, including an interactive 3D studio where visitors explore building massing, materials and lighting.",
        metrics:
          "2 divisions on one platform · 3 languages with full Arabic RTL · Interactive 3D architecture studio",
        href: "/case-studies/genc-group-corporate-platform",
      },
      {
        name: "Healix Medical",
        period: "2026 · Istanbul, Türkiye",
        text: "An international patient coordination company in Istanbul had no website of its own, so prospective patients landed on third-party marketplaces instead. Hamed designed and built its complete platform in 5 languages: 12 coordination specialties, 11 guides, and a dedicated page for each contracted facility, with a privacy-first enquiry flow that stores no medical files on the site.",
        metrics:
          "5 languages with native Arabic RTL · 12 specialties · 33 contracted healthcare facilities in Türkiye",
        href: "/case-studies/healix-medical-platform",
      },
      {
        name: "Ulaş Balıkçılık",
        period: "2026 · Cihangir and Maslak, Istanbul",
        text: "Two alcohol-free family fish restaurants, in Cihangir and Maslak 1453, needed one home online: the full menu, both branch addresses and hours, table reservations, and ordering that does not pay a marketplace commission. Hamed built the complete Next.js platform, with WhatsApp ordering and reservations routed to the branch each guest picks.",
        metrics:
          "2 branches on one platform · 138-item menu · Cihangir 4.8 (603 Google reviews), Maslak 1453 4.9 (363 reviews)",
        href: "/case-studies/ulas-balikcilik-platform",
      },
      {
        name: "CRM Package for Small Businesses",
        period: "In productisation · 2026",
        text: "Most small businesses in Türkiye run their sales across WhatsApp chats and spreadsheets, and leads get lost between the two. Hamed is turning that problem into a packaged system. He ran the open-source Twenty CRM locally from start to finish, checked its Turkish interface screen by screen, tested the Arabic right-to-left layout, then finished designing the package he is now building on top of it. The design has sales pipelines by sector, for restaurants, clinics and tourism, with follow-up that starts from the customer record itself. The finished system is delivered as the client's own, with their data in their hands. His own instance is planned at crm.hamedmohamed.dev, set up to receive the leads that come through this site's contact and cost calculator forms.",
        metrics:
          "Hands-on Twenty CRM trial · Turkish interface checked screen by screen · Arabic RTL layout proofed · Sector pipelines and WhatsApp follow-up designed, build in progress",
      },
    ],
    appsLabel: "Apps for Clients",
    appsH2: "Mobile apps, built for individual clients",
    appsIntro:
      "Alongside systems for organisations, Hamed builds mobile apps for individual clients and shop owners. These are personal commissions, delivered directly by him.",
    appStories: [
      {
        name: "HamedPrint",
        period: "For shop owners · Piloted in Istanbul restaurants",
        text: "Shop owners were copying WhatsApp orders by hand or missing them during rush hours. HamedPrint is an Android app Hamed built that prints incoming WhatsApp orders automatically on the shop's thermal printer. It was piloted first at Kardeşler Kebap, then at Ulaş Balıkçılık. Hamed delivers the app personally as an APK file; it is not sold through Google Play.",
        metrics: "Android · Automatic WhatsApp order printing · Live pilots in two restaurants",
        href: "/apps/hamedprint",
        linkLabel: "See the HamedPrint app →",
      },
      {
        name: "Sila",
        period: "His own published app · Flutter",
        text: "Sila is a complete mobile app Hamed designed, built and published himself: an azkar app with daily remembrances, built with Flutter. Release 4.1.0 is distributed through GitHub Releases. Proof that he ships finished apps, not just prototypes.",
        metrics: "Flutter · Release 4.1.0 · Distributed via GitHub Releases",
        href: "/apps/sila",
        linkLabel: "See the Sila app →",
      },
    ],
  },
  tr: {
    label: "İş Hikâyeleri",
    h2: "Teslim edilmiş sistemler ve platformlar",
    intro:
      "Logo listesi değil. Aşağıdaki her hikâye gerçek bir iş: durum, Hamed'in ne yaptığı ve ölçülen sonuç; teslim dönemiyle birlikte.",
    readStory: "Vaka analizinin tamamı →",
    stories: [
      {
        name: "QR Yoklama Sistemi",
        period: "Nisan 2025 ila Haziran 2026 · Tokat Gaziosmanpaşa Üniversitesi",
        text: "6 fakültede yoklama kâğıt listeler ve tablolarla tutuluyordu; yüzlerce öğrencinin dersin ilk dakikalarında yoklamaya girmesi gerekiyordu. Hamed eksiksiz sistemi tasarladı ve yaptı: öğrencilerin telefonlarından okuttuğu süre sınırlı QR kodlar, kayıt ve raporlar için fakülte paneli ve yoğun yükte hızlı kalacak şekilde kurulan bir arka uç. Sistem bugün üretimde çalışıyor.",
        metrics:
          "1.713 aktif kullanıcı (1.666 öğrenci, 40 akademisyen, 7 yönetici) · API gecikmesi 94.91ms'den 1.53ms'ye · 313 otomatik test · 18 güvenlik bulgusu düzeltildi · 25.019 kayıt taşındı",
        href: "/case-studies/qr-attendance-system",
      },
      {
        name: "Kardeşler Kebap",
        period: "Temmuz ila Ağustos 2026 · Cihangir, İstanbul",
        text: "Taksim yakınında 28 yıllık bir restoran; yavaş, yalnızca Türkçe bir WordPress site ve turistlerin okuyamadığı PDF bir menüyle kalmıştı. Hamed bunu eksiksiz bir platforma dönüştürdü: 11 dil, 6 para biriminde canlı fiyat, WhatsApp siparişi ve sahibin fiyatları geliştiriciye gerek duymadan değiştirdiği bir yönetim paneli.",
        metrics:
          "11 dil yayında · 6 para biriminde canlı kur · 25'ten fazla yönlendirme korunarak WordPress geçişi",
        href: "/case-studies/kardesler-restaurant-platform",
      },
      {
        name: "Lucky Sushi & Chinese",
        period: "Ağustos ila Eylül 2026 · İstanbul'da üç şube",
        text: "Avrupa yakasında, her birinin saati ve teslimat bölgesi farklı üç mutfak, kafa karıştıran tek bir menüyü paylaşıyordu. Hamed, her müşteriye doğru şubeyi, saatlerini ve WhatsApp sipariş hattını gösteren, 5 dilde şube duyarlı bir platform yaptı.",
        metrics:
          "Tek platformda 3 şube · Arapça RTL ve Çince dahil 5 dil · Komisyonsuz WhatsApp siparişleri",
        href: "/case-studies/lucky-sushi-multi-branch-platform",
      },
      {
        name: "Cihangir Ev Yemekleri",
        period: "Ekim 2026 · Beyoğlu, İstanbul",
        text: "Bir ev yemekleri restoranının, her gün değişen menüsünü konuklarının gerçekten konuştuğu dillerde çevrimiçi sunması gerekiyordu. Hamed, PostgreSQL destekli, 10 dilli bir platform yaptı; günlük menüyü, fiyatları ve teklifleri sahibin kendisinin güncellediği bir yönetim paneliyle.",
        metrics:
          "10 dil · 960 üretilmiş sayfa · Fiyat geçmişi tutan, sahibin yönettiği panel",
        href: "/case-studies/cihangir-ev-yemekleri-platform",
      },
      {
        name: "Genç Group",
        period: "Kasım 2026, devam ediyor · İstanbul",
        text: "Bir inşaat şirketi ile bir otomotiv işletmesinin, birbirinden kopuk iki site yerine tek bir kurumsal varlığa ihtiyacı vardı. Hamed, iki bölümü de sunan, Türkçe, İngilizce ve Arapça tek bir platform yaptı; içinde ziyaretçilerin yapı kütlesini, malzemeleri ve ışığı incelediği etkileşimli bir 3D stüdyo da var.",
        metrics:
          "Tek platformda 2 bölüm · Tam Arapça RTL ile 3 dil · Etkileşimli 3D mimari stüdyo",
        href: "/case-studies/genc-group-corporate-platform",
      },
      {
        name: "Healix Medical",
        period: "2026 · İstanbul, Türkiye",
        text: "İstanbul'da uluslararası hasta koordinasyonu yapan bir şirketin kendi sitesi yoktu; hastalar üçüncü taraf pazar yerlerine düşüyordu. Hamed, şirketin eksiksiz platformunu 5 dilde tasarladı ve yaptı: 12 koordinasyon uzmanlığı, 11 rehber ve anlaşmalı her tesis için ayrı bir sayfa; sitede tıbbi dosya saklamayan, gizlilik öncelikli bir başvuru akışıyla.",
        metrics:
          "Ana dili düzeyinde Arapça RTL ile 5 dil · 12 uzmanlık · Türkiye'de 33 anlaşmalı sağlık kuruluşu",
        href: "/case-studies/healix-medical-platform",
      },
      {
        name: "Ulaş Balıkçılık",
        period: "2026 · Cihangir ve Maslak, İstanbul",
        text: "Cihangir ve Maslak 1453'teki alkolsüz iki aile balık restoranının internette tek bir eve ihtiyacı vardı: menünün tamamı, iki şubenin adres ve saatleri, masa rezervasyonu ve aracı platform komisyonu ödemeyen sipariş. Hamed, WhatsApp sipariş ve rezervasyonunu misafirin seçtiği şubeye yönlendiren Next.js platformunun tamamını yaptı.",
        metrics:
          "Tek platformda 2 şube · 138 çeşit menü · Cihangir 4.8 (603 Google yorumu), Maslak 1453 4.9 (363 yorum)",
        href: "/case-studies/ulas-balikcilik-platform",
      },
      {
        name: "Küçük İşletmeler için CRM Paketi",
        period: "Ürünleştirme aşamasında · 2026",
        text: "Türkiye'de küçük işletmelerin çoğu satışını WhatsApp yazışmaları ile Excel tabloları arasında yürütüyor ve potansiyel müşteriler bu ikisinin arasında kayboluyor. Hamed bu sorunu paket bir sisteme dönüştürüyor. Açık kaynak Twenty CRM'i yerel ortamda uçtan uca çalıştırdı, Türkçe arayüzünü ekran ekran denetledi, Arapça sağdan sola düzeni prova etti ve şimdi üzerine ürünleştirdiği paketin tasarımını tamamladı. Tasarımda restoran, klinik ve turizm gibi sektörlere göre satış hatları var; takip, müşteri kaydının kendisinden başlıyor. Biten sistem, verileriyle birlikte müşterinin kendi sistemi olarak teslim ediliyor. Kendi örneği crm.hamedmohamed.dev adresinde planlı; bu sitedeki iletişim ve maliyet hesaplayıcı formlarından gelen talepleri karşılayacak şekilde kurulacak.",
        metrics:
          "Twenty CRM uygulamalı denendi · Türkçe arayüz ekran ekran kontrol edildi · Arapça RTL düzeni prova edildi · Sektör satış hatları ve WhatsApp takibi tasarlandı, yapım sürüyor",
      },
    ],
    appsLabel: "Müşteriler İçin Uygulamalar",
    appsH2: "Bireysel müşteriler için mobil uygulamalar",
    appsIntro:
      "Kurumlara yönelik sistemlerin yanında Hamed, bireysel müşteriler ve dükkân sahipleri için mobil uygulamalar da yapıyor. Bunlar özel sipariş işler; teslimi de bizzat kendisi yapar.",
    appStories: [
      {
        name: "HamedPrint",
        period: "Dükkân sahipleri için · İstanbul restoranlarında pilot",
        text: "Dükkân sahipleri WhatsApp siparişlerini elle yazıyor veya yoğun saatlerde kaçırıyordu. HamedPrint, Hamed'in yaptığı bir Android uygulaması: gelen WhatsApp siparişlerini dükkânın termal yazıcısından otomatik çıkarıyor. Önce Kardeşler Kebap'ta, sonra Ulaş Balıkçılık'ta pilot olarak kullanıldı. Hamed uygulamayı APK dosyası olarak bizzat teslim eder; Google Play'de satılmaz.",
        metrics: "Android · Otomatik WhatsApp sipariş baskısı · İki restoranda canlı pilot",
        href: "/apps/hamedprint",
        linkLabel: "HamedPrint uygulamasını gör →",
      },
      {
        name: "Sila",
        period: "Kendi yayımladığı uygulama · Flutter",
        text: "Sila, Hamed'in tasarladığı, yaptığı ve yayımladığı eksiksiz bir mobil uygulama: Flutter ile yapılmış, günlük zikirler içeren bir ezkar uygulaması. 4.1.0 sürümü GitHub Releases üzerinden dağıtılıyor. Yalnızca prototip değil, bitmiş uygulamalar teslim ettiğinin kanıtı.",
        metrics: "Flutter · 4.1.0 sürümü · GitHub Releases ile dağıtım",
        href: "/apps/sila",
        linkLabel: "Sila uygulamasını gör →",
      },
    ],
  },
  ar: {
    label: "قصص أعمال",
    h2: "أنظمة ومنصات سُلّمت فعلاً",
    intro:
      "ليست قائمة شعارات. كل قصة هنا عمل حقيقي: الوضع قبل، وما بناه حامد، والنتيجة المقاسة، مع فترة التسليم.",
    readStory: "اقرأ دراسة الحالة كاملة ←",
    stories: [
      {
        name: "نظام الحضور بالـ QR",
        period: "أبريل 2025 إلى يونيو 2026 · جامعة توقات غازي عثمان باشا",
        text: "كان تسجيل الحضور في 6 كليات يتم بسجلات ورقية وجداول، وكان على مئات الطلاب إثبات حضورهم في الدقائق الأولى من المحاضرة. صمم حامد النظام الكامل وبناه: رموز QR محدودة الوقت يمسحها الطلاب من هواتفهم، ولوحة تحكم للكليات للسجلات والتقارير، وبنية خلفية مصممة لتبقى سريعة في ذروة الحمل. النظام يعمل في الإنتاج اليوم.",
        metrics:
          "1,713 مستخدم نشط (1,666 طالب و40 أكاديمي و7 مسؤولين) · زمن الاستجابة من 94.91ms إلى 1.53ms · 313 اختباراً آلياً · معالجة 18 نتيجة أمنية · نقل 25,019 سجلاً",
        href: "/case-studies/qr-attendance-system",
      },
      {
        name: "كاردشلر كباب",
        period: "يوليو إلى أغسطس 2026 · جيهانغير، إسطنبول",
        text: "مطعم عمره 28 عاماً قرب تقسيم كان عالقاً مع موقع ووردبريس بطيء بالتركية فقط وقائمة PDF لا يستطيع السياح قراءتها. أعاد حامد بناءه كمنصة كاملة: 11 لغة، وأسعار حية بـ6 عملات، وطلب عبر واتساب، ولوحة تحكم يغير منها صاحب المطعم الأسعار دون الحاجة إلى مطور.",
        metrics:
          "11 لغة منشورة · 6 عملات بأسعار لحظية · نقل من ووردبريس مع الحفاظ على أكثر من 25 إعادة توجيه",
        href: "/case-studies/kardesler-restaurant-platform",
      },
      {
        name: "Lucky Sushi & Chinese",
        period: "أغسطس إلى سبتمبر 2026 · ثلاثة فروع في إسطنبول",
        text: "ثلاثة مطابخ في الجانب الأوروبي من إسطنبول، لكل منها ساعات ومناطق توصيل مختلفة، كانت تتشارك قائمة واحدة مربكة. بنى حامد منصة واعية بالفروع بـ5 لغات تعرض لكل عميل الفرع الصحيح وساعاته وخط الطلب عبر واتساب.",
        metrics:
          "3 فروع على منصة واحدة · 5 لغات تشمل العربية باتجاه RTL والصينية · طلبات واتساب دون عمولة",
        href: "/case-studies/lucky-sushi-multi-branch-platform",
      },
      {
        name: "Cihangir Ev Yemekleri",
        period: "أكتوبر 2026 · بيه أوغلو، إسطنبول",
        text: "مطعم أكلات منزلية احتاج أن يعرض قائمته اليومية المتغيرة باللغات التي يتحدثها ضيوفه فعلاً. بنى حامد منصة بـ10 لغات مدعومة بـPostgreSQL، مع لوحة تحكم يحدّث منها صاحب المطعم القائمة اليومية والأسعار والعروض بنفسه.",
        metrics:
          "10 لغات · 960 صفحة مولّدة · لوحة تحكم يديرها صاحب المطعم مع سجل أسعار",
        href: "/case-studies/cihangir-ev-yemekleri-platform",
      },
      {
        name: "Genç Group",
        period: "نوفمبر 2026، مستمر · إسطنبول",
        text: "شركة إنشاءات ونشاط سيارات احتاجا حضوراً مؤسسياً واحداً بدل موقعين منفصلين. بنى حامد منصة واحدة بالتركية والإنجليزية والعربية تعرض القسمين معاً، وفيها استوديو ثلاثي الأبعاد تفاعلي يستكشف فيه الزوار كتلة المبنى والمواد والإضاءة.",
        metrics:
          "قسمان على منصة واحدة · 3 لغات مع عربية كاملة باتجاه RTL · استوديو معماري ثلاثي الأبعاد تفاعلي",
        href: "/case-studies/genc-group-corporate-platform",
      },
      {
        name: "Healix Medical",
        period: "2026 · إسطنبول، تركيا",
        text: "شركة تنسيق مرضى دوليين في إسطنبول لم يكن لها موقع خاص بها، فكان المرضى المحتملون يصلون إلى منصات وسيطة بدلاً منها. صمم حامد منصتها الكاملة وبناها بـ5 لغات: 12 تخصص تنسيق و11 دليلاً وصفحة مستقلة لكل منشأة متعاقد معها، مع مسار استفسار يحفظ الخصوصية ولا يخزن أي ملفات طبية على الموقع.",
        metrics:
          "5 لغات مع عربية أصلية باتجاه RTL · 12 تخصصاً · 33 منشأة رعاية صحية متعاقداً معها في تركيا",
        href: "/case-studies/healix-medical-platform",
      },
      {
        name: "Ulaş Balıkçılık",
        period: "2026 · جيهانغير وماسلاك، إسطنبول",
        text: "مطعما سمك عائليان بلا كحول في جيهانغير وماسلاك 1453 احتاجا بيتاً واحداً على الإنترنت: القائمة كاملة، وعنوانا الفرعين وساعاتهما، وحجز الطاولات، وطلباً لا يدفع عمولة لمنصة وسيطة. بنى حامد منصة Next.js كاملة توجّه طلب وحجز واتساب إلى الفرع الذي يختاره كل ضيف.",
        metrics:
          "فرعان على منصة واحدة · قائمة من 138 صنفاً · جيهانغير 4.8 (603 تقييمات على جوجل)، ماسلاك 1453 عند 4.9 (363 تقييماً)",
        href: "/case-studies/ulas-balikcilik-platform",
      },
      {
        name: "حزمة CRM للشركات الصغيرة",
        period: "في مرحلة التحويل إلى منتج · 2026",
        text: "أغلب الشركات الصغيرة في تركيا تدير مبيعاتها بين محادثات واتساب وجداول إكسل، وتضيع الفرص بين الاثنين. يعمل حامد على تحويل هذه المشكلة إلى نظام متكامل: شغّل نظام Twenty CRM مفتوح المصدر محلياً من البداية إلى النهاية، وفحص واجهته التركية شاشة شاشة، وتحقق من التخطيط العربي من اليمين إلى اليسار، ثم أكمل تصميم الحزمة التي يحوّلها الآن إلى منتج فوقه. يجمع التصميم بين خطوط مبيعات لقطاعات مثل المطاعم والعيادات والسياحة ومتابعة تنطلق من سجل العميل نفسه، ويُسلَّم النظام في النهاية نظاماً خاصاً بالعميل وبياناته بين يديه. ونسخته الخاصة مخططة على crm.hamedmohamed.dev لتستقبل الطلبات الواردة من نماذج التواصل وحاسبة التكلفة في هذا الموقع.",
        metrics:
          "تجربة عملية كاملة لنظام Twenty CRM · فحص الواجهة التركية شاشة شاشة · التحقق من التخطيط العربي RTL · تصميم خطوط مبيعات قطاعية ومتابعة عبر واتساب، والبناء جارٍ",
      },
    ],
    appsLabel: "تطبيقات للعملاء",
    appsH2: "تطبيقات موبايل للعملاء الأفراد",
    appsIntro:
      "إلى جانب الأنظمة للمؤسسات، يبني حامد تطبيقات موبايل للعملاء الأفراد وأصحاب المحلات. هذه طلبات شخصية يسلّمها بنفسه مباشرة.",
    appStories: [
      {
        name: "HamedPrint",
        period: "لأصحاب المحلات · جُرّب في مطاعم إسطنبول",
        text: "أصحاب المحلات كانوا ينسخون طلبات واتساب يدوياً أو تفوتهم في ساعات الذروة. HamedPrint تطبيق أندرويد بناه حامد يطبع طلبات واتساب الواردة تلقائياً على طابعة المحل الحرارية. جُرّب أولاً في كاردشلر كباب ثم في Ulaş Balıkçılık. يسلّم حامد التطبيق شخصياً كملف APK؛ ولا يُباع عبر Google Play.",
        metrics: "أندرويد · طباعة طلبات واتساب تلقائياً · تجربة حية في مطعمين",
        href: "/apps/hamedprint",
        linkLabel: "شاهد تطبيق HamedPrint ←",
      },
      {
        name: "Sila",
        period: "تطبيقه المنشور بنفسه · Flutter",
        text: "Sila تطبيق موبايل كامل صممه حامد وبناه ونشره بنفسه: تطبيق أذكار بذكر يومي، مبني بـFlutter. الإصدار 4.1.0 يُوزع عبر GitHub Releases. ودليل عملي على أنه يسلّم تطبيقات مكتملة، لا نماذج أولية فقط.",
        metrics: "Flutter · الإصدار 4.1.0 · التوزيع عبر GitHub Releases",
        href: "/apps/sila",
        linkLabel: "شاهد تطبيق Sila ←",
      },
    ],
  },
};
