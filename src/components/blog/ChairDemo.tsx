'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { variantSrcSet, variantUrl } from '@/lib/image-variants'

type Lang = 'en' | 'tr' | 'ar'
type Status = 'idle' | 'loading' | 'ready' | 'error' | 'context-lost'
type Stage = 1 | 2 | 3 | 4 | 5

// Demo product data. In a real store this object comes from the shop
// database or API, never from article text, so the price on the page can
// never drift from the price at checkout.
const PRODUCT = {
  basePrice: 1290,
  currency: 'TRY',
  fabrics: [
    { id: 'green-linen', color: 0x2e5c3e, roughness: 0.92, priceDelta: 0 },
    { id: 'beige-boucle', color: 0xd9c7a7, roughness: 1, priceDelta: 120 },
    { id: 'terracotta-velvet', color: 0xb4552d, roughness: 0.65, priceDelta: 240 },
  ],
  woods: [
    { id: 'walnut', color: 0x6b4423, roughness: 0.55, priceDelta: 0 },
    { id: 'oak', color: 0xb08a56, roughness: 0.62, priceDelta: 90 },
    { id: 'black', color: 0x2b2b2e, roughness: 0.48, priceDelta: 60 },
  ],
} as const

type FabricId = (typeof PRODUCT.fabrics)[number]['id']
type WoodId = (typeof PRODUCT.woods)[number]['id']
type PartId = 'seat' | 'back' | 'arm' | 'frame'

