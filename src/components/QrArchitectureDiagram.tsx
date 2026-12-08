type Locale = "en" | "tr" | "ar";

type Step = { title: string; detail: string };

const COPY: Record<
  Locale,
  { heading: string; steps: Step[]; caption: string; diagramLabel: string }
> = {
  en: {
    heading: "How one check-in flows",
    diagramLabel:
      "Flow diagram: student scan, token check, Redis hot path, PostgreSQL record, automatic report",
    steps: [
      {
        title: "Student scans the QR code",
        detail: "Token rotates every 15 seconds, signed server-side",
      },
      {
        title: "Signature check and geofence",
        detail: "Under 0.2 ms, within 50 to 200 m of the classroom",
      },
      {
        title: "Redis hot path",
        detail: "O(1) session lookup, duplicate-scan guard",
      },
      {
        title: "PostgreSQL record",
        detail: "Behind the circuit breaker, with automatic fallback",
      },
      {
        title: "Automatic report",
        detail: "Dashboard and export by class, department, date",
      },
    ],
    caption:
      "Result: API latency 94.91 ms to 1.53 ms, 98% lower. Throughput 653 requests per second, circuit breaker with automatic fallback.",
  },
  tr: {
    heading: "Bir yoklama nasıl işliyor",
    diagramLabel:
      "Akış şeması: öğrenci taraması, token kontrolü, Redis hattı, PostgreSQL kaydı, otomatik rapor",
    steps: [
      {
        title: "Öğrenci QR kodu okutur",
        detail: "Token her 15 saniyede yenilenir, sunucuda imzalanır",
      },
      {
        title: "İmza doğrulama ve konum kontrolü",
        detail: "0,2 ms altında, sınıfa 50-200 m mesafede",
      },
      {
        title: "Redis önbellek hattı",
        detail: "O(1) oturum sorgusu, çift tarama koruması",
      },
      {
        title: "PostgreSQL kaydı",
        detail: "Devre kesici arkasında, otomatik yedek tamponla",
      },
      {
        title: "Otomatik rapor",
        detail: "Panel ve dışa aktarım: ders, bölüm, tarih bazında",
      },
    ],
    caption:
      "Sonuç: API gecikmesi 94,91 ms'den 1,53 ms'ye, %98 daha hızlı. 653 istek/saniye, otomatik yedekli devre kesici.",
  },
  ar: {
    heading: "كيف تتم عملية تسجيل الحضور",
    diagramLabel:
      "مخطط التدفق: مسح الطالب، التحقق من الرمز، مسار Redis، التسجيل في PostgreSQL، التقرير التلقائي",
    steps: [
      {
        title: "الطالب يمسح رمز QR",
        detail: "الرمز يتجدد كل 15 ثانية وموقّع من الخادم",
      },
      {
        title: "التحقق من التوقيع والنطاق الجغرافي",
        detail: "أقل من 0.2 مللي ثانية، ضمن 50-200 متر من القاعة",
      },
      {
        title: "مسار Redis السريع",
        detail: "بحث فوري عن الجلسة ومنع المسح المكرر",
      },
      {
        title: "التسجيل في PostgreSQL",
        detail: "خلف قاطع الدائرة مع بديل تلقائي",
      },
      {
        title: "تقرير تلقائي",
        detail: "لوحة متابعة وتصدير حسب المادة والقسم والتاريخ",
      },
    ],
    caption:
      "النتيجة: زمن الاستجابة من 94.91 إلى 1.53 مللي ثانية، أسرع بنسبة 98%. 653 طلباً في الثانية، وقاطع دائرة برجوع تلقائي.",
  },
};

const STEP_LABEL: Record<Locale, string> = {
  en: "Step",
  tr: "Adım",
  ar: "الخطوة",
};

const BOX_H = 96;
const GAP = 32;
const BOX_W = 464;
const BOX_X = 8;

export default function QrArchitectureDiagram({ lang }: { lang: string }) {
  const locale: Locale = lang === "tr" ? "tr" : lang === "ar" ? "ar" : "en";
  const copy = COPY[locale];
  const height = copy.steps.length * (BOX_H + GAP) - GAP + 16;

  return (
    <div id="qr-architecture">
      <h2 className="section-label mb-6">{copy.heading}</h2>
      <svg
        viewBox={`0 0 480 ${height}`}
        className="w-full max-w-2xl mx-auto"
        role="img"
        aria-label={copy.diagramLabel}
      >
        <defs>
          <marker
            id="qr-flow-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" className="fill-accent" />
          </marker>
        </defs>
        {copy.steps.map((step, i) => {
          const y = i * (BOX_H + GAP);
          return (
            <g key={step.title}>
              <rect
                x={BOX_X}
                y={y}
                width={BOX_W}
                height={BOX_H}
                rx="12"
                className="fill-accent/5 stroke-accent"
                strokeWidth="1.5"
              />
              <text
                x="240"
                y={y + 26}
                textAnchor="middle"
                className="fill-accent"
                fontSize="11"
                fontFamily="var(--font-mono)"
                letterSpacing="2"
              >
                {`${STEP_LABEL[locale]} ${i + 1}`.toUpperCase()}
              </text>
              <text
                x="240"
                y={y + 54}
                textAnchor="middle"
                className="fill-foreground"
                fontSize="17"
                fontWeight="700"
              >
                {step.title}
              </text>
              <text
                x="240"
                y={y + 78}
                textAnchor="middle"
                className="fill-muted-foreground"
                fontSize="13"
              >
                {step.detail}
              </text>
              {i < copy.steps.length - 1 && (
                <line
                  x1="240"
                  y1={y + BOX_H + 4}
                  x2="240"
                  y2={y + BOX_H + GAP - 4}
                  className="stroke-accent"
                  strokeWidth="2"
                  markerEnd="url(#qr-flow-arrow)"
                />
              )}
            </g>
          );
        })}
      </svg>
      <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
        {copy.caption}
      </p>
    </div>
  );
}
