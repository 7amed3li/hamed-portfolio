// Web tasarım fiyatları rehberi: 2026 Türkiye piyasa aralıkları + Hamed'in başlangıç fiyatları.
// Market bands come from the 2026 price guides named in sourcesLine (Larigo.ai,
// Agend.co, Medyografya, Alis Dijital, Atalay.ai, Premium Dijital). Hamed's own
// starting prices are copied exactly from the /hire pricing tiers. No invented
// figures: where a guide disagrees, the page shows the full band, not one number.

export type PricingGuideLang = {
  metaTitle: string;
  metaDesc: string;
  backToPortfolio: string;
  eyebrow: string;
  h1: string;
  intro: string;
  marketTitle: string;
  marketIntro: string;
  marketRows: { type: string; band: string; note: string }[];
  sourcesLine: string;
  myPricesTitle: string;
  myPricesIntro: string;
  tiers: {
    name: string;
    price: string;
    priceNote: string;
    turnaround: string;
    desc: string;
    features: string[];
    ctaLabel: string;
    whatsappText: string;
  }[];
  factorsTitle: string;
  factorsIntro: string;
  factors: { title: string; desc: string }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaDesc: string;
  ctaWhatsapp: string;
  ctaCalculator: string;
  whatsappGeneric: string;
};