const copy = {
  en: {
    titles: {
      1: 'Live result, level 1: the chair viewer',
      2: 'Live result, level 2: change fabric and wood',
      3: 'Live result, level 3: tap a part',
      4: 'Live result, level 4: share your chair',
      5: 'Live result, level 5: production build',
    },
    intros: {
      1: 'Nothing 3D loads until you press the button. Then drag to orbit the chair.',
      2: 'Load the chair, then switch fabric and wood finish with plain HTML buttons.',
      3: 'Load the chair, then tap the seat, back, arms or frame, or use the list and keyboard.',
      4: 'Choose fabric and wood, copy the link, and it opens the same chair for anyone.',
      5: 'The same viewer with real renderer metrics and a quality switch for weak devices.',
    },
    load: 'Load the 3D chair',
    loading: 'Loading chair',
    unload: 'Unload demo',
    retry: 'Try again',
    fabric: 'Fabric',
    wood: 'Wood finish',
    fabrics: { 'green-linen': 'Green linen', 'beige-boucle': 'Beige boucle', 'terracotta-velvet': 'Terracotta velvet' },
    woods: { walnut: 'Walnut', oak: 'Oak', black: 'Black stain' },
    parts: { seat: 'Seat', back: 'Back', arm: 'Arms', frame: 'Frame and legs' },
    partNotes: {
      seat: 'Seat: firm foam over elastic webbing, fabric cover removable for washing.',
      back: 'Back: curved cushion tilted for reading, same fabric as the seat.',
      arm: 'Arms: padded rests at table height, fabric wrapped over foam.',
      frame: 'Frame and legs: solid wood, the finish you pick applies here only.',
    },
    selected: 'Selected part',
    none: 'No part selected yet.',
    summary: 'Your chair',
    price: 'Demo price from product data',
    copyLink: 'Copy share link',
    copied: 'Link copied',
    whatsapp: 'Share on WhatsApp',
    metrics: 'Show metrics',
    hideMetrics: 'Hide metrics',
    drawCalls: 'Draw calls',
    triangles: 'Triangles',
    modelSize: 'Model download',
    quality: 'Quality',
    qualityHigh: 'High',
    qualityLow: 'Low',
    error: 'The demo could not load. Check your connection and try again, or reload the page. The poster and article still carry the result.',
    context: 'WebGL context was lost. The poster is back so the page stays usable.',
    source: 'Model source: generated locally for this series, five named parts, 30,288 triangles, two 1024 by 1024 procedural textures, shipped as a 159 KB Meshopt file. No client asset.',
    canvas: 'Interactive 3D armchair. Use the buttons below for keyboard control.',
  },
  tr: {
    titles: {
      1: 'Canlı sonuç, seviye 1: koltuk görüntüleyici',
      2: 'Canlı sonuç, seviye 2: kumaş ve ahşap değiştirin',
      3: 'Canlı sonuç, seviye 3: bir parçaya dokunun',
      4: 'Canlı sonuç, seviye 4: koltuğunuzu paylaşın',
      5: 'Canlı sonuç, seviye 5: üretim sürümü',
    },
    intros: {
      1: 'Düğmeye basmadan hiçbir 3D yüklenmez. Sonra sürükleyerek koltuğu döndürün.',
      2: 'Koltuğu yükleyin, sonra düz HTML düğmeleriyle kumaşı ve ahşap kaplamayı değiştirin.',
      3: 'Koltuğu yükleyin, sonra oturma, sırt, kollar ya da iskelete dokunun ya da liste ve klavyeyi kullanın.',
      4: 'Kumaş ve ahşabı seçin, bağlantıyı kopyalayın, herkes için aynı koltuk açılır.',
      5: 'Aynı görüntüleyici, gerçek çizim ölçümleri ve zayıf cihazlar için kalite anahtarıyla.',
    },
    load: '3D koltuğu yükle',
    loading: 'Koltuk yükleniyor',
    unload: 'Demoyu kaldır',
    retry: 'Tekrar dene',
    fabric: 'Kumaş',
    wood: 'Ahşap kaplama',
    fabrics: { 'green-linen': 'Yeşil keten', 'beige-boucle': 'Bej bukle', 'terracotta-velvet': 'Terracotta kadife' },
    woods: { walnut: 'Ceviz', oak: 'Meşe', black: 'Siyah boya' },
    parts: { seat: 'Oturma', back: 'Sırt', arm: 'Kollar', frame: 'İskelet ve ayaklar' },
    partNotes: {
      seat: 'Oturma: elastik kayış üzerinde sert sünger, kumaş kılıf yıkanmak için çıkarılabilir.',
      back: 'Sırt: okuma için eğimli kavisli yastık, oturmayla aynı kumaş.',
      arm: 'Kollar: masa yüksekliğinde yastıklı kolçaklar, sünger üzeri kumaş.',
      frame: 'İskelet ve ayaklar: masif ahşap, seçtiğiniz kaplama yalnızca buraya uygulanır.',
    },
    selected: 'Seçilen parça',
    none: 'Henüz parça seçilmedi.',
    summary: 'Koltuğunuz',
    price: 'Ürün verisinden demo fiyatı',
    copyLink: 'Paylaşım bağlantısını kopyala',
    copied: 'Bağlantı kopyalandı',
    whatsapp: "WhatsApp'ta paylaş",
    metrics: 'Ölçümleri göster',
    hideMetrics: 'Ölçümleri gizle',
    drawCalls: 'Çizim çağrısı',
    triangles: 'Üçgen',
    modelSize: 'Model indirme boyutu',
    quality: 'Kalite',
    qualityHigh: 'Yüksek',
    qualityLow: 'Düşük',
    error: 'Demo yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin ya da sayfayı yenileyin. Poster ve makale sonucu yine taşıyor.',
    context: 'WebGL bağlamı kayboldu. Sayfa kullanılabilir kalsın diye poster geri geldi.',
    source: 'Model kaynağı: bu seri için yerel olarak üretildi, beş adlandırılmış parça, 30.288 üçgen, iki adet 1024 x 1024 prosedürel doku, 159 KB Meshopt dosyası olarak sunuluyor. Müşteri varlığı değil.',
    canvas: 'Etkileşimli 3D koltuk. Klavye kontrolü için aşağıdaki düğmeleri kullanın.',
  },
  ar: {
    titles: {
      1: 'النتيجة الحية، المستوى الأول: عارض الكرسي',
      2: 'النتيجة الحية، المستوى الثاني: غير القماش والخشب',
      3: 'النتيجة الحية، المستوى الثالث: اضغط على جزء',
      4: 'النتيجة الحية، المستوى الرابع: شارك كرسيك',
      5: 'النتيجة الحية، المستوى الخامس: نسخة الإنتاج',
    },
    intros: {
      1: 'لا يتحمل أي بعد ثلاثي قبل ضغط الزر. بعدها اسحب لتدوير الكرسي.',
      2: 'حمّل الكرسي، ثم بدّل القماش وتشطيب الخشب بأزرار HTML عادية.',
      3: 'حمّل الكرسي، ثم اضغط على المقعد أو الظهر أو المساند أو الإطار، أو استخدم القائمة ولوحة المفاتيح.',
      4: 'اختر القماش والخشب وانسخ الرابط، وسيفتح نفس الكرسي عند أي شخص.',
      5: 'نفس العارض مع قياسات رسم حقيقية ومفتاح جودة للأجهزة الضعيفة.',
    },
    load: 'حمّل الكرسي ثلاثي الأبعاد',
    loading: 'جار تحميل الكرسي',
    unload: 'ألغ تحميل الديمو',
    retry: 'حاول مرة أخرى',
    fabric: 'القماش',
    wood: 'تشطيب الخشب',
    fabrics: { 'green-linen': 'كتان أخضر', 'beige-boucle': 'بوكلية بيج', 'terracotta-velvet': 'مخمل طيني' },
    woods: { walnut: 'جوز', oak: 'بلوط', black: 'صبغة سوداء' },
    parts: { seat: 'المقعد', back: 'الظهر', arm: 'المساند', frame: 'الإطار والأرجل' },
    partNotes: {
      seat: 'المقعد: إسفنج صلب فوق أحزمة مرنة، وغطاء القماش قابل للفك للغسيل.',
      back: 'الظهر: وسادة منحنية مائلة للقراءة، بنفس قماش المقعد.',
      arm: 'المساند: مساند مبطنة بارتفاع الطاولة، قماش فوق إسفنج.',
      frame: 'الإطار والأرجل: خشب مصمت، والتشطيب الذي تختاره يطبق هنا فقط.',
    },
    selected: 'الجزء المختار',
    none: 'لم يتم اختيار جزء بعد.',
    summary: 'كرسيك',
    price: 'سعر تجريبي من بيانات المنتج',
    copyLink: 'انسخ رابط المشاركة',
    copied: 'تم نسخ الرابط',
    whatsapp: 'شارك على واتساب',
    metrics: 'أظهر القياسات',
    hideMetrics: 'أخف القياسات',
    drawCalls: 'طلبات الرسم',
    triangles: 'المثلثات',
    modelSize: 'حجم تحميل النموذج',
    quality: 'الجودة',
    qualityHigh: 'عالية',
    qualityLow: 'منخفضة',
    error: 'تعذر تحميل الديمو. تحقق من الاتصال وحاول مرة أخرى، أو حدّث الصفحة. الصورة الثابتة والمقال ما زالا يعرضان النتيجة.',
    context: 'فقد سياق WebGL. عادت الصورة الثابتة حتى تظل الصفحة قابلة للاستخدام.',
    source: 'مصدر النموذج: مولد محليا لهذه السلسلة، خمسة أجزاء مسماة، 30,288 مثلثا، وخامتان إجرائيتان 1024 في 1024، ويقدم كملف Meshopt بحجم 159 KB. ليس أصلا لعميل.',
    canvas: 'كرسي تفاعلي ثلاثي الأبعاد. استخدم الأزرار بالأسفل للتحكم بلوحة المفاتيح.',
  },
} as const

