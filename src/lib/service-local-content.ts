// Istanbul local-service content, price table and comparison shown on every
// service page. Prices are copied exactly from the published pricing tiers
// (PricingTiers / pricing-guide-data): tr ₺9.500 / ₺19.500 / ₺35.000+,
// en+ar $350 / $750 / $1,400+. District notes describe the work, they do
// not claim a client in each district; named live proof stays in the
// service proof text.

export type ServiceLocalContent = {
  localTitle: string;
  localIntro: string;
  districts: { name: string; text: string }[];
  priceTitle: string;
  priceIntro: string;
  priceCols: [string, string, string];
  priceRows: [string, string, string][];
  priceNote: string;
  compareTitle: string;
  compareCols: [string, string, string, string];
  compareRows: [string, string, string, string][];
};

export const serviceLocalContent: Record<"tr" | "en" | "ar", ServiceLocalContent> = {
  tr: {
    localTitle: "İstanbul'da hangi ilçelerde çalışıyorum?",
    localIntro:
      "İstanbul'da yaşıyorum ve işi uzaktan yürütüyorum; toplantı gerektiğinde Avrupa yakasında yüz yüze de buluşabiliriz. İlçe, sitenin dilini ve müşteri akışını değiştirir: turist bölgesinde çok dil ve WhatsApp öne çıkar, yerleşik mahallede Google Haritalar ve tekrar eden müşteri. Aşağıdaki ilçeler, bu hizmeti en çok soran işletmelerin olduğu yerler.",
    districts: [
      { name: "Beyoğlu ve Cihangir", text: "Canlı işlerimin bir kısmı burada: Kardeşler Kebap ve Cihangir Ev Yemekleri. Turist ve yerleşik müşteri aynı sokakta olduğu için menü ve site birden çok dilde, fiyatlar güncel ve sipariş WhatsApp'a düşecek şekilde kurulur." },
      { name: "Fatih ve Sultanahmet", text: "Otel, tur ve transfer işletmelerinin yoğun olduğu bölge. Rezervasyon talebinin platform komisyonu olmadan doğrudan işletmeye gelmesi ve sitenin misafirin dilinde açılması burada en çok işe yarar." },
      { name: "Beşiktaş ve Şişli", text: "Klinik, danışmanlık ve kurumsal ofislerin bölgesi. Randevu talebi, güven veren kurumsal sayfalar ve hızlı açılan mobil görünüm önceliktir." },
      { name: "Kadıköy ve Üsküdar", text: "Anadolu yakasında kafe, restoran ve yerel hizmet işletmeleri yoğun. Google'da mahalle adıyla aranan işletmeler için yerel SEO ve harita uyumu sitenin parçası olur." },
      { name: "Bakırköy ve Zeytinburnu", text: "Çok şubeli yemek işletmelerinin ve toptan ticaretin olduğu hat. Şube bazlı sipariş yönlendirme ve tek panelden menü yönetimi burada kritikleşir; Lucky Sushi'nin şubelerinden biri Zeytinburnu'nda." },
      { name: "Sarıyer ve Maslak", text: "Ofis ve plaza çevresinde öğle yoğunluğu yaşayan restoranlar ile kurumsal şirketler. Hızlı menü, kurumsal tanıtım ve çok dilli sayfalar öne çıkar." },
      { name: "Ataşehir ve Ümraniye", text: "Yeni ofis bölgeleri ve büyüyen yerel markalar. Yönetim panelli, ölçeklenebilir kurumsal site ve özel yazılım talepleri bu taraftan gelir." },
      { name: "İstanbul dışı ve yurt dışı", text: "İşin tamamı uzaktan yürüyebilir: kapsam yazılı sabitlenir, önizlemeler canlı linkle paylaşılır, teslimde kod ve panel girişi sizindir. Türkiye geneli ve yurt dışına da çalışıyorum." },
    ],
    priceTitle: "Fiyat tablosu: hangi kapsam kaça başlıyor?",
    priceIntro:
      "Başlangıç fiyatlarım açık ve her hizmet sayfasında aynı. Kesin fiyat, kapsam netleşince iş başlamadan önce yazılı olarak sabitlenir; sonradan sürpriz ücret çıkmaz.",
    priceCols: ["Kapsam", "Başlangıç fiyatı", "İçinde ne var"],
    priceRows: [
      ["Başlangıç paketi", "₺9.500'den", "Tek sayfa veya QR menü, WhatsApp sipariş düzeni, mobil uyumlu hızlı site"],
      ["Kurumsal ve çok dilli paket", "₺19.500'den", "Çok sayfalı site, yönetim paneli, 10 dile kadar çok dilli yapı"],
      ["Özel yazılım paketi", "₺35.000'den", "Özel sistem, panel, entegrasyon ve veritabanı odaklı geliştirme"],
    ],
    priceNote:
      "Fiyatı belirleyenler sayfa ve dil sayısı, yönetim paneli, sipariş veya rezervasyon akışı ve entegrasyonlardır. Ayrıntılı aralıklar için web tasarım fiyatları rehberine bakın.",
    compareTitle: "Doğrudan mühendisle çalışmak, ajans ve hazır şablonla karşılaştırma",
    compareCols: ["Konu", "Doğrudan benimle", "Ajansla", "Hazır şablonla"],
    compareRows: [
      ["Muhatap", "Kodu yazan mühendisin kendisi", "Satış ve proje yöneticisi üzerinden ekip", "Destek masası veya forum"],
      ["Fiyat", "Başlangıç fiyatları yayınlanmış, kapsam yazılı sabitlenir", "Genelde teklif sonrası netleşir", "Ucuz başlar, eklentilerle büyür"],
      ["Kod ve site sahipliği", "Kod, alan adı ve panel tamamen sizin", "Sözleşmeye göre değişir", "Platforma bağlı kalırsınız"],
      ["Çok dil", "10 dile kadar, Arapça RTL dahil", "Ek ücretle ve sınırlı olabilir", "Çeviri eklentisine bağlı"],
      ["Yayın sonrası", "30 gün ücretsiz teknik destek, panelden kendiniz güncellersiniz", "Bakım anlaşmasına bağlı", "Güncellemeler sizin sorumluluğunuzda"],
    ],
  },
  en: {
    localTitle: "Which Istanbul districts do I work in?",
    localIntro:
      "I live in Istanbul and run projects remotely, with face-to-face meetings on the European side when they help. The district changes what a site must do: tourist areas need several languages and WhatsApp first, settled neighbourhoods need Google Maps visibility and repeat customers. These are the districts where businesses ask for this service most.",
    districts: [
      { name: "Beyoğlu and Cihangir", text: "Some of my live work sits here: Kardeşler Kebap and Cihangir Ev Yemekleri. Tourists and locals share the same street, so menus and sites run in several languages with current prices and orders landing on WhatsApp." },
      { name: "Fatih and Sultanahmet", text: "Hotel, tour and transfer country. A booking request that reaches the business directly, with no platform commission, in the guest's own language, earns its keep here." },
      { name: "Beşiktaş and Şişli", text: "Clinics, consultancies and corporate offices. Appointment requests, credible corporate pages and a fast mobile view come first." },
      { name: "Kadıköy and Üsküdar", text: "The Anatolian side is dense with cafes, restaurants and local services. For businesses searched by neighbourhood name, local SEO and map consistency are part of the build." },
      { name: "Bakırköy and Zeytinburnu", text: "Multi-branch food businesses and wholesale trade. Branch-level order routing and one panel for every menu matter most here; one Lucky Sushi branch is in Zeytinburnu." },
      { name: "Sarıyer and Maslak", text: "Office towers, lunch-rush restaurants and corporate firms. Fast menus, corporate presentation and multilingual pages lead." },
      { name: "Ataşehir and Ümraniye", text: "Newer office districts and growing local brands. Panel-managed corporate sites and custom software requests come from this side." },
      { name: "Outside Istanbul and abroad", text: "Everything can run remotely: scope fixed in writing, previews shared as live links, code and panel login handed over at delivery. I work across Türkiye and internationally." },
    ],
    priceTitle: "Price table: what each scope starts at",
    priceIntro:
      "My starting prices are published and identical on every service page. The exact price is fixed in writing once scope is clear, before work starts, with no surprise charges later.",
    priceCols: ["Scope", "Starting price", "What is included"],
    priceRows: [
      ["Starter package", "from $350", "One page or QR menu, WhatsApp ordering flow, fast mobile-first site"],
      ["Corporate and multi-language package", "from $750", "Multi-page site, admin panel, up to 10 languages"],
      ["Custom software package", "from $1,400", "Custom system, panel, integrations and database-driven development"],
    ],
    priceNote:
      "Page and language count, the admin panel, ordering or booking flows and integrations move the price. The website design prices guide breaks the ranges down.",
    compareTitle: "Working directly with the engineer, compared with an agency and a ready template",
    compareCols: ["Topic", "Directly with me", "With an agency", "With a ready template"],
    compareRows: [
      ["Who you talk to", "The engineer who writes the code", "A team behind sales and project managers", "A support desk or forum"],
      ["Price", "Starting prices published, scope fixed in writing", "Usually clear only after a quote", "Starts cheap, grows with add-ons"],
      ["Ownership", "Code, domain and panel are fully yours", "Depends on the contract", "You stay tied to the platform"],
      ["Languages", "Up to 10, including Arabic RTL", "Often extra and limited", "Depends on a translation plugin"],
      ["After launch", "30 days of free technical support, you update from the panel", "Tied to a maintenance contract", "Updates are your problem"],
    ],
  },
  ar: {
    localTitle: "في أي مناطق إسطنبول أعمل؟",
    localIntro:
      "أعيش في إسطنبول وأدير المشاريع عن بعد، مع لقاءات وجها لوجه في الجانب الأوروبي عند الحاجة. المنطقة تغير ما يحتاجه الموقع: مناطق السياح تحتاج لغات متعددة وواتساب أولا، والأحياء السكنية تحتاج ظهورا على خرائط جوجل وزبائن يرجعون. هذه المناطق التي تطلب فيها الأعمال هذه الخدمة أكثر من غيرها.",
    districts: [
      { name: "بي أوغلو وجيهانغير", text: "جزء من أعمالي الحية هنا: Kardeşler Kebap وCihangir Ev Yemekleri. السياح وأهل الحي في الشارع نفسه، فتكون القوائم والمواقع بلغات متعددة وأسعار محدثة وطلبات تصل إلى واتساب." },
      { name: "الفاتح والسلطان أحمد", text: "منطقة الفنادق والجولات والنقل. طلب الحجز الذي يصل إلى العمل مباشرة بلا عمولة منصة وبلغة الضيف هو ما يصنع الفرق هنا." },
      { name: "بشكتاش وشيشلي", text: "عيادات ومكاتب استشارات وشركات. طلبات المواعيد وصفحات مؤسسية موثوقة وعرض سريع على الجوال في المقدمة." },
      { name: "كاديكوي وأوسكودار", text: "الجانب الآسيوي مليء بالمقاهي والمطاعم والخدمات المحلية. للأعمال التي يبحث عنها الناس باسم الحي، يكون الظهور المحلي وتطابق الخرائط جزءا من البناء." },
      { name: "بكركوي وزينتين بورنو", text: "أعمال طعام متعددة الفروع وتجارة جملة. توجيه الطلب للفرع الصحيح ولوحة واحدة لكل القوائم أهم ما هنا، وأحد فروع Lucky Sushi في زينتين بورنو." },
      { name: "ساريير ومسلك", text: "أبراج مكاتب ومطاعم ذروة غداء وشركات. قوائم سريعة وعرض مؤسسي وصفحات متعددة اللغات في الصدارة." },
      { name: "أتاشهير وعمرانية", text: "مناطق مكاتب جديدة وعلامات محلية تنمو. طلبات المواقع المؤسسية بلوحة تحكم والبرمجيات الخاصة تأتي من هذا الجانب." },
      { name: "خارج إسطنبول وخارج تركيا", text: "كل شيء يمكن أن يجري عن بعد: نطاق مثبت كتابة، ومعاينات بروابط حية، وتسليم الكود ودخول اللوحة عند الانتهاء. أعمل في كل تركيا ودوليا." },
    ],
    priceTitle: "جدول الأسعار: من أين يبدأ كل نطاق؟",
    priceIntro:
      "أسعار البداية عندي منشورة وهي نفسها في كل صفحات الخدمات. السعر النهائي يثبت كتابة بعد وضوح النطاق وقبل بدء العمل، بلا رسوم مفاجئة بعد ذلك.",
    priceCols: ["النطاق", "سعر البداية", "ما الذي يشمله"],
    priceRows: [
      ["باقة البداية", "تبدأ من $350", "صفحة واحدة أو قائمة QR، وطلب عبر واتساب، وموقع سريع للجوال أولا"],
      ["باقة الشركات وتعدد اللغات", "تبدأ من $750", "موقع متعدد الصفحات، ولوحة تحكم، وحتى 10 لغات"],
      ["باقة البرمجيات الخاصة", "تبدأ من $1,400", "نظام خاص ولوحة وتكاملات وتطوير يعتمد على قاعدة بيانات"],
    ],
    priceNote:
      "عدد الصفحات واللغات ولوحة التحكم ومسارات الطلب أو الحجز والتكاملات هي ما يحرك السعر. دليل أسعار تصميم المواقع يفصل النطاقات.",
    compareTitle: "العمل مباشرة مع المهندس مقارنة بالوكالة والقالب الجاهز",
    compareCols: ["الموضوع", "مباشرة معي", "مع وكالة", "مع قالب جاهز"],
    compareRows: [
      ["من تكلم", "المهندس الذي يكتب الكود نفسه", "فريق خلف المبيعات ومديري المشاريع", "مكتب دعم أو منتدى"],
      ["السعر", "أسعار بداية منشورة ونطاق مثبت كتابة", "يتضح غالبا بعد عرض سعر", "يبدأ رخيصا ويكبر بالإضافات"],
      ["الملكية", "الكود والنطاق واللوحة لك بالكامل", "حسب العقد", "تبقى مرتبطا بالمنصة"],
      ["اللغات", "حتى 10 لغات منها العربية باتجاهها الصحيح", "غالبا إضافية ومحدودة", "تعتمد على إضافة ترجمة"],
      ["بعد الإطلاق", "30 يوم دعم فني مجاني وتحدث بنفسك من اللوحة", "مرتبط بعقد صيانة", "التحديثات مشكلتك"],
    ],
  },
};
