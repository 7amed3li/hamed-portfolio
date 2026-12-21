export type ClinicLang = "en" | "ar" | "tr";

export const clinicLanding = {
  en: {
    pilotBadge: "First clinic pilot open in Istanbul",
    shotsTitle: "The desk your team actually uses",
    shotsIntro:
      "Real screens from the built system, in Arabic as your patients and coordinators see them. Fictional clinic data only, no patient information.",
    shots: [
      { src: "/clinic-whatsapp/intake.webp", alt: "Arabic WhatsApp intake conversation with treatment quick replies", cap: "Arabic intake: treatment, country, timing, consent" },
      { src: "/clinic-whatsapp/summary.webp", alt: "Staff summary panel for an Arabic clinic inquiry", cap: "Staff summary: next step, owner and deadline" },
      { src: "/clinic-whatsapp/login.webp", alt: "Staff login screen in Arabic with role based access", cap: "Staff login: roles for owner, manager, coordinator, doctor" },
      { src: "/clinic-whatsapp/passkey.webp", alt: "Passkey sign in screen in Arabic", cap: "Passkey sign-in with MFA recovery codes" },
    ],
    safetyTitle: "Safety boundaries, written into the system",
    safety: [
      "No diagnosis, no X-ray or lab interpretation, no outcome promises",
      "No invented prices: quotes come from your approved list and doctor approval",
      "Human handoff for medical, urgent, complaint or unclear messages",
      "Recorded opt-in before outreach, STOP ends messages immediately",
      "24-hour WhatsApp window respected, approved templates outside it",
      "Clinic data isolated per clinic, encrypted files and encrypted backups",
    ],
    pilotTitle: "14-day paid pilot, measured against your baseline",
    pilotSteps: [
      "Baseline: current Arabic inquiries, reply times, lost conversations",
      "Setup: your number, your approved services, prices and answers",
      "14 days on real inquiries with a daily reply-time and handoff report",
      "Day 14 decision: continue, adjust scope, or stop, with the report yours",
    ],
    pilotNote:
      "Pilot price is fixed in writing for one agreed scope, at least half before setup. Full setup typically TRY 15,000 to 35,000 and monthly maintenance TRY 5,000 to 12,000. No VAT is added to quoted prices. Meta message fees stay on the clinic account with an agreed monthly cap.",
    cta: "Ask about the clinic pilot on WhatsApp",
    msg: "Hi Hamed, I run a clinic in Istanbul and I want to ask about the 14-day Clinic WhatsApp pilot.",
  },
  ar: {
    pilotBadge: "أول تجربة عيادة مفتوحة في إسطنبول",
    shotsTitle: "المكتب الذي يستخدمه فريقك فعلاً",
    shotsIntro:
      "شاشات حقيقية من النظام المبني، بالعربية كما يراها مرضاك ومنسقوك. بيانات عيادة وهمية فقط، ولا معلومات مرضى.",
    shots: [
      { src: "/clinic-whatsapp/intake.webp", alt: "محادثة استقبال واتساب بالعربية بأزرار علاج سريعة", cap: "استقبال عربي: علاج وبلد وتوقيت وموافقة" },
      { src: "/clinic-whatsapp/summary.webp", alt: "لوحة ملخص موظف لاستفسار عيادة عربي", cap: "ملخص الموظف: خطوة تالية ومسؤول ومهلة" },
      { src: "/clinic-whatsapp/login.webp", alt: "شاشة دخول الموظفين بالعربية بصلاحيات حسب الدور", cap: "دخول الموظفين: مالك ومدير ومنسق وطبيب" },
      { src: "/clinic-whatsapp/passkey.webp", alt: "شاشة الدخول بمفتاح مرور بالعربية", cap: "دخول بمفتاح مرور وأكواد استرجاع للتحقق" },
    ],
    safetyTitle: "حدود أمان مكتوبة داخل النظام",
    safety: [
      "لا تشخيص ولا تفسير أشعة أو تحاليل ولا وعود بنتائج",
      "لا أسعار مخترعة: العروض من قائمتك المعتمدة وبموافقة الطبيب",
      "تحويل لإنسان في الرسائل الطبية والعاجلة والشكاوى وغير الواضحة",
      "موافقة مسجلة قبل أي تواصل، وSTOP ينهي الرسائل فوراً",
      "احترام نافذة واتساب 24 ساعة وقوالب معتمدة خارجها",
      "بيانات كل عيادة معزولة وملفات ونسخ احتياطي مشفرة",
    ],
    pilotTitle: "تجربة مدفوعة 14 يوماً تقاس على أساسك الحالي",
    pilotSteps: [
      "الأساس: استفساراتك العربية الحالية وأزمنة الرد والمحادثات الضائعة",
      "الإعداد: رقمك وخدماتك وأسعارك وإجاباتك المعتمدة",
      "14 يوماً على استفسارات حقيقية بتقرير يومي لزمن الرد والتحويلات",
      "قرار اليوم 14: إكمال أو تعديل نطاق أو توقف، والتقرير لك",
    ],
    pilotNote:
      "سعر التجربة ثابت كتابة لنطاق واحد متفق، ونصفه على الأقل قبل الإعداد. الإعداد الكامل عادة بين 15,000 و35,000 ليرة والصيانة الشهرية بين 5,000 و12,000 ليرة. لا تضاف ضريبة قيمة مضافة إلى الأسعار المعروضة. رسوم رسائل Meta تبقى على حساب العيادة بحد شهري متفق.",
    cta: "اسأل عن تجربة العيادة على واتساب",
    msg: "مرحباً حامد، أدير عيادة في إسطنبول وأريد السؤال عن تجربة مكتب واتساب للعيادات لمدة 14 يوماً.",
  },
  tr: {
    pilotBadge: "İstanbul'da ilk klinik pilotu açık",
    shotsTitle: "Ekibinizin gerçekten kullandığı masa",
    shotsIntro:
      "Kurulan sistemden gerçek ekranlar, hastalarınızın ve koordinatörlerinizin gördüğü gibi Arapça. Yalnızca kurgusal klinik verisi, hasta bilgisi yok.",
    shots: [
      { src: "/clinic-whatsapp/intake.webp", alt: "Tedavi hızlı cevaplarıyla Arapça WhatsApp karşılama konuşması", cap: "Arapça karşılama: tedavi, ülke, zaman, onay" },
      { src: "/clinic-whatsapp/summary.webp", alt: "Arapça klinik sorusu için personel özeti paneli", cap: "Personel özeti: sonraki adım, sorumlu ve süre" },
      { src: "/clinic-whatsapp/login.webp", alt: "Rol bazlı erişimle Arapça personel giriş ekranı", cap: "Personel girişi: sahip, yönetici, koordinatör, doktor" },
      { src: "/clinic-whatsapp/passkey.webp", alt: "Arapça geçiş anahtarıyla giriş ekranı", cap: "Kurtarma kodlarıyla geçiş anahtarı girişi" },
    ],
    safetyTitle: "Sisteme yazılı güvenlik sınırları",
    safety: [
      "Tanı yok, röntgen veya laboratuvar yorumu yok, sonuç vaadi yok",
      "Uydurma fiyat yok: teklifler onaylı listenizden ve doktor onayıyla",
      "Tıbbi, acil, şikayet veya belirsiz mesajlarda insana devir",
      "İletişimden önce kayıtlı onay, STOP mesajları hemen bitirir",
      "24 saat WhatsApp penceresi ve dışında onaylı şablonlar",
      "Klinik verisi izole, dosyalar ve yedekler şifreli",
    ],
    pilotTitle: "Bazınızla ölçülen 14 gün ücretli pilot",
    pilotSteps: [
      "Baz: mevcut Arapça sorularınız, cevap süreleri, kaybolan konuşmalar",
      "Kurulum: numaranız, onaylı hizmet, fiyat ve cevaplarınız",
      "Gerçek sorularda 14 gün, günlük cevap süresi ve devir raporu",
      "14. gün kararı: devam, kapsam değişimi veya durma, rapor sizin",
    ],
    pilotNote:
      "Pilot fiyatı tek anlaşılan kapsam için yazılı sabittir, en az yarısı kurulumdan önce. Tam kurulum genellikle ₺15.000 ile ₺35.000, aylık bakım ₺5.000 ile ₺12.000 arasındadır. Fiyatlara KDV eklenmez. Meta mesaj ücretleri anlaşılan aylık sınırla klinik hesabında kalır.",
    cta: "Klinik pilotunu WhatsApp'tan sorun",
    msg: "Merhaba Hamed, İstanbul'da bir klinik yönetiyorum ve 14 günlük Klinik WhatsApp pilotu hakkında bilgi almak istiyorum.",
  },
} as const;
