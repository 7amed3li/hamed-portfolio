'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { variantSrcSet, variantUrl } from '@/lib/image-variants'

type Lang = 'en' | 'tr' | 'ar'
type Status = 'idle' | 'loading' | 'ready' | 'error' | 'context-lost'

const copy = {
  en: {
    title: 'Live result: the four-tower test model',
    intro: 'Nothing 3D loads until you press the button. Then drag to orbit, tap a tower, or use the list and keyboard.',
    load: 'Load the 3D demo',
    loading: 'Loading model',
    unload: 'Unload demo',
    retry: 'Try again',
    tower: 'Tower',
    selected: 'Selected',
    none: 'No tower selected yet.',
    material: 'Facade texture',
    solid: 'Solid material',
    day: 'Day lighting',
    evening: 'Evening lighting',
    metrics: 'Show metrics',
    hideMetrics: 'Hide metrics',
    drawCalls: 'Draw calls',
    triangles: 'Triangles',
    modelSize: 'Model download',
    error: 'The demo could not load. Check your connection and try again, or reload the page. The poster and article still carry the result.',
    context: 'WebGL context was lost. The poster is back so the page stays usable.',
    source: 'Model source: generated locally for this article, four towers, 23,040 triangles, one 1024 by 1024 facade texture. No client asset.',
    canvas: 'Interactive 3D model of four towers. Use the tower buttons below for keyboard selection.',
  },
  tr: {
    title: 'Canlı sonuç: dört kuleli test modeli',
    intro: 'Düğmeye basmadan hiçbir 3D yüklenmez. Sonra sürükleyerek döndürün, bir kuleye dokunun ya da liste ve klavyeyi kullanın.',
    load: '3D demoyu yükle',
    loading: 'Model yükleniyor',
    unload: 'Demoyu kaldır',
    retry: 'Tekrar dene',
    tower: 'Kule',
    selected: 'Seçilen',
    none: 'Henüz kule seçilmedi.',
    material: 'Cephe dokusu',
    solid: 'Düz malzeme',
    day: 'Gündüz ışığı',
    evening: 'Akşam ışığı',
    metrics: 'Ölçümleri göster',
    hideMetrics: 'Ölçümleri gizle',
    drawCalls: 'Çizim çağrısı',
    triangles: 'Üçgen',
    modelSize: 'Model indirme boyutu',
    error: 'Demo yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin ya da sayfayı yenileyin. Poster ve makale sonucu yine taşıyor.',
    context: 'WebGL bağlamı kayboldu. Sayfa kullanılabilir kalsın diye poster geri geldi.',
    source: 'Model kaynağı: bu makale için yerel olarak üretildi, dört kule, 23.040 üçgen, bir adet 1024 x 1024 cephe dokusu. Müşteri varlığı değil.',
    canvas: 'Dört kulenin etkileşimli 3D modeli. Klavye seçimi için aşağıdaki kule düğmelerini kullanın.',
  },
  ar: {
    title: 'النتيجة الحية: نموذج الأبراج الأربعة للاختبار',
    intro: 'لا يتحمل أي بعد ثلاثي قبل ضغط الزر. بعدها اسحب للتدوير، والمس برجا، أو استخدم القائمة ولوحة المفاتيح.',
    load: 'حمّل الديمو ثلاثي الأبعاد',
    loading: 'جار تحميل النموذج',
    unload: 'ألغ تحميل الديمو',
    retry: 'حاول مرة أخرى',
    tower: 'برج',
    selected: 'المختار',
    none: 'لم يتم اختيار برج بعد.',
    material: 'خامة الواجهة',
    solid: 'خامة صلبة',
    day: 'إضاءة النهار',
    evening: 'إضاءة المساء',
    metrics: 'أظهر القياسات',
    hideMetrics: 'أخف القياسات',
    drawCalls: 'طلبات الرسم',
    triangles: 'المثلثات',
    modelSize: 'حجم تحميل النموذج',
    error: 'تعذر تحميل الديمو. تحقق من الاتصال وحاول مرة أخرى، أو حدّث الصفحة. الصورة الثابتة والمقال ما زالا يعرضان النتيجة.',
    context: 'فقد سياق WebGL. عادت الصورة الثابتة حتى تظل الصفحة قابلة للاستخدام.',
    source: 'مصدر النموذج: مولد محليا لهذا المقال، أربعة أبراج، 23,040 مثلثا، وخامة واجهة واحدة 1024 في 1024. ليس أصلا لعميل.',
    canvas: 'نموذج تفاعلي ثلاثي الأبعاد لأربعة أبراج. استخدم أزرار الأبراج بالأسفل للاختيار بلوحة المفاتيح.',
  },
} as const

