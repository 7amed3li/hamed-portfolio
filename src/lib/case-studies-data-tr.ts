import type { CaseStudy } from './types';

export const caseStudies: CaseStudy[] = [
  {
    slug: "qr-attendance-system",
    title: "QR Kodlu Yoklama Sistemi",
    metaTitle: "QR Yoklama Sistemi Örnek Olay İncelemesi | Hamed Mohamed",
    metaDescription:
      "6 fakültede 1.713 aktif kullanıcıya (1.666 öğrenci, 40 akademisyen, 7 yönetici) hizmet veren, %98 gecikme azalması sağlayan QR yoklama sistemi vaka analizi.",
    category: "Full-Stack Sistem · Performans Mühendisliği",
    year: "2025–2026",
    tags: ["Node.js", "React.js", "PostgreSQL", "Redis", "Docker", "QR", "Yönetici Paneli"],
    heroStat: { value: "1.713", label: "Canlı Kullanıcı" },
    problem:
      "Bir üniversitenin 6 farklı fakültedeki binlerce öğrencinin yoklamasını takip etmesi gerekiyordu. Mevcut süreç manueldi, kağıt yoklama listeleri, Excel tabloları ve eğitmenler için büyük bir zaman kaybı. Kurulacak sistemin, ders başlarken yüzlerce öğrencinin aynı anda kod okuttuğu yoğun anları kaldırması, uygulama indirmeden her telefonda çalışması, yöneticilere kayıtları görüp dışa aktarabilecekleri bir panel sunması ve mesai saatleri boyunca hiç kesintiye uğramaması gerekiyordu.",
    solution:
      "Hamed, eksiksiz bir QR tabanlı yoklama sistemi tasarladı ve geliştirdi. Öğrenciler, sınıfta görüntülenen bir QR kodunu tarar, kod tarayıcılarında açılır, yoklamayı anında kaydeder ve kapanır. Hile yapılmasını önlemek için her QR kodun kısa bir geçerlilik süresi vardır. Eğitmenler ve fakülte yöneticileri; kayıtları görmek, raporlar oluşturmak ve sistemi yönetmek için bir kontrol paneline giriş yaparlar. Sunucu tarafında Hamed karma bir doğrulama hattı kurdu: hız için bellek içi kontroller, doğruluk için veritabanı onayı, bir parça arızalanırsa da devreye giren otomatik yedek akış. Okutmaların yoğunlaştığı anlarda veritabanı yükünü ciddi ölçüde azaltmak için Redis önbelleği eklendi.",
    architectureDecisions: [
      {
        decision: "Opossum Circuit Breaker ve CI Güvenlik Taramalı Express 5 Backend",
        tradeOff: "Temel Express middleware yerine Opossum circuit breaker, Helmet, express-rate-limit, DAST (run-dast.js) ve @nodesecure/js-x-ray statik güvenlik kontrolleri tercih edildi.",
        impact: "Sınıf içi eşzamanlı tarama yoğunluğunda zincirleme çökmeleri önler ve güvenlik açıklarını yayın öncesi yakalar.",
      },
      {
        decision: "Bileşik Benzersiz Kısıtlamalı ve İndeksli PostgreSQL + Prisma 6 Şeması",
        tradeOff: "Şemasız NoSQL yerine fakülte, bölüm, ders ve kayıt tabloları @@unique([ders_id, ogrenci_id, alinma_tipi]), özel indeksler, soft-delete ve sürümlü SQL migration'ları ile modellendi.",
        impact: "Mükerrer yoklama kayıtlarını sıfırlar ve üniversite ölçeğinde hızlı sorgulama sağlar.",
      },
      {
        decision: "React 18 + Vite + TanStack Query + Ant Design Admin Paneli ve Tam Test Piramidi",
        tradeOff: "Fakülte yönetim paneli (TanStack Query, Leaflet harita, jsPDF/ExcelJS raporlama, Vitest + Playwright) ile Express API (Jest + Supertest kontrat/yük testleri + Prometheus/Grafana/Loki) ayrıştırıldı.",
        impact: "Akademik personel için önbellekli hızlı arayüz ve her sürüm öncesi tekrarlanabilir yük ve kontrat doğrulaması sağlandı.",
      },
    ],
    architectureArticle: {
      label: "Yüksek Eşzamanlı QR Yoklama Mimarisi: %98 Daha Düşük Gecikme ve 653 req/s Hız",
      slug: "qr-attendance-system-architecture-scale",
    },
    technologies: [
      "Node.js + Express.js (backend API)",
      "React.js (öğrenci check-in arayüzü)",
      "React.js + admin paneli (fakülte kontrol paneli)",
      "PostgreSQL (öğrenci ve yoklama veritabanı)",
      "Redis (yoğun anlar için önbellek katmanı)",
      "Docker (konteynerli dağıtım)",
      "JWT (güvenli, süre sınırlı QR token'lar)",
      "Opossum (Devre Kesici - Circuit Breaker, otomatik yedekleme ile)",
    ],
    results: [
      {
        metric: "%98 daha düşük gecikme",
        description: "Redis önbelleğe alma ve sorgu optimizasyonundan sonra API yanıt süresi 94.91ms'den yalnızca 1.53ms'ye düştü.",
      },
      {
        metric: "+%6.100 daha fazla işlem kapasitesi",
        description: "Sistem artık saniyede 653 isteğe kadar işlem yapabiliyor, aynı anda yüzlerce öğrencinin taramasını kaldırabiliyor.",
      },
      {
        metric: "1.713 aktif kullanıcı (1.666 öğrenci + 40 akademisyen + 7 yönetici)",
        description: "Sistem, 6 üniversite fakültesindeki öğrenciler ve öğretim üyeleri tarafından her gün kullanılıyor.",
      },
      {
        metric: "Devre kesici ve otomatik yedekleme",
        description: "Devre kesici deseni, arka plandaki bir hizmet sorun yaşasa bile sistemin ayakta kalmasını sağlar.",
      },
      {
        metric: "38 test paketi",
        description: "Doğrulama akışları, hata senaryoları ve uç durumlar 38 pakete bölünerek kapsanıyor.",
      },
      {
        metric: "18 güvenlik bulgusu düzeltildi",
        description: "SAST/DAST güvenlik taraması, sistem canlıya geçmeden önce 18 bulguyu yakaladı ve çözdü.",
      },
      {
        metric: "313 otomatik test",
        description: "Aynı akış ve senaryoları kapsayan 313 testin tamamı otomatik çalışıyor.",
      },
      {
        metric: "25.019 kayıt taşındı",
        description: "Mevcut öğrenci ve yoklama kayıtları, geçiş kapsamında yeni sisteme taşındı.",
      },
    ],
    clientProof:
      "Bu, bir demo değil, canlı bir sistemdir. Türkiye'de Tokat Gaziosmanpaşa Üniversitesi'nde gerçek öğrenciler ve öğretim üyeleri tarafından her gün çalışmaktadır. Yönetici paneline yzdd.gop.edu.tr/qr-admin/ ve öğrenci arayüzüne yzdd.gop.edu.tr/qr-ui/ adresinden erişilebilir.",
    cta: "Okulunuz, şirketiniz veya etkinliğiniz için bir yoklama sistemine ihtiyacınız varsa, Hamed sizin için bir tane geliştirebilir.",
    liveUrl: "https://yzdd.gop.edu.tr/qr-ui/",
  },
  {
    slug: "kardesler-restaurant-platform",
    title: "Kardeşler Cihangir: Yayındaki Restoran Platformu",
    metaTitle: "Kardeşler Restoran Platformu Vaka Analizi | Hamed Mohamed",
    metaDescription: "Hamed Mohamed'in kardeslercihangir.com için geliştirdiği restoran platformu: 11 dil, 6 para biriminde canlı döviz, WhatsApp sipariş ve Schema.org Yerel SEO.",
    category: "Full-Stack · Next.js · Canlı Müşteri Web Sitesi",
    year: "2026",
    tags: ["Next.js 16", "React 19", "Supabase", "Tailwind CSS v4", "Schema.org SEO", "11 Dil", "Canlı Döviz", "WhatsApp Sipariş"],
    heroStat: { value: "100+", label: "Günlük Ziyaretçi (Site Yayında)" },
    problem: "Kardeşler Kebap & Cafe, İstanbul Cihangir'de (Taksim yakınlarında en turistik semtlerden biri) 28 yıldır faaliyet gösteren köklü bir restorandır. Restoran, yavaş, mobil uyumlu olmayan ve yalnızca Türkçe kullanılabilen eski bir WordPress sitesi kullanıyordu. Menü, turistlerin okuyamadığı ve arama yapamadığı statik bir PDF idi ve işletme sahibinin geliştiriciyi aramadan fiyatları güncellemesinin hiçbir yolu yoktu. Sitede Google için hiçbir yapılandırılmış veri (Structured Data) ve çoklu dil desteği bulunmuyordu; bu da bölgedeki restoranları arayan uluslararası turistlerin restoranı bulmasını imkansız kılıyordu.",
    solution: "Next.js 16 (App Router), React 19, Tailwind CSS v4 ve Supabase kullanılarak sıfırdan eksiksiz ve modern bir dijital restoran platformu inşa edildi. 11 dil için (Türkçe, İngilizce, Arapça, Rusça, Fransızca, Farsça, Almanca, İtalyanca, İspanyolca, Çince, Korece) dinamik yönlendirme ve eksiksiz hreflang etiketleri uygulandı. Gerçek zamanlı döviz kuru API'si ile 6 para birimini (TRY, USD, EUR, GBP, RUB, SAR) destekleyen canlı bir para birimi dönüştürücüsü geliştirildi. Her ziyaretçinin diline göre yerelleştirilmiş mesaj şablonlarıyla WhatsApp üzerinden doğrudan sipariş sistemi ve sepet akışı kuruldu. İşletme sahibinin teknik bilgiye ihtiyaç duymadan Supabase üzerinden fiyat ve ürün durumunu anında güncelleyebileceği bir yönetim paneli hazırlandı. Google sıralamalarını korumak için 25'ten fazla kalıcı 301 yönlendirme kuralıyla eksiksiz bir WordPress göçü gerçekleştirildi. Kapsamlı Yerel SEO uygulandı: Schema.org yapılandırılmış verileri (Restaurant, Menu, ImageGallery, BreadcrumbList, WebSite), Open Graph etiketleri, Twitter Cards, dinamik site haritası ve kanonik URL'ler.",
    architectureDecisions: [
      {
        decision: "Rota Bazlı Katı CSP ve Admin Giriş Hız Sınırlandırıcısı",
        tradeOff: "Google Ads/GTM etiketlerini bozan genel bir CSP yerine yalnızca /admin/:path* rotalarına özel sıkı CSP ve /api/admin/login-rate-limit uç noktası uygulandı.",
        impact: "Menü ve fiyat yönetim panelini XSS ve kaba kuvvet saldırılarına karşı korurken reklam dönüşüm takibini %100 aktif tutar.",
      },
      {
        decision: "Komisyonsuz WhatsApp Sipariş Akışı + Canlı Fiyat ve Döviz API'leri",
        tradeOff: "%25–35 komisyon alan aracı teslimat entegrasyonları yerine /api/prices, /api/rates ve çok dilli WhatsApp sipariş formatlama altyapısı kuruldu.",
        impact: "Tüm menü 11 dil ve 6 para biriminde güncel kalırken siparişler doğrudan işletmenin WhatsApp hattına ulaşır.",
      },
      {
        decision: "Kalıcı 301 WordPress Yönlendirmeleri ve Değişmez (Immutable) Varlık Önbellekleme",
        tradeOff: "next.config içinde eski WordPress yolları (/wp-admin, /wp-content, /xmlrpc.php) için 301 yönlendirmeleri ve font/görsel varlıkları için uzun süreli immutable önbellekleme yapılandırıldı.",
        impact: "Geçiş sırasında mevcut Google sıralamaları korundu ve 404 tarama kayıpları ortadan kaldırıldı.",
      },
    ],
    technologies: ["Next.js 16 (App Router)", "React 19", "Tailwind CSS v4", "Supabase (Auth + PostgreSQL)", "Sharp (Görsel Optimizasyonu)", "Schema.org (Restaurant, Menu, ImageGallery)", "WhatsApp Business API", "Gerçek Zamanlı Döviz API", "Vercel Analytics"],
    results: [
      { metric: "~100 Günlük Ziyaretçi", description: "Turistler, yerel müşteriler ve müdavimler dahil her gün gerçek kullanıcılara hizmet veren canlı üretim sitesi" },
      { metric: "11 Canlı Dil", description: "Bölgedeki en kapsamlı dil desteği ile uluslararası turistlere eksiksiz erişim" },
      { metric: "6 Canlı Para Birimi", description: "Turistlerin fiyatları kendi para birimlerinde görmesini sağlayan anlık döviz çevirisi" },
      { metric: "WordPress → Next.js Göçü", description: "25'ten fazla kalıcı 301 yönlendirme kuralı ile Google sıralamalarında sıfır kayıp" },
      { metric: "Kapsamlı Yerel SEO", description: "Schema.org yapılandırılmış verileri, hreflang, OG etiketleri ve dizine eklenen dinamik site haritası" },
      { metric: "WhatsApp Sipariş Akışı", description: "11 dilde otomatik oluşturulan sipariş şablonlarıyla anında WhatsApp üzerinden sipariş tamamlama" },
      { metric: "Yönetici Paneli (Kodsuz)", description: "Restoran sahibi, fiyatları ve menü öğelerini bir geliştiriciye ihtiyaç duymadan anında güncelleyebilir" },
    ],
    clientProof: "Bu, bir demo veya yan proje değil; gerçek bir ticari web sitesidir. İstanbul'un en turistik semtlerinden birinde 28 yıldır faaliyet gösteren gerçek bir restoran için her gün kesintisiz çalışmaktadır. kardeslercihangir.com adresinden ziyaret edebilirsiniz. Geliştirici referans sayfası kardeslercihangir.com/tasarim-gelistirme adresinde resmi olarak belgelenmiştir.",
    cta: "Bir restoran web sitesine, dijital menüye veya çok dilli bir işletme platformuna ihtiyacınız varsa, Hamed sizin için de geliştirebilir.",
    liveUrl: "https://www.kardeslercihangir.com",
    statusBadge: "Yayında",
    images: [
      { src: "/case-studies/kardesler/hero.png", alt: "Kardeşler Cihangir Masaüstü Ana Sayfa", caption: "Anlık döviz seçici ve 11 dil desteğine sahip modern ana sayfa" },
      { src: "/case-studies/kardesler/menu.png", alt: "Kardeşler Cihangir Dijital Menü ve Sipariş", caption: "6 para biriminde canlı fiyatlar ve WhatsApp siparişi içeren dijital menü" },
      { src: "/case-studies/kardesler/mobile.png", alt: "Kardeşler Cihangir Mobil Deneyimi", caption: "Turistlerin QR kod taramasıyla anında erişebildiği optimize edilmiş mobil arayüz" },
    ],
  },
  {
    slug: "nodesecure-open-source",
    title: "NodeSecure Açık Kaynak Güvenlik Katkıları",
    metaTitle: "NodeSecure Açık Kaynak Katkıları | Hamed Mohamed",
    metaDescription:
      "Hamed Mohamed'in Node.js için bir güvenlik tarama ekosistemi olan NodeSecure projesine yaptığı ve AST analizi ile SSRF tespitini geliştiren katkıları.",
    category: "Güvenlik Araştırması · Açık Kaynak",
    year: "2026",
    tags: ["TypeScript", "AST Analizi", "SSRF Tespiti", "Node.js", "Güvenlik", "Açık Kaynak"],
    heroStat: { value: "16", label: "Kabul Edilen Pull Request" },
    problem:
      "NodeSecure, dünyadaki geliştiriciler tarafından JavaScript ve Node.js kodlarını güvenlik açıkları açısından analiz etmek için kullanılan bir güvenlik tarama ekosistemidir. Araçların birkaç alanda iyileştirmeye ihtiyacı vardı: güvenli olmayan kod desenlerinin (güvensiz rastgele sayı üretimi gibi) daha iyi tespiti, daha akıllı SSRF (Sunucu Tarafı İstek Sahtekarlığı) tespiti, tarama hassasiyetini ayarlama yeteneği ve analiz hızını zaman içinde takip etmek için performans kıyaslaması.",
    solution:
      "Hamed, NodeSecure depolarında (js-x-ray, scanner ve cli) her biri belirli bir iyileştirmeyi hedefleyen 16 pull request'te katkıda bulundu: güvenli olmayan kod desenlerini tespit eden yeni güvenlik probları oluşturmak, SSRF risklerini yakalamak için URL analizini iyileştirmek, geliştiricilerin katı ve esnek analiz arasında seçim yapabilmesi için yapılandırılabilir hassasiyet seviyeleri eklemek ve analiz performansını zaman içinde ölçmek için bir kıyaslama sistemi kurmak.",
    technologies: [
      "TypeScript (tüm katkılarda)",
      "AST (Soyut Sözdizimi Ağacı) analizi",
      "NodeSecure js-x-ray (kod analiz motoru)",
      "NodeSecure scanner (tam proje tarayıcısı)",
      "NodeSecure cli (komut satırı arayüzü)",
      "mitata (benchmarking kütüphanesi)",
      "Node.js çalışma zamanı güvenlik kalıpları",
    ],
    results: [
      {
        metric: "PR #516. Güvensiz Rastgele Sayı Probu",
        description: "Geliştiricilerin yaygın bir kriptografi hatasından kaçınmasına yardımcı olmak için güvenlik açısından hassas bağlamlarda Math.random() kullanımını işaretleyen bir prob geliştirdi.",
      },
      {
        metric: "PR #452, SSRF Tespiti",
        description: "Node.js kodundaki localhost referanslarını ve SSRF riski taşıyan URL desenlerini daha iyi tespit etmek için shady-url denetleyicisini iyileştirdi.",
      },
      {
        metric: "PR #456. Hassasiyet (Sensitivity) Seçeneği",
        description: "Mevcut herhangi bir davranışı bozmadan AstAnalyser, ProbeRunner ve SourceFile genelinde muhafazakar/agresif (conservative/aggressive) hassasiyet modları ekledi.",
      },
      {
        metric: "PR #467. isSerializeEnv Adlandırılmış İşleyici",
        description: "Probların birden fazla doğrulama senaryosunu temiz bir şekilde ele alabilmesi için isSerializeEnv'ye Adlandırılmış Ana İşleyiciler (Named Main Handlers) modelini ekledi.",
      },
      {
        metric: "PR #468, E-posta Dizisi (Literal) Tespiti",
        description: "CollectableSet API'sini kullanarak 5 kapsamlı test durumuyla e-posta dizisi (email literal) toplama özelliğini uyguladı.",
      },
      {
        metric: "PR #496. Kıyaslama (Benchmarking) Altyapısı",
        description: "NodeSecure sürümleri arasında AST analiz performansını izlemek için mitata kütüphanesini kullanarak eksiksiz bir kıyaslama (benchmarking) kurulumu geliştirdi.",
      },
    ],
    pullRequests: [
      {
        repo: "js-x-ray",
        repoUrl: "https://github.com/NodeSecure/js-x-ray",
        items: [
          { number: 452, title: "feat: implement shady-url detection for local IPs and localhost (#449)", url: "https://github.com/NodeSecure/js-x-ray/pull/452", mergedLabel: "Ocak 2026" },
          { number: 456, title: "feat: introduce sensitivity option and adapt isUnsafeCommand probe (#367)", url: "https://github.com/NodeSecure/js-x-ray/pull/456", mergedLabel: "Ocak 2026" },
          { number: 462, title: "feat: support multiple named main handlers in probes (#460)", url: "https://github.com/NodeSecure/js-x-ray/pull/462", mergedLabel: "Ocak 2026" },
          { number: 467, title: "feat(isSerializeEnv): add named handler for direct process.env detection", url: "https://github.com/NodeSecure/js-x-ray/pull/467", mergedLabel: "Ocak 2026" },
          { number: 468, title: "feat(isLiteral): collect email literals using CollectableSet", url: "https://github.com/NodeSecure/js-x-ray/pull/468", mergedLabel: "Ocak 2026" },
          { number: 496, title: "feat: implement benchmarks using mitata", url: "https://github.com/NodeSecure/js-x-ray/pull/496", mergedLabel: "Ocak 2026" },
          { number: 517, title: "feat(i18n): add support for Arabic and Turkish languages", url: "https://github.com/NodeSecure/js-x-ray/pull/517", mergedLabel: "Şubat 2026" },
          { number: 516, title: "feat: add insecure-random probe", url: "https://github.com/NodeSecure/js-x-ray/pull/516", mergedLabel: "Şubat 2026" },
          { number: 512, title: "feat(probes): add prototype pollution detection for __proto__ usage", url: "https://github.com/NodeSecure/js-x-ray/pull/512", mergedLabel: "Şubat 2026" },
        ],
      },
      {
        repo: "scanner",
        repoUrl: "https://github.com/NodeSecure/scanner",
        items: [
          { number: 618, title: "feat: add stats tracking for pacote.extract", url: "https://github.com/NodeSecure/scanner/pull/618", mergedLabel: "Ocak 2026" },
          { number: 622, title: "feat(i18n): add force option to setLocalLang", url: "https://github.com/NodeSecure/scanner/pull/622", mergedLabel: "Ocak 2026" },
          { number: 627, title: "feat(i18n): add support for Arabic and Turkish languages", url: "https://github.com/NodeSecure/scanner/pull/627", mergedLabel: "Şubat 2026" },
          { number: 624, title: "fix(scanner): support string format for 'repository' field in comparePayloads", url: "https://github.com/NodeSecure/scanner/pull/624", mergedLabel: "Şubat 2026" },
          { number: 631, title: "fix(i18n): ensure CLI section loads properly by adding active class", url: "https://github.com/NodeSecure/scanner/pull/631", mergedLabel: "Şubat 2026" },
        ],
      },
      {
        repo: "cli",
        repoUrl: "https://github.com/NodeSecure/cli",
        items: [
          { number: 659, title: "feat(i18n): add Arabic and Turkish languages", url: "https://github.com/NodeSecure/cli/pull/659", mergedLabel: "Şubat 2026" },
          { number: 767, title: "fix(cli): add early Node.js version check wrapper", url: "https://github.com/NodeSecure/cli/pull/767", mergedLabel: "Haziran 2026" },
        ],
      },
    ],
    clientProof:
      "Bu katkılar NodeSecure organizasyonu altında GitHub'da herkese açık ve doğrulanabilirdir. Hamed'in gerçek güvenlik araçları üzerinde çalışma, karmaşık AST analiz kodunu anlama ve küresel olarak geliştiriciler tarafından kullanılan bir açık kaynak (open-source) projesine temiz, test edilmiş iyileştirmeler ekleme yeteneğini göstermektedir.",
    cta: "Uygulamanız için güvenlik uzmanlığına (kod incelemesi, güvenlik açığı taraması veya güvenlik mimarisi) ihtiyacınız varsa, Hamed yardımcı olabilir.",
    liveUrl: "https://github.com/NodeSecure",
  },
  {
    slug: "dragonsploit",
    title: "DragonSploit: Yapay Zeka Destekli Güvenlik Tarayıcısı",
    metaTitle: "DragonSploit Yapay Zeka Zafiyet Tarayıcısı | Hamed Mohamed",
    metaDescription:
      "Hamed Mohamed'in, niyet tabanlı yönlendirme ve teknoloji tespiti ile 6 saldırı vektörünü kapsayan DragonSploit platformunu nasıl geliştirdiği.",
    category: "Yapay Zeka (AI) · Güvenlik · Backend Mühendisliği",
    year: "2025",
    tags: ["Node.js", "AI Orkestrasyonu", "Güvenlik Açığı Taraması", "Yığın (Stack) Tespiti", "Güvenlik"],
    heroStat: { value: "6", label: "Kapsanan Saldırı Vektörü" },
    problem:
      "Geleneksel güvenlik açığı tarayıcıları, hangi teknolojiyi çalıştırdığına bakılmaksızın her hedefte aynı kontrolleri çalıştırır. Bu iki sorun yaratır: Alakasız kontrolleri çalıştırarak kaybedilen zaman ve geliştiricilerin görmezden gelmeyi öğrendiği çok fazla yanlış pozitif sonuç. Buradaki zorluk, taradığı sistemin ne tür bir sistem olduğunu anlayan ve yalnızca ilgili güvenlik testlerini çalıştıran daha akıllı bir tarayıcı oluşturmaktı.",
    solution:
      "Hamed, DragonSploit'i niyet tabanlı (intent-based) bir orkestrasyon motoruyla oluşturdu. Motor, sabit bir kontrol listesi çalıştırmak yerine, hedefi analiz ederek hangi teknoloji yığınını (WordPress, Nginx, Node.js vb.) kullandığını tespit eder ve ardından çalıştırılacak en alakalı güvenlik açıklarını dinamik olarak seçer. Bir Yapay Zeka (AI) katmanı, tarama niyetini yorumlamaya ve doğru stratejiye yönlendirmeye yardımcı olur. Deterministik (belirleyici) bir doğrulama katmanı, yapay zekâ halüsinasyonlarının yanlış sonuç üretmesini önlemek için AI çıktılarını doğrular.",
    technologies: [
      "Node.js (orkestrasyon motoru)",
      "Yapay Zeka / LLM entegrasyonu (niyet tabanlı yönlendirme)",
      "Teknoloji yığını (stack) tespiti modülü (WordPress, Nginx, Node.js vb.)",
      "Deterministik doğrulama katmanı",
      "Modüler prob mimarisi",
    ],
    results: [
      {
        metric: "6 saldırı vektörü",
        description: "Her hedef için yalnızca ilgili kontrolleri çalıştırarak, tarayıcı statik kuyruk tabanlı yaklaşımlardan daha hızlı tamamlanır.",
      },
      {
        metric: "Teknoloji yığını tespiti",
        description: "Bağlama duyarlı teknoloji tespiti, tarayıcının hedefin gerçek teknolojisiyle alakalı olmayan sorunları işaretlemediği anlamına gelir.",
      },
      {
        metric: "Niyet tabanlı orkestrasyon",
        description: "Motor, tarama niyetini yorumlar ve stratejileri dinamik olarak seçer, manuel yapılandırma gerekmez.",
      },
      {
        metric: "AI halüsinasyon koruması",
        description: "Deterministik bir doğrulama katmanı, yapay zeka tarafından oluşturulan bulguları raporlanmadan önce onaylayarak doğruluğu garanti eder.",
      },
    ],
    clientProof:
      "DragonSploit, Hamed'in yapay zekâyı pratik güvenlik mühendisliğiyle birleştirip geleneksel yaklaşımlardan daha doğru ve günlük işte daha kullanışlı sistemler kurabildiğini gösterir.",
    cta: "Uygulamanızın güvenlik incelemesine ihtiyacınız varsa veya özel bir güvenlik aracı hakkında görüşmek isterseniz, Hamed'le iletişime geçin.",
  },
  {
    slug: "genc-group-corporate-platform",
    title: "Genç Group: Kurumsal İnşaat ve Otomotiv Platformu",
    metaTitle: "Genç Group Kurumsal Platformu Vaka Analizi | Hamed Mohamed",
    metaDescription:
      "Hamed Mohamed'in İstanbul merkezli Genç Group (Genç Group İnşaat & AutoClub Merter) için etkileşimli 3D/AI mimari laboratuvarlı kurumsal platform geliştirmesi.",
    category: "Kurumsal Web Platformu · İnşaat & Otomotiv · 3D / Next.js",
    year: "2026",
    tags: [
      "Next.js 16",
      "React 19",
      "Three.js / 3D",
      "Framer Motion",
      "TR / EN / AR (RTL)",
      "Kurumsal SEO",
      "İnşaat & Otomotiv",
    ],
    heroStat: { value: "2 Sektör", label: "Kurumsal Grup Platformu · 3 Dil" },
    problem:
      "İstanbul'da iki ana sektörde faaliyet gösteren Genç Group. Zeytinburnu merkezli Genç Group İnşaat (mimari yapı ve kentsel dönüşüm) ile Merter/Güngören merkezli AutoClub Merter (kaporta, boya, PDR ve PPF koruma), iki farklı uzmanlık alanını tek bir lüks ve güven veren kurumsal çatı altında sunmak, mimari dönüşüm aşamaları ile otomotiv hassasiyetini etkileşimli biçimde sergilemek ve Türkçe, İngilizce ve Arapça (RTL) müşteri adaylarına ulaşmak istiyordu.",
    solution:
      "Next.js 16, React 19, Tailwind CSS v4 ve Three.js + Draco 3D teknolojileriyle kurumsal bir holding platformu geliştirildi. İnşaat (/construction; aşamalı dönüşüm ve öncesi/sonrası karşılaştırmaları) ve Otomotiv (/automotive; 4 aşamalı etkileşimli araç anatomisi) için özel deneyimler kuruldu. Karar vericilerin kütle, malzeme ve aydınlatmayı canlı değiştirebildiği 3D/AI Mimari Stüdyo (/case-study), React Hook Form + Zod doğrulamalı iletişim formları ve Kurumsal Schema.org SEO eklendi.",
    architectureDecisions: [
      {
        decision: "Birleşik Çift Markalı Next.js 16 App Router Mimarisi",
        tradeOff: "İki ayrı site yönetmek yerine İnşaat (/construction) ve Otomotiv (/automotive) bölümleri ile hizmet ve vaka sayfaları tek tip güvenli kod tabanında birleştirildi.",
        impact: "Ortak alan adı SEO otoritesi, tek yayın hattı ve iki sektörde tutarlı kurumsal deneyim sağlandı.",
      },
      {
        decision: "Tip Güvenli İçerik Modülleri + React Hook Form & Zod Doğrulama",
        tradeOff: "Ağır bir veritabanı/CMS katmanı yerine çok dilli kurumsal içerikler TypeScript modüllerinde (siteData.ts, caseStudyData.ts) ve Zod doğrulamasıyla kurgulandı.",
        impact: "Sıfır veritabanı gecikmesi, anında statik üretim ve tüm rotalarda derleme zamanı tip güvenliği elde edildi.",
      },
      {
        decision: "Sunucu Taraflı SEO ile İzole Edilmiş 3D ve Animasyon Sınırları",
        tradeOff: "Three.js ve Framer Motion bileşenleri yalnızca istemci bölümlerinde izole edilirken düzenler, metadata (seo.ts), sitemap.ts ve robots.ts sunucu tarafında tutuldu.",
        impact: "Arama motoru taranabilirliğinden ödün vermeden etkileşimli 3D mimari sunum deneyimi sağlandı.",
      },
    ],
    technologies: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Three.js & Draco 3D Geometri Sıkıştırma",
      "Framer Motion",
      "Tailwind CSS v4",
      "React Hook Form + Zod",
      "Schema.org Kurumsal Yerel SEO",
    ],
    results: [
      {
        metric: "2 Sektörlü Bütünleşik Kurumsal Platform",
        description:
          "Genç Group İnşaat ve AutoClub Merter hizmetleri gencgroupinsaat.com.tr altında tek kurumsal yapıda birleştirildi.",
      },
      {
        metric: "Etkileşimli 3D / AI Mimari Laboratuvarı",
        description:
          "Kütle kurgusu, cephe malzemeleri (traverten, brüt beton, cam) ve gün batımı/mavi saat ışığını gerçek zamanlı değiştiren /case-study stüdyosu.",
      },
      {
        metric: "4 Aşamalı Otomotiv Mühendislik Anatomisi",
        description:
          "AutoClub Merter için ±0.05 mm lazer hizalama toleranslı kaporta, boya ve PPF teknik vitrini.",
      },
      {
        metric: "3 Dilli Kurumsal UX (TR / EN / AR RTL)",
        description:
          "Tüm proje ve kurumsal iletişim akışlarında Türkçe, İngilizce ve tam sağdan sola Arapça desteği.",
      },
    ],
    clientProof:
      "İstanbul'da (Zeytinburnu ve Platform Merter Suites) Genç Group için yayına alınan gerçek bir kurumsal şirket web sitesidir. gencgroupinsaat.com.tr adresinde yayındadır ve etkileşimli 3D stüdyosu gencgroupinsaat.com.tr/case-study sayfasında belgelenmiştir.",
    cta: "Bunun gibi bir inşaat şirketi sitesi veya etkileşimli 3D platform mu gerekiyor? İnşaat ve 3D hizmet sayfalarına bakın ve Hamed ile iletişime geçin.",
    liveUrl: "https://www.gencgroupinsaat.com.tr",
    statusBadge: "Yayında",
    images: [
      {
        src: "/case-studies/genc-group/hero.png",
        alt: "Genç Group Kurumsal Platformu Ana Sayfası",
        caption: "İstanbul'da Genç Group İnşaat ve AutoClub Merter'i birleştiren kurumsal vitrin",
      },
      {
        src: "/case-studies/genc-group/case-study.png",
        alt: "Genç Group Etkileşimli 3D ve Mimari Stüdyo",
        caption: "Kütle, malzeme ve ışık senaryolarını canlı test eden 3D çalışma alanı",
      },
      {
        src: "/case-studies/genc-group/mobile.png",
        alt: "Genç Group Mobil Kurumsal Deneyim",
        caption: "Yöneticiler ve kurumsal müşteriler için optimize edilmiş mobil arayüz",
      },
    ],
  },
  {
    slug: "cihangir-ev-yemekleri-platform",
    title: "Cihangir Ev Yemekleri & Pide: 10 Dilli Restoran ve Yönetim Platformu",
    metaTitle: "Cihangir Ev Yemekleri Vaka Analizi | Hamed Mohamed",
    metaDescription:
      "Hamed Mohamed tarafından Next.js 16, PostgreSQL + Prisma 7, Argon2 güvenli admin paneli, 10 dil (RTL) ve 6 canlı kur ile geliştirilen cihangirevyemekler.com.tr.",
    category: "Full-Stack · Next.js 16 · Restoran Platformu ve Yönetim Paneli",
    year: "2026",
    tags: [
      "Next.js 16",
      "React 19",
      "PostgreSQL",
      "Prisma ORM",
      "Argon2 Güvenlik",
      "10 Dil (RTL)",
      "6 Canlı Döviz",
      "960 SSG Sayfa",
    ],
    heroStat: { value: "960", label: "Önceden Derlenmiş Statik Sayfa (10 Dil)" },
    problem:
      "Beyoğlu Cihangir'in hem yerel müdavimlere hem de uluslararası turistlere hizmet veren geleneksel ev yemekleri ve taş fırın pide restoranı, her gün değişen 85 tencere yemeği ve pide çeşidini 10 dilde (Arapça ve Farsça RTL dahil) ve 6 canlı para biriminde hızlıca sunmak, ayrıca günlük menüyü geliştirici olmadan PostgreSQL üzerinden yönetmek istiyordu.",
    solution:
      "Next.js 16 (App Router + Turbopack) ve PostgreSQL + Prisma 7 ile 10 dil için 960 statik (SSG) sayfa üreten tam kapsamlı bir platform inşa edildi. Ürünler, Kategoriler, DailyMenu, Offers, PriceHistory ve AuditLog dahil 12 ilişkisel modelden oluşan kendi kendini onaran veritabanı tasarlandı. Argon2 şifrelemeli güvenli yönetim paneli, 0 ms FOUC sunan katmanlı WebP Smart Splash ve canlı döviz dönüştürücü kuruldu.",
    technologies: [
      "Next.js 16 (App Router & Turbopack SSG)",
      "React 19 & TypeScript",
      "PostgreSQL + Prisma 7 ORM (12 Model)",
      "Argon2 Kimlik Doğrulama ve Denetim Kayıtları",
      "10 Dilli Dinamik Yönlendirme + RTL",
      "6 Para Birimi için Canlı Döviz API",
      "Schema.org Restaurant & Menu Rich Snippets",
      "Vercel Analytics",
    ],
    results: [
      {
        metric: "10 Dilde 960 Statik (SSG) Sayfa",
        description:
          "TR, EN, AR, RU, FA, FR, DE, IT, ES ve ZH dillerinde her yemek ve kategori için önceden derlenmiş sayfalar.",
      },
      {
        metric: "PostgreSQL + Prisma 7 İlişkisel Mimari",
        description:
          "Günlük değişen tencere menüsü, kampanyalar, fiyat geçmişi ve denetim kayıtlarını tutan 12 tabloluk veri katmanı.",
      },
      {
        metric: "Argon2 Korumalı İşletme Yönetim Paneli",
        description:
          "Restoran yönetiminin günlük menü ve stok durumunu tek tıkla güncellemesini sağlar.",
      },
      {
        metric: "85 Yemeklik Katalog · 6 Canlı Para Birimi",
        description:
          "TRY, USD, EUR, GBP, RUB ve SAR arasında anlık kur dönüşümü ve sıfır ekran parlamalı açılış animasyonu.",
      },
    ],
    clientProof:
      "Beyoğlu, İstanbul'da cihangirevyemekler.com.tr adresinde aktif olarak çalışan canlı bir ticari platformdur. Resmi geliştirici vaka analizi cihangirevyemekler.com.tr/tr/tasarim-gelistirme sayfasında yer almaktadır.",
    cta: "Gerçek PostgreSQL yönetim paneline sahip 10 dilli ve ultra hızlı bir restoran platformu mu istiyorsunuz? Hamed ile iletişime geçin.",
    liveUrl: "https://www.cihangirevyemekler.com.tr",
    statusBadge: "Yayında",
    images: [
      {
        src: "/case-studies/cihangir-ev-yemekleri/hero.png",
        alt: "Cihangir Ev Yemekleri & Pide Masaüstü Ana Sayfa",
        caption: "Beyoğlu sakinleri ve uluslararası ziyaretçiler için 10 dilli vitrin",
      },
      {
        src: "/case-studies/cihangir-ev-yemekleri/menu.png",
        alt: "Cihangir Ev Yemekleri Menü ve Canlı Döviz Dönüşümü",
        caption: "6 para biriminde canlı fiyatlarla 85 ev yemeği ve taş fırın pide çeşidi",
      },
      {
        src: "/case-studies/cihangir-ev-yemekleri/mobile.png",
        alt: "Cihangir Ev Yemekleri Mobil QR Menü Deneyimi",
        caption: "Masa QR taramaları için sıfır gecikmeli mobil arayüz",
      },
    ],
  },
  {
    slug: "lucky-sushi-multi-branch-platform",
    title: "Lucky Sushi & Chinese: 3 Şubeli Asya Mutfağı Platformu",
    metaTitle: "Lucky Sushi & Chinese Vaka Analizi | Hamed Mohamed",
    metaDescription:
      "Hamed Mohamed'in İstanbul'da 3 şube için Next.js 16, next-intl ve Supabase ile 5 dilde geliştirdiği luckysushichinese.com.tr sipariş platformu.",
    category: "Full-Stack · Next.js · Çok Şubeli Restoran Platformu",
    year: "2026",
    tags: [
      "Next.js 16",
      "React 19",
      "next-intl",
      "Supabase",
      "5 Dil (RTL + Çince)",
      "3 Şube Yönlendirme",
      "WhatsApp Sipariş",
      "JSON-LD SEO",
    ],
    heroStat: { value: "3 Şube", label: "İstanbul Gece Operasyonu · 5 Dil" },
    problem:
      "Lucky Sushi & Chinese, İstanbul Avrupa Yakası'nda üç farklı mutfak işletiyor: Alibeyköy Merkez (04:00'e kadar salon + paket), Zeytinburnu (03:00'e kadar gel-al + paket) ve Reşitpaşa/Sarıyer (03:00'e kadar sadece paket servis). Tek şubeli klasik bir menü çalışma saatleri ve teslimat bölgelerinde karışıklık yaratıyor; ayrıca müşteriler Türkçe, İngilizce, Arapça, Rusça ve Çince dillerinde akıcı sipariş vermek istiyordu.",
    solution:
      "Next.js App Router, React 19, next-intl ve Supabase kullanılarak şubeye duyarlı çok dilli bir platform geliştirildi. Tek kaynaklı şube ve teslimat bölgesi yapısıyla müşteriler bulundukları ilçeye uygun mutfağın çalışma saatlerini ve WhatsApp sipariş hattını anında görür. 5 dilde (TR, EN, AR RTL, RU, ZH) eksiksiz Yerel SEO, dinamik site haritası ve Restaurant JSON-LD uygulandı.",
    technologies: [
      "Next.js 16 App Router (SSG)",
      "React 19",
      "next-intl (5 Dilli Yerelleştirme + RTL)",
      "Supabase",
      "Şube Bazlı Teslimat Bölgesi & Sepet",
      "Şubeye Doğrudan WhatsApp Siparişi",
      "JSON-LD Restaurant & Breadcrumb SEO",
      "Vercel Analytics",
    ],
    results: [
      {
        metric: "3 Şubeli İstanbul Mutfak Yönlendirmesi",
        description:
          "Alibeyköy (04:00), Zeytinburnu ve Reşitpaşa/Sarıyer şubelerini kendi teslimat bölgeleri ve WhatsApp hatlarıyla senkronize eder.",
      },
      {
        metric: "5 Yerel Dil (TR / EN / AR / RU / 中文)",
        description:
          "Arapça tam RTL arayüzü, Kiril ve Çince karakter uyumuyla doğal çok dilli deneyim.",
      },
      {
        metric: "Komisyonsuz Doğrudan WhatsApp Siparişi",
        description:
          "Mobil sepet, seçilen şubenin mutfağına aracı platform komisyonu olmadan doğrudan düzenli sipariş iletir.",
      },
      {
        metric: "Her Ürün İçin Teknik SEO & Hreflang",
        description:
          "Tüm menü ürünleri için dinamik URL'ler ve 5 dil arasında karşılıklı hreflang etiketleri.",
      },
    ],
    clientProof:
      "İstanbul genelinde luckysushichinese.com.tr adresinden gerçek siparişlere hizmet veren canlı çok şubeli platformdur. Geliştirici vaka çalışması ve mobil akış simülatörü luckysushichinese.com.tr/en/tasarim-gelistirme adresinde yayındadır.",
    cta: "Birden fazla şubesi olan bir restoran veya bulut mutfak mı yönetiyorsunuz? Komisyonsuz platformunuzu birlikte kuralım.",
    liveUrl: "https://www.luckysushichinese.com.tr",
    statusBadge: "Yayında",
    images: [
      {
        src: "/case-studies/lucky-sushi/hero.png",
        alt: "Lucky Sushi & Chinese Masaüstü Ana Sayfa",
        caption: "İstanbul'da Alibeyköy, Zeytinburnu ve Sarıyer'e hizmet veren 5 dilli platform",
      },
      {
        src: "/case-studies/lucky-sushi/menu.png",
        alt: "Lucky Sushi Menü ve Şube Seçici",
        caption: "Şube bazlı WhatsApp sipariş akışıyla geniş suşi, wok ve ramen kataloğu",
      },
      {
        src: "/case-studies/lucky-sushi/mobile.png",
        alt: "Lucky Sushi & Chinese Mobil Deneyim",
        caption: "Gece siparişlerinde yüksek dönüşüm için tasarlanan mobil-öncelikli arayüz",
      },
    ],
  },
  {
    slug: "healix-medical-platform",
    title: "Healix Medical: 5 Dilli Uluslararası Hasta Koordinasyon Platformu",
    metaTitle: "Healix Medical Vaka Analizi | 5 Dilli Sağlık Platformu | Hamed Mohamed",
    metaDescription:
      "İstanbul'da 5 dilde (Arapça RTL) hasta koordinasyon platformu: Search Console'a kayıtlı eksiksiz site haritası ve 33 anlaşmalı sağlık tesisi rehberi.",
    category: "Kurumsal & Sağlık Platformları · Next.js 16 · Çok Dilli SEO & GEO",
    year: "2026",
    tags: [
      "Next.js 16.4 (SSG)",
      "React 19 RSC",
      "TypeScript 5",
      "Tailwind CSS v4 (Logical RTL)",
      "5 Dil (AR / EN / FR / RU / TR)",
      "Derleme Zamanı i18n Kapısı",
      "Teknik SEO + GEO (llms.txt)",
      "Gizlilik Öncelikli İletişim API",
    ],
    heroStat: {
      value: "Search Console'a kayıtlı eksiksiz site haritası",
      label: "5 dil (doğal Arapça RTL), 12 tıbbi branş, 11 rehber ve 33 anlaşmalı sağlık tesisi",
    },
    problem:
      "İstanbul merkezli uluslararası hasta koordinasyon şirketi Healix Medical'in resmi bir web sitesi yoktu ve yurt dışından araştırma yapan hastalar aracı pazar yerlerine yöneliyordu. Şirketin 5 dilde (Arapça RTL, İngilizce, Fransızca, Rusça ve Türkçe) 12 koordinasyon branşını, 11 rehberi ve her birine özel sayfası olan 33 anlaşmalı sağlık tesisini sunan; tıbbi vaat içermeyen ve hasta dosyası depolamayan güvenilir bir platforma ihtiyacı vardı.",
    solution:
      "Platformu Next.js 16.4 App Router, React 19 Server Components ve Tailwind CSS v4 mantıksal özellikleri ile sıfırdan tasarlayıp geliştirdim. Derleme öncesinde 5 dilin her birindeki içerik anahtarlarının %100 eşleşmesini doğrulayan sıfır bağımlılıklı bir i18n kontrol betiği (validate-i18n.mjs) kurdum. Karşılıklı hreflang etiketlerine sahip eksiksiz görsel site haritası, www kanonik hizalaması, yapay zeka botlarına 200 OK SSR yanıtı veren Edge Proxy, llms.txt dosyaları ve bot korumalı gizlilik-öncelikli iletişim API'si uyguladım.",
    technologies: [
      "Next.js 16.4 (App Router & Statik Sayfa Üretimi)",
      "React 19 Server Components",
      "TypeScript 5",
      "Tailwind CSS v4 Logical Properties (0.00 CLS Doğal Arapça RTL)",
      "Derleme Zamanı i18n Doğrulayıcı (validate-i18n.mjs · %100 anahtar eşleşmesi, 5 dil)",
      "Görsel XML Site Haritası & Karşılıklı Hreflang",
      "AI Bot Edge Proxy + /llms.txt & /llms-full.txt (GEO)",
      "Gizlilik Öncelikli Webhook / Resend API + Anti-Bot Koruması",
    ],
    results: [
      {
        metric: "Site Haritası Search Console ve Bing Webmaster Tools'a Kayıtlı",
        description:
          "Site haritasının tamamı Google Search Console ve Bing Webmaster Tools'a kaydedildi ve 5 dilin tamamını kapsıyor.",
      },
      {
        metric: "5 Dilde Eksiksiz Canlı Site Haritası",
        description:
          "Canlı site haritası Arapça (tam RTL), İngilizce, Fransızca, Rusça ve Türkçe dillerinde tüm sayfaları listeler: 12 branş, 11 rehber ve 33 anlaşmalı sağlık tesisinin her birine özel sayfa.",
      },
      {
        metric: "33 Anlaşmalı Sağlık Tesisi Rehberi",
        description:
          "Türkiye genelindeki 33 anlaşmalı sağlık tesisini (Medical Park, Liv Hospital, İstinye ve Aydın Üniversitesi) filtreleyen etkileşimli rehber.",
      },
      {
        metric: "Gizlilik Öncelikli Mimari & Sıfır Veri Riski",
        description:
          "Yalnızca koordinasyon sınırlarını koruyan şeffaf yapı, sıfır tıbbi dosya kaydı, reklamsız takip politikası ve otomatik dil tutarlılığı kontrolü.",
      },
    ],
    clientProof:
      "Platform healixistanbul.com.tr adresinde 5 dilde canlı olarak hizmet vermektedir. Geliştirici referansı ve mimari vaka analizi doğrudan müşteri alan adında healixistanbul.com.tr/en/tasarim-gelistirme ve healixistanbul.com.tr/ar/tasarim-gelistirme adreslerinde yayındadır.",
    cta: "Bunun gibi çok dilli bir medikal turizm web sitesine mi ihtiyacınız var? Medikal turizm web sitesi geliştirme hizmetine bakın ve Hamed ile iletişime geçin.",
    liveUrl: "https://www.healixistanbul.com.tr",
    statusBadge: "Yayında",
    images: [
      {
        src: "/case-studies/healix-medical/hero-en.png",
        alt: "Healix Medical Masaüstü İngilizce (LTR) Ana Sayfa",
        caption: "Masaüstü (1440×900) İngilizce LTR arayüzü; lacivert dünya haritası ve net hasta koordinasyon çerçevesi",
      },
      {
        src: "/case-studies/healix-medical/hero-ar.png",
        alt: "Healix Medical Masaüstü Arapça (Doğal RTL) Ana Sayfa",
        caption: "Masaüstü (1440×900) sıfır kayma (0.00 CLS) ile doğal Arapça RTL mimarisi",
      },
      {
        src: "/case-studies/healix-medical/service-ar.png",
        alt: "Healix Medical Arapça Karaciğer Nakli Koordinasyon Sayfası",
        caption: "Anatomik görsel netliği şeffaf tıbbi sorumluluk sınırlarıyla birleştiren masaüstü hizmet sayfası",
      },
      {
        src: "/case-studies/healix-medical/tablet-facilities.png",
        alt: "Healix Medical Tablet Görünümü: 33 Anlaşmalı Sağlık Kurumu Rehberi",
        caption: "Tablet (820×1080) görünümünde Türkiye'deki 33 anlaşmalı sağlık tesisini filtreleyen etkileşimli rehber",
      },
      {
        src: "/case-studies/healix-medical/mobile-en.jpg",
        alt: "Healix Medical Mobil Görünüm: Etik Komisyon Rehberi (İngilizce)",
        caption: "Mobil (390×844) İngilizce Etik Komisyon hazırlık ve belge rehberi",
      },
      {
        src: "/case-studies/healix-medical/mobile-ar.jpg",
        alt: "Healix Medical Mobil Görünüm: Etik Komisyon Rehberi (Arapça RTL)",
        caption: "Mobil (390×844) aynı yasal rehberin tam tipografik uyumlu Arapça RTL versiyonu",
      },
    ],
  },
  {
    slug: "ulas-balikcilik-platform",
    title: "Ulaş Balıkçılık: İki Şubeli Balık Restoranı Platformu",
    metaTitle: "Ulaş Balıkçılık İki Şubeli Restoran Platformu Vaka Analizi | Hamed Mohamed",
    metaDescription:
      "Hamed Mohamed'in ulasbalikcilik.com için geliştirdiği iki şubeli restoran platformu: 138 çeşit menü, şubeye doğrudan WhatsApp siparişi ve masa rezervasyonu, 10 dil ve Restaurant JSON-LD yerel SEO.",
    category: "Full-Stack · Next.js · İki Şubeli Restoran Platformu",
    year: "2026",
    tags: ["Next.js", "React", "2 Şube Yönlendirme", "138 Çeşit Menü", "10 Dil", "WhatsApp Siparişi", "Masa Rezervasyonu", "JSON-LD Yerel SEO"],
    heroStat: { value: "2 Şube", label: "Cihangir 4.8 · Maslak 1453 4.9 Google puanı" },
    problem:
      "Ulaş Balıkçılık, İstanbul'da ikisi de gece yarısına kadar açık, alkolsüz iki aile balık restoranı işletiyor: köklü şube Beyoğlu Cihangir'de Liva Sk. No: 15/A adresinde, yeni şube Ağaoğlu Maslak 1453'te. İki şube aynı mutfağı paylaşsa da adresi, telefonu, yol tarifi ve Google puanı ayrı; misafir yanlış şubeye sipariş verirse yemek yanlış mutfağa düşer. Menü 138 çeşit ve fotoğraflı fiyatlarıyla telefonda okunabilir olmalıydı. Cihangir turistlerin yoğun olduğu bir semt, bu yüzden site tek dille sınırlı kalamazdı. Bir de siparişin aracı platformlara girmesi demek, her siparişten komisyon kesilmesi ve misafirle ilişkinin platformda kalması demekti. Restoranın ihtiyacı netti: menünün tamamını gösteren, misafiri doğru şubeye yönlendiren, masa ayırtan ve siparişi komisyonsuz doğrudan şubeye ulaştıran tek bir yer.",
    solution:
      "Hamed platformun tamamını Next.js ile yaptı. Şube bilgileri tek merkezî yapılandırma dosyasında toplandı: adres, telefon, koordinat, çalışma saatleri ve Google puanı tek kaynaktan besleniyor, sayfalar arasında çelişki çıkmıyor. 138 çeşit menü kategorileri, fotoğrafları ve fiyatlarıyla yayında; her yemeğin kendi sayfası var. Sipariş akışı şube seçimiyle başlıyor, misafir sepetini kuruyor ve sipariş hazır mesaj olarak seçtiği şubenin WhatsApp hattına gidiyor; masa rezervasyonu da aynı yolla, tarih ve kişi sayısıyla şubeye ulaşıyor. Uygulama indirmek yok, hesap açmak yok. Site 10 dilde çalışıyor, Arapça ve Farsça sağdan sola. Google tarafında her şube kendi Restaurant yapılandırılmış verisiyle, puanı, saati ve koordinatıyla tanımlı; menü Menu ve MenuItem şemasıyla işaretli, sık sorulan sorular FAQ şemasında. Sonuç: misafir telefondan menüyü açıyor, şubesini seçiyor, siparişini ya da rezervasyonunu tek dokunuşla doğru mutfağa gönderiyor.",
    architectureDecisions: [
      {
        decision: "Tek Kaynaklı Şube Yapılandırması",
        tradeOff: "Adres, telefon ve saatlerin her sayfaya ayrı yazılması yerine iki şubenin bütün verisi tek yapılandırma modülünde toplandı; sayfalar, şema ve WhatsApp bağlantıları aynı kaynaktan okuyor.",
        impact: "Bir numara ya da saat değiştiğinde tek yer güncelleniyor; sitede eski numara ya da çelişen saat kalmıyor.",
      },
      {
        decision: "Şubeye Doğrudan WhatsApp Sipariş ve Rezervasyon Akışı",
        tradeOff: "Komisyon alan aracı platform entegrasyonu ve üyelikli sepet yerine şube seçimiyle başlayan, siparişi hazır mesaj olarak doğru şubenin WhatsApp hattına gönderen akış kuruldu.",
        impact: "Restoran komisyon ödemiyor, misafir uygulama indirmeden sipariş veriyor, sipariş yanlış şubeye düşmüyor.",
      },
      {
        decision: "Şube Bazlı Restaurant Şeması ve 10 Dilli Yerel SEO",
        tradeOff: "Tek genel işletme kaydı yerine her şube kendi puanı, saati ve koordinatıyla ayrı Restaurant verisi taşıyor; menü Menu şemasıyla, sayfalar 10 dilde dil rotalarıyla sunuluyor.",
        impact: "Google her şubeyi kendi puanı ve konumuyla gösterebiliyor; turist misafir menüyü kendi dilinde okuyup sipariş verebiliyor.",
      },
    ],
    technologies: [
      "Next.js App Router",
      "React",
      "Tek Kaynaklı Şube Yapılandırması",
      "Fotoğraflı ve Fiyatlı 138 Çeşit Menü",
      "Yemek Bazlı Sayfalar",
      "Şubeye Doğrudan WhatsApp Siparişi",
      "WhatsApp Masa Rezervasyonu",
      "10 Dil (Arapça ve Farsça RTL)",
      "JSON-LD Restaurant, Menu ve FAQ Şeması",
      "Vercel",
    ],
    results: [
      {
        metric: "İki Şube, Tek Menü, Doğru Mutfak",
        description:
          "Cihangir ve Maslak 1453 aynı 138 çeşit menüyü paylaşıyor; sipariş ve rezervasyon, misafirin seçtiği şubenin hattına gidiyor.",
      },
      {
        metric: "Google'da 4.8 ve 4.9",
        description:
          "Cihangir 603 Google yorumuyla 4.8, Maslak 1453 ise 363 yorumla 4.9 puana sahip; 10 Aralık 2026'da doğrulandı ve sitede şube bazlı işleniyor.",
      },
      {
        metric: "Komisyonsuz WhatsApp Siparişi",
        description:
          "Sipariş aracı platformdan geçmeden doğrudan şubeye ulaşıyor; restoranın gelirinden komisyon kesilmiyor, misafir ilişkisi restoranda kalıyor.",
      },
      {
        metric: "Uygulamasız Masa Rezervasyonu",
        description:
          "Misafir tarih ve kişi sayısını seçiyor, rezervasyon hazır mesaj olarak şubenin WhatsApp hattına düşüyor; hesap açmak ve uygulama indirmek yok.",
      },
      {
        metric: "10 Dilde Menü ve Sipariş",
        description:
          "Türkçe, İngilizce, Arapça, Rusça, Farsça, Fransızca, Almanca, İtalyanca, İspanyolca ve Çince; Arapça ve Farsça tam sağdan sola arayüzle.",
      },
      {
        metric: "Her Yemek Kendi Sayfasında",
        description:
          "138 çeşidin her biri fotoğrafı ve fiyatıyla kendi sayfasında; menü Google'da Menu ve MenuItem şemasıyla tanımlı.",
      },
      {
        metric: "Gece Yarısına Kadar Açık, Net Yazılı",
        description:
          "İki şube de gece yarısına kadar açık alkolsüz aile restoranı; saatler ve adresler her şube sayfasında ve yapılandırılmış veride açıkça yazıyor.",
      },
    ],
    clientProof:
      "Bu bir demo değil; Cihangir ve Maslak'taki misafirlere ulasbalikcilik.com üzerinden her gün hizmet veren canlı ticari site. Menünün tamamı, şube sayfaları, WhatsApp siparişi ve masa rezervasyonu yayında; geliştirici sayfası ulasbalikcilik.com/tasarim-gelistirme adresinde belgeli.",
    cta: "Birden fazla şubesi olan bir restoran mı işletiyorsunuz? Komisyonsuz sipariş ve rezervasyon platformunuzu Hamed yapsın.",
    liveUrl: "https://ulasbalikcilik.com",
    statusBadge: "Yayında",
    images: [
      {
        src: "/case-studies/ulas-balikcilik/hero.jpg",
        alt: "Ulaş Balıkçılık'ta servis edilen ızgara balık",
        caption: "Ulaş Balıkçılık'ta taze balık, Cihangir ve Maslak 1453",
      },
      {
        src: "/case-studies/ulas-balikcilik/cihangir.jpg",
        alt: "Ulaş Balıkçılık yenilenen Cihangir şubesi salonu",
        caption: "Yenilenen Cihangir salonu, Liva Sk. No: 15/A, Google'da 4.8 puanlı",
      },
      {
        src: "/case-studies/ulas-balikcilik/menu.jpg",
        alt: "Ulaş Balıkçılık Maslak 1453 şubesi",
        caption: "Google'da 4.9 puanlı Maslak 1453 şubesi",
      },
      {
        src: "/case-studies/ulas-balikcilik/interior.jpg",
        alt: "Ulaş Balıkçılık Cihangir şubesi pencere kenarı masa",
        caption: "Cihangir şubesinde deniz temalı yenilenen iç mekân",
      },
      {
        src: "/case-studies/ulas-balikcilik/storefront-evening.jpg",
        alt: "Ulaş Balıkçılık Cihangir şubesi, Liva Sokağı köşesinde akşam görünümü",
        caption: "Cihangir şubesi akşam görünümü, Liva Sk. No: 15/A",
      },
    ],
  },
];
