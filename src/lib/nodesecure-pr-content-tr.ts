import type { PrLocaleContent } from "./nodesecure-pr-content";

// Türkçe hikâye içerikleri. Bütün olgular belgelenmiş PR çalışmasından
// alınmıştır: PR metni, bağlı issue, inceleme yorumları ve merge edilen diff.

export const trContent: PrLocaleContent = {
  cards: {
    452: {
      title: "Localhost ve özel IP adresleri güvenli URL sayılıyordu",
      outcome: "Yerel adresler artık mevcut shady-link uyarısını Information seviyesinde veriyor.",
    },
    456: {
      title: "Ekosistem taraması ile yerel denetime tek katılık yetmiyordu",
      outcome: "AstAnalyser conservative/aggressive duyarlılık seçeneği kazandı; varsayılan conservative.",
    },
    462: {
      title: "Probe'lar birkaç türlü doğrulayıp tek ana işleyici çalıştırabiliyordu",
      outcome: "Probe'lar artık isimli ana işleyiciler tanımlayabiliyor; seçim düğüm bazında ve güvenli varsayılanla yapılıyor.",
    },
    467: {
      title: "process.env yalnızca JSON.stringify ile birlikteyken yakalanıyordu",
      outcome: "İsimli işleyici, doğrudan process.env erişimini aggressive modda yakalıyor.",
    },
    468: {
      title: "Metin sabitlerindeki e-posta adresleri toplanmıyordu",
      outcome: "isLiteral e-postaları CollectableSet üzerinden topluyor; kayıt yoksa regex maliyeti hiç ödenmiyor.",
    },
    496: {
      title: "AST çözümleyicisinin performans tabanı yoktu",
      outcome: "mitata ile kurulan kıyaslama paketi, proje örneklerini boyuta göre sınıflayıp çözümleme performansını izliyor.",
    },
    517: {
      title: "js-x-ray uyarı metinleri yalnızca İngilizce ve Fransızcaydı",
      outcome: "23 anahtarlık uyarı setinin tamamıyla Arapça ve Türkçe dil dosyaları eklendi.",
    },
    516: {
      title: "Kodda Math.random() kullanımı hiç işaretlenmiyordu",
      outcome: "İsteğe bağlı insecure-random probe'u, Math.random'ı atamalar üzerinden izliyor; varsayılan olarak kapalı.",
    },
    512: {
      title: "__proto__ üzerinden prototip kirletmeye yönelik tespit yoktu",
      outcome: "Yeni varsayılan probe, __proto__ erişimini tam üye yoluyla, örneğin a.b.__proto__ biçiminde raporluyor.",
    },
    618: {
      title: "Tarama içindeki yavaş paket açma işlemi görünmezdi",
      outcome: "pacote.extract artık, her açmayı StatsCollector'a paket spec'iyle kaydeden, enjekte edilen bir PacoteProvider üzerinden çalışıyor.",
    },
    622: {
      title: "i18n dilini ayarlamak dili etkinleştirmiyordu",
      outcome: "setLocalLang, dili tek çağrıda ayarlayıp etkinleştiren force seçeneği kazandı.",
    },
    627: {
      title: "Scanner i18n paketi yalnızca İngilizce ve Fransızca konuşuyordu",
      outcome: "Arapça ve Türkçe tam dil olarak eklendi; kayıt, tip ve testler hizalandı.",
    },
    624: {
      title: "repository alanının metin biçimi yük karşılaştırmasını bozuyordu",
      outcome: "Özel bir compareRepositories işlevi artık iki repository biçimini de ele alıyor ve boşluğu belgeleyen FIXME kalktı.",
    },
    631: {
      title: "i18n sayfasının CLI bölümü ilk yüklemede gizli kalıyordu",
      outcome: "İlk aktif sekme durumu, şablonda ve üretilen sayfada düzeltildi.",
    },
    659: {
      title: "CLI arayüzünün Arapça ve Türkçe dosyaları yoktu",
      outcome: "239 satırlık iki eksiksiz dil dosyası, CLI anahtar ağacının tamamını kapsıyor.",
    },
    767: {
      title: "CLI, Node.js sürümü denetlenmeden başlıyordu",
      outcome: "Hafif bir ESM sarmalayıcı, CLI yüklenmeden önce sürümü package.json engines aralığıyla denetliyor.",
    },
  },

  spokes: {
    "pr-452": {
      title: "Localhost ne zaman güvenli sayılır: js-x-ray'e yerel adresleri işaretletmek",
      metaTitle: "js-x-ray'de Localhost ve Özel IP İşaretleme | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, NodeSecure js-x-ray'de localhost ve özel IP adreslerinin mevcut shady-link uyarısını Information seviyesinde vermesini nasıl sağladı; projeye merge edilen ilk pull request'i.",
      tldr: "Hamed Mohamed, 12 Ocak 2026'da PR #452 olarak merge edilen katkısıyla NodeSecure js-x-ray'de yerel adreslerin ve localhost'un mevcut shady-link uyarısını Information seviyesinde vermesini sağladı. Değişiklikten önce ShadyURL denetimi her özel IP için güvenli sonucunu dönüyordu; sonrasında denetim, adresin yerel olup olmadığını taşıyan bir sonuç nesnesi dönüyor ve çağıran probe doğru seviyeyi bu veriyle seçiyor.",
      changed:
        "ShadyURL.isSafe artık boolean yerine ShadyURLResult nesnesi ({ safe, isLocalAddress? }) dönüyor; localhost önce denetleniyor, özel aralıklar ipaddr.js range() ile sınıflandırılıyor.",
      sections: {
        problem: [
          "js-x-ray'deki ShadyURL sınıfı, ana bilgisayar adı özel bir IP adresi olan her URL'yi güvenli kabul ediyordu. Kod, özel IP denetimi geçince erken dönüşle true veriyordu ve mevcut testler 127.0.0.1, 10.0.0.1, 192.168.1.1, 172.16.0.1 ve [::1] adreslerinin tamamının güvenli sayıldığını doğruluyordu. Bir güvenlik tarayıcısı için bu yanlış varsayılandır: yerel bir adrese işaret eden URL, sunucu tarafı istek sahteciliğinin ve iç ağ yoklamasının tam biçimidir.",
          "Bakımcı fraxken'in açtığı #449 numaralı issue, tam tersi davranışı açık sözlerle istiyordu: IP'ler ve localhost, Information seviyesinde bir shady uyarısı tetiklemeliydi. Bu aynı zamanda projeye açtığım ilk pull request'ti; bunu PR'ın kendisinde de belirttim.",
        ],
        role: [
          "Pull request'i baştan sona ben yazdım: ShadyURL değişikliği, çağıran isLiteral probe'undaki seviye bağlantısı, yeniden yazılan testler ve changeset. fraxken inceledi ve son biçimi şekillendiren tasarım sınırını koydu: mevcut uyarıyı yeniden kullan, yeni bir uyarı icat etme.",
        ],
        constraints: [
          "Düzeltme mevcut uyarı sisteminin içinde kalmak zorundaydı. Bakımcının şartı açıktı: yerel adres ile genel adres arasındaki ayrım, yeni bir uyarı tipiyle değil, seviyeyle taşınacak.",
          "Genel URL'ler için mevcut davranış değişemezdi ve diff bu issue'nun kapsamında kalmak zorundaydı. İki inceleme turu, bakımcının PR ile ilgisiz bulduğu düzenlemeler üzerine döndü.",
        ],
        approach: [
          "Denetimin dönüş tipi boolean'dan, safe ve isteğe bağlı isLocalAddress alanlarını taşıyan bir ShadyURLResult nesnesine çevrildi. Çağıran probe isLiteral, uyarıyı üretirken bu bayrağı okuyor: generateWarning(\"shady-link\", { severity: result.isLocalAddress ? \"Information\" : \"Warning\" }). Tek uyarı tipi, iki seviye; çağıran taraf tahmine değil veriye dayanarak karar veriyor.",
          "Localhost denetimi, IP denetiminden önce çalışıyor. Ana bilgisayar adını CollectableSetRegistry'ye kaydediyor ve hemen { safe: false, isLocalAddress: true } dönüyor. Özel aralıklar ipaddr.js'nin range() yöntemiyle sınıflandırılıyor: kütüphane aralıklarını isimlendiriyor (loopback, private, reserved) ve unicast dışında dönen her sonuç yerel ya da özel sayılıyor.",
          "Yolda gerçek bir hata çıktı: URL nesneleri, [::1] gibi IPv6 ana bilgisayar adlarındaki köşeli parantezleri koruyor ve ipaddr.js bunları ayrıştıramıyor. Son kod, doğrulamadan önce parantezleri cleanHostname adımıyla temizliyor ve temiz adı hem denetime hem kayıt defterine veriyor.",
          "Reddedilen alternatif, kendi ilk tasarımımdı: kendi dokümantasyon sayfası ve uyarı girdisi olan, yepyeni bir shady-url uyarı tipi. fraxken incelemede reddetti; issue'da shady-url uyarısı derken kastının shady-link olduğunu, aynı amaca hizmet eden yeni bir uyarı istemediğini yazdı. Merge edilen kodda shady-url tipi hiç yok.",
        ],
        review: [
          "İnceleme titizdi ve bu PR'ın en öğretici kısmı o. Bakımcı, özel IP yönteminin yeniden adlandırılmasına (isPrivateIPAddress, yöntemin amacı için gayet iyi bir isimdi), getResult çevresine koyduğum bir sarmalayıcıya (işe yaramaz bir sarmalayıcı; asıl işlevi en başta neden yeniden adlandırdın?) ve issue'nun ötesine taşan dal yeniden yapılandırmalarına, bir satırı bu PR ile ilişkili değil diye işaretleyerek, iki kez itiraz etti.",
          "Yeniden yazım sırasında silinen testleri de yakaladı ve nedenini sordu; kodun ara bir sürümüne karışmış Arapça bir yorum da şaşkın bir tepki aldı. Merge edilen yorum İngilizce: Early check for localhost.",
        ],
        outcome: [
          "PR 12 Ocak 2026'da merge edildi. Son testler 127.0.0.0/8 aralığından 127.7.7.7'yi, portlu 127.0.0.1'i ve [::ffff:127.0.0.1] ile [::ffff:192.168.1.1] gibi IPv4 eşlemeli IPv6 biçimlerini kapsıyor; hepsi Information seviyesinde shady-link uyarısı bekliyor. Changeset değişikliği minor olarak sınıflandırdı: yerel adres tespiti, aynı shady-link uyarısına Information seviyesinde eklendi.",
        ],
        lesson: [
          "Bakımcının kapanış incelemesi, hâlâ uyduğum bir çalışma kuralı koydu: kendi işini birkaç kez gözden geçir, yerelde ve GitHub diff'inde; bir araç ya da dil modeli kullanmak bunu azaltmaz, artırır. Başka bakımcıların PR'ı doğrudan kapatabileceğini de not etti ve küçük pull request'lerle başlanmasını önerdi; örneğin IPv6 parantezleri ve localhost'u kendi başlarına ele almak gibi.",
          "İkinci ders mekanik: bir işlevin dönüş tipini değiştirmek, bütün test paketini peşinden sürükler. ShadyURL testleri boolean assert.equal karşılaştırmalarından assert.deepEqual nesne karşılaştırmalarına geçti ve özel IP durumlarının beklentisi güvenli sonucundan { safe: false, isLocalAddress: true } biçimine döndü.",
        ],
      },
    },

    "pr-456": {
      title: "Tek tarayıcı, iki katılık düzeyi: js-x-ray'de duyarlılık seçeneği",
      metaTitle: "js-x-ray AstAnalyser'a Duyarlılık Seçeneği Eklemek | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, NodeSecure js-x-ray'e conservative/aggressive duyarlılık seçeneğini nasıl ekledi ve isUnsafeCommand probe'unu nasıl uyarladı; katı varsayılan davranış hiç değişmedi.",
      tldr: "Hamed Mohamed, 15 Ocak 2026'da PR #456 olarak merge edilen katkısıyla NodeSecure js-x-ray'e bir duyarlılık seçeneği ekledi. AstAnalyser artık sensitivity değerini isimli bir tip olarak, \"conservative\" ya da \"aggressive\", kabul ediyor ve varsayılan conservative. Aggressive modda isUnsafeCommand probe'u her child_process kullanımında uyarıyor; bu, şüpheli kullanımın en geniş görünümünün istendiği yerel denetimlere uygun.",
      changed:
        "Bir Sensitivity birleşim tipi ve AstAnalyser duyarlılık seçeneği (varsayılan \"conservative\"); değer SourceFile üzerinden probe'lara taşınıyor; isUnsafeCommand, her child_process kullanımında uyaran bir aggressive dal kazandı.",
      sections: {
        problem: [
          "#367 numaralı issue sorunu kendi metniyle anlatıyor. js-x-ray, ekosistem kütüphanelerini tararken yanlış pozitiflerden kaçınmak için katı bir mantık izliyor; ancak bu katılık, şüpheli kullanımın olası en geniş görünümünün istendiği yerel bir proje taramasında sorun oluyor. Tek bir sabit katılık iki işe birden yaramıyor.",
          "Issue'da önerilen çözüm, AstAnalyser üzerinde bir duyarlılık seçeneğiydi: mevcut davranışı koruyan bir varsayılan ve kısıtları gevşeten bir aggressive değer. Bakımcı başlangıcın kapsamını issue'nun içinde belirledi: iş birkaç pull request'e yayılacak, seçeneğin kendisi ve uyarlanmış tek probe, isUnsafeCommand, ile başlanacak; çünkü geri kalanı çok daha zor.",
        ],
        role: [
          "Seçeneği, bağlantılarını, uyarlanan probe'u ve dokümantasyonu ben uyguladım. Tasarım sınırları issue'dan ve incelemeden geldi: aşamalı kapsamı bakımcı tanımladı, yeni tipi dokümantasyonda inceleyici clemgbld uyguladı.",
        ],
        constraints: [
          "Varsayılan, mevcut davranışı birebir korumak zorundaydı. Bu şart issue'nun kendisinde yazılı; yani conservative bir tercih değil, sözleşme: seçeneği hiç ayarlamayan kimse hiçbir değişiklik görmemeli.",
          "Tip bir kez tanımlanmalıydı. fraxken incelemede, iki değer için özel bir tip istedi; böylece tipin her dosyada yeniden tanımlanması gerekmez.",
        ],
        approach: [
          "Seçenek, AstAnalyser.ts içinde tanımlanan isimli bir birleşim: export type Sensitivity = \"conservative\" | \"aggressive\"; AstAnalyserOptions içinde sensitivity?: Sensitivity ve varsayılan \"conservative\". AstAnalyser değeri özel bir alanda tutuyor ve hazırladığı SourceFile'a atıyor (source.sensitivity); probe'lar değeri oradan okuyor.",
          "Issue'da paylaştığım ilk planım farklıydı: varsayılanı 1 olan sayısal bir duyarlılık, ProbeRunner üzerinden ProbeContext'e aktarılan. Merge edilen biçim, isimli birleşimi ve SourceFile kanalını kullanıyor. Tartışmada sayının açık bir reddi yok; plan uygulama sırasında değişti ki bu, reddedilmekten farklı bir şey. PR metninin kendisi hâlâ ProbeRunner yolunu anlatıyor, oysa son diff asıl kanalın SourceFile olduğunu gösteriyor. Giden şey diff olduğu için bu sayfa diff'i rapor ediyor.",
          "isUnsafeCommand içinde aggressive dal, katı denetimden önce çalışıyor. Komut metnini kuruyor, bir unsafe-command uyarısı ekliyor ve signals.Skip dönüyor. spawn, exec, spawnSync, execSync ile doğrudan require ve import ifadeleri dahil her child_process kullanımında uyarıyor. spawn ve spawnSync için ikinci argümanın dizisinden argüman metni kurma işi concatArrayArgs yardımcısına çıkarıldı, çünkü iki dal da onu kullanıyor; bu çıkarma belgelenmiş bir inceleme isteğiydi ve yardımcı yalnızca sabit öğeleri alıyor.",
        ],
        review: [
          "İnceleme üç şeyi şekillendirdi. Özel Sensitivity tipi, fraxken'in isteğinden geldi. concatArrayArgs çıkarması, aynı kodun yoksa iki kez tekrarlanacağı gözleminden geldi. Dokümantasyon: ilk sürümüm docs/AstAnalyser.md'yi güncellememişti; fraxken API dokümantasyonunun güncellenmesini istedi ve nereye ait olduğunu söyledi, sonra o ve clemgbld metni sadeleştirip değer katmadığını söylediği bir açıklama satırını çıkardı. PierreDemailly, changeset metninin kendisini bir öneriyle düzeltti.",
          "Bakımcı kapsamımı da düzeltti. Issue'da anılan noktalarla başlamayı önermiştim; konunun probe'lara yayıldığı için tek değil birden çok PR beklediğini söyledi. Bu PR merge edildikten sonra, #367 tamamlanmadan önce çözülmesi gereken ön koşul olarak #460 issue'sunu açtı; issue'nun veri sızdırma maddesi, son yorumlarında yazdığı gibi, başka bir katkıcıya kaldı.",
        ],
        outcome: [
          "PR, 15 Ocak 2026'da 6 commit ile merge edildi. Davranış tablosu ve varsayılanlar, kullanıcılar için docs/AstAnalyser.md'de belgeli: Sensitivity tipinde duyarlılık, varsayılan \"conservative\", tespit katılığını ayarlıyor; aggressive, yerel denetimler için daha çok uyarı üretiyor. PR metni ayrıca isUnsafeCommand test dosyasındaki önceden var olan TypeScript hatalarını (Object is possibly undefined) assert.ok ekleyerek düzelttiğimi, 11 geçen testle temiz bir derleme bıraktığımı kaydediyor. Merge sonrasında fraxken, all-contributors üzerinden beni projeye resmi katkıcı olarak ekledi.",
        ],
        lesson: [
          "Güvenli varsayılan, tek başıma aldığım bir karar değil, issue'nun kendi tasarımının parçasıydı ve uygulama bu sözü üç yerde birden tutmak zorundaydı: kod, dokümantasyon ve changeset. İkinci ders, aggressive modun belgelenmiş sınırıyla ilgili: komut metni yalnızca ilk argümandan ve sabit dizi öğelerinden kuruluyor, çünkü concatArrayArgs isLiteral ile süzüyor. Dinamik bir argüman uyarı metninde görünmez; bu moda güvenen herkes bunu bilmeli.",
        ],
      },
    },

    "pr-462": {
      title: "Probe'ların birden çok ana işleyiciye ihtiyacı vardı: js-x-ray'de isimli giriş noktaları",
      metaTitle: "js-x-ray Probe'ları İçin İsimli Ana İşleyiciler | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, NodeSecure js-x-ray probe'ları için isimli ana işleyicileri nasıl kurdu: bir Probe artık birden çok işleyici tanımlayabiliyor ve setEntryPoint ile düğüm başına birini seçebiliyor; varsayılan zorunlu.",
      tldr: "Hamed Mohamed, 20 Ocak 2026'da PR #462 olarak merge edilen katkısıyla NodeSecure js-x-ray'e isimli ana işleyicileri getirdi. Bir probe'un main alanı artık zorunlu bir default içeren isimli işleyiciler nesnesi olabiliyor; bir doğrulayıcı, setEntryPoint üzerinden geçerli düğüm için bir işleyici seçiyor, seçim işleyici çalışmadan önce temizleniyor ve eski usul tek işlevle yazılmış probe'lar hiç değişmeden çalışmaya devam ediyor.",
      changed:
        "Bir NamedMainHandlers tipi, ProbeContext üzerinde setEntryPoint yöntemi ve Probe.main alanının işlev ya da işleyiciler nesnesi olacak biçimde genişletilmesi; kurucuda default işleyicinin varlığının doğrulanması.",
      sections: {
        problem: [
          "fraxken'in yazdığı #460 numaralı issue, boşluğu kendi metniyle belgeliyor: bir probe birkaç validateNode işlevi tanımlayabiliyor ama tek bir main'i var ve ikisini birbirine bağlamanın yolu yok. Doğrulama farklı durumları ayırt edebiliyor, ama probe hepsi için hep aynı işleyiciyi çalıştırmak zorunda kalıyordu.",
          "Pratik örnek isSerializeEnv idi: process.env'yi yalnızca JSON.stringify ile birlikteyken işaretliyordu. process.env tek başına yakalandığında işaretleyecek ve farklı bir işleyici çalıştıracak bir yol gerekiyordu. fraxken'in #367'deki yorumu, #460'ın tam da bunun için, duyarlılık işinin altında eksik kalan altyapı olarak açıldığını doğruluyor.",
        ],
        role: [
          "Altyapıyı baştan sona ben uyguladım: tip, bağlam yöntemi, çalıştırıcıdaki çözümleme, testler ve dokümantasyon. Tasarımın kendisi PR'da icat edilmedi, issue'da bakımcı tarafından önerildi; bunu PR'ın ilk yorumunda da söyledim: bu PR yalnızca çekirdek altyapıya odaklanıyor, tasarım beğenilirse mevcut bir probe'a uygulayan takip PR'ı gelecek.",
        ],
        constraints: [
          "Geriye dönük uyumluluk mutlaktı: mevcut her probe tek bir işlev veriyor ve mevcut her test değişmeden geçmek zorundaydı. Yeni biçim bir ekleme olmalıydı, asla bir ikame değil.",
          "Durum, düğümler arasında sızamazdı. Bir düğüm için yapılan işleyici seçimi bir sonrakine kalırsa tespitler yanlış koda yapışır.",
        ],
        approach: [
          "Tasarım, issue'nun önerisini izliyor. NamedMainHandlers, işleyici işlevi tipinde zorunlu bir default alanı ve dizin imzasıyla açık kalan öteki anahtarları olan bir nesne tipi; Probe.main, işlev ya da NamedMainHandlers birleşimi oldu. Bir doğrulayıcı, validateNode içinden ctx.setEntryPoint(name) ile işleyici seçiyor. Seçim yoksa ya da isim mevcut değilse default çalışıyor. Probe'un isimli işleyicisi yoksa setEntryPoint çağrısının hiçbir etkisi olmuyor.",
          "Doğrulama kurulum anında yapılıyor: ProbeRunner kurucusu, main'in işlev ya da nesne olduğunu ileri sürüyor; nesne ise default'un işlev olarak var olduğunu ileri sürüyor, yoksa açık bir mesajla assertion fırlatıyor. Bozuk bir probe, çözümlemenin ortasında değil başlangıçta patlıyor.",
          "Çözümleme ve temizlik son kodda görünür durumda. Seçim, probe nesnesiyle anahtarlanan özel bir Map'te tutuluyor; setEntryPoint yalnızca main bir nesneyse kaydediyor; runProbe ismi çözüyor, işleyiciler nesnesinde varsa seçileni yoksa default'u kullanıyor, sonra işleyiciyi çağırmadan önce seçimi siliyor. Silme sırası önemli: seçim çağrıdan önce temizleniyor, yani çağrının kendisi başarısız olsa bile sızamıyor.",
        ],
        review: [
          "Kaydetmeye değer iki inceleme başlığı var. İlki sözcüklerle ilgili: ilk kod yorumları tek işlevli biçime \"Legacy single function\" diyordu ve clemgbld açık metinle itiraz etti: yorum yanıltıcıydı, çünkü tek işlev eski (legacy) değildir; birkaç işleyiciye ihtiyacınız yoksa tek işlev geçirirsiniz, o kadar. Yorum kaldırıldı ve son dokümantasyon iki biçimi de ihtiyaca göre bir seçim olarak sunuyor.",
          "İkincisi genel olarak yorumlar hakkında. fraxken, \"Remove this comment (provide no value)\" notunu birçok yerde tekrarladı; tek istisnaya, delete satırındaki yoruma, izin verdi. Genel kuralı doğrudan sorduğumda, yorumların kodun kendisinden çıkarılamayan şeyler için beklendiğini ve dil modellerinin kodu tekrarlayan, değer katmayan gürültü ekleme eğiliminde olduğunu söyledi. Bu, proje bakımcısının belgelenmiş bir görüşü ve öyle aktarılabilir.",
          "clemgbld ayrıca mekanizmayı koruyan testi önerdi: setEntryPoint çağıran ve giriş noktasının gerçekten değiştiğini ve yürütmeden sonra temizlendiğini doğrulayan sahte bir probe. Uyguladım ve testin kod değişikliği olmadan eklendiğini ve geçtiğini yanıtladım; son diff'te \"should trigger setEntryPoint and be cleared after execution\" adıyla duruyor. Aynı tartışmada AstAnalyser.md'deki özel probe dokümantasyonunun güncellenmesini istedi; o da bu PR içinde yapıldı.",
        ],
        outcome: [
          "PR, 20 Ocak 2026'da 10 commit ve 13 inceleme yorumuyla merge edildi. Geriye dönük uyumluluk PR metninde belgeli: mevcut her test değişmeden geçti, giriş noktası seçimi, default'a dönüş ve uç durumlar için hedefli testler eklendi, derleme tsc --noEmit ile doğrulandı. Son dokümantasyon açıkça uyarıyor: setEntryPoint seçimi geçicidir, yalnızca geçerli düğüme uygulanır ve yürütmeden sonra kendiliğinden temizlenir.",
        ],
        lesson: [
          "Kayıt, bir arayüzü kullanıcılarını kırmadan genişletmenin bir yolunu belgeliyor: arayüzde birleşim tipi, kurulum anında doğrulama ve yedek davranış olarak default. Ayrıca asıl tasarımda yazılı bir ödünleşimi belgeliyor: yanlış yazılmış bir işleyici adı çözümlemeyi çökertmez, sessizce default'u çalıştırır. Test tarafında da belgelenmiş bir sadeleştirme geldi: paylaşılan assertion yardımcıları (assertProbeCtx ve assertProbeMainContext) tekrarı azalttı ve dağınık TypeScript baskılamaları, dönüştürmeyi yardımcıların içine toplayarak kaldırıldı.",
        ],
      },
    },

    "pr-467": {
      title: "process.env'yi tek başına yakalamak: isSerializeEnv'de ilk isimli işleyici",
      metaTitle: "İsimli İşleyicilerle Doğrudan process.env Tespiti | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, NodeSecure js-x-ray'in isSerializeEnv probe'una, doğrudan process.env erişimini aggressive modda yakalayan isimli bir işleyiciyi nasıl verdi; isimli işleyici altyapısının merge edilmesinden bir gün sonra.",
      tldr: "Hamed Mohamed, 21 Ocak 2026'da PR #467 olarak merge edilen katkısıyla NodeSecure js-x-ray'in isSerializeEnv probe'una isimli bir işleyici ekledi. Conservative modda probe hâlâ yalnızca JSON.stringify(process.env) üzerinde uyarıyor; aggressive modda artık doğrudan process.env erişiminde de uyarıyor ve bunu, bir gün önce PR #462 ile merge edilen isimli işleyici altyapısı üzerinden yapıyor.",
      changed:
        "isSerializeEnv ikinci bir doğrulayıcı ve isimli bir \"process.env\" işleyicisi kazandı; aggressive duyarlılığa bağlı ve mevcut serialize-environment uyarı tipini yeniden kullanıyor.",
      sections: {
        problem: [
          "isSerializeEnv probe'u, process.env'yi yalnızca JSON.stringify ile serileştirildiğinde yakalıyordu. Doğrudan erişim, ortam nesnesinin tamamını metne çevirmeden okumak, sessizce geçiyordu. fraxken sonraki adımı #367'de kendisi belgeledi: isSerializeEnv artık, yalnızca process.env yakalandığında devreye giren isimli bir işleyici getirilerek yapılabilir olmalı. Bu PR, belgelenmiş o bakımcı yönlendirmesinin doğrudan uygulaması.",
        ],
        role: [
          "Probe değişikliğini ve testlerini ben uyguladım. Yönü, mekanizmayı ve zamanlamayı kayıt belirledi: adımı issue'da bakımcı isimlendirdi, mekanizma PR #462'den geldi ve bu PR onun ilk tüketicisi.",
        ],
        constraints: [
          "Varsayılan davranış kıpırdayamazdı. Conservative modda uyarı yalnızca JSON.stringify(process.env) üzerinde, eskisi gibi, verilmeli; yeni tespit, kullanıcının daha geniş görünümü istediği aggressive moda ait.",
          "Uyarı tipi mevcut serialize-environment olarak kalmalıydı. Aynı riskin yeni bir yoluna yeni bir uyarı yok.",
        ],
        approach: [
          "Probe tanımı artık iki işlevli bir validateNode dizisi taşıyor: yeniden adlandırılan validateJsonStringify ve yeni validateProcessEnv. main alanı, default'u asıl işleyici olan bir nesne; ikinci anahtar birebir \"process.env\" adını taşıyor, yani probe tanımı, tespit ettiği örüntünün belgesi gibi okunuyor.",
          "validateProcessEnv bir MemberExpression düğümü istiyor, yolunu getMemberExpressionIdentifier ile çıkarıyor, noktalarla birleştiriyor ve sonuç \"process.env\" eşitse ctx.setEntryPoint(\"process.env\") çağırıp [true] dönüyor. Mod kapısı işleyicinin içinde: sourceFile.sensitivity değerine bakıyor, \"aggressive\" değilse uyarısız null dönüyor. Aggressive modda aynı serialize-environment tipinde, değeri \"process.env\" olan bir uyarı ekliyor ve signals.Skip dönüyor.",
          "Eşitlik denetimi tam yol üzerinde, birebir \"process.env\". process.env.NODE_ENV gibi bir ifadenin tam yolu daha uzun olduğundan dış düğümünde eşleşmiyor; ama iç process.env düğümü ağacın bir parçası ve gezinme sırasında doğrulayıcılardan geçiyor, eşleşen o oluyor.",
        ],
        review: [
          "Bu PR'ın kaydında tartışılmış bir alternatif ve inceleyicilerden tek bir değişiklik isteği yok; bu bölüm bilerek kısa. Belgelenmiş tek yol, issue'nun çizdiği: PR #462 sonrasında isimli işleyiciyle uygulamak. PR, fraxken ve clemgbld'dan iki onay aldı, kod üzerinde inceleme yorumu yok.",
        ],
        outcome: [
          "PR, 21 Ocak 2026'da tek commit ile, tükettiği altyapıdan bir gün sonra merge edildi. Davranış tablosu PR metninin kendisinde belgeli: conservative yalnızca JSON.stringify(process.env) üzerinde uyarıyor, aggressive ikisinde de uyarıyor, eski varsayılan davranış değişmedi ve 12 test geçti; 8 mevcut test uyumluluk için, 4 yeni test aggressive mod için. Changeset değişikliği minor olarak sınıflandırdı ve #367'ye bağladı.",
        ],
        lesson: [
          "Merge edilen kod temiz bir ayrımı belgeliyor: doğrulayıcı yönlendirir, işleyici karar verir. Doğrulayıcı, setEntryPoint ile işleyiciyi seçiyor; uyarıp uyarmayacağına duyarlılığa bakarak işleyici karar veriyor. Zaman çizelgesinin kendisi de belgelenmiş bir olgu olarak ders taşıyor: yeni altyapının ilk tüketicisi, altyapıdan bir gün sonra, tek commit ile ve inceleme turu olmadan merge edildi; bu, arayüz tasarımının ilk gerçek kullanımında olduğu gibi kabul edildiğini gösteriyor.",
        ],
      },
    },

    "pr-468": {
      title: "js-x-ray'de metin sabitlerinden e-posta adresi toplamak",
      metaTitle: "js-x-ray isLiteral Probe'unda E-posta Sabiti Toplama | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, NodeSecure js-x-ray'in isLiteral probe'una, e-posta adreslerini CollectableSet API üzerinden toplamayı nasıl öğretti; regex yalnızca bir çağıran e-posta istediğinde çalışıyor.",
      tldr: "Hamed Mohamed, 21 Ocak 2026'da PR #468 olarak merge edilen katkısıyla NodeSecure js-x-ray'e e-posta toplama ekledi. isLiteral probe'u artık metin sabitlerindeki e-posta adreslerini tanıyor; NodeSecure CLI'ın kullandığı regex deseninin aynısını kullanıyor ve adresleri CollectableSet API üzerinden topluyor, ama yalnızca bir çağıran e-posta kümesi kaydettirdiyse. Böylece regex maliyeti, e-posta toplamayan taramalarda hiç ödenmiyor.",
      changed:
        "isLiteral içinde CLI'ın regex desenini kullanan yeni bir e-posta dalı, CollectableSetRegistry üzerinde bir has() yöntemi ve değer, dosya, konum ile metadata taşıyan toplanmış kayıtlar.",
      sections: {
        problem: [
          "PR metni işi iki satırda tanımlıyor: isLiteral probe'una e-posta tespiti ekle ve #455'i kapat. Changeset gerekli biçimi belgeliyor: probe, metin sabitlerindeki e-postaları CLI'ın kullandığı regex deseninin aynısıyla tanımalı ve CollectableSet API üzerinden toplamalı. Bu PR'dan önce isLiteral içinde e-postalarla ilgilenen hiçbir dal yoktu; bir metnin içindeki adres, çözümlemenin her tüketicisi için görünmezdi.",
        ],
        role: [
          "Dalı, kayıt yöntemini ve testleri ben uyguladım. Altı inceleme yorumunun tamamı tek inceleyiciden, clemgbld'dan geldi; onayından ve fraxken'in onayından önce. Önerilerinden ikisi, kodun biçimini dalın ötesinde değiştirdi.",
        ],
        constraints: [
          "Bir kod tabanının her sabitini gezen bir tarayıcıda performans gerçek bir kısıt: e-posta regex'ini her metinde, her taramada, kimse e-posta toplamayı istememişken bile çalıştırmak, alıcısı olmayan bir maliyet. Toplama, kayıt düzeyinde isteğe bağlı olmak zorundaydı.",
          "Desen, CLI'ın mevcut regex'iyle eşleşmeliydi; iki araç e-postanın ne olduğu konusunda anlaşmalı. Ekosistemde tek e-posta tanımı, birbirine yakın iki tanım değil.",
        ],
        approach: [
          "Yeni dal, isLiteral denetim zincirinde bir else-if ve bileşik bir koşulla duruyor: collectableSetRegistry.has(\"email\") ile kEmailRegex.test(node.value) birlikte. Ardından dal, verinin tamamını kayıt defterine ekliyor: değer, sourceFile.path.location'dan dosya, toArrayLocation ile dönüştürülmüş konum ve sourceFile.metadata'dan metadata; sonra dönüş yapıyor, yani toplanan bir e-posta aynı çağrının IP ve bağlantı denetimlerine devam etmiyor.",
          "has yöntemi CollectableSetRegistry üzerinde yeni; bir tipin kayıtlı olup olmadığını dönüyor. Varlığı belgelenmiş bir inceleme isteğinden geldi: clemgbld, bir has yöntemi ekleyip e-posta kaydının geçirilip geçirilmediğini denetlemenin, gerekmediğinde regex yükünden kaçınmak için iyi bir iyileştirme olacağını yazdı. Son biçim, regex'i yalnızca \"email\" tipi kayıtlıysa çalıştırıyor.",
          "kEmailRegex, isLiteral.ts'nin tepesinde bir sabit. Yapısı kodda görünür: yerel bölümün başında nokta, boşluk, @ ve iki nokta üst üste yasak; @ ayırıcı zorunlu; yerel bölümün sonunda ve alan bölümlerinin başında ve sonunda nokta yasak. Toplanan kayıttaki metadata, açık bir inceleme isteğiyle eklendi (\"We need to add the metadata as well\"); aynı inceleyici, konumun add çağrısında zorunlu olmadığını, yokluğunda toArrayLocation'ın rootLocation'a döndüğünü de not etti.",
        ],
        review: [
          "İnceleme bir test standardı da koydu, iki yönde birden. Küme kayıtlı değilken toplama olmadığını ileri süren negatif test, \"I think this test doesn't add much value\" yorumunu aldı. Karşılığında clemgbld, pozitif testin yalnızca sayı ve değerle değil, dosya, metadata ve tam konum iddialarıyla güçlendirilmesini istedi. İki standart da aynı kişiden, aynı PR'da geliyor; belgelenmiş proje politikası gibi okunuyor: bir şeyin olduğunu değil, verinin doğru olduğunu kanıtla.",
        ],
        outcome: [
          "PR, 21 Ocak 2026'da 5 commit ile net 103 satır ekleyerek merge edildi ve #455'i kapattı. Toplama artık yalnızca \"email\" adında bir CollectableSet kaydettiren çağıranlar için oluyor, çünkü has, bileşik koşulun ilk parçası; son kodun yazıldığı biçimiyle davranışı bu.",
        ],
        lesson: [
          "Bir inceleyicinin önerisi, yerel bir düzenlemenin ötesinde, paylaşılan altyapıda bir iyileştirmeye dönüşebilir: has yöntemi, e-posta dalı üzerine bir nottan doğdu ve her gelecek toplanabilir tipin kullanabileceği genel bir kayıt yöntemi oldu. PR ayrıca, küçük bir kapsam içinde tekrarlanan ayrıntılı cilalamanın belgelenmiş bir örneği: konum, metadata, performans kapısı ve test iddiaları; her biri isimli bir inceleme yorumuna izlenebilir.",
        ],
      },
    },

    "pr-496": {
      title: "js-x-ray'e performans tabanı vermek: mitata ile kıyaslamalar",
      metaTitle: "js-x-ray'i mitata ile Kıyaslamak | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, NodeSecure js-x-ray'in kıyaslama paketini mitata ile nasıl kurdu: sabit isimler yerine boyuta göre sınıflanan fikstürler, büyük dosyalar için çöp toplama disiplini ve ana README'de belgelenmiş bir taban.",
      tldr: "Hamed Mohamed, 29 Ocak 2026'da PR #496 olarak merge edilen katkısıyla NodeSecure js-x-ray'e bir kıyaslama paketi ekledi. Paket, projenin örnek dosyalarını fikstür olarak yüklüyor, boyuta göre sınıflıyor (10KB altı küçük, 50KB üstü büyük) ve çözümleyiciyi mitata ile ölçüyor; projeye daha önce sahip olmadığı bir performans tabanı veriyor. 15 inceleme yorumu aldı; pull request'lerimin en yükseği ve neredeyse tamamı kod doğruluğundan çok kıyaslama tasarımı hakkındaydı.",
      changed:
        "Boyuta göre sınıflanmış örnek fikstürleri üzerinde mitata çalıştıran bir benchmark/index.ts giriş noktası, Node tip soyma kullanan bir bench betiği, devDependency olarak mitata 1.0.34 ve ana README'de bir Benchmarks bölümü.",
      sections: {
        problem: [
          "PR metni işi tek satırda tanımlıyor: mitata kütüphanesiyle, temsil gücü olan örnekler kullanarak kıyaslamalar eklemek ve bir performans tabanı kurmak. Bu PR'dan önce js-x-ray'in package.json dosyasında bench betiği de benchmark klasörü de yoktu; sürümler arası çözümleme hızı izlenim konusuydu. PR, #490'ı kapatıyor.",
        ],
        role: [
          "Paketi, fikstür yüklemeyi ve dokümantasyonu ben kurdum. İnceleyiciler, clemgbld ve fraxken, ilk tercihlerimden birkaçını incelemede yeniden tasarladı; son biçim onların da benim kadar. Her değişiklik aşağıda isimli bir yoruma izlenebilir.",
        ],
        constraints: [
          "Her örnek dosya eklendiğinde elle düzenlenmesi gereken bir kıyaslama çürür. Fikstür seçimi, örnekler klasörünün içindekileri kendiliğinden sınıflandırmak zorundaydı; yoksa taban, temsil gücünü sessizce yitirirdi.",
          "Araçlar projenin mevcut düzenine uymak zorundaydı: bir transpiler bağımlılığı yerine Node.js tip soyma, yeni tsconfig yok, ESLint memnun. İlk noktayı fraxken kendisi belgeledi: tsx gerekli değil, proje Node.js tip soyma kullanıyor.",
        ],
        approach: [
          "Giriş noktası tek dosya, benchmark/index.ts; örnekler klasöründeki her dosyayı fikstür olarak yüklüyor ve mitata'yı run, bench ve group ile çalıştırıyor. Sınıflama isme göre değil boyuta göre: SMALL_THRESHOLD 10KB ve LARGE_THRESHOLD 50KB sabitleri, fikstürleri boyut süzgeçleriyle küçük, orta ve büyük dizilerine ayırıyor. Boyutlar yükleme anında content.length ile ölçülüyor; klasöre eklenen her yeni örnek, boyutuyla sınıflamaya kendiliğinden giriyor.",
          "Büyük dosyalar, bench'lerinde .gc(\"inner\") alıyor; yanındaki yorum, kararlı sonuç için çalışmalar arasında çöp toplama gerekebileceğini söylüyor. Mitata'nın resmi dokümantasyonu, inner modun ısınmadan sonra ve her yinelemeden önce çöp toplamayı çalıştırdığını açıklıyor ve Node'un --expose-gc ile çalıştırılmasını öneriyor. Çalıştırma betiği bunu izliyor: \"bench\": \"node --expose-gc --experimental-strip-types ./benchmark/index.ts\"; mitata, 1.0.34 sürümüyle devDependency olarak eklendi. İkinci bir grup, gizlenmiş (obfuscated) koda ayrılmış; isimlerinde obfuscate ya da jscrush geçen fikstürleri süzüyor.",
          "Her kıyaslamada kullanılan çözümleyici, bench işlevlerinin dışında tanımlı tek paylaşılan örnek, new AstAnalyser(); böylece çözümleyiciyi kurma maliyeti ölçümün içinde değil, ölçüm analyse üzerinde odaklanıyor. Dokümantasyon ana README'ye, sonuna yakın bir Benchmarks bölümüyle girdi; js-x-ray performansının mitata ile ölçüldüğünü ve izlendiğini, çalıştırma adımlarıyla birlikte belirtiyor.",
        ],
        review: [
          "Bu PR, işimdeki rekoru tutuyor: 15 inceleme yorumu ve ana konuları kıyaslamanın tasarımıydı. clemgbld, ilk sürümümdeki sabit fikstür isimlerine (jquery.min.js ve benzerleri) itiraz etti; küçük, orta ve büyük fikstürlerin isimleri sabitlemek yerine boyuta göre hedeflenip hedeflenemeyeceğini sordu, çünkü her örnek eklendiğinde kıyaslamayı değiştirmek zahmetli olurdu. Sonra üç ardışık yorumla, kategori başına tek fikstür biçimimi düzeltti: kategoriler tek dosya değil, dosya dizileri olmalıydı.",
          "Aynı inceleyici üç yapımı daha kaldırdı: ayrı bir fixtures.ts dosyası (yükleme işlevi doğrudan index.ts'ye gidebilirdi), benchmark klasörü içinde ayrı bir README (kıyaslama README'de anılmalı, orada değil; fraxken bölümün, paket kullanıcılarından çok katkıcılara seslendiği için ana README'nin sonuna yakın durmasını belirtti) ve run'a açıkça verilen colors: true (renkler varsayılan olarak açık; mitata'nın kendi kaynağına bağlantıyla). fraxken dördüncüsünü kaldırdı: fileURLToPath ile __dirname hesaplama yedeğim (yalnızca import.meta.dirname kullan, yedeğe gerek yok). loadFixtures içindeki boyuta göre sıralama da, clemgbld dosyaların orada neden sıralandığını sorduktan sonra taşındı; sıralama artık grupların kurulduğu yerde yapılıyor.",
          "Yeni bir bağımlılık eklemek, otomatik Socket denetiminden geçti; denetim, PR'da mitata için tedarik zinciri, kalite ve lisans puanlarıyla bir rapor yayımladı.",
        ],
        outcome: [
          "PR, 29 Ocak 2026'da 9 commit ile merge edildi ve #490'ı kapattı. js-x-ray'in artık çalıştırılabilir bir tabanı var: tek komut, kendini sınıflayan fikstürler ve gizlenmiş koda ayrılmış bir grup. Changeset değişikliği minor değil patch olarak sınıflandırdı; kıyaslamanın yayımlanan paketin bir özelliği değil, katkıcı aracı olmasıyla tutarlı.",
        ],
        lesson: [
          "Kayıt şunu belgeliyor: araç işlerinde incelemenin konusu tasarımdır. On beş yorum; çoğu örnek seçimi, sınıflama ve dokümantasyon yerleşimi hakkında, neredeyse hiçbiri kodun çalışıp çalışmadığı hakkında değil. Mitata'nın resmi dokümantasyonu, her taban sayısı için dürüst bağlamı da veriyor: kıyaslamaların ayrılmış donanımda çalıştırılmasını öneriyor ve iyi kıyaslama yazma kılavuzuna işaret ediyor; yani taban sayıları, çalıştırıldıkları ortama görelidir ve öyle aktarılmalı.",
        ],
      },
    },

    "pr-516": {
      title: "Güvenlik sinyali olarak Math.random(): js-x-ray'de isteğe bağlı bir probe",
      metaTitle: "js-x-ray'de Güvensiz Math.random() Tespiti | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, NodeSecure js-x-ray'in insecure-random probe'unu nasıl kurdu: Math.random() için isteğe bağlı, varsayılan olarak kapalı bir tespitçi; değeri, VariableTracer ile ardışık atamalar üzerinden izliyor ve Optionals altında kayıtlı.",
      tldr: "Hamed Mohamed, 5 Şubat 2026'da PR #516 olarak merge edilen katkısıyla NodeSecure js-x-ray'e insecure-random probe'unu ekledi. Probe, Math.random() kullanımını işaretliyor, Information seviyesi taşıyor ve isteğe bağlı, varsayılan olarak kapalı; çünkü Math.random() zararsız amaçlarla sürekli kullanılıyor. Tespit, VariableTracer üzerinden çalışıyor ve değeri ardışık atamalar boyunca izliyor; inceleme, elle yapılan bir düğüm biçimi denetimini izleyiciyle değiştirdikten sonra.",
      changed:
        "isRandom.ts içinde yeni bir isteğe bağlı probe; Defaults yerine ProbeRunner.Optionals altında \"insecure-random\" anahtarıyla kayıtlı, Information seviyesinde bir uyarı, İngilizce ve Fransızca dosyalarında i18n girdileri ve bir dokümantasyon sayfası ile.",
      sections: {
        problem: [
          "PR metni işi tanımlıyor: Math.random() kullanımını tespit eden, insecure-random adında isteğe bağlı bir probe eklemek; Information seviyesinde bilgilendirici bir uyarıyla, varsayılan olarak kapalı ve hem etkin hem kapalı durum için testlerle. Arkasındaki olgu MDN tarafından belgeli: Math.random(), kriptografik olarak güvenli rastgele sayılar sağlamaz ve güvenlikle ilgili hiçbir şey için kullanılmamalı; MDN, okuyucuları Web Crypto API'ye, özellikle Crypto.getRandomValues() işlevine, yönlendirir. Bu PR'ın eklediği dokümantasyon sayfası, docs/insecure-random.md, aynısını söylüyor ve crypto.randomBytes() ya da crypto.getRandomValues() öneriyor; Math.random ile token üretme örneğiyle.",
        ],
        role: [
          "Probe'u, dokümantasyon sayfasını ve testlerini tek commit ile ben yazdım. İnceleme iki şeyi yönlendirdi: clemgbld, tespit mekanizmamı izleyiciyle değiştirdi ve i18n güncellemesini aynı PR içinde istedi; fraxken, CI eskime (staleness) yüzünden başarısız olduğu için rebase istedi.",
        ],
        constraints: [
          "Yöneten kısıt gürültüydü ve PR metni onun ürettiği kararı belgeliyor: probe isteğe bağlı ve varsayılan olarak kapalı. Kodda bu karar bir kayıt yeri: probe, Defaults içinde değil, ProbeRunner.Optionals altında \"insecure-random\" anahtarıyla kayıtlı; OptionalWarningName birleşimine eklendi ve seviyesi warnings.ts içinde Information olarak ayarlandı.",
          "Bu projede yeni bir uyarının, bu PR ve PR #512 genelinde görünen, tekrarlanan bir kontrol listesi var: warnings.ts içinde tür, seviye ve i18n anahtarıyla bir girdi; mevcut dil dosyalarında i18n metinleri; probe kaydı, Defaults ya da Optionals içinde; ve bu PR'ın durumunda bir dokümantasyon sayfası.",
        ],
        approach: [
          "Son tespit mekanizması, düğümün biçimini elle denetlemek değil, izleyici tabanlı. Bir initialize adımı, VariableTracer üzerinde tracer.trace(\"Math.random\", { followConsecutiveAssignment: true }) ile bir iz kaydeder ve validateNode, sonucu önceden hesaplanmış ProbeRunner bağlamından okur: ctx.context[CALL_EXPRESSION_DATA]?.name === \"Math.random\". Seçeneğin adı, belgelenmiş amacını söyler: iz, ardışık atamaları izler, yani değer değişkenden değişkene geçirilirken takip edilir.",
          "Son kodun iki ayrıntısı, probe'un tam davranışını tanımlar. Uyarının değeri null olarak gönderilir ve konumu node.loc'dan gelir; yani uyarı yalnızca yeri söyler, çıkarılmış bir metin taşımaz; iki gün sonra merge edilen prototype-pollution probe'unun aksine, onun değeri tam yoldur. Ve validateNode, kendisine geçirilen düğümün tipine hiç bakmaz; tamamen bağlamda hesaplanmış çağrı verisine dayanır, yani probe'un tek doğruluk kaynağı o izlenmiş çağrı verisidir.",
        ],
        review: [
          "Mekanizma değişikliği, belgelenmiş bir inceleme yönlendirmesi. Sunduğum sürüm MemberExpression biçimini elle denetliyordu ve clemgbld onun üzerine, en iyi yolun muhtemelen izleyiciyi kullanmak olduğunu, yeniden atamayı (reassignation) izleyebilmek için, yazdı. Son kod tam bu yönlendirmeyi uyguluyor. Bir biçim denetimi önündeki düğümü görür; izleyici değeri izler, tespitin ihtiyacı olan da buydu.",
          "Aynı inceleyici, i18n güncellemesini bu PR'ın içinde, inceleme gövdesinde, istedi: i18n kısmını da güncellememiz gerekiyor. insecure_random girdisi, bu PR'da İngilizce ve Fransızca dil dosyalarına, Math.random'ın kriptografik olarak güvenli olmadığını anlatan bir metinle eklendi. Ve fraxken, dalın eskimesi yüzünden CI başarısız olduğu için en güncel commit'ler üzerine bir rebase istedi; bu, kaydın master'a ayak uydurmayı sağlıklı CI için bir şart olarak belgelediği üçüncü pull request'im.",
        ],
        outcome: [
          "PR, 5 Şubat 2026'da tek commit ile merge edildi ve #506'yı kapattı. Zamanlama, diff'lerin kendisinde belgeli: PR #517'den yaklaşık bir gün önce merge edildi ve PR #517'nin eklediği Arapça dil dosyası, insecure_random anahtarını ilk gününden içeriyordu; yani iki cephedeki iş eşzamanlıydı.",
        ],
        lesson: [
          "Kayıt, yeniden kullanmaya değer bir tespit örüntüsünü belgeliyor: hedef adı, initialize anında izleyiciye kaydedin, sonra izlenmiş sonucu validateNode içinde hazırlanmış bağlamdan okuyun; düğüm biçimlerini elle eşleştirmek yerine. Ayrıca şunu belgeliyor: bu projede bir uyarı, probe çalışınca bitmiş olmaz; uyarı kaydı, mevcut dillerdeki i18n dosyaları, kayıt yeri ve dokümantasyon, aynı değişikliğin parçalarıdır.",
        ],
      },
    },
    "pr-512": {
      title: "js-x-ray'de __proto__ üzerinden prototip kirletmeyi tespit etmek",
      metaTitle: "js-x-ray'de Prototip Kirletme Tespiti | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, NodeSecure js-x-ray'in isPrototypePollution probe'unu nasıl kurdu: metin sabitlerinde, üye ifadelerinde ve nesne özelliklerinde __proto__ erişimi, tam üye yoluyla raporlanıyor ve varsayılan olarak etkin.",
      tldr: "Hamed Mohamed, 7 Şubat 2026'da PR #512 olarak merge edilen katkısıyla NodeSecure js-x-ray'e isPrototypePollution probe'unu ekledi. Probe, metin sabitlerinde, üye ifadelerinde ve nesne özelliklerinde __proto__ özelliğine erişimi işaretliyor, a.b.__proto__ gibi tam üye yolunu raporluyor ve iki gün önce merge edilen isteğe bağlı Math.random() probe'unun aksine varsayılan olarak etkin.",
      changed:
        "Varsayılan olarak etkin yeni bir probe, isPrototypePollution; ayrıca VariableTracer genişletmeleri (getRootNode, getNodeIdentifier üzerinde bir konum parametresi), paylaşılan bir MemberExpressionPath yardımcısı ve izleyicide bir joinPath yardımcısı.",
      sections: {
        problem: [
          "Prototip kirletme, belgelenmiş bir JavaScript zayıflığı: __proto__'ya atama yapmak Object.prototype'ı değiştirir, oradan da süreçteki her nesneyi. OWASP'nin prototip kirletmeyi önleme rehberi (cheat sheet), zayıflığı kritik olarak tanımlar; bir saldırganın JavaScript nesnelerini ve özelliklerini değiştirmesine, yetkisiz erişime, ayrıcalık yükseltmeye ve hatta uzaktan kod çalıştırmaya yol açabilir. fraxken'in yazdığı #487, işi kendi metniyle kapsıyor: yeni bir probe, isPrototypePollution, varsayılan olarak etkin olacak ve __proto__ özelliğinin ve anahtarının kullanımını tespit edecek. Bu PR'dan önce kod tabanında prototype-pollution uyarısı da ona ait bir probe da yoktu.",
        ],
        role: [
          "Probe'u ve ihtiyaç duyduğu paylaşılan makineleri ben kurdum: üye ifadesi yolları için yeni bir yardımcı, VariableTracer genişletmeleri ve bu yardımcının mevcut bir probe içinde yeniden kullanımı. İnceleme üç kişiden geldi, fraxken, clemgbld ve PierreDemailly; yorumları tasarımın gerçek parçalarını taşıdı, sunduğum yol denetiminin projenin mevcut çıkarma aracıyla değiştirilmesi dahil.",
        ],
        constraints: [
          "Varsayılan olarak açık olmak katı bir sözleşme. Ekosistem genelinde kullanılan bir tarayıcıda varsayılan etkin bir probe, neyi işaretlediği konusunda dikkatli olmak zorunda; çünkü her yanlış pozitif her taramaya düşer. Issue'nun kendi kapsamı da kapsanacak üç erişim biçimini isimlendirdi: özellik erişimi, metin sabitleri ve nesne anahtarları.",
          "Paylaşılan kod iki probe'a hizmet etmek zorundaydı. Yol çıkarma ve izleyici genişletmeleri hem isPrototypePollution hem isImportDeclaration tarafından kullanılıyor; onları değiştirmek, eski probe'un davranışını sağlam tutmak demekti. Ve diff, bu PR'ın konusunda kalmak zorundaydı; inceleme bu kuralı, ilgisiz bir dosyada sıfır diff isteyecek kadar harfiyen uyguladı.",
        ],
        approach: [
          "Tespit, belgelenmiş üç biçimi kapsıyor. __proto__'ya eşit bir metin sabiti için probe, üst düğümün bir üye ifadesi ya da nesne özelliği olup olmadığına bakıyor; sabit ikisinde de değilse atlanıyor, yani ilgisiz koddaki çıplak bir \"__proto__\" metni uyarmıyor. Bir üye ifadesi için tam yolun __proto__ ile bitip bitmediğini soruyor ve uyarı değeri olarak tam yolu, örneğin a.b.__proto__, veriyor. Anahtarı __proto__ olan bir nesne özelliği için değer olarak __proto__ veriyor. Uyarı türü prototype-pollution, seviye Information ve probe varsayılan bayrakla kayıtlı, yani her taramada çalışıyor.",
          "Yol çıkarmanın kendisi bir bakımcı yönlendirmesiydi ve sunduğum yaklaşımın yerini aldı. Önce MemberExpression yapısını elle denetlemiştim: özelliğin __proto__ adında bir Identifier ya da Literal olup olmadığını ve erişimin computed olup olmadığını sınıyordum. fraxken beni bunun yerine mevcut getMemberExpressionIdentifier aracına yönlendirdi; a.b.__proto__ gibi derin üye ifadelerini yönetmek için onu kullanacağını, çünkü sabit bir obj.__proto__ yerine gerçek yolu döndürdüğünü yazdı ve son koda neredeyse birebir giren hazır bir öneri gönderdi. O mantığı elle yeniden uygulamak, projenin zaten sahip olduğu bir aracın daha zayıf bir kopyası olurdu.",
          "Yol makinelerinin geri kalanı paylaşılan ve bu da bir inceleme kararıydı. Yol çıkarmayı önce probe'un içine yazmıştım; clemgbld, isImportDeclaration'ın da ona ihtiyacı varken neden paylaşılmadığını sordu ve ortak bir yere taşınmasını istedi. Artık src/utils/index.ts içinde getMemberExpressionPath olarak duruyor. Aynı inceleme turu VariableTracer'ı getRootNode() ve getNodeIdentifier üzerinde isteğe bağlı bir konum parametresiyle genişletti, ayrıca izleyicide bir joinPath yardımcısı getirdi. isImportDeclaration artık kendi yerel yol işlevi yerine aynı yardımcıyı çağırıyor ve PierreDemailly bu geçişte bir gerileme riskini yakaladı: yeniden düzenlenen probe'un hâlâ çalıştığını kanıtlayan bir test gerekiyordu ve testi kendisi isimlendirdi, should handle member expression path extraction via shared utility.",
        ],
        review: [
          "En keskin inceleme anı isimlendirme hakkında. Probe'un ilk adı hasProtoPollution idi ve fraxken tek satırla itiraz etti: hasProtoPollution değil, isPrototypePollution kullan. Merge edilen isim, projenin mevcut probe isimlerini izliyor; isLiteral, isUnsafeStmt ve ötekilerin tamamı is öneki üzerine kurulu. Ders kayıtta görünür: olgun bir kod tabanında yeni bir isim, yaratıcılık değil tutarlılık kararı.",
          "En uzun inceleme başlığı diff kapsamı hakkında. ProbeRunner.ts içinde, bu probe ile hiç ilgisi olmayan externalIdentifierLookup kodunda davranışı değiştirmiştim ve fraxken inceleme turları boyunca üç kez itiraz etti, \"Hmm no need to change that specific code\"dan \"Please revert to the original code here, I should have 0 diff here\"ye kadar; bir ara sürümde externalIdentifierLookup'ı silmiştim bile. Son ProbeRunner.ts diff'i yalnızca probe'un içe aktarım satırını ve varsayılanlara (Defaults) kaydını içeriyor, başka hiçbir şey yok. Bu, PR #452'deki diff kapsamı kuralının aynısı, ikinci kez uygulanmış hâli.",
          "Testler de aynı disiplini gördü. fraxken, testlerimdeki elle kurulan konum nesnelerinin ve yardımcı kodun gerekli olmadığını söyledi, assert.partialDeepStrictEqual'i önerdi ve yalnızca kind ve value üzerinde ileri süren bir test önerisi gönderdi. clemgbld ayrıca yeni herkese açık getMemberExpressionPath işlevi için bir JSDoc bloğu istedi ve son kod onu taşıyor.",
          "Son olarak dalın kendisi bakım gerektirdi: fraxken iki kez açıkça rebase istedi; birinde, @nodesecure/estree-ast-utils adında bir çalışma alanı (workspace) projeden kaldırıldığı için, birinde master ile bir çakışma (conflict) yüzünden; git ile düzgün rebase yap, merge yapma (do not merge) tavsiyesiyle.",
        ],
        outcome: [
          "PR, 7 Şubat 2026'da 9 commit ile merge edildi ve #487'yi kapattı. Probe dokümantasyonu artık isPrototypePollution'ı probe'lar arasında listeliyor ve uyarı dokümantasyonu, Object.prototype'ı kirletme olasılığıyla __proto__ özelliğinin ya da anahtarının kullanıldığını anlatan açıklamasıyla, Information seviyesinde unsafe-prototype-pollution girdisini taşıyor. Changeset, probe'u minor bir değişiklik olarak sınıflandırdı.",
        ],
        lesson: [
          "Bu probe'u iki gün önceki Math.random() probe'uyla karşılaştırın; tasarım kuralı kayıtta kendini gösteriyor: isteğe bağlı probe varlık üzerine uyarıyor ve kapalı duruyor; varsayılan probe bağlam konusunda hassas olmak zorundaydı, çıplak sabitleri atlıyor ve tam yolu raporluyor, çünkü her yerde çalışıyor. İkinci ders paylaşılan kod dersi: iki probe aynı çıkarmaya ihtiyaç duyduğunda yardımcı, dokümantasyonuyla birlikte paylaşılan araçlara aittir ve yeniden düzenleme, eski probe'un ondan sağ çıktığını kanıtlayan bir teste ihtiyaç duyar. Kayıt, kodun çevresindeki bakım maliyetini de belgeliyor: bu PR'ın çabasının bir kısmı, hızla hareket eden bir master üzerinde rebase yapmaktı, kaldırılmış bir çalışma alanı ve bir çakışma; ve bakımcı, doğru bir rebase'i, asla merge'i değil, katkıcıdan beklenen temel bir beceri sayıyor. Kayıt, bir yardımcı eklemek ile işleri basit tutmak arasındaki çizgiyi kendim sorduğumu ve incelemeye, bana çok şey öğrettiğini yanıtladığımı da belgeliyor; incelemenin kendisi pratikte cevap verdi: mevcut aracı kullan ve iddiaların ihtiyaç duyduğunun ötesinde test yardımcısı ekleme.",
        ],
      },
    },
    "pr-618": {
      title: "NodeSecure scanner'da yavaş paket açmayı görünür kılmak",
      metaTitle: "NodeSecure Scanner'da pacote.extract İstatistiklerini İzlemek | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, NodeSecure scanner'a açma istatistiklerini nasıl ekledi: pacote.extract artık, her açmayı StatsCollector içinde paket spec'iyle kaydeden, enjekte edilen bir PacoteProvider üzerinden yapılıyor; varsayılan, pacote'un kendisi.",
      tldr: "Hamed Mohamed, 31 Ocak 2026'da PR #618 olarak merge edilen katkısıyla NodeSecure scanner'a açma istatistikleri ekledi. pacote.extract çağrıları artık enjekte edilen bir PacoteProvider üzerinden yapılıyor; depWalker içinde kurulan izlemeli sağlayıcı, her açmayı StatsCollector'a tam paket spec'iyle kaydediyor, böylece en yavaş açmalar toplanan veriden bulunabiliyor. Hiçbir sağlayıcı enjekte edilmezse varsayılan, pacote modülünün kendisi; eskisi gibi.",
      changed:
        "tarball çalışma alanı içinde ilan edilen bir PacoteProvider arayüzü, varsayılanı pacote modülünün kendisi olan isteğe bağlı bir pacoteProvider seçeneği ve depWalker içinde bir kez kurulan, her açmayı StatsCollector'a kaydeden izlemeli bir sağlayıcı.",
      sections: {
        problem: [
          "PR metni işi tanımlıyor: pacote.extract için, izlemeli bir extract işlevi enjekte ederek hafif istatistik izlemesi eklemek; amaç, tarama sırasında yavaş açma işlemlerini ve olası darboğazları belirlemek. Metin ayrıca açıkça not ediyor: kırıcı değişiklik yok ve mevcut davranış olduğu gibi çalışıyor. Açma, tarayıcının çözümlediği her paketi çıkardığı adım. Bu PR'dan önce, tarball çalışma alanındaki extractAndResolve işlevi pacote.extract'i doğrudan çağırıyordu; hangi paketlerin yavaş açıldığını hiçbir şey kaydetmiyordu.",
        ],
        role: [
          "Arayüzü, enjeksiyon bağlantısını ve izlemeli sağlayıcıyı ben uyguladım. Sekiz inceleme yorumunun tamamı clemgbld'dan geldi ve tasarımı tek bir inceleme içinde dönüştürdü: sunduğum şey çıplak, enjekte edilen bir işlevdi; merge edilen şey, onu tüketen paketin içinde ilan edilmiş bir sağlayıcı arayüzü.",
        ],
        constraints: [
          "İlk kısıt, PR metninin kendi sözüydü: kırıcı değişiklik yok, mevcut davranışa dokunulmayacak. Hiçbir şey enjekte etmeyen her çağıran, sonunda pacote'u eskisi gibi çağırmak zorundaydı.",
          "İzlemeli sağlayıcı bir kez kurulup yeniden kullanılmalıydı, her tarama için yeniden kurulmamalıydı. Bu belgelenmiş bir inceleme isteğiydi; aynı nesneyi paket başına yeniden kurmak da zaten israf.",
        ],
        approach: [
          "Merge edilen tasarım, PacoteProvider arayüzünü tarball çalışma alanının kendisinin içinde ilan ediyor; tek yöntemi extract(spec, destination, options), dönüşü Promise<void>. İmza, pacote'un kendi API'sini yansıtıyor; pacote'un resmi dokümantasyonu extract'i aynı biçimde tanımlar, pacote.extract(spec, dest, opts), bir paket tarball'unu bir hedefe açmak için. Yani arayüz, gerçek şeyin bir aynası; bir icat değil.",
          "Varsayılan, eski davranışı kuruluşu gereği koruyor: extractAndResolve, seçeneğini pacoteProvider = pacote olarak alıyor; yani sağlayıcının yokluğu, pacote modülünün kendisinin doğrudan kullanılması demek, eskisi gibi. Bu, varsayılan değeri gerçek uygulama olan bir bağımlılık enjeksiyonu.",
          "İzlemeli sağlayıcı, depWalker içinde bir kez kuruluyor: extract yöntemi, statsCollector.track'i \"pacote.extract \" adıyla ve ardından paket spec'iyle çağıran, içinde asıl pacote.extract çağrısını saran bir nesne. Nesne sonra scanDirOrArchiveEx seçenekleri üzerinden extractAndResolve'a geçiriliyor. Sağlayıcı iki katmanda isteğe bağlı: iç scanDirOrArchiveEx seçeneği ve TarballResolutionOptions; ikinci katmanda varsayılan pacote'un kendisi, yani depWalker dışında extractAndResolve'un başka hiçbir çağıranı değişiklik görmüyor. İstatistik adı her paketin tam spec'ini içerdiği için izleme, paket başına isimle kaydediliyor; en yavaş açmaların StatsCollector verisinden bulunabilmesini sağlayan da bu, PR'ın belgelenmiş hedefi.",
        ],
        review: [
          "İnceleme kaydı tam bir tasarım dönüşümü ve her adımın üzerinde bir isim var. Sunduğum biçim, extractFn adında çıplak bir işlev enjeksiyonuydu ve ilk changeset onu hâlâ öyle anlatıyor: dependency injection of extractFn. clemgbld yeniden adlandırmayı ve yeniden yapılandırmayı yönlendirdi: ona PacoteProvider adını verir, extract yöntemli bir arayüz kullanırdı; sağlayıcının satır içi (inline) biçimini de önerdi. Son biçim, gevşek bir işlev değil, yöntemli bir arayüz.",
          "Aynı inceleyici arayüzün dönüş tipini düzeltti: dönüş tipi, pacote.extract'in dönüş tipiyle aynı ya da void olmalı, any değil. Son tip Promise<void>. track sarmalamasını iki kez düzeltti: beklenen sonuç kullanılmadığı için async ve await gerekmiyordu; bir .then(() => {}) sarmalayıcısı da işlemez, çünkü pacote.extract'in sonucu yerine bir nesne döner; son sağlayıcı async bir yöntem kullanıyor ve track'i doğrudan bekliyor (await). İstatistik adının biçimini, köşeli parantezli pacote.extract[${spec}] biçiminden, pacote.extract artı boşluk artı spec biçimine düzeltti ve bunun öteki iki örnektekiyle aynı örüntü olduğunu not etti. Tipin, daha okunaklı olduğu için dosyanın tepesinde içe aktarılmasını istedi; son kod, type PacoteProvider'ı depWalker.ts'nin tepesinde @nodesecure/tarball'dan içe aktarıyor. Bir kez kurma biçimi de onun açık sözleriyle isteğiydi: nesneyi muhtemelen bir kez kurup aynısını yeniden kullanmalıyız, her tarama için yenisini kurmak yerine.",
        ],
        outcome: [
          "PR, 31 Ocak 2026'da 8 commit ile merge edildi, #615'i kapattı ve minor bir changeset aldı. Belgelenmiş bir çekince de onunla gidiyor: changeset metni hâlâ extractFn diyor, oysa merge edilen kod PacoteProvider; çünkü changeset, incelemenin ürettiği yeniden tasarımdan önce yazılmıştı. Merge sonrasında fraxken, all-contributors üzerinden beni scanner deposuna katkıcı olarak ekledi.",
        ],
        lesson: [
          "Kayıt, her itiraza esasından cevap verildiğinde bir tasarımın tek bir inceleme içinde nasıl yeniden kurulabildiğini belgeliyor: geçirilen bir işlev, tüketen pakette ilan edilen, varsayılanı gerçek uygulama olan bir arayüze dönüştü. Ayrıca sürüm dokümantasyonunun bir sınırını belgeliyor: erken yazılmış bir changeset, incelemenin yerine koyduğu bir tasarımı anlatıyor olabilir; yani giden şeyin kaydı changeset değil, merge edilen diff.",
        ],
      },
    },
    "pr-624": {
      title: "repository bir metinken: scanner'da yük karşılaştırma düzeltmesi",
      metaTitle: "NodeSecure Scanner'da Metin Biçimli Repository Düzeltmesi | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, NodeSecure scanner'ın comparePayloads işlevini nasıl düzeltti: eski kod, repository'nin metin olabileceğini not eden bir FIXME taşıyordu; düzeltme, özel bir compareRepositories işlevi ekledi ve tipleri iki yönde genişletti.",
      tldr: "Hamed Mohamed, 1 Şubat 2026'da PR #624 olarak merge edilen katkısıyla NodeSecure scanner'a bir düzeltme getirdi. Eski comparePayloads kodu açık bir FIXME yorumu taşıyordu, \"repository can be a string\", package.json'ı metin biçimini kullanan gerçek bir pakete bağlantıyla; buna rağmen alanı, nesne varsayan yardımcılarla karşılaştırıyordu. Düzeltme, özel bir compareRepositories işlevi ekledi, tipleri iki yönde genişletti ve FIXME'yi kaldırdı.",
      changed:
        "Özel bir compareRepositories işlevi (bir taraf metinse doğrudan değer karşılaştırması, ikisi de nesneyse önce type sonra url karşılaştırması), FIXME yorumunun kaldırılması ve repository tiplerinin types.ts içinde ve karşılaştırma sonucu tipinde genişletilmesi.",
      sections: {
        problem: [
          "Bu sorun, PR var olmadan önce kodun kendisinin içinde belgeliydi. comparePayloads.ts'deki eski kod açık bir FIXME yorumu taşıyordu, \"repository can be a string\", package.json'ı metin biçimini kullanan gerçek bir pakete bağlantıyla; o nota rağmen alanı, type ve url'si olan bir nesne varsayan compareObjects yardımcılarıyla karşılaştırıyordu. DependencyVersion tipindeki repository alanı da yalnızca Repository olarak ilan edilmişti. Yani belgelenmiş kusur kesin: alanda gerçekte, ilan edilen tipten daha geniş bir tip var ve karşılaştırma dar olanı için yazılmış.",
        ],
        role: [
          "Düzeltmeyi ve testini tek commit ile ben yazdım. fraxken inceledi ve tip dönüşümleri (cast) hakkındaki iki sorusu, diff'te iki ayrı noktada sorulmuş olarak, işlevin son biçimini belirledi.",
        ],
        constraints: [
          "Tip tutarlılığı iki yönde birden hareket etmek zorundaydı: kaynak veri tipi ile karşılaştırma sonucu tipi birlikte genişletildi, yani işlevin girdileri ve çıktıları aynı gerçeği anlatıyor.",
          "Dönüşümlerin gitmesi gerekiyordu. Bir dönüşüm, derleyiciye, veri biçiminin çalışma zamanında değiştiği tam yerde denetimi bırakmasını söyler; daraltma, derleyicinin doğrulayabildiği typeof ile yapılmalıydı.",
        ],
        approach: [
          "Düzeltme, özel bir işlev: compareRepositories. Bir taraf metinse değerleri compareValues üzerinden doğrudan karşılaştırıyor; iki taraf da nesneyse önceki karşılaştırmayla devam ediyor, önce \"type\" sonra \"url\", ?? işleciyle birleştirerek. Metin koşulu OR olduğu için, AND değil, karışık bir çift, biri metin biri nesne, doğrudan değer karşılaştırması yolunu alıyor; kodun yazıldığı biçimiyle bu yol, çifti farklı olarak raporluyor.",
          "Tipler iki yerde tutarlı biçimde genişletildi: DependencyVersion.repository, isteğe bağlı Repository | string oldu ve karşılaştırma sonucu ValueComparison<Repository | string | undefined> oldu. FIXME yorumu silindi, çünkü yeni işlev onun belgelediği durumu ele alıyor.",
        ],
        review: [
          "İnceleme, dönüşümler üzerine döndü, iki kez. Ara sürümler as string | undefined ve as Repository gibi dönüşümler kullanıyordu ve fraxken ilk noktada gerekliliklerini sordu: tip dönüşümleri gerçekten gerekli mi, tip typeof sayesinde düzgünce daraltılmalı. Dönüşümleri kaldırıp tipin typeof denetimiyle daralmasına izin verdiğimi yanıtladıktan sonra, aynı soruyu ikinci noktada da sordu: dönüşümler burada da gerekli mi? Merge edilen son compareRepositories hiç dönüşüm içermiyor ve şu denetimle başlıyor: typeof original === \"string\" || typeof toCompare === \"string\".",
          "Belgelenmiş daha küçük bir an: bu PR'daki bir rebase sırasında küçük bir karışıklık yaşadığımı ve çözdüğümü bir yorumda not ettim. Bu, NodeSecure işimde kaydın rebase işlemeyi buradaki katkının tekrarlanan bir parçası olarak gösterdiği üçüncü bağlam.",
        ],
        outcome: [
          "PR, 1 Şubat 2026'da tek commit ile merge edildi, #623'ü kapattı ve @nodesecure/scanner için patch changeset aldı. repository alanı metin biçimini kullanan yükler artık nesne biçimiyle aynı işlev tarafından karşılaştırılıyor ve boşluğu belgeleyen FIXME, boşluk kapandığı için, yok.",
        ],
        lesson: [
          "Kayıt, koddaki bir FIXME yorumunun asıl issue olabileceğini belgeliyor: bu yorum gerçek bir paket örneği taşıyor ve kusuru belirtiyordu; düzeltme, yorumun istediğini uygulamak ve onu silmekti. Dönüşüm dersini de inceleyicinin kendi sözleriyle belgeliyor: bir biçim çalışma zamanında değiştiğinde doğru araç typeof daraltmasıdır; dönüşüm, sorunu çözmek yerine gizler.",
        ],
      },
    },
    "pr-languages": {
      title: "NodeSecure ekosisteminde Arapça ve Türkçe: beş pull request, tek konu",
      metaTitle: "NodeSecure Genelinde Arapça ve Türkçe Desteği | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, beş merge edilmiş pull request ile NodeSecure'un scanner'ına, CLI'ına ve js-x-ray uyarı metinlerine Arapça ve Türkçe'yi nasıl ekledi; ardından yeni dillerin ortaya çıkardığı dil etkinleştirme ve i18n sayfası sekmesi sorunlarını nasıl düzeltti.",
      tldr: "31 Ocak ile 5 Şubat 2026 arasında Hamed Mohamed, Arapça ve Türkçe'yi NodeSecure ekosistemine taşıyan beş pull request merge ettirdi: scanner PR #627 ve CLI PR #659 iki dili eksiksiz dil dosyaları olarak ekledi, js-x-ray PR #517 onları uyarı metinlerine ekledi, scanner PR #622 dil etkinleştirmeyi tek çağrıda çalışır hâle getirdi ve scanner PR #631 i18n dokümantasyon sayfasını, CLI bölümünün ilk yüklemede görünmesi için düzeltti. Her depo dilleri farklı kaydeder; aynı iki dil, üç farklı mekanizma gerektirdi.",
      changed:
        "Arapça (ar) ve Türkçe (tr), @nodesecure/i18n (scanner), CLI dil dosyaları ve js-x-ray uyarı metinlerinde eksiksiz dil olarak eklendi; setLocalLang üzerinde bir force seçeneği ve üretilen i18n dokümantasyon sayfasında bir ilk sekme düzeltmesi.",
      sections: {
        problem: [
          "NodeSecure'un kullanıcıya dönük metinleri İngilizce ve Fransızca yaşıyordu. Scanner'ın i18n paketi, CLI'ın arayüz metinleri ve js-x-ray'in uyarı metinleri; her birinin kendi dil dosyaları ve yeni bir dili kaydetmenin kendi yolu vardı. Yani Arapça ve Türkçe eklemek, üç kez tekrarlanan tek değişiklik değildi; aynı iki dil kodunda anlaşmak zorunda olan üç farklı bütünleştirme idi.",
          "İki takip kusuru da alanla birlikte geldi. Scanner'ın setLocalLang'i geçerli dili ayarlıyor ama etkinleştirmiyordu; bir tüketici dili ayarlayıp yine de onu alamayabiliyordu. Ve i18n paketinin üretilen dokümantasyon sayfası, sayfanın ilk aktif sekme durumu işaretlemeyle uyuşmadığı için, CLI bölümünü ilk yüklemede gizliyordu.",
        ],
        role: [
          "Beş pull request'in tamamını ben yazdım: üç dil eklemesi, etkinleştirme düzeltmesi ve sayfa düzeltmesi; testler ve changeset'ler dahil. İnceleyiciler her birini şekillendirdi: scanner işinde fraxken ve clemgbld, CLI ve js-x-ray dosyalarında fraxken.",
        ],
        constraints: [
          "Anahtar eşitliği, her i18n eklemesinin katı kısıtı: anahtarları eksik bir dil dosyası, o dilde arayüzü çalışma zamanında bozar. CLI dosyaları anahtar ağacının tamamını kapsamak zorundaydı; Arapça ve Türkçe dosyaların her birinde 239 satırın tamamı, İngilizce yapıyı birebir yansıtarak.",
          "Kayıt, her deponun kendi sisteminde eksiksiz olmalıydı: dosya olarak var olan ama paketin dil listesine, tip birleşimine ve testlerine kaydedilmemiş bir dil, kullanıcıların seçemediği bir dildir.",
        ],
        approach: [
          "Scanner'ın i18n paketinde (PR #627), Arapça ve Türkçe paketin kendi yoluyla, üç parçada kaydedildi: iki yeni dil dosyası, languages/index.ts içindeki languages nesnesine kayıtları ve constants.ts içindeki Languages tipine \"arabic\" ve \"turkish\" isimlerinin eklenmesi. Paketin birim testleri, kayıtlı diller üzerinde iddialar çalıştırıyor ve fraxken ilk sürümde i18n birim testlerinde başarısız iddialar bildirdi; ikinci commit, merge öncesinde onları düzeltti. Scanner'ın kendi uyarı bölümü de js-x-ray'inkinden küçük, 23'e karşı 17 anahtar; çünkü her paket kendi sözlüğünü tutuyor. CLI'da (PR #659) iş, her biri 239 satırlık iki eksiksiz dil dosyasıydı, anahtar ağacının tamamını kapsayarak; çünkü CLI, arayüz metinlerini dil başına dosyalardan çözüyor. Değiştirilen değerler taşıyan cümleler, scanner dilleriyle aynı tS etiketli şablonunu kullanıyor; ${0} ve ${1} yer tutucuları her dilin dilbilgisiyle birlikte hareket ediyor. Arapça dosya, max-len kuralı için bir eslint-disable yorumuyla açılıyor, çünkü uzun çeviri satırları doğası gereği satır uzunluğu sınırını aşıyor. fraxken'in PR üzerindeki tek esaslı inceleme yorumu biçimlendirmeyle ilgiliydi: her dosyanın sonunda boş bir satır. js-x-ray'de (PR #517), uyarı metinleri, dil başına 23 uyarı anahtarının tamamını taşıyan Arapça ve Türkçe dosyalar kazandı; mevcut İngilizce ve Fransızca dosyalarla anahtar anahtara eşleşerek.",
          "Etkinleştirme düzeltmesi (PR #622), scanner'ın i18n paketindeki setLocalLang'i değiştirdi: bir force bayrağı taşıyan seçenekler parametresi kazandı; böylece tek çağrı geçerli dili ayarlayıp etkinleştirebiliyor, önceden iki adım birbirinden kopabiliyordu. PR ayrıca paket dokümantasyonunu güncelledi ve changeset'i değişikliği minor olarak sınıflandırdı; yeni bir işlev değil, mevcut bir işlev üzerinde yeni bir seçenek.",
          "Sayfa düzeltmesi (PR #631) bu gruptaki en küçük değişiklik: iki dosya, dört satır eklendi ve dört satır kaldırıldı, hiç JavaScript yok. CLI tablosu, table-cli, ve onun İngilizce tbody'si, ilk sekme durumunun gerektirdiği active sınıfından yoksundu; düzeltme o sınıfı iki dosyaya da ekledi, şablon views/index.html ve üretilen index.html; çünkü yalnızca şablonu düzenlemek, o anda sunulan sayfayı değiştirmezdi ve yalnızca üretilen dosyayı düzenlemek, bir sonraki üretimde üzerine yazılırdı. Aynı PR bir sürüm kararı da taşıyor: bir changeset ile açılmıştı ve fraxken, web arayüzü paketin parçası olmadığı ve boşuna bir sürüm istemediği için, kaldırılmasını istedi.",
        ],
        review: [
          "Bu beş PR genelindeki inceleme kaydı, çoğunlukla az yorumlu onaylardan oluşuyor; bu, işlerin doğasına uyuyor: bir dil dosyasındaki risk eksiksizliktir ve eksiksizlik, yorumlarda tartışılmaktan çok anahtar eşitliği ve paket testleriyle mekanik olarak denetlenir. PR #622, inceleme yorumu olmadan iki onay aldı; oradaki tasarım sorusu, mevcut işleve bir seçenek mi ikinci bir işlev mi, merge edilen API'nin kendisinde görünür.",
          "Bu bölüme ait dürüst bir sınır var: çalışma, bu dosyaların yapısını, kaydını ve anahtar sayılarını belgeliyor. Arapça ve Türkçe metinler için ana dil konuşuru bir inceleme kaydı içermiyor; yani bu sayfa mühendislik olgularını, kapsamı ve kaydı ileri sürüyor, kaydın göstermediği bir inceleme süreci hakkında iddia taşımıyor.",
        ],
        outcome: [
          "Beş pull request'in tamamı 31 Ocak ile 5 Şubat 2026 arasında merge edildi: scanner'da #622 ve #627, CLI'da #659, js-x-ray'de #517 ve scanner'da #631. Arapça ve Türkçe artık scanner, CLI ve js-x-ray uyarı metinlerinde seçilebilir diller; dil etkinleştirme tek çağrıda çalışıyor ve i18n dokümantasyon sayfası, sekmesinin duyurduğu bölümle açılıyor.",
        ],
        lesson: [
          "Bu konu, üç veri noktasıyla tek bir i18n dersi öğretiyor: çok depolu bir ekosistemde bir dil bir kez eklenmez. Her paket bir kayıt mekanizmasına, bir tipe ve bir test paketine sahip; dil, ancak üçü de her depoda anlaştığında gerçekten var olur. İki küçük düzeltme ikinci dersi taşıyor: dil eklemek, asıl iki dilin hiç zorlamadığı kod yollarını, etkinleştirmeyi ve üretilen sayfaları, çalıştırır; kusurlar tam orada yüzeye çıkar.",
        ],
      },
    },

    "pr-767": {
      title: "Yanlış Node.js üzerinde başlamayı reddetmek: NodeSecure CLI için sürüm koruması",
      metaTitle: "NodeSecure CLI İçin Node.js Sürüm Koruması | Hamed Mohamed",
      metaDescription:
        "Hamed Mohamed, NodeSecure CLI'a bir başlangıç sürüm koruması nasıl ekledi: hafif bir ESM giriş dosyası, engines aralığını package.json'dan okuyor ve çalışan Node.js sürümünü, CLI kodu yüklenmeden önce semver ile denetliyor.",
      tldr: "Hamed Mohamed, 16 Haziran 2026'da PR #767 olarak merge edilen katkısıyla NodeSecure CLI'a bir başlangıç sürüm koruması ekledi; projedeki en güncel merge edilmiş pull request'i. CLI'ın iki bin girişi de artık hafif bir giriş dosyasına, bin/check-and-run.js'ye, işaret ediyor; tek statik içe aktarımı semver olan bu dosya, desteklenen aralığı package.json engines alanından okuyor, çalışan sürümü denetliyor ve ancak ondan sonra asıl giriş noktasını dinamik olarak içe aktarıyor. Böylece desteklenmeyen bir çalışma zamanı, sebep olarak sürümün söylendiği ön kapıda duruyor.",
      changed:
        "İki bin girişi de (node-secure ve nsecure) artık, çalışan Node.js sürümünü engines aralığına karşı semver.satisfies ile doğrulayan ve sonra asıl giriş noktasını dinamik olarak içe aktaran yeni hafif giriş dosyasına, bin/check-and-run.js'ye, işaret ediyor.",
      sections: {
        problem: [
          "PR metni tek satır: erken bir Node.js sürüm denetimi eklemek. Tartışmadaki kendi belgelenmiş yorumum, 13 Haziran 2026 tarihli, sorunun kalbini isimlendiriyor: kaygım, sürüm denetiminin statik içe aktarımlardan (static imports) önce çalışması gerektiğiydi. CLI'ın package.json'ı, gerekli sürüm aralığı olarak engines.node değerini ilan ediyor ama bin girişleri doğrudan bin/index.js'ye işaret ediyordu; yani ana giriş noktasının kendisinin içine yerleştirilen her denetim, ancak o girişin dosyaları ve bağımlılıkları çoktan yüklendikten sonra çalışırdı.",
        ],
        role: [
          "Sarmalayıcıyı, bin bağlantısını ve testleri ben uyguladım. Sarmalayıcının son biçimi açık tartışmada üretildi: bakımcı fraxken modül biçimimi düzeltti ve JSON yükleme sözdizimini verdi; topluluk inceleyicisi rupayon123, aynı başlıkta ele alınıp bir kenara bırakılan bir alternatif önerdi.",
        ],
        constraints: [
          "Denetim, CLI'ın statik içe aktarımları çözülmeden önce çalışmak zorundaydı. ESM'de statik içe aktarımlar, modül gövdesi çalışmadan önce çözülür; yani ağır bir giriş noktasından önce gelmesi gereken bir koruma, ayrı ve hafif bir giriş dosyasında yaşamak zorunda, asıl giriş korama geçtikten sonra dinamik içe aktarımla yüklenerek.",
          "Desteklenen aralık, zaten var olan bildirimden, package.json engines alanından, gelmek zorundaydı; böylece koruma ile yayımlanmış şart asla birbirinden kopamaz.",
        ],
        approach: [
          "Yeni giriş dosyası bin/check-and-run.js ve package.json'daki iki bin girişi de, node-secure ve nsecure, artık bin/index.js yerine ona işaret ediyor. Sıralaması son diff'te satır satır belgeli: tek statik içe aktarımı semver; package.json'ı, bir JSON içe aktarım özelliğiyle dinamik içe aktararak yüklüyor, await import(\"../package.json\", { with: { type: \"json\" } }); process.versions.node değerini packageJSON.engines.node ile semver.satisfies üzerinden karşılaştırıyor; denetim başarısızsa gerekli aralığı ve geçerli sürümü içeren bir hata iletisi yazdırıyor ve process.exit(1) ile çıkıyor; başarılıysa await import(\"./index.js\") çalıştırıyor.",
          "JSON içe aktarım özelliği biçimi, tartışmada fraxken'in hazır kodla birlikte birebir önerisiydi, 13 Haziran 2026 tarihli. Aralığı çalışma zamanında package.json'dan okumak, gelecekteki bir engines değişikliğinin korumayı kendiliğinden güncellemesi demek; senkron tutulacak ikinci bir aralık kopyası yok.",
        ],
        review: [
          "İki alternatif açıkta ele alındı ve bir kenara bırakıldı; ikisi de belgeli. İlki kendi sunduğum biçimdi: sarmalayıcıyı CommonJS ile uygulamıştım ve fraxken, aynı şeyi ESM ile uygulamak yerine CommonJS'e zorlamamın özel bir sebebi olup olmadığını doğrudan sordu. Paketin kendisi ESM, package.json'ı \"type\": \"module\" taşıyor; yani bir CommonJS sarmalayıcı, ESM bir pakette yabancı bir gövde olurdu.",
          "İkincisi topluluk inceleyicisi rupayon123'den geldi: package.json'ı okumak için createRequire kullanan, korumayı CommonJS olmadan giriş noktasından önce tutan, eksiksiz kodlu bir ESM alternatifi önerdi. fraxken, createRequire'a gerek olmadığını, ESM dinamik içe aktarımıyla type json biçiminin işi gördüğünü yanıtladı ve son biçimi gönderdi. Aynı başlıktaki belgelenmiş yanıtım gerekçeye katıldı: temel kaygı, denetimin statik içe aktarımlardan önce zamanlanmasıydı, dinamik içe aktarım bunu temizce çözüyor; type json biçimini createRequire'a yeğleyip değişikliği gönderdim. Son diff, değişikliğin gerçekten yapıldığını doğruluyor.",
        ],
        outcome: [
          "PR, 16 Haziran 2026'da 3 commit ile merge edildi ve #763'ü kapattı. Sarmalayıcının kendisi de test ediliyor, yalnızca giriş noktası değil: diff, yeni ve değiştirilmiş test dosyaları taşıyor, test/process/check-and-run.js ve test/commands/bin.test.js. Belgelenmiş bir süreç notu: changeset botu, PR'ın changeset'i olmadığı ve merge'in bir sürüm artışı (version bump) tetiklemeyeceği konusunda uyardı; PR kaydı, merge öncesinde bakımcıdan buna bir itiraz göstermiyor. On altı NodeSecure pull request'imden Haziran 2026'da açılıp merge edilen tek o; öteki on beşi Ocak ve Şubat'ta indi.",
        ],
        lesson: [
          "Kayıt, ESM yürütme sırası mekanizmasını bu PR'ın uyguladığı biçimiyle belgeliyor: statik içe aktarımlar bir modülün gövdesi çalışmadan önce çözülür; yani ağır bir giriş noktasından önce gelmesi gereken koruma, kendi hafif giriş dosyasında yaşar ve asıl giriş, koruma geçtikten sonra yalnızca dinamik içe aktarım yoluyla yüklenir. Ayrıca şunu belgeliyor: açık bir tartışma, katkıcı, topluluk inceleyicisi ve bakımcı tek yorum başlığında, 8 ile 13 Haziran 2026 arasında, bir çözümün son biçimini üretebilir.",
        ],
      },
    },
  },
};