type Stage = 'import' | 'webgl' | 'model-fetch' | 'parse' | 'render'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function withRetry<T>(stage: Stage, attempts: number, run: (attempt: number) => Promise<T>): Promise<T> {
  let lastError: unknown
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      return await run(attempt)
    } catch (error) {
      lastError = error
      console.warn(`[three-demo] stage=${stage} attempt=${attempt + 1} failed`, error)
      if (attempt < attempts - 1) await delay(700 * (attempt + 1))
    }
  }
  throw lastError
}

type DemoApi = {
  select: (index: number) => void
  setMaterial: (textured: boolean) => void
  setEvening: (evening: boolean) => void
  dispose: () => void
}

export default function ThreeDemo({ lang = 'en' }: { lang?: Lang }) {
  const t = copy[lang]
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const apiRef = useRef<DemoApi | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [progress, setProgress] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [textured, setTextured] = useState(true)
  const [evening, setEvening] = useState(false)
  const [showMetrics, setShowMetrics] = useState(false)
  const [metrics, setMetrics] = useState({ calls: 0, triangles: 0, bytes: 0 })
  const [errorCode, setErrorCode] = useState<string | null>(null)
  // A fresh canvas per attempt: a lost or half-created WebGL context on the
  // old canvas would poison every retry on the same element.
  const [session, setSession] = useState(0)

  const unload = useCallback(() => {
    apiRef.current?.dispose()
    apiRef.current = null
    setStatus('idle')
    setSelected(null)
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
    let stage: Stage = 'import'
    let renderer: InstanceType<typeof import('three').WebGLRenderer> | null = null
    let rendererCreated = false
    try {
      const [THREE, controlsModule, loaderModule, roomModule] = await withRetry('import', 3, () => Promise.all([
        import('three'),
        import('three/addons/controls/OrbitControls.js'),
        import('three/addons/loaders/GLTFLoader.js'),
        import('three/addons/environments/RoomEnvironment.js'),
      ]))

      // Create the renderer before downloading the model, so a device
      // without a usable WebGL2 context fails fast and says so. Some
      // Android GPUs reject MSAA or a high-power context, so fall back to
      // plainer attributes before giving up.
      stage = 'webgl'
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
          console.warn('[three-demo] stage=webgl attribute set rejected', attributes, error)
        }
      }
      if (!renderer) throw rendererError instanceof Error ? rendererError : new Error('WebGL context creation failed')
      rendererCreated = true
      const activeRenderer = renderer
      const gl = activeRenderer.getContext()
      console.info(`[three-demo] webgl2 ready, renderer=${gl.getParameter(gl.RENDERER)} maxTexture=${gl.getParameter(gl.MAX_TEXTURE_SIZE)}`)

      stage = 'model-fetch'
      const buffer = await withRetry('model-fetch', 3, async (attempt) => {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 30000)
        try {
          const response = await fetch('/three-demo/four-towers.glb', {
            signal: controller.signal,
            // A retry bypasses any partial response a flaky connection cached.
            cache: attempt === 0 ? 'default' : 'reload',
          })
          if (!response.ok || !response.body) throw new Error(`Model HTTP ${response.status}`)
          const total = Number(response.headers.get('content-length') || 0)
          const reader = response.body.getReader()
          const chunks: Uint8Array[] = []
          let loadedBytes = 0
          for (;;) {
            const part = await reader.read()
            if (part.done) break
            chunks.push(part.value)
            loadedBytes += part.value.byteLength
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
      const scene = new THREE.Scene()
      scene.background = new THREE.Color(0xe8eff2)
      // PMREM needs renderable half-float targets, which some mobile GPUs
      // lack. The demo must still run on plain lights there.
      let pmrem: InstanceType<typeof THREE.PMREMGenerator> | null = null
      try {
        pmrem = new THREE.PMREMGenerator(activeRenderer)
        scene.environment = pmrem.fromScene(new roomModule.RoomEnvironment(), 0.04).texture
      } catch (error) {
        console.warn('[three-demo] PMREM environment unavailable, using plain lights', error)
        pmrem?.dispose()
        pmrem = null
        scene.add(new THREE.HemisphereLight(0xffffff, 0x8a97a3, 1.6))
      }
      const camera = new THREE.PerspectiveCamera(42, 16 / 10, 0.1, 200)
      camera.position.set(15, 12, 18)
      const sun = new THREE.DirectionalLight(0xffffff, 2.4)
      sun.position.set(12, 20, 8)
      scene.add(sun)
      const controls = new controlsModule.OrbitControls(camera, canvas)
      controls.enableDamping = !reduced
      controls.enablePan = false
      controls.minDistance = 10
      controls.maxDistance = 42
      controls.maxPolarAngle = Math.PI * 0.49
      controls.target.set(0, 5, 0)
      controls.update()

      stage = 'parse'
      const gltf = await new loaderModule.GLTFLoader().parseAsync(buffer.buffer as ArrayBuffer, '/three-demo/')
      const towers: InstanceType<typeof THREE.Mesh>[] = []
      gltf.scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.userData.index = towers.length
          towers.push(object)
        }
      })
      scene.add(gltf.scene)

      const originalMaps = towers.map((mesh) => {
        const material = mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>
        return material.map
      })
      const baseColors = towers.map((mesh) => (mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>).color.clone())

      let selectedIndex: number | null = null
      const applySelection = () => {
        towers.forEach((mesh, index) => {
          const material = mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>
          material.emissive.set(index === selectedIndex ? 0x7c4a03 : 0x000000)
          material.emissiveIntensity = index === selectedIndex ? 0.55 : 0
        })
      }
      const select = (index: number) => {
        selectedIndex = index
        applySelection()
        setSelected(index)
      }

      const raycaster = new THREE.Raycaster()
      const pointer = new THREE.Vector2()
      let downAt = 0
      let downX = 0
      let downY = 0
      const onDown = (event: PointerEvent) => { downAt = performance.now(); downX = event.clientX; downY = event.clientY }
      const onUp = (event: PointerEvent) => {
        if (performance.now() - downAt > 350 || Math.hypot(event.clientX - downX, event.clientY - downY) > 8) return
        const rect = canvas.getBoundingClientRect()
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
        raycaster.setFromCamera(pointer, camera)
        const hit = raycaster.intersectObjects(towers, false)[0]
        if (hit) select(hit.object.userData.index as number)
      }
      canvas.addEventListener('pointerdown', onDown)
      canvas.addEventListener('pointerup', onUp)

      const onKey = (event: KeyboardEvent) => {
        if (event.key >= '1' && event.key <= '4') select(Number(event.key) - 1)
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

      const weak = (navigator.hardwareConcurrency || 8) <= 4 || window.innerWidth < 640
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
        if (!reduced) gltf.scene.rotation.y += 0.0012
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
        console.error('[three-demo] failed stage=context-lost')
        setErrorCode('context-lost')
        setStatus('context-lost')
        setSession((value) => value + 1)
      }
      canvas.addEventListener('webglcontextlost', onContextLost)

      apiRef.current = {
        select,
        setMaterial: (nextTextured) => {
          towers.forEach((mesh, index) => {
            const material = mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>
            material.map = nextTextured ? originalMaps[index] : null
            material.color.copy(nextTextured ? baseColors[index] : baseColors[index].clone().multiplyScalar(0.82))
            material.needsUpdate = true
          })
        },
        setEvening: (nextEvening) => {
          scene.background = new THREE.Color(nextEvening ? 0x243447 : 0xe8eff2)
          sun.intensity = nextEvening ? 0.9 : 2.4
          sun.color.set(nextEvening ? 0xffb36b : 0xffffff)
          activeRenderer.toneMappingExposure = nextEvening ? 0.82 : 1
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
      // Prove one real frame renders before claiming the demo is ready.
      stage = 'render'
      activeRenderer.render(scene, camera)
      setMetrics({ calls: activeRenderer.info.render.calls, triangles: activeRenderer.info.render.triangles, bytes: loaded })
      console.info(`[three-demo] ready calls=${activeRenderer.info.render.calls} triangles=${activeRenderer.info.render.triangles} bytes=${loaded}`)
      setStatus('ready')
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      console.error(`[three-demo] failed stage=${stage} message=${message} ua=${navigator.userAgent}`, error)
      if (apiRef.current) {
        apiRef.current.dispose()
        apiRef.current = null
      } else if (rendererCreated) {
        renderer?.dispose()
        renderer?.forceContextLoss()
      }
      setErrorCode(stage)
      setStatus('error')
      setSession((value) => value + 1)
    }
  }

  const choose = (index: number) => apiRef.current?.select(index)
  const toggleMaterial = () => {
    const next = !textured
    setTextured(next)
    apiRef.current?.setMaterial(next)
  }
  const toggleEvening = () => {
    const next = !evening
    setEvening(next)
    apiRef.current?.setEvening(next)
  }

  return (
    <section className="my-8 rounded-xl border border-border bg-surface p-4 sm:p-5" aria-label={t.title}>
      <h3 className="mt-0 text-lg font-bold text-foreground sm:text-xl">{t.title}</h3>
      <p className="mt-2 leading-7 text-muted-foreground">{t.intro}</p>
      <div ref={wrapRef} className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-[#e8eff2]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={variantUrl("/three-demo/four-towers-poster.png", 1024)} srcSet={variantSrcSet("/three-demo/four-towers-poster.png")} sizes="(max-width: 1024px) 100vw, 976px" alt="" className={`absolute inset-0 h-full w-full object-cover ${status === 'ready' ? 'hidden' : ''}`} />
        <canvas key={session} ref={canvasRef} tabIndex={0} aria-label={t.canvas} className={`absolute inset-0 h-full w-full touch-pan-y ${status === 'ready' ? '' : 'pointer-events-none opacity-0'}`} />
        {status !== 'ready' && (
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 bg-[#17252e]/90 p-4 text-center text-white">
            {(status === 'error' || status === 'context-lost') && <p className="m-0 text-sm">{status === 'error' ? t.error : t.context}</p>}
            {status === 'error' && errorCode && <p className="m-0 font-mono text-xs opacity-80" dir="ltr">three-demo: {errorCode}</p>}
            <button type="button" onClick={load} disabled={status === 'loading'} className="rounded-md bg-accent px-5 py-2.5 font-semibold text-white disabled:opacity-60">
              {status === 'loading' ? `${t.loading} ${progress}%` : status === 'idle' ? t.load : t.retry}
            </button>
          </div>
        )}
      </div>
      {status === 'ready' && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.tower}>
            {[0, 1, 2, 3].map((index) => (
              <button key={index} type="button" onClick={() => choose(index)} aria-pressed={selected === index} className={`rounded-md border px-3 py-2 text-sm font-medium ${selected === index ? 'border-accent bg-accent text-white' : 'border-border bg-surface-2 text-foreground'}`}>
                {t.tower} {index + 1}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="m-0 text-sm text-muted-foreground">
            {selected === null ? t.none : `${t.selected}: ${t.tower} ${selected + 1}`}
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={toggleMaterial} aria-pressed={textured} className="rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-foreground">{textured ? t.solid : t.material}</button>
            <button type="button" onClick={toggleEvening} aria-pressed={evening} className="rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-foreground">{evening ? t.day : t.evening}</button>
            <button type="button" onClick={() => setShowMetrics((value) => !value)} aria-expanded={showMetrics} className="rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-foreground">{showMetrics ? t.hideMetrics : t.metrics}</button>
            <button type="button" onClick={unload} className="rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-foreground">{t.unload}</button>
          </div>
          {showMetrics && (
            <dl className="grid grid-cols-1 gap-2 rounded-lg border border-border bg-surface-2 p-3 text-sm sm:grid-cols-3">
              <div><dt className="text-muted-foreground">{t.drawCalls}</dt><dd className="m-0 font-mono font-bold text-foreground">{metrics.calls}</dd></div>
              <div><dt className="text-muted-foreground">{t.triangles}</dt><dd className="m-0 font-mono font-bold text-foreground">{metrics.triangles.toLocaleString(lang === 'ar' ? 'ar-EG' : lang)}</dd></div>
              <div><dt className="text-muted-foreground">{t.modelSize}</dt><dd className="m-0 font-mono font-bold text-foreground">{Math.round(metrics.bytes / 1024)} KB</dd></div>
            </dl>
          )}
        </div>
      )}
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{t.source}</p>
    </section>
  )
}