export const pricingGuideData: Record<"en" | "ar" | "tr", PricingGuideLang> = {
  tr: {
    metaTitle:
      "İstanbul Web Tasarım Fiyatları 2027 | Web Sitesi Ne Kadar? | Hamed Mohamed",
    metaDesc:
      "2026'da Türkiye'de web sitesi fiyatları: proje türüne göre aralıklar, fiyatı değiştiren 6 unsur ve ₺9.500'den başlayan fiyatlarım. WhatsApp'tan hızlı teklif.",
    backToPortfolio: "← Portföye Dön",
    eyebrow: "Fiyat Rehberi · 2027",
    h1: "İstanbul web tasarım fiyatları 2027: Türkiye'de bir web sitesi ne kadar?",
    intro:
      "Bir web sitesi yaptırmadan önce herkes aynı soruyu soruyor: ne kadar tutar? Cevap tek bir rakam değil, çünkü fiyat kapsamla değişiyor. Bu sayfada önce 2026'da Türkiye'de yayınlanan fiyat rehberlerinin gösterdiği aralıkları, sonra da benim kendi başlangıç fiyatlarımı bulacaksınız. İkisi de açık yazıyor, gizli maliyet yok.",
    marketTitle: "2026'da Türkiye'de web sitesi fiyatları",
    marketIntro:
      "Aşağıdaki aralıklar 2026'da yayınlanan bağımsız fiyat rehberlerinin ortaklaştığı bantlardır. Aynı iş için ajans, freelancer ve hazır şablon arasında büyük fark var, çünkü fiyatın çoğu yazılıma değil, emeğe ve kapsama gider.",
    marketRows: [
      {
        type: "Tek sayfa / tanıtım sitesi",
        band: "5.000 – 50.000 TL",
        note: "Açılış sayfası veya tek sayfalık tanıtım. Freelancer tarafı 5.000 TL'den başlar.",
      },
      {
        type: "Şablon tabanlı kurumsal site",
        band: "15.000 – 45.000 TL",
        note: "5-10 sayfalık hazır altyapılı şirket sitesi. En çok tercih edilen aralık.",
      },
      {
        type: "Özel tasarımlı kurumsal site",
        band: "50.000 – 150.000 TL",
        note: "Sıfırdan tasarım ve özel kod. Çoğu ajans bu bantta fiyat verir.",
      },
      {
        type: "E-ticaret sitesi",
        band: "60.000 – 250.000 TL",
        note: "Ödeme altyapısı, ürün yönetimi ve kargo entegrasyonu fiyata eklenir.",
      },
      {
        type: "Özel yazılım / portal",
        band: "250.000 TL ve üzeri",
        note: "Yönetim paneli, çok şube, üyelik ve veritabanı odaklı sistemler.",
      },
    ],
    sourcesLine:
      "Kaynaklar: Larigo.ai (Mart 2026), Agend.co (2026), Medyografya (Ağustos 2026), Alis Dijital (2026), Atalay.ai (Temmuz 2026), Premium Dijital (Kasım 2026). Aralıklar rehberlerin ortaklaştığı bantlardır, tek bir kaynağın rakamı değil.",
    myPricesTitle: "Benim başlangıç fiyatlarım",
    myPricesIntro:
      "Ben tek kişi çalışıyorum, ajans değilim. Bu yüzden fiyatlarım ajans bandının altında kalıyor ama iş ajans işi: aynı Next.js altyapısı, aynı hız ve güvenlik standardı, canlıda çalışan gerçek siteler. Aşağıdaki fiyatlar başlangıç fiyatlarıdır, kesin fiyat kapsam netleşince WhatsApp'tan yazılır. Fiyatlara KDV eklenmez. Bu başlangıç fiyatları 31 Ocak 2027'ye kadar geçerlidir.",
    tiers: [
      {
        name: "Başlangıç Paketi",
        price: "₺9.500",
        priceNote: "'den başlayan",
        turnaround: "Aşamalı yapım, sipariş yolu canlı test edilir",
        desc: "Tek sayfa açılış sayfası, restoran QR menü veya hızlı WhatsApp sipariş sitesi için ideal.",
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
        name: "Kurumsal & Çok Dilli",
        price: "₺19.500",
        priceNote: "'den başlayan",
        turnaround: "Aşamalı önizlemeler, yayında yönetim paneli",
        desc: "Şirketler, klinikler, doktorlar ve büyüyen markalar için Google'dan düzenli müşteri getiren kurumsal web sitesi.",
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
      },
      {
        name: "Özel Yazılım & E-Ticaret",
        price: "₺35.000+",
        priceNote: "Proje Bazlı",
        turnaround: "Kapsama Göre Planlanır",
        desc: "Özel iş sistemleri, çok şubeli platformlar, veritabanı odaklı paneller ve yüksek güvenlikli e-ticaret projeleri.",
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
    factorsTitle: "Fiyatı değiştiren 6 unsur",
    factorsIntro:
      "Aynı 'web sitesi' kelimesi altı farklı işi anlatabiliyor. Teklif alırken bu altı unsuru netleştirin, fiyat da netleşir.",
    factors: [
      {
        title: "Sayfa sayısı",
        desc: "Tek sayfa ile 15 sayfalık kurumsal site aynı iş değil. Her sayfa tasarım, içerik ve test demek.",
      },
      {
        title: "Dil sayısı",
        desc: "Her ek dil çeviri, sağdan sola düzen (Arapça) ve dil bazlı SEO demek. 10 dile kadar çıkabiliyorum.",
      },
      {
        title: "Yönetim paneli",
        desc: "Fiyat ve içerik güncellemesini kendiniz yapmak istiyorsanız bir panel gerekir. Panel, sitenin arkasında ikinci bir ürün demek.",
      },
      {
        title: "Entegrasyonlar",
        desc: "Ödeme altyapısı, WhatsApp sipariş, rezervasyon veya CRM bağlantısı her biri ayrı bir iş kalemi.",
      },
      {
        title: "Teslim süresi",
        desc: "Aynı kapsam daha kısa sürede istenirse çalışma yoğunlaşır. Projenizin teslim süresi, işe başlamadan önce yazılı olarak netleşir.",
      },
      {
        title: "Node.js ve API geliştirme",
        desc: "Backend işi sayfa sayısıyla değil, kapsamla fiyatlanır: API uç noktalarının sayısı, veritabanı tasarımı, entegrasyonlar ve beklenen trafik fiyatı belirler. İstanbul Node.js API geliştirme projeleri özel yazılım bandıma girer ve ₺35.000'den başlar; kesin fiyat, uç noktaları birlikte netleştirdikten sonra yazılı teklifle sabitlenir.",
      },
    ],
    faqTitle: "Sık sorulan sorular",
    faqs: [
      {
        q: "Küçük işletme web sitesi fiyatı ne kadar?",
        a: "Küçük işletmeler için tek sayfalık site veya QR menü başlangıç paketimden, çok sayfalı ve çok dilli kurumsal site kurumsal paketimden fiyatlanır. Kesin rakam sayfa sayısı, dil sayısı ve sipariş ya da rezervasyon gibi özelliklere göre kapsam netleşince WhatsApp'tan yazılı verilir.",
      },
      {
        q: "Açılış sayfası (landing page) fiyatı ne kadar?",
        a: "Tek ürün veya tek hizmet için hazırlanan açılış sayfası başlangıç paketinin kapsamındadır. Sayfaya çok dil, ödeme veya randevu akışı eklenirse fiyat kapsama göre yazılı netleşir.",
      },
      {
        q: "Restoran web sitesi fiyatı ne kadar?",
        a: "QR menü, tek sayfa site ve WhatsApp siparişi başlangıç paketindedir. Çok şubeli, çok dilli ve yönetim panelli restoran platformu kurumsal pakete girer. Canlı örneklerim Kardeşler Kebap, Lucky Sushi ve Ulaş Balıkçılık siteleridir.",
      },
      {
        q: "Web sitesi yenileme fiyatı ne kadar?",
        a: "Yenilemede fiyatı belirleyen, eski sitenin içeriğinin ne kadarının taşınacağı, sayfa ve dil sayısı ve sipariş gibi akışların eklenip eklenmeyeceğidir. Eski adresleriniz yönlendirmeyle korunur, böylece Google'daki yeriniz kaybolmaz.",
      },
      {
        q: "Web sitesi bakım ücreti ne kadar?",
        a: "Bakım ücreti sitenin büyüklüğüne ve güncelleme sıklığına göre değişir. Yönetim paneli olan sitelerde fiyat ve menü güncellemelerini kendiniz yaparsınız, bu yüzden çoğu işletme için düzenli bakım ücreti gerekmez. Teknik destek yayın sonrası 30 gün ücretsizdir.",
      },
      {
        q: "2026 e-ticaret sitesi fiyatı ne kadar?",
        a: "2026 fiyat rehberlerinde e-ticaret siteleri ödeme altyapısı, ürün yönetimi ve kargo entegrasyonu nedeniyle kurumsal sitelerin belirgin üstünde fiyatlanır. Ürün sayısı ve ödeme akışı netleşince kesin fiyat yazılı verilir.",
      },
      {
        q: "Ankara web tasarım fiyatları İstanbul'dan farklı mı?",
        a: "Ben İstanbul'da çalışıyorum ve Ankara dahil Türkiye'nin her yerine uzaktan site yapıyorum. Fiyat şehre göre değil kapsama göre değişir, bu yüzden Ankara'daki bir işletme de aynı başlangıç paketlerinden fiyat alır.",
      },
      {
        q: "Türkiye'de bir web sitesi ne kadar?",
        a: "2026 rehberlerine göre tek sayfa 5.000 TL'den, şablon tabanlı kurumsal site 15.000 TL'den, özel tasarımlı kurumsal site 50.000 TL'den başlıyor. Benim başlangıç fiyatlarım: tek sayfa ve restoran sitesi ₺9.500'den, kurumsal ve çok dilli site ₺19.500'den, özel yazılım ₺35.000+'dan başlıyor.",
      },
      {
        q: "Web sitesi yaptırmak ne kadar tutar, fiyat neye göre değişir?",
        a: "Yaptırmak istediğiniz sitenin türü fiyatı belirler: benim başlangıç fiyatlarım tek sayfa ve restoran sitesinde ₺9.500, kurumsal ve çok dilli sitede ₺19.500, özel yazılımda ₺35.000'dir. Fiyatı değiştiren kalemler sayfa sayısı, dil sayısı, yönetim paneli, entegrasyonlar ve teslim süresidir; yukarıdaki tabloda her birini tek tek açtım. Kesin fiyat, kapsam netleşince WhatsApp'tan yazılı olarak verilir.",
      },
      {
        q: "Fiyat neden bu kadar değişiyor?",
        a: "Fiyatı sayfa sayısı, dil sayısı, yönetim paneli, entegrasyonlar ve teslim süresi belirliyor. İki sitenin görünüşü aynı olabilir ama arkadaki iş çok farklı olabilir. Bu yüzden net fiyat için kapsamın netleşmesi gerekiyor.",
      },
      {
        q: "Fiyata neler dahil?",
        a: "Her paketin kapsamı yukarıda maddeler halinde yazıyor: tasarım, mobil uyumluluk, temel SEO, hız optimizasyonu ve kurumsal pakette 30 gün ücretsiz teknik destek dahil. Kesin kapsam teklifte yazılı olarak netleşir, sonradan ek ücret çıkmaz.",
      },
      {
        q: "Web sitesi ne kadar sürede hazır olur?",
        a: "İş aşamalı ilerler, yayından önce canlı önizleme görürsünüz ve projenizin teslim süresi başlamadan önce yazılı olarak netleşir. Başlangıç paketi, içeriğinizden yola çıkıp sipariş veya iletişim yolunu kendi telefonunuzdan test ettiğiniz sayfaya kadar ilerler. Kurumsal ve çok dilli pakette yazılı kapsam, sayfalar ve diller tamamlandıkça aşamalı önizlemeler ve yayında yönetim paneli eklenir. Özel yazılım kapsama göre kilometre taşlarıyla planlanır. Süresi kayıtlı tamamlanmış teslimatlar yalnızca iki tam çok dilli platformdur: Kardeşler, 11 dil, yaklaşık iki ay (Temmuz ila Ağustos 2026) ve Lucky Sushi, üç şube, yaklaşık bir ay (Ağustos ila Eylül 2026); bu büyüklükte bir platform için ortalama yaklaşık 6 hafta.",
      },
      {
        q: "Kesin fiyatı nasıl öğrenirim?",
        a: "WhatsApp'tan yazın, ne istediğinizi sade bir dille anlatın. Kapsamı ve kesin fiyatı WhatsApp'tan netleştiriyorum. Ücretsiz, bağlayıcı değil. İsterseniz önce işe alım sayfasındaki hesaplayıcı ile tahmini aralığı da görebilirsiniz.",
      },
      {
        q: "İstanbul'da kurumsal web sitesi fiyatı ne kadar?",
        a: "2026 rehberlerinde şablon tabanlı kurumsal site 15.000 TL'den, özel tasarımlı kurumsal site 50.000 TL'den başlıyor. Benim Kurumsal & Çok Dilli paketim ₺19.500'den başlıyor; 5-15 sayfa, yönetim paneli ve 10 dile kadar destek içeriyor. Kesin fiyat için WhatsApp'tan yazın ya da işe alım sayfasındaki hesaplayıcı ile önce tahmini aralığı görün.",
      },
      {
        q: "Türkiye genelinde web sitesi fiyatları İstanbul'dan farklı mı?",
        a: "Rehberlerdeki bantlar Türkiye geneli için yayınlanıyor; İstanbul'daki ajans fiyatları genelde bandın üst tarafında kalıyor. Ben İstanbul merkezli çalışıyorum ve başlangıç fiyatlarım şehre göre değişmiyor: tek sayfa ₺9.500'den, kurumsal site ₺19.500'den, özel yazılım ₺35.000'den başlıyor.",
      },
    ],
    ctaTitle: "Kesin fiyat WhatsApp'ta",
    ctaDesc:
      "Ne istediğinizi sade bir dille anlatın, kapsamı ve kesin fiyatı netleştireyim. Ücretsiz ve bağlayıcı değil.",
    ctaWhatsapp: "WhatsApp'tan Kesin Fiyat Al",
    ctaCalculator: "Hesaplayıcı ile Tahmini Aralığı Gör",
    whatsappGeneric:
      "Merhaba Hamed Bey, web sitem için fiyat teklifi almak istiyorum.",
  },
  en: {
    metaTitle:
      "Web Design Prices in Turkey 2027 | What Does a Website Cost? | Hamed Mohamed",
    metaDesc:
      "Website prices in Turkey in 2026: price bands by project type, the 6 factors that change the price, and my starting prices from $350. Fast quote on WhatsApp.",
    backToPortfolio: "← Back to Portfolio",
    eyebrow: "Pricing Guide · 2027",
    h1: "Web design prices in 2027: what does a website cost in Turkey?",
    intro:
      "Everyone asks the same question before ordering a website: how much will it cost? There is no single number, because the price follows the scope. On this page you will find first the price bands the 2026 Turkish price guides agree on, then my own starting prices. Both are laid out openly, with no hidden costs.",
    marketTitle: "Website prices in Turkey in 2026",
    marketIntro:
      "The bands below are where the independent 2026 price guides agree. The same job can cost very different amounts from an agency, a freelancer, or a ready template, because most of the price is labour and scope, not the software itself.",
    marketRows: [
      {
        type: "One-page / brochure site",
        band: "5,000 – 50,000 TL",
        note: "Landing page or one-page brochure. The freelancer side starts at 5,000 TL.",
      },
      {
        type: "Template-based corporate site",
        band: "15,000 – 45,000 TL",
        note: "5-10 page company site on ready infrastructure. The most common band.",
      },
      {
        type: "Custom-designed corporate site",
        band: "50,000 – 150,000 TL",
        note: "Design from scratch and custom code. Most agencies quote in this band.",
      },
      {
        type: "E-commerce site",
        band: "60,000 – 250,000 TL",
        note: "Payment infrastructure, product management and shipping integration add to the price.",
      },
      {
        type: "Custom software / portal",
        band: "250,000 TL and above",
        note: "Admin panel, multi-branch, membership and database-driven systems.",
      },
    ],
    sourcesLine:
      "Sources: Larigo.ai (Mar 2026), Agend.co (2026), Medyografya (Aug 2026), Alis Dijital (2026), Atalay.ai (Jul 2026), Premium Dijital (Nov 2026). The bands are where the guides agree, not one source's figure.",
    myPricesTitle: "My starting prices",
    myPricesIntro:
      "I work alone, not as an agency. That is why my prices sit below the agency band, while the standard stays the same: the same Next.js stack, the same speed and security bar, real sites live in production. The prices below are starting prices; once the scope is clear, the exact price is fixed on WhatsApp. No VAT is added to quoted prices. These starting prices are valid through 31 January 2027.",
    tiers: [
      {
        name: "Starter Package",
        price: "$350 (₺9,500)",
        priceNote: "starting at",
        turnaround: "Staged build, order path tested live",
        desc: "Ideal for a one-page landing page, a restaurant QR menu, or a fast WhatsApp ordering site.",
        features: [
          "Custom mobile-friendly modern design",
          "Commission-free WhatsApp order / quote button",
          "Basic Google SEO and speed optimisation",
          "Google Maps and phone link",
          "1–2 languages",
        ],
        ctaLabel: "Get a Quote for This Package",
        whatsappText:
          "Hi Hamed, I'm interested in the Starter Package (starting at $350). I'd like details and a quote.",
      },
      {
        name: "Corporate & Multi-Language",
        price: "$750 (₺19,500)",
        priceNote: "starting at",
        turnaround: "Staged previews, admin panel at launch",
        desc: "A corporate website that brings regular customers from Google, for companies, clinics, doctors and growing brands.",
        features: [
          "5–15 page custom Next.js corporate architecture",
          "Up to 10 languages (TR / EN / AR RTL included)",
          "Admin panel to update prices and content",
          "Technical SEO, Schema.org and speed optimization",
          "Google Ads conversion tracking setup",
          "30 days free technical support after launch",
        ],
        ctaLabel: "Get a Corporate Quote",
        whatsappText:
          "Hi Hamed, I'm interested in the Corporate & Multi-Language Package (starting at $750). Let's discuss scope.",
      },
      {
        name: "Custom Software & E-Commerce",
        price: "$1,400+ (₺35,000)",
        priceNote: "Custom Scope",
        turnaround: "Scoped by Project",
        desc: "Custom business systems, multi-branch platforms, database-driven panels and high-security e-commerce projects.",
        features: [
          "Next.js + Node.js + PostgreSQL custom architecture",
          "Advanced admin panel, roles and reporting",
          "Payment / API / CRM / WhatsApp integrations",
          "Security hardening and scalable infrastructure",
          "Priority maintenance and feature support",
        ],
        ctaLabel: "Discuss Your Project on WhatsApp",
        whatsappText:
          "Hi Hamed, I'm interested in the Custom Systems & E-Commerce package ($1,400+). I'd like to share my requirements.",
      },
    ],
    factorsTitle: "The 6 factors that change the price",
    factorsIntro:
      "The same words 'a website' can mean six different jobs. Make these six factors clear when you ask for a quote, and the price becomes clear too.",
    factors: [
      {
        title: "Page count",
        desc: "One page and a 15-page corporate site are not the same job. Every page means design, content and testing.",
      },
      {
        title: "Language count",
        desc: "Every extra language means translation, right-to-left layout (Arabic) and per-language SEO. I build up to 10 languages.",
      },
      {
        title: "Admin panel",
        desc: "If you want to update prices and content yourself, you need a panel. A panel is a second product behind the site.",
      },
      {
        title: "Integrations",
        desc: "Payment infrastructure, WhatsApp ordering, booking or a CRM connection are each a separate line of work.",
      },
      {
        title: "Delivery time",
        desc: "The same scope in a shorter time means denser work. Your project's delivery time is fixed in writing before we start.",
      },
      {
        title: "Node.js and API development",
        desc: "Backend work is priced by scope, not by page count: the number of API endpoints, the database design, integrations and expected traffic set the price. Node.js and API development projects fall in my custom software tier, from $1,400+, and the exact figure is fixed in a written quote once we map the endpoints together.",
      },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        q: "How much does a small business website cost in Turkey?",
        a: "For a small business, a one-page site or QR menu falls in my Starter package, and a multi-page multilingual company site falls in the Corporate package. The exact figure is fixed in writing on WhatsApp once pages, languages and features like ordering or booking are clear.",
      },
      {
        q: "How much does a landing page cost in Turkey?",
        a: "A landing page for one product or one service sits inside the Starter package. Adding several languages, payments or an appointment flow moves the price with the scope, always quoted in writing first.",
      },
      {
        q: "How much does a restaurant website cost in Turkey?",
        a: "A QR menu, one-page site and WhatsApp ordering are the Starter package. A multi-branch, multilingual restaurant platform with an admin panel is the Corporate package. Kardeşler Kebap, Lucky Sushi and Ulaş Balıkçılık run live on platforms I built.",
      },
      {
        q: "How much does a website redesign cost in Turkey?",
        a: "Redesign cost depends on how much content moves over, how many pages and languages the new site speaks, and whether ordering or booking flows are added. Your old addresses are kept with redirects so your Google presence survives the move.",
      },
      {
        q: "How much does website maintenance cost in Turkey?",
        a: "Maintenance cost follows the size of the site and how often it changes. With an admin panel you update prices and menus yourself, so most small businesses need no monthly maintenance fee at all. Technical support is free for 30 days after launch.",
      },
      {
        q: "How much does an ecommerce website cost in 2026?",
        a: "Published 2026 price guides put ecommerce sites clearly above corporate sites because payment infrastructure, product management and shipping integration are added. Once product count and the payment flow are clear, the exact price is quoted in writing.",
      },
      {
        q: "What are web design prices in Ankara?",
        a: "I work from Istanbul and build sites remotely for businesses across Turkey, Ankara included. Price follows scope, not city, so an Ankara business is quoted from the same published packages.",
      },
      {
        q: "How much does a website cost in Turkey?",
        a: "According to the 2026 guides, a one-page site starts at 5,000 TL, a template-based corporate site at 15,000 TL, and a custom-designed corporate site at 50,000 TL. My starting prices: one-page and restaurant sites from $350, corporate and multi-language sites from $750, custom software from $1,400+.",
      },
      {
        q: "Why do prices vary so much?",
        a: "Page count, language count, admin panel, integrations and delivery time set the price. Two sites can look the same while the work behind them is very different. That is why the exact price needs a clear scope first.",
      },
      {
        q: "What is included in the price?",
        a: "Every package lists its scope above in bullet points: design, mobile compatibility, basic SEO, speed optimisation, and 30 days free technical support in the corporate package. The exact scope is fixed in writing in the quote, with no extra charges later.",
      },
      {
        q: "How long does a website take?",
        a: "The work runs in stages with a live preview before launch, and the delivery time for your project is fixed in writing before we start. The starter package moves from your content to a built page whose order or contact path you test from your own phone. The corporate and multi-language package adds the written scope, previews as pages and languages are completed, and the admin panel at launch. Custom software is planned by scope in milestones. The only completed deliveries with a recorded duration are the two full multilingual platforms: Kardeşler, 11 languages, about two months (July to August 2026), and Lucky Sushi, three branches, about one month (August to September 2026), on average about 6 weeks for a platform of that size.",
      },
      {
        q: "How do I get an exact quote?",
        a: "Message me on WhatsApp and describe what you need in plain language. I fix the exact price and scope on WhatsApp. It is free and not binding. You can also see an estimated range first with the calculator on the hire page.",
      },
      {
        q: "How much does a corporate website cost in Turkey?",
        a: "The 2026 guides put template-based corporate sites from 15,000 TL and custom-designed corporate sites from 50,000 TL. My Corporate & Multi-Language package starts at $750 for 5 to 15 pages with an admin panel and up to 10 languages. Message me on WhatsApp for an exact quote, or use the calculator on the hire page to see an estimated range first.",
      },
      {
        q: "How much does a website cost in Istanbul?",
        a: "Istanbul agency quotes usually sit at the top of the Turkey bands above. My starting prices do not change by city: one-page and restaurant sites from $350, corporate and multi-language sites from $750, and custom software from $1,400+. I am based in Istanbul.",
      },
    ],
    ctaTitle: "Exact price on WhatsApp",
    ctaDesc:
      "Describe what you need in plain language, and I will fix the scope and the exact price on WhatsApp. Free and not binding.",
    ctaWhatsapp: "Get an Exact Price on WhatsApp",
    ctaCalculator: "See an Estimated Range with the Calculator",
    whatsappGeneric:
      "Hi Hamed, I'd like a price quote for my website.",
  },
  ar: {
    metaTitle:
      "أسعار تصميم المواقع في تركيا 2027 | كم تكلفة موقع إلكتروني؟ | حامد محمد",
    metaDesc:
      "أسعار المواقع في تركيا 2026: نطاقات الأسعار حسب نوع المشروع، العوامل الستة التي تغيّر السعر، وأسعاري التي تبدأ من 350 دولاراً. عرض سعر سريع على واتساب.",
    backToPortfolio: "← العودة إلى الأعمال",
    eyebrow: "دليل الأسعار · 2027",
    h1: "أسعار تصميم المواقع 2027: كم تكلفة موقع إلكتروني في تركيا؟",
    intro:
      "الجميع يسأل نفس السؤال قبل طلب موقع: كم سيكلف؟ لا يوجد رقم واحد، لأن السعر يتبع نطاق العمل. في هذه الصفحة ستجد أولاً النطاقات السعرية التي اتفقت عليها أدلة الأسعار التركية لعام 2026، ثم أسعاري أنا. كل شيء مكتوب بصراحة، ولا توجد تكاليف خفية.",
    marketTitle: "أسعار المواقع في تركيا 2026",
    marketIntro:
      "النطاقات أدناه هي ما اتفقت عليه أدلة الأسعار المستقلة لعام 2026. نفس العمل قد يكلف مبالغ مختلفة جداً عند وكالة أو مستقل أو بقالب جاهز، لأن أغلب السعر ثمن الجهد ونطاق العمل، لا ثمن البرنامج نفسه.",
    marketRows: [
      {
        type: "صفحة واحدة / موقع تعريفي",
        band: "5,000 – 50,000 ليرة",
        note: "صفحة هبوط أو موقع تعريفي من صفحة واحدة. عند المستقلين يبدأ السعر من 5,000 ليرة.",
      },
      {
        type: "موقع شركات مبني على قالب",
        band: "15,000 – 45,000 ليرة",
        note: "موقع شركة من 5 إلى 10 صفحات على بنية جاهزة. النطاق الأكثر شيوعاً.",
      },
      {
        type: "موقع شركات بتصميم مخصص",
        band: "50,000 – 150,000 ليرة",
        note: "تصميم من الصفر وبرمجة مخصصة. معظم الوكالات تسعّر في هذا النطاق.",
      },
      {
        type: "متجر إلكتروني",
        band: "60,000 – 250,000 ليرة",
        note: "البنية التحتية للدفع وإدارة المنتجات والشحن تضاف إلى السعر.",
      },
      {
        type: "برمجيات مخصصة / بوابة",
        band: "250,000 ليرة وأكثر",
        note: "لوحة تحكم وفروع متعددة وعضوية وأنظمة تعتمد على قواعد بيانات.",
      },
    ],
    sourcesLine:
      "المصادر: Larigo.ai (مارس 2026)، Agend.co (2026)، Medyografya (أغسطس 2026)، Alis Dijital (2026)، Atalay.ai (يوليو 2026)، Premium Dijital (نوفمبر 2026). النطاقات هي ما اتفقت عليه الأدلة، وليست رقم مصدر واحد.",
    myPricesTitle: "أسعاري الخاصة",
    myPricesIntro:
      "أعمل وحدي، لست وكالة. لذلك أسعاري أقل من أسعار الوكالات، لكن مستوى العمل نفسه: نفس بنية Next.js، ونفس السرعة والأمان، ومواقع حقيقية تعمل فعلياً. الأسعار أدناه أسعار بداية، والسعر النهائي يتحدد على واتساب بعد وضوح نطاق العمل. لا تضاف ضريبة قيمة مضافة إلى الأسعار المعروضة. هذه الأسعار الابتدائية سارية حتى 31 يناير 2027.",
    tiers: [
      {
        name: "باقة البداية",
        price: "$350 (9,500 ليرة)",
        priceNote: "تبدأ من",
        turnaround: "بناء على مراحل، ومسار الطلب يُجرَّب حياً",
        desc: "مثالية لصفحة هبوط من صفحة واحدة، أو قائمة طعام QR لمطعم، أو موقع طلبات سريع عبر واتساب.",
        features: [
          "تصميم حديث مخصص ومتوافق مع الجوال",
          "زر طلب أو عرض سعر عبر واتساب بدون عمولة",
          "تحسين أساسي لمحركات البحث والسرعة",
          "ربط خرائط جوجل والهاتف",
          "دعم لغة أو لغتين",
        ],
        ctaLabel: "اطلب عرض سعر لهذه الباقة",
        whatsappText:
          "مرحباً حامد، مهتم بباقة البداية (تبدأ من $350) وأود معرفة التفاصيل وعرض السعر.",
      },
      {
        name: "الشركات والعيادات",
        price: "$750 (19,500 ليرة)",
        priceNote: "تبدأ من",
        turnaround: "معاينات مرحلية، ولوحة التحكم عند الإطلاق",
        desc: "موقع شركات يجلب عملاء منتظمين من جوجل، للشركات والعيادات والأطباء والعلامات النامية.",
        features: [
          "بنية شركات مخصصة من 5 إلى 15 صفحة بـ Next.js",
          "حتى 10 لغات (تشمل التركية والإنجليزية والعربية RTL)",
          "لوحة تحكم لتحديث الأسعار والمحتوى",
          "تحسين تقني لمحركات البحث وSchema.org وتحسين السرعة",
          "إعداد تتبع التحويلات في إعلانات جوجل",
          "30 يوماً من الدعم الفني المجاني بعد الإطلاق",
        ],
        ctaLabel: "اطلب عرض سعر للشركات",
        whatsappText:
          "مرحباً حامد، مهتم بباقة الشركات والعيادات (تبدأ من $750) وأود مناقشة نطاق العمل.",
      },
      {
        name: "برمجيات مخصصة وتجارة إلكترونية",
        price: "$1,400+ (35,000 ليرة)",
        priceNote: "حسب النطاق",
        turnaround: "يُحدَّد حسب المشروع",
        desc: "أنظمة أعمال مخصصة ومنصات متعددة الفروع ولوحات تعتمد على قواعد بيانات ومشاريع تجارة إلكترونية عالية الأمان.",
        features: [
          "بنية مخصصة بـ Next.js + Node.js + PostgreSQL",
          "لوحة تحكم متقدمة وصلاحيات وتقارير",
          "تكامل الدفع وAPI وCRM وواتساب",
          "تعزيز الأمان وبنية قابلة للتوسع",
          "صيانة ودعم تطوير ذو أولوية",
        ],
        ctaLabel: "ناقش مشروعك على واتساب",
        whatsappText:
          "مرحباً حامد، مهتم بباقة البرمجيات المخصصة والتجارة الإلكترونية ($1,400+) وأود مشاركة متطلباتي.",
      },
    ],
    factorsTitle: "العوامل الستة التي تغيّر السعر",
    factorsIntro:
      "عبارة «موقع إلكتروني» نفسها قد تعني ستة أعمال مختلفة. وضّح هذه العوامل الستة عند طلب عرض السعر، فيتضح السعر أيضاً.",
    factors: [
      {
        title: "عدد الصفحات",
        desc: "صفحة واحدة وموقع شركات من 15 صفحة ليسا نفس العمل. كل صفحة تعني تصميماً ومحتوى واختباراً.",
      },
      {
        title: "عدد اللغات",
        desc: "كل لغة إضافية تعني ترجمة وتنسيقاً من اليمين لليسار (للعربية) وتحسيناً لمحركات البحث لكل لغة. أبني حتى 10 لغات.",
      },
      {
        title: "لوحة التحكم",
        desc: "إن أردت تحديث الأسعار والمحتوى بنفسك فأنت بحاجة إلى لوحة. اللوحة منتج ثانٍ خلف الموقع.",
      },
      {
        title: "التكاملات",
        desc: "البنية التحتية للدفع أو طلبات واتساب أو الحجز أو ربط CRM، كل منها بند عمل مستقل.",
      },
      {
        title: "مدة التسليم",
        desc: "نفس النطاق في وقت أقصر يعني عملاً أكثف. ومدة تسليم مشروعك تُثبَّت كتابةً قبل أن نبدأ.",
      },
      {
        title: "تطوير Node.js وواجهات API",
        desc: "أعمال الباك إند تُسعَّر حسب النطاق لا عدد الصفحات: عدد نقاط API وتصميم قاعدة البيانات والتكاملات وحجم الحركة المتوقع هي ما يحدد السعر. مشاريع تطوير واجهات API بـ Node.js تدخل ضمن باقة البرمجيات المخصصة، من 1,400 دولار فأكثر، ويُثبَّت السعر الدقيق في عرض مكتوب بعد تحديد النقاط معاً.",
      },
    ],
    faqTitle: "أسئلة شائعة",
    faqs: [
      {
        q: "كم تكلفة موقع شركة صغيرة في تركيا؟",
        a: "للمشروع الصغير، الموقع من صفحة واحدة أو قائمة QR يدخل في باقة البداية، والموقع متعدد الصفحات واللغات يدخل في باقة الشركات. الرقم الدقيق يثبت كتابة على واتساب بعد وضوح الصفحات واللغات ومزايا مثل الطلب أو الحجز.",
      },
      {
        q: "كم تكلفة صفحة هبوط في تركيا؟",
        a: "صفحة الهبوط لمنتج واحد أو خدمة واحدة داخل باقة البداية. إضافة لغات متعددة أو دفع أو حجز مواعيد تحرك السعر مع النطاق، ويعرض دائما كتابة أولا.",
      },
      {
        q: "كم تكلفة موقع مطعم في تركيا؟",
        a: "قائمة QR وموقع صفحة واحدة وطلب واتساب هي باقة البداية. منصة مطعم متعددة الفروع واللغات مع لوحة تحكم هي باقة الشركات. مطاعم Kardeşler Kebap وLucky Sushi وUlaş Balıkçılık تعمل مباشرة على منصات بنيتها.",
      },
      {
        q: "كم تكلفة تجديد موقع إلكتروني في تركيا؟",
        a: "سعر التجديد يعتمد على حجم المحتوى المنقول وعدد الصفحات واللغات وإضافة تدفقات طلب أو حجز. عناوينك القديمة تحفظ بإعادة توجيه حتى لا يضيع حضورك في جوجل.",
      },
      {
        q: "كم تكلفة صيانة موقع إلكتروني في تركيا؟",
        a: "تكلفة الصيانة تتبع حجم الموقع وعدد مرات تغييره. مع لوحة تحكم تحدث الأسعار والقوائم بنفسك، فأغلب المشاريع الصغيرة لا تحتاج رسم صيانة شهري أصلا. الدعم الفني مجاني 30 يوما بعد الإطلاق.",
      },
      {
        q: "كم تكلفة موقع تجارة إلكترونية في 2026؟",
        a: "أدلة أسعار 2026 المنشورة تضع مواقع التجارة الإلكترونية فوق مواقع الشركات بوضوح لأن الدفع وإدارة المنتجات والشحن تضاف. بعد وضوح عدد المنتجات وتدفق الدفع يعرض السعر الدقيق كتابة.",
      },
      {
        q: "ما أسعار تصميم المواقع في أنقرة؟",
        a: "أعمل من إسطنبول وأبني مواقع عن بعد لمشاريع في كل تركيا، وأنقرة منها. السعر يتبع النطاق لا المدينة، فمشروع أنقرة يسعر من نفس الباقات المنشورة.",
      },
      {
        q: "كم تكلفة موقع إلكتروني في تركيا؟",
        a: "وفق أدلة 2026، تبدأ الصفحة الواحدة من 5,000 ليرة، وموقع الشركات المبني على قالب من 15,000 ليرة، وموقع الشركات بتصميم مخصص من 50,000 ليرة. أسعاري: الصفحة الواحدة ومواقع المطاعم من 350 دولاراً، ومواقع الشركات متعددة اللغات من 750 دولاراً، والبرمجيات المخصصة من 1,400 دولار فأكثر.",
      },
      {
        q: "لماذا تختلف الأسعار كثيراً؟",
        a: "عدد الصفحات وعدد اللغات ولوحة التحكم والتكاملات ومدة التسليم هي ما يحدد السعر. قد يبدو موقعان متشابهين بينما العمل خلفهما مختلف جداً. لذلك يحتاج السعر الدقيق إلى نطاق واضح أولاً.",
      },
      {
        q: "ماذا يشمل السعر؟",
        a: "كل باقة تسرد نطاقها أعلاه في نقاط: التصميم والتوافق مع الجوال والتحسين الأساسي لمحركات البحث والسرعة، و30 يوماً من الدعم الفني المجاني في باقة الشركات. النطاق الدقيق يُثبَّت كتابةً في عرض السعر، وبدون رسوم إضافية لاحقاً.",
      },
      {
        q: "كم يستغرق إنجاز الموقع؟",
        a: "العمل يمشي على مراحل، بمعاينة حية قبل الإطلاق، ومدة تسليم مشروعك تُثبَّت كتابةً قبل البدء. باقة البداية تنطلق من محتواك حتى تصل إلى صفحة جاهزة تجرّب فيها مسار الطلب أو التواصل من هاتفك. باقة الشركات متعددة اللغات تضيف النطاق المكتوب، ومعاينات مرحلية كلما اكتملت الصفحات واللغات، ولوحة التحكم عند الإطلاق. البرمجيات المخصصة تُخطَّط على مراحل حسب النطاق. أما التسليمات المكتملة التي سُجلت مدتها، فهي منصتان كاملتان متعددتا اللغات فقط: كاردشلر، 11 لغة، في نحو شهرين (يوليو إلى أغسطس 2026)، وLucky Sushi، ثلاثة فروع، في نحو شهر (أغسطس إلى سبتمبر 2026)، أي نحو 6 أسابيع في المتوسط لمنصة بهذا الحجم.",
      },
      {
        q: "كيف أحصل على عرض سعر دقيق؟",
        a: "راسلني على واتساب واشرح ما تحتاجه بلغة بسيطة. أحدد السعر الدقيق والنطاق على واتساب. مجاناً وبدون التزام. ويمكنك أيضاً رؤية نطاق تقديري أولاً من خلال الحاسبة في صفحة التوظيف.",
      },
      {
        q: "كم تكلفة موقع شركة في تركيا؟",
        a: "في أدلة 2026 تبدأ مواقع الشركات المبنية على قوالب من 15,000 ليرة، ومواقع الشركات بتصميم مخصص من 50,000 ليرة. باقة الشركات والعيادات عندي تبدأ من 750 دولاراً وتشمل 5 إلى 15 صفحة ولوحة تحكم وحتى 10 لغات. راسلني على واتساب لعرض سعر دقيق، أو جرّب الحاسبة في صفحة التوظيف لترى نطاقاً تقديرياً أولاً.",
      },
      {
        q: "ما أسعار تصميم المواقع في إسطنبول؟",
        a: "عروض وكالات إسطنبول تكون عادة في الطرف الأعلى من النطاقات التركية أعلاه. أسعاري لا تتغير بحسب المدينة: الصفحة الواحدة ومواقع المطاعم من 350 دولاراً، ومواقع الشركات متعددة اللغات من 750 دولاراً، والبرمجيات المخصصة من 1,400 دولار فأكثر. أقيم في إسطنبول وأبني للعملاء هنا وعن بُعد.",
      },
    ],
    ctaTitle: "السعر الدقيق على واتساب",
    ctaDesc:
      "اشرح ما تحتاجه بلغة بسيطة، وسأحدد النطاق والسعر الدقيق على واتساب. مجاناً وبدون التزام.",
    ctaWhatsapp: "احصل على سعر دقيق عبر واتساب",
    ctaCalculator: "شاهد نطاقاً تقديرياً من خلال الحاسبة",
    whatsappGeneric: "مرحباً حامد، أود عرض سعر لموقعي.",
  },
};
