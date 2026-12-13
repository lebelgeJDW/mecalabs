import { computed, ref, shallowRef, onMounted, onBeforeUnmount, nextTick, watch, type Ref } from 'vue'
import { markers, placeMarkers, cameraAxes } from '../domain/annotations'
import { splitKey, type Face } from '../domain/engines'
import { useWorkbench } from './useWorkbench'

type Viewer = ReturnType<typeof import('../simulation/core/viewport.js').viewport>
export function useEngineScene(host: Ref<HTMLElement | undefined>) {
  const lab = useWorkbench()
  const { state, engine, hovered, select, recenter, advance, panel } = lab
  const model = engine.value
  const status = ref<'pending' | 'ready' | 'error'>('pending')
  const labels = computed(() => markers(lab))
  const tags = shallowRef<ReturnType<typeof placeMarkers>>([])
  const axes = shallowRef<ReturnType<typeof cameraAxes>>([])
  const tip = shallowRef<{ name: string; left: string; top: string }>()
  const picked = ref(false)
  let view: Viewer | undefined
  let frame = 0,
    last = 0,
    alive = true
  let pointer: PointerEvent | undefined, origin: PointerEvent | undefined
  function sync() {
    if (!view) return
    view.show(state.value)
    view.engine.highlight(hovered.value)
  }
  watch(() => {
    const s = state.value
    return [
      s,
      s.mode,
      s.face,
      s.selected === 'upper' && model.flyTags.includes('upper'),
      s.isolated,
      s.showExhaust,
      s.transmission,
      s.gear,
      s.disengaged,
      s.cyl > model.bankSize,
      ...s.removed,
    ]
  }, sync)
  watch([labels, () => state.value.playing], () => view?.invalidate())
  watch(
    () => state.value.angle,
    () => {
      if (!state.value.playing) view?.invalidate()
    },
  )
  watch(
    recenter,
    () => {
      view?.frame(true)
      picked.value = false
    },
    { flush: 'post' },
  )
  watch(hovered, (key) => {
    view?.engine.highlight(key)
    view?.invalidate()
  })
  function hover(event: PointerEvent) {
    if (!view || !host.value) return
    const key = view.pick(event.clientX, event.clientY)
    hovered.value = key ?? null
    const part = key ? model.parts[splitKey(key).id] : null
    if (!part) {
      tip.value = undefined
      return
    }
    const stage = host.value.parentElement!.getBoundingClientRect()
    tip.value = {
      name: part.title,
      left: Math.min(stage.width - 228, event.clientX - stage.left + 15) + 'px',
      top: Math.max(5, event.clientY - stage.top - 40) + 'px',
    }
  }
  function clear() {
    pointer = undefined
    hovered.value = null
    tip.value = undefined
  }
  function down(e: PointerEvent) {
    clear()
    origin = e.isPrimary && e.button === 0 ? e : undefined
  }
  function move(e: PointerEvent) {
    if (e.buttons || e.pointerType !== 'mouse') return
    pointer = e
  }
  function up(e: PointerEvent) {
    const down = origin
    origin = undefined
    if (
      !view ||
      !down ||
      down.pointerId !== e.pointerId ||
      Math.hypot(down.clientX - e.clientX, down.clientY - e.clientY) > 5
    )
      return
    const key = view.pick(e.clientX, e.clientY)
    if (key) pick(key)
    else picked.value = false
  }
  function pick(key: string) {
    clear()
    select(key, 'scene')
    picked.value = true
  }
  function tick(now: number) {
    if (!view || !host.value || !alive) return
    const dt = Math.max(0, Math.min(0.12, (now - last) / 1000))
    last = now
    if (pointer) {
      hover(pointer)
      pointer = undefined
    }
    if (!panel.value) {
      const s = state.value
      advance(dt)
      if (view.render(dt, s.angle, s.playing)) {
        s.face = view.visibleFace() as Face
        tags.value = placeMarkers(view, labels.value, host.value, s.face, s.mode === 'cut')
        axes.value = cameraAxes(view)
      }
    }
    frame = requestAnimationFrame(tick)
  }
  function release() {
    cancelAnimationFrame(frame)
    view?.dispose()
    view = undefined
  }
  async function start() {
    status.value = 'pending'
    try {
      const [{ viewport }, { default: geometry }] = await Promise.all([
        import('../simulation/core/viewport.js'),
        model.load(),
      ])
      if (!alive || model !== engine.value || !host.value) return
      view = viewport(host.value, geometry)
      sync()
      last = performance.now()
      tick(last)
      status.value = 'ready'
    } catch (error) {
      if (!alive) return
      release()
      host.value?.replaceChildren()
      status.value = 'error'
      console.error('Initialisation 3D impossible', error)
    }
  }
  // The route query is applied on mount after static hydration.
  onMounted(async () => {
    await nextTick()
    if (alive && model === engine.value) await start()
  })
  onBeforeUnmount(() => {
    alive = false
    release()
  })
  return {
    status,
    tags,
    axes,
    tip,
    picked,
    start,
    down,
    move,
    up,
    clear,
    pick,
    zoom: (scale: number) => view?.zoom(scale),
  }
}