type LoadStage = 'import' | 'webgl' | 'model-fetch' | 'parse' | 'render'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function withRetry<T>(stage: LoadStage, attempts: number, run: (attempt: number) => Promise<T>): Promise<T> {
  let lastError: unknown
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      return await run(attempt)
    } catch (error) {
      lastError = error
      console.warn(`[chair-demo] stage=${stage} attempt=${attempt + 1} failed`, error)
      if (attempt < attempts - 1) await delay(700 * (attempt + 1))
    }
  }
  throw lastError
}

type DemoApi = {
  applyFabric: (id: FabricId) => void
  applyWood: (id: WoodId) => void
  selectPart: (part: PartId | null) => void
  setQuality: (high: boolean) => void
  dispose: () => void
}

const PART_FOCUS: Record<PartId, { target: [number, number, number]; distance: number }> = {
  seat: { target: [0, 0.47, 0], distance: 1.7 },
  back: { target: [0, 0.85, -0.25], distance: 1.8 },
  arm: { target: [0.37, 0.62, 0], distance: 1.6 },
  frame: { target: [0, 0.25, 0], distance: 1.9 },
}

export default function ChairDemo({ lang = 'en', stage = 1 }: { lang?: Lang; stage?: Stage }) {
  const t = copy[lang]
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const apiRef = useRef<DemoApi | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [progress, setProgress] = useState(0)
  const [fabric, setFabric] = useState<FabricId>('green-linen')
  const [wood, setWood] = useState<WoodId>('walnut')
  const [part, setPart] = useState<PartId | null>(null)
  const [showMetrics, setShowMetrics] = useState(false)
  const [metrics, setMetrics] = useState({ calls: 0, triangles: 0, bytes: 0 })
  const [qualityHigh, setQualityHigh] = useState(true)
  const [copied, setCopied] = useState(false)
  const [errorCode, setErrorCode] = useState<string | null>(null)
  const [session, setSession] = useState(0)

  // A shared link carries the choice in the URL. It is read when the demo
  // loads, so the receiver opens the same fabric, wood and part.
  const readSharedState = () => {
    const params = new URLSearchParams(window.location.search)
    const f = params.get('fabric')
    const w = params.get('wood')
    const p = params.get('part')
    const nextFabric = PRODUCT.fabrics.some((item) => item.id === f) ? (f as FabricId) : fabric
    const nextWood = PRODUCT.woods.some((item) => item.id === w) ? (w as WoodId) : wood
    const nextPart = p === 'seat' || p === 'back' || p === 'arm' || p === 'frame' ? p : part
    setFabric(nextFabric)
    setWood(nextWood)
    setPart(nextPart)
    return { nextFabric, nextWood, nextPart }
  }

  const unload = useCallback(() => {
    apiRef.current?.dispose()
    apiRef.current = null
    setStatus('idle')
    setProgress(0)
    setErrorCode(null)
    setSession((value) => value + 1)
  }, [])

  useEffect(() => () => apiRef.current?.dispose(), [])

  const load = async () => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap || status === 'loading') return
    apiRef.current?.dispose()
    apiRef.current = null
    setStatus('loading')
    setProgress(0)
    setErrorCode(null)
    const shared = readSharedState()
    let loadStage: LoadStage = 'import'
    let renderer: InstanceType<typeof import('three').WebGLRenderer> | null = null
    let rendererCreated = false
    try {
      const [THREE, controlsModule, loaderModule, meshoptModule, roomModule] = await withRetry('import', 3, () => Promise.all([
        import('three'),
        import('three/addons/controls/OrbitControls.js'),
        import('three/addons/loaders/GLTFLoader.js'),
        import('three/addons/libs/meshopt_decoder.module.js'),
        import('three/addons/environments/RoomEnvironment.js'),
      ]))

      loadStage = 'webgl'
      const smallScreen = window.innerWidth < 640
      const attributeSets = [
        { canvas, antialias: !smallScreen, powerPreference: 'default' as const, failIfMajorPerformanceCaveat: false },
        { canvas, antialias: false, powerPreference: 'low-power' as const, failIfMajorPerformanceCaveat: false },
        { canvas, antialias: false, failIfMajorPerformanceCaveat: false },
      ]
      let rendererError: unknown = null
      for (const attributes of attributeSets) {
        try {
          renderer = new THREE.WebGLRenderer(attributes)
          rendererError = null
          break
        } catch (error) {
          rendererError = error
          console.warn('[chair-demo] stage=webgl attribute set rejected', attributes, error)
        }
      }
      if (!renderer) throw rendererError instanceof Error ? rendererError : new Error('WebGL context creation failed')
      rendererCreated = true
      const activeRenderer = renderer
      const gl = activeRenderer.getContext()
      console.info(`[chair-demo] webgl ready, renderer=${gl.getParameter(gl.RENDERER)}`)

      loadStage = 'model-fetch'
      const buffer = await withRetry('model-fetch', 3, async (attempt) => {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 30000)
        try {
          const response = await fetch('/three-demo/chair.glb', {
            signal: controller.signal,
            cache: attempt === 0 ? 'default' : 'reload',
          })
          if (!response.ok || !response.body) throw new Error(`Model HTTP ${response.status}`)
          const total = Number(response.headers.get('content-length') || 0)
          const reader = response.body.getReader()
          const chunks: Uint8Array[] = []
          let loadedBytes = 0
          for (;;) {
            const partChunk = await reader.read()
            if (partChunk.done) break
            chunks.push(partChunk.value)
            loadedBytes += partChunk.value.byteLength
            if (total) setProgress(Math.round((loadedBytes / total) * 100))
          }
          if (total && loadedBytes !== total) throw new Error(`Model truncated: ${loadedBytes} of ${total} bytes`)
          const bytes = new Uint8Array(loadedBytes)
          let offset = 0
          chunks.forEach((chunk) => { bytes.set(chunk, offset); offset += chunk.byteLength })
          return bytes
        } finally {
          clearTimeout(timer)
        }
      })
      const loaded = buffer.byteLength

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      activeRenderer.toneMapping = THREE.ACESFilmicToneMapping
      activeRenderer.outputColorSpace = THREE.SRGBColorSpace
      activeRenderer.shadowMap.enabled = !smallScreen
      const scene = new THREE.Scene()
      scene.background = new THREE.Color(0xeef1ee)
      let pmrem: InstanceType<typeof THREE.PMREMGenerator> | null = null
      try {
        pmrem = new THREE.PMREMGenerator(activeRenderer)
        scene.environment = pmrem.fromScene(new roomModule.RoomEnvironment(), 0.04).texture
      } catch (error) {
        console.warn('[chair-demo] PMREM environment unavailable, using plain lights', error)
        pmrem?.dispose()
        pmrem = null
        scene.add(new THREE.HemisphereLight(0xffffff, 0x8a97a3, 1.7))
      }
      const camera = new THREE.PerspectiveCamera(40, 16 / 10, 0.05, 50)
      const sun = new THREE.DirectionalLight(0xffffff, 2.2)
      sun.position.set(2.2, 3.4, 1.8)
      sun.castShadow = !smallScreen
      sun.shadow.mapSize.set(1024, 1024)
      scene.add(sun)
      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(1.15, 40),
        new THREE.ShadowMaterial({ opacity: 0.18 }),
      )
      floor.rotation.x = -Math.PI / 2
      floor.position.y = 0.001
      floor.receiveShadow = true
      scene.add(floor)

      const controls = new controlsModule.OrbitControls(camera, canvas)
      controls.enableDamping = !reduced
      controls.enablePan = false
      controls.minDistance = 1.1
      controls.maxDistance = 4.5
      controls.maxPolarAngle = Math.PI * 0.52
      controls.target.set(0, 0.55, 0)

      loadStage = 'parse'
      const loader = new loaderModule.GLTFLoader()
      loader.setMeshoptDecoder(meshoptModule.MeshoptDecoder)
      const gltf = await loader.parseAsync(buffer.buffer as ArrayBuffer, '/three-demo/')
      scene.add(gltf.scene)

      // Clone the material per mesh. Sharing one material across parts is
      // the classic customizer bug: changing the fabric would repaint the
      // wood with it.
      const fabricMeshes: InstanceType<typeof THREE.Mesh>[] = []
      const woodMeshes: InstanceType<typeof THREE.Mesh>[] = []
      const partMeshes = new Map<PartId, InstanceType<typeof THREE.Mesh>[]>()
      gltf.scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return
        object.material = (object.material as InstanceType<typeof THREE.MeshStandardMaterial>).clone()
        object.castShadow = !smallScreen
        const name = object.name
        const partId: PartId = name === 'frame' ? 'frame' : name.startsWith('arm') ? 'arm' : name === 'back' ? 'back' : 'seat'
        object.userData.partId = partId
        if (partId === 'frame') woodMeshes.push(object)
        else fabricMeshes.push(object)
        partMeshes.set(partId, [...(partMeshes.get(partId) ?? []), object])
      })
      const pickable = [...fabricMeshes, ...woodMeshes]

      // Frame from the bounding box, never from a hand-tuned guess.
      const box = new THREE.Box3().setFromObject(gltf.scene)
      const center = box.getCenter(new THREE.Vector3())
      const size = box.getSize(new THREE.Vector3()).length()
      const distance = size / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * 1.05
      camera.position.copy(center).add(new THREE.Vector3(distance * 0.62, distance * 0.34, distance * 0.78))
      controls.target.copy(center)
      controls.update()
      const homeTarget = center.clone()
      const homePosition = camera.position.clone()

      const applyFabric = (id: FabricId) => {
        const option = PRODUCT.fabrics.find((item) => item.id === id) ?? PRODUCT.fabrics[0]
        fabricMeshes.forEach((mesh) => {
          const material = mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>
          material.color.set(option.color)
          material.roughness = option.roughness
          material.needsUpdate = true
        })
      }
      const applyWood = (id: WoodId) => {
        const option = PRODUCT.woods.find((item) => item.id === id) ?? PRODUCT.woods[0]
        woodMeshes.forEach((mesh) => {
          const material = mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>
          material.color.set(option.color)
          material.roughness = option.roughness
          material.needsUpdate = true
        })
      }
      applyFabric(shared.nextFabric)
      applyWood(shared.nextWood)

      let selectedPart: PartId | null = null
      const applySelection = () => {
        pickable.forEach((mesh) => {
          const material = mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>
          const active = mesh.userData.partId === selectedPart
          material.emissive.set(active ? 0x8a5a00 : 0x000000)
          material.emissiveIntensity = active ? 0.35 : 0
        })
      }
      const selectPart = (next: PartId | null) => {
        selectedPart = next
        applySelection()
        setPart(next)
        if (next) {
          const focus = PART_FOCUS[next]
          controls.target.set(...focus.target)
          const direction = camera.position.clone().sub(homeTarget).normalize()
          camera.position.copy(controls.target).add(direction.multiplyScalar(focus.distance))
        } else {
          controls.target.copy(homeTarget)
          camera.position.copy(homePosition)
        }
        controls.update()
      }
      if (shared.nextPart) selectPart(shared.nextPart)

      const raycaster = new THREE.Raycaster()
      const pointer = new THREE.Vector2()
      let downAt = 0
      let downX = 0
      let downY = 0
      const onDown = (event: PointerEvent) => { downAt = performance.now(); downX = event.clientX; downY = event.clientY }
      const onUp = (event: PointerEvent) => {
        if (stage < 3) return
        if (performance.now() - downAt > 350 || Math.hypot(event.clientX - downX, event.clientY - downY) > 8) return
        const rect = canvas.getBoundingClientRect()
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
        raycaster.setFromCamera(pointer, camera)
        const hit = raycaster.intersectObjects(pickable, false)[0]
        if (hit) selectPart(hit.object.userData.partId as PartId)
      }
      canvas.addEventListener('pointerdown', onDown)
      canvas.addEventListener('pointerup', onUp)

      const partOrder: PartId[] = ['seat', 'back', 'arm', 'frame']
      const onKey = (event: KeyboardEvent) => {
        if (stage >= 3 && event.key >= '1' && event.key <= '4') selectPart(partOrder[Number(event.key) - 1])
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          const angle = event.key === 'ArrowLeft' ? 0.18 : -0.18
          const pos = camera.position.clone().sub(controls.target)
          pos.applyAxisAngle(new THREE.Vector3(0, 1, 0), angle)
          camera.position.copy(controls.target).add(pos)
          controls.update()
          event.preventDefault()
        }
      }
      canvas.addEventListener('keydown', onKey)

      const weak = (navigator.hardwareConcurrency || 8) <= 4 || smallScreen
      let dprCap = weak ? 1.25 : 2
      const resize = () => {
        const width = wrap.clientWidth
        const height = wrap.clientHeight
        if (!width || !height) return
        activeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap))
        activeRenderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
      }
      const resizeObserver = new ResizeObserver(resize)
      resizeObserver.observe(wrap)
      resize()

      let visible = true
      const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting }, { threshold: 0.05 })
      visibility.observe(wrap)

      let raf = 0
      let disposed = false
      let frames = 0
      let slowFrames = 0
      let last = performance.now()
      const loop = (now: number) => {
        if (disposed) return
        raf = requestAnimationFrame(loop)
        if (!visible) { last = now; return }
        const frameMs = now - last
        last = now
        if (frames > 20 && frameMs > 34) slowFrames += 1
        frames += 1
        if (slowFrames > 45 && dprCap > 1) {
          dprCap = 1
          slowFrames = 0
          resize()
        }
        controls.update()
        activeRenderer.render(scene, camera)
        if (frames === 3) {
          setMetrics({ calls: activeRenderer.info.render.calls, triangles: activeRenderer.info.render.triangles, bytes: loaded })
        }
      }
      raf = requestAnimationFrame(loop)

      const onContextLost = (event: Event) => {
        event.preventDefault()
        cancelAnimationFrame(raf)
        console.error('[chair-demo] failed stage=context-lost')
        setErrorCode('context-lost')
        setStatus('context-lost')
        setSession((value) => value + 1)
      }
      canvas.addEventListener('webglcontextlost', onContextLost)

      apiRef.current = {
        applyFabric,
        applyWood,
        selectPart,
        setQuality: (high) => {
          dprCap = high ? (weak ? 1.25 : 2) : 1
          activeRenderer.shadowMap.enabled = high && !smallScreen
          pickable.forEach((mesh) => { mesh.castShadow = high && !smallScreen })
          scene.traverse((object) => {
            if (object instanceof THREE.Mesh) {
              const material = object.material as InstanceType<typeof THREE.MeshStandardMaterial>
              material.needsUpdate = true
            }
          })
          resize()
        },
        dispose: () => {
          disposed = true
          cancelAnimationFrame(raf)
          resizeObserver.disconnect()
          visibility.disconnect()
          canvas.removeEventListener('pointerdown', onDown)
          canvas.removeEventListener('pointerup', onUp)
          canvas.removeEventListener('keydown', onKey)
          canvas.removeEventListener('webglcontextlost', onContextLost)
          controls.dispose()
          scene.traverse((object) => {
            if (object instanceof THREE.Mesh) {
              object.geometry.dispose()
              const materials = Array.isArray(object.material) ? object.material : [object.material]
              materials.forEach((material) => {
                Object.values(material).forEach((value) => { if (value instanceof THREE.Texture) value.dispose() })
                material.dispose()
              })
            }
          })
          scene.environment?.dispose()
          pmrem?.dispose()
          renderer?.dispose()
          renderer?.forceContextLoss()
        },
      }
      loadStage = 'render'
      activeRenderer.render(scene, camera)
      setMetrics({ calls: activeRenderer.info.render.calls, triangles: activeRenderer.info.render.triangles, bytes: loaded })
      console.info(`[chair-demo] ready stage=${stage} calls=${activeRenderer.info.render.calls} triangles=${activeRenderer.info.render.triangles} bytes=${loaded}`)
      setStatus('ready')
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      console.error(`[chair-demo] failed stage=${loadStage} message=${message} ua=${navigator.userAgent}`, error)
      if (apiRef.current) {
        apiRef.current.dispose()
        apiRef.current = null
      } else if (rendererCreated) {
        renderer?.dispose()
        renderer?.forceContextLoss()
      }
      setErrorCode(loadStage)
      setStatus('error')
      setSession((value) => value + 1)
    }
  }

  const chooseFabric = (id: FabricId) => { setFabric(id); apiRef.current?.applyFabric(id) }
  const chooseWood = (id: WoodId) => { setWood(id); apiRef.current?.applyWood(id) }
  const choosePart = (id: PartId) => apiRef.current?.selectPart(id)

  const fabricOption = PRODUCT.fabrics.find((item) => item.id === fabric) ?? PRODUCT.fabrics[0]
  const woodOption = PRODUCT.woods.find((item) => item.id === wood) ?? PRODUCT.woods[0]
  const price = PRODUCT.basePrice + fabricOption.priceDelta + woodOption.priceDelta

  const shareUrl = () => {
    const url = new URL(window.location.href)
    url.searchParams.set('fabric', fabric)
    url.searchParams.set('wood', wood)
    if (part) url.searchParams.set('part', part)
    else url.searchParams.delete('part')
    return url.toString()
  }
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl())
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      window.prompt(t.copyLink, shareUrl())
    }
  }
  const whatsappHref = () => {
    const text = `${t.summary}: ${t.fabrics[fabric]}, ${t.woods[wood]}. ${shareUrl()}`
    return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`
  }

  const optionButton = (active: boolean) =>
    `rounded-md border px-3 py-2 text-sm font-medium ${active ? 'border-accent bg-accent text-white' : 'border-border bg-surface-2 text-foreground'}`

  return (
    <section className="my-8 rounded-xl border border-border bg-surface p-4 sm:p-5" aria-label={t.titles[stage]}>
      <h3 className="mt-0 text-lg font-bold text-foreground sm:text-xl">{t.titles[stage]}</h3>
      <p className="mt-2 leading-7 text-muted-foreground">{t.intros[stage]}</p>
      <div ref={wrapRef} className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-[#eef1ee]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={variantUrl("/three-demo/chair-poster.png", 828)} srcSet={variantSrcSet("/three-demo/chair-poster.png")} sizes="(max-width: 1024px) 100vw, 976px" alt="" className={`absolute inset-0 h-full w-full object-cover ${status === 'ready' ? 'hidden' : ''}`} />
        <canvas key={session} ref={canvasRef} tabIndex={0} aria-label={t.canvas} className={`absolute inset-0 h-full w-full touch-pan-y ${status === 'ready' ? '' : 'pointer-events-none opacity-0'}`} />
        {status !== 'ready' && (
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 bg-[#17252e]/90 p-4 text-center text-white">
            {(status === 'error' || status === 'context-lost') && <p className="m-0 text-sm">{status === 'error' ? t.error : t.context}</p>}
            {status === 'error' && errorCode && <p className="m-0 font-mono text-xs opacity-80" dir="ltr">chair-demo: {errorCode}</p>}
            <button type="button" onClick={load} disabled={status === 'loading'} className="rounded-md bg-accent px-5 py-2.5 font-semibold text-white disabled:opacity-60">
              {status === 'loading' ? `${t.loading} ${progress}%` : status === 'idle' ? t.load : t.retry}
            </button>
          </div>
        )}
      </div>
      {status === 'ready' && (
        <div className="mt-4 space-y-4">
          {stage >= 2 && (
            <>
              <div>
                <p className="m-0 mb-2 text-sm font-semibold text-foreground">{t.fabric}</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label={t.fabric}>
                  {PRODUCT.fabrics.map((item) => (
                    <button key={item.id} type="button" onClick={() => chooseFabric(item.id)} aria-pressed={fabric === item.id} className={optionButton(fabric === item.id)}>
                      {t.fabrics[item.id]}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="m-0 mb-2 text-sm font-semibold text-foreground">{t.wood}</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label={t.wood}>
                  {PRODUCT.woods.map((item) => (
                    <button key={item.id} type="button" onClick={() => chooseWood(item.id)} aria-pressed={wood === item.id} className={optionButton(wood === item.id)}>
                      {t.woods[item.id]}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
          {stage >= 3 && (
            <div>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t.selected}>
                {(['seat', 'back', 'arm', 'frame'] as PartId[]).map((id) => (
                  <button key={id} type="button" onClick={() => choosePart(id)} aria-pressed={part === id} className={optionButton(part === id)}>
                    {t.parts[id]}
                  </button>
                ))}
              </div>
              <p aria-live="polite" className="m-0 mt-2 text-sm leading-6 text-muted-foreground">
                {part === null ? t.none : `${t.selected}: ${t.partNotes[part]}`}
              </p>
            </div>
          )}
          {stage >= 4 && (
            <div className="rounded-lg border border-border bg-surface-2 p-3">
              <p className="m-0 text-sm font-semibold text-foreground">{t.summary}: {t.fabrics[fabric]} · {t.woods[wood]}</p>
              <p className="m-0 mt-1 text-sm text-muted-foreground">{t.price}: <span className="font-mono font-bold text-foreground">{price.toLocaleString(lang)} {PRODUCT.currency}</span></p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={copyLink} className={optionButton(false)}>{copied ? t.copied : t.copyLink}</button>
                <a href={whatsappHref()} target="_blank" rel="noreferrer" className={`${optionButton(false)} no-underline`}>{t.whatsapp}</a>
              </div>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {stage >= 5 && (
              <>
                <button type="button" onClick={() => setShowMetrics((value) => !value)} aria-expanded={showMetrics} className={optionButton(false)}>{showMetrics ? t.hideMetrics : t.metrics}</button>
                <button
                  type="button"
                  aria-pressed={!qualityHigh}
                  onClick={() => { const next = !qualityHigh; setQualityHigh(next); apiRef.current?.setQuality(next) }}
                  className={optionButton(false)}
                >
                  {t.quality}: {qualityHigh ? t.qualityHigh : t.qualityLow}
                </button>
              </>
            )}
            <button type="button" onClick={unload} className={optionButton(false)}>{t.unload}</button>
          </div>
          {stage >= 5 && showMetrics && (
            <dl className="grid grid-cols-1 gap-2 rounded-lg border border-border bg-surface-2 p-3 text-sm sm:grid-cols-3">
              <div><dt className="text-muted-foreground">{t.drawCalls}</dt><dd className="m-0 font-mono font-bold text-foreground">{metrics.calls}</dd></div>
              <div><dt className="text-muted-foreground">{t.triangles}</dt><dd className="m-0 font-mono font-bold text-foreground">{metrics.triangles.toLocaleString(lang === 'ar' ? 'ar-EG' : lang)}</dd></div>
              <div><dt className="text-muted-foreground">{t.modelSize}</dt><dd className="m-0 font-mono font-bold text-foreground">{Math.round(metrics.bytes / 1000)} KB</dd></div>
            </dl>
          )}
        </div>
      )}
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{t.source}</p>
    </section>
  )
}
