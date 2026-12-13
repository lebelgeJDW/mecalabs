import { computed, inject, provide, reactive, ref, type InjectionKey } from 'vue'
import { normalize, type Mode } from '../domain/engines'
import { evaluateCircuit, silhouette, type Circuit } from '../simulation/clio/circuits'
import { period } from '../simulation/clio/cycle.js'
import {
  motorParts,
  motorCut,
  cutAway,
  parts,
  partIds,
  groups,
  type PartId,
  type Assembly,
} from '../simulation/clio/catalog'
import { roadSpeeds } from '../simulation/clio/gears.js'

export const carViews = {
  front: 'Trois quarts avant',
  side: 'Profil',
  rear: 'Trois quarts arrière',
  nose: 'Face',
  engine: 'Compartiment moteur',
  cabin: 'Habitacle',
  under: 'Dessous',
  top: 'Dessus',
}
export const labs = { car: 'Voiture', motor: 'Moteur F7R', electric: 'Circuit 12 V' }
export type Lab = keyof typeof labs
export type CarView = keyof typeof carViews
function initial() {
  return {
    lab: 'car' as Lab,
    branch: 'lights' as Circuit,
    tests: { lights: false, start: false, charge: false, engine: false, cooling: false },
    fanAngle: 0,
    cylinder: 0,
    timingView: false,
    mode: 'full' as Mode,
    view: 'front' as CarView,
    selected: 'hood' as PartId,
    highlight: false,
    isolated: null as PartId | null,
    removed: new Set<PartId>(),
    query: '',
    group: '' as Assembly | '',
    marks: false,
    gap: 85,
    hood: false,
    doors: false,
    hatch: false,
    steer: 0,
    gear: 2,
    playing: false,
    angle: 0,
    roll: 0,
  }
}
export function createCar() {
  const state = reactive(initial())
  const hovered = ref<PartId | null>(null),
    recenter = ref(0),
    reveal = ref(0)
  const selected = computed(() => parts[state.selected])
  const gone = computed(() => state.removed.has(state.selected))
  const diagnostic = computed(() => evaluateCircuit(state.branch, state.tests[state.branch], state.removed))
  const power = computed(() => {
    if (state.lab === 'electric') return diagnostic.value.live
    return [
      ...evaluateCircuit('lights', state.tests.lights, state.removed).live,
      ...evaluateCircuit('engine', true, state.removed).live,
    ]
  })
  const context = computed(() =>
    state.lab === 'electric' && !state.isolated ? silhouette.filter((k) => !state.removed.has(k)) : [],
  )
  const scope = computed(() =>
    state.lab === 'electric' ? diagnostic.value.route : state.lab === 'motor' ? motorParts : partIds,
  )
  const visible = computed(() =>
    scope.value.filter((key) => {
      if (state.removed.has(key)) return false
      if (state.isolated) return key === state.isolated
      if (state.lab === 'motor') return state.mode !== 'cut' || motorCut.includes(key)
      if (state.group && parts[key].group !== state.group) return false
      return state.mode !== 'cut' || !cutAway.has(key)
    }),
  )
  const results = computed(() => {
    const q = normalize(state.query)
    return scope.value.filter((key) => {
      const p = parts[key]
      if (state.group && p.group !== state.group) return false
      if (/^\d{1,3}$/.test(q)) return +p.mark === +q
      return normalize([p.title, p.code, groups[p.group]].join(' ')).includes(q)
    })
  })
  function select(key: PartId, scene = false) {
    if (state.lab === 'motor') {
      const n = key.match(/^(?:piston|rods|plug|valveIn|valveOut|injector)([0-3])/)
      if (n) state.cylinder = Number(n[1])
    }
    state.selected = key
    state.highlight = true
    if (state.isolated) state.isolated = gone.value ? null : key
    if (scene) {
      state.query = ''
      reveal.value++
    }
    hovered.value = null
  }
  function inspect(key: PartId) {
    if (state.lab === 'electric') {
      select(key)
      return
    }
    if (state.lab === 'motor') {
      if (!state.isolated && !state.removed.has(key) && state.mode !== 'exploded') {
        if (!motorCut.includes(key)) setMode('full')
        else if (/^(valve|cam|piston|rods|crank|plug)/.test(key)) setMode('cut')
      }
      select(key)
      return
    }
    if (!state.isolated && !state.removed.has(key)) {
      if (state.mode === 'cut' && cutAway.has(key)) setMode('full')
      if (state.mode === 'full') {
        if (/^(piston|rods|crank|valve|cam|plug)/.test(key)) setMode('cut')
        else if (['engine', 'electric'].includes(parts[key].group) || key === 'gearbox') state.hood = true
        else if (parts[key].group === 'cabin') state.doors = true
      }
    }
    if (!state.isolated && state.mode === 'cut' && /^(piston|rods|crank|valve|cam|plug)/.test(key))
      setView('engine')
    select(key)
  }
  function syncMotion() {
    if (state.lab === 'electric')
      state.playing = state.branch !== 'lights' && diagnostic.value.active > 0 && !state.isolated
  }
  function toggle(key: PartId) {
    state.isolated = null
    if (state.removed.has(key)) state.removed.delete(key)
    else state.removed.add(key)
    syncMotion()
    select(key)
  }
  function isolate() {
    state.isolated = state.isolated || gone.value ? null : state.selected
    state.playing = false
    syncMotion()
    hovered.value = null
  }
  function setGroup(group: Assembly | '') {
    state.group = group
    state.query = ''
    state.isolated = null
    state.view = 'front'
    hovered.value = null
    if (group && selected.value.group !== group) select(visible.value[0] ?? results.value[0]!)
    reveal.value++
    recenter.value++
  }
  function setBranch(branch: Circuit) {
    state.branch = branch
    state.query = ''
    state.isolated = null
    state.playing = false
    hovered.value = null
    syncMotion()
    select('battery')
    state.highlight = false
    reveal.value++
    recenter.value++
  }
  function testCircuit() {
    state.tests[state.branch] = !state.tests[state.branch]
    syncMotion()
    state.highlight = false
  }
  function setLab(lab: Lab) {
    state.lab = lab
    state.group = ''
    state.mode = lab === 'motor' ? 'cut' : 'full'
    state.timingView = false
    state.view = 'front'
    state.playing = false
    state.query = ''
    state.isolated = null
    if (lab === 'electric') setBranch(state.branch)
    else select(lab === 'motor' ? 'crank' : 'hood')
    state.highlight = false
    reveal.value++
    recenter.value++
  }
  function setMode(mode: Mode) {
    if (state.lab === 'electric') setLab('car')
    state.mode = mode
    state.isolated = null
    state.playing = false
    state.view = 'front'
    state.highlight = false
    if (mode === 'exploded' && !state.gap) state.gap = 85
    if (mode !== 'exploded' && state.group) setGroup('')
    if (mode === 'cut' && !visible.value.includes(state.selected)) {
      select('crank')
      reveal.value++
    }
    recenter.value++
  }
  function setView(view: CarView) {
    state.view = view
    if (state.mode === 'full') {
      if (view === 'engine') state.hood = true
      if (view === 'cabin') state.doors = true
    }
    recenter.value++
  }
  function reset() {
    Object.assign(state, initial())
    hovered.value = null
    reveal.value++
    recenter.value++
  }
  function restore() {
    state.removed.clear()
    state.isolated = null
    syncMotion()
    recenter.value++
  }
  function change(delta: number) {
    if (state.isolated) return
    if (state.mode === 'exploded') {
      state.playing = false
      state.gap = Math.max(0, Math.min(100, state.gap + delta))
    } else if (state.lab === 'motor') {
      state.playing = false
      state.angle = (state.angle + (delta * Math.PI) / 180 + period) % period
    } else if (state.lab === 'car') state.steer = Math.max(-27, Math.min(27, state.steer + delta))
  }
  // Constant engine speed in slow motion. Scale wheel speed using km/h per 1,000 rpm.
  function advance(seconds: number) {
    const step = seconds * 2 * Math.PI
    if (state.lab === 'electric') {
      if (!diagnostic.value.active || state.branch === 'lights') {
        state.playing = false
        return
      }
      if (state.branch === 'cooling') {
        state.fanAngle = (state.fanAngle + step * 2) % period
        return
      }
    }
    state.angle = (state.angle + step) % period
    if (state.lab !== 'car') return
    state.roll =
      (state.roll + (step * (roadSpeeds[state.gear] ?? 0)) / (60 * Math.PI * 0.5845)) % (2 * Math.PI)
  }
  return {
    state,
    hovered,
    recenter,
    reveal,
    selected,
    gone,
    results,
    visible,
    diagnostic,
    power,
    context,
    setLab,
    setBranch,
    testCircuit,
    select,
    inspect,
    toggle,
    isolate,
    setGroup,
    setMode,
    setView,
    reset,
    restore,
    change,
    advance,
  }
}
type Desk = ReturnType<typeof createCar>
const key: InjectionKey<Desk> = Symbol('car')
export function provideCar(): Desk {
  const lab = createCar()
  provide(key, lab)
  return lab
}
export function useCar(): Desk {
  const lab = inject(key)
  if (!lab) throw new Error('Atelier voiture absent')
  return lab
}
