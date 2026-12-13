import { transmissions, transmissionInternals } from '../simulation/core/transmissions.js'
import { computed, ref, reactive, inject, provide, type InjectionKey } from 'vue'
import {
  defaultEngine,
  driveParts,
  engines,
  internal,
  timingParts,
  keyFor,
  splitKey,
  strokes,
  type EngineId,
  type Mode,
  type Face,
  type Panel,
} from '../domain/engines'

function initial(model: EngineId = defaultEngine) {
  return {
    cyl: 1,
    angle: 428,
    endpoint: false,
    playing: false,
    speed: 1,
    mode: 'full' as Mode,
    face: 'intake' as Face,
    selected: 'intake',
    isolated: null as string | null,
    removed: new Set<string>(),
    marks: true,
    transmission: false,
    gear: 1,
    disengaged: false,
    // Hide the turbo or the outboard manifolds when they would mask the combustion chambers.
    showExhaust: model === 'bmw' || model === 'toyota',
    query: '',
  }
}
export function createWorkbench() {
  const id = ref<EngineId>(defaultEngine)
  const sessions = reactive(new Map<EngineId, ReturnType<typeof initial>>([[defaultEngine, initial()]]))
  const engine = computed(() => engines[id.value])
  const state = computed(() => sessions.get(id.value)!)
  const panel = ref<Panel | null>(null)
  const hovered = ref<string | null>(null)
  const recenter = ref(0)
  const focusRequest = ref(0)
  const gearbox = computed(() => transmissions[id.value])
  const isTransmission = (part: string) => Object.hasOwn(engine.value.transmission, part)
  const selected = computed(() => engine.value.parts[state.value.selected]!)
  const currentKey = computed(() => keyFor(state.value.selected, state.value.cyl))
  const gone = computed(() => state.value.removed.has(currentKey.value))
  const angle = computed(() =>
    state.value.endpoint ? 720 : engine.value.localAngle(state.value.angle, state.value.cyl),
  )
  const phase = computed(() => Math.min(3, Math.floor(angle.value / 180)))
  const mountedCount = computed(() => engine.value.keys.length - state.value.removed.size)
  function switchEngine(next: EngineId) {
    if (next === id.value) return
    state.value.playing = false
    if (!sessions.has(next)) sessions.set(next, initial(next))
    hovered.value = null
    panel.value = null
    id.value = next
  }
  function reset() {
    sessions.set(id.value, initial(id.value))
    hovered.value = null
    recenter.value++
    focusRequest.value++
  }
  function play() {
    const s = state.value
    s.playing = !s.playing
    s.endpoint = false
  }
  function seek(degrees: number) {
    const s = state.value
    s.playing = false
    s.endpoint = degrees === 720
    s.angle = (degrees + engine.value.phaseOffset(s.cyl) + 720) % 720
  }
  function step(delta: number) {
    seek(strokes[(phase.value + delta + 4) % 4]!.angle)
  }
  function advance(seconds: number) {
    const s = state.value
    if (s.playing && !panel.value) s.angle += Math.min(0.12, seconds) * 90 * s.speed
  }
  function changeCylinder(n: number) {
    const s = state.value
    if (n < 1 || n > engine.value.count || !Number.isInteger(n)) return
    s.cyl = n
    s.endpoint = false
    if (s.isolated) s.isolated = gone.value ? null : currentKey.value
    hovered.value = null
  }
  function setMode(mode: Mode) {
    const s = state.value
    s.isolated = null
    if (mode === s.mode) recenter.value++
    s.mode = mode
    if (mode !== 'cut' && s.face === 'chains') s.face = 'intake'
    if (s.transmission && isTransmission(s.selected)) {
      if (mode === 'full' && transmissionInternals.has(s.selected)) s.selected = 'gearbox'
      if (mode === 'cut' && ['bell', 'gearbox'].includes(s.selected)) s.selected = 'clutch'
    } else if (mode === 'full') {
      if (engine.value.hotSide.has(s.selected)) s.face = 'out'
      if (internal.has(s.selected)) {
        s.face = 'intake'
        s.selected = 'intake'
      }
    } else if (mode === 'cut') {
      if (engine.value.lines.has(s.selected)) s.showExhaust = true
      else if (!internal.has(s.selected)) s.selected = 'piston'
    }
    focusRequest.value++
  }
  function setTransmission(enabled: boolean) {
    const s = state.value
    if (s.transmission === enabled) return
    s.transmission = enabled
    s.isolated = null
    s.face = 'intake'
    if (enabled) select(s.mode === 'cut' ? 'clutch' : 'gearbox', 'preset')
    else if (isTransmission(s.selected)) select(s.mode === 'cut' ? 'piston' : 'intake', 'preset')
    recenter.value++
  }
  function shift(gear: number) {
    if (!Number.isInteger(gear) || gear < 0 || gear > gearbox.value.ratios.length) return
    state.value.gear = gear
  }
  function aim(part: string) {
    const s = state.value
    if (isTransmission(part)) {
      s.transmission = true
      if (!s.isolated && s.mode !== 'exploded') {
        s.mode = transmissionInternals.has(part) ? 'cut' : 'full'
        s.face = 'intake'
      }
      return
    }
    if (s.isolated || s.mode === 'exploded') return
    if (
      part === 'fly' ||
      timingParts.has(part) ||
      part === 'timingCover' ||
      (engine.value.id === 'dacia' && part === 'oilPump')
    )
      s.transmission = false
    if (engine.value.id === 'dacia' && part === 'oilPump') {
      s.mode = 'cut'
      s.face = 'chains'
    } else if (internal.has(part)) {
      s.mode = 'cut'
      s.face = timingParts.has(part) ? 'chains' : s.face === 'chains' ? 'intake' : s.face
    } else if (s.mode === 'cut' && engine.value.lines.has(part)) {
      s.showExhaust = true
      if (s.face === 'chains') s.face = 'out'
    } else if (!['barrel', 'head', 'seal', 'sump', 'casing', 'lid'].includes(part)) {
      s.mode = 'full'
      const rear =
        (part === 'timingCover' && (engine.value.id === 'm4' || engine.value.flyTags.includes(part))) ||
        part === 'fly' ||
        (part === 'coolant' && engine.value.flyTags.includes('coolant'))
      s.face = rear
        ? 'fly'
        : driveParts.has(part) || part === 'coolant'
          ? 'drive'
          : engine.value.hotSide.has(part)
            ? 'out'
            : 'intake'
    }
  }
  function select(key: string, source: 'list' | 'scene' | 'preset' | 'toggle' = 'list') {
    const part = splitKey(key)
    if (!Object.hasOwn(engine.value.parts, part.id)) return
    if (part.cylinder && (!engine.value.parts[part.id]!.individual || part.cylinder > engine.value.count))
      return
    const s = state.value
    if (source === 'list') aim(part.id)
    if (part.cylinder && part.cylinder !== s.cyl) {
      s.cyl = part.cylinder
      s.endpoint = false
    }
    s.selected = part.id
    if (s.isolated) s.isolated = gone.value ? null : currentKey.value
    if (source === 'scene' || source === 'preset') {
      s.query = ''
      focusRequest.value++
    }
    hovered.value = null
  }
  function preset(face: Face) {
    const s = state.value
    s.face = face
    const cut = s.mode === 'cut'
    const part = cut
      ? face === 'chains'
        ? 'chain'
        : 'piston'
      : { fly: 'fly', intake: 'intake', drive: engine.value.drivePart, out: 'pipe', chains: 'chain' }[face]
    select(part, 'preset')
    recenter.value++
  }
  function turn() {
    const s = state.value
    if (s.mode === 'cut') {
      s.showExhaust = !s.showExhaust
      if (!s.showExhaust && engine.value.lines.has(s.selected)) select('piston', 'preset')
    } else preset(s.face === 'out' ? 'intake' : 'out')
  }
  function togglePart(part: string) {
    const s = state.value,
      key = keyFor(part, s.cyl)
    if (!engine.value.keys.includes(key)) return
    s.isolated = null
    if (s.removed.has(key)) {
      s.removed.delete(key)
      aim(part)
    } else {
      s.removed.add(key)
      if (
        !s.transmission &&
        !engine.value.keys.some((k) => !isTransmission(k) && !s.removed.has(k)) &&
        mountedCount.value
      )
        s.transmission = true
    }
    select(key, 'toggle')
  }
  function bulk(remove: boolean, onlyCylinder = false) {
    const s = state.value
    s.isolated = null
    if (!remove && !onlyCylinder) s.showExhaust = true
    for (const key of engine.value.keys) {
      if (onlyCylinder && splitKey(key).cylinder !== s.cyl) continue
      if (remove) s.removed.add(key)
      else s.removed.delete(key)
    }
    hovered.value = null
  }
  function isolate() {
    const s = state.value
    s.isolated = s.isolated || gone.value ? null : currentKey.value
    if (s.isolated) s.playing = false
    hovered.value = null
  }
  return {
    id,
    engine,
    state,
    panel,
    hovered,
    recenter,
    focusRequest,
    selected,
    currentKey,
    gone,
    angle,
    phase,
    mountedCount,
    switchEngine,
    reset,
    play,
    seek,
    step,
    advance,
    changeCylinder,
    setMode,
    gearbox,
    isTransmission,
    setTransmission,
    shift,
    select,
    preset,
    turn,
    togglePart,
    bulk,
    isolate,
  }
}
export type Workbench = ReturnType<typeof createWorkbench>
const workbenchKey: InjectionKey<Workbench> = Symbol('workbench')
export function provideWorkbench(): Workbench {
  const desk = createWorkbench()
  provide(workbenchKey, desk)
  return desk
}
export function useWorkbench(): Workbench {
  const desk = inject(workbenchKey)
  if (!desk) throw new Error('MécaLab doit être initialisé par la page.')
  return desk
}
