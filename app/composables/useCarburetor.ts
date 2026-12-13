import { computed, inject, provide, reactive, ref, type InjectionKey } from 'vue'
import { normalize, type Mode } from '../domain/engines'
import { parts, partIds, groups, type PartId, type Assembly } from '../simulation/sha/catalog'

const internals: PartId[] = [
  'needle',
  'pin',
  'jet',
  'bowlSeal',
  'float',
  'screen',
  'filterSeal',
  'slide',
  'slideSpring',
  'lidSeal',
  'choke',
  'chokePivot',
  'chokeSpring',
  'fuelMesh',
  'throttleAdjust',
  'starterAdjust',
]
const cutAway: PartId[] = [
  'banjo',
  'fuelBolt',
  'fuelMesh',
  'fuelSeal',
  'clampNut',
  'coverScrewB',
  'bowlScrewB',
  'clip',
  'pin',
  'needle',
]
const aliases: Partial<Record<PartId, string>> = {
  slide: 'guillotine',
  jet: '68',
  float: '3,5 g',
  sleeve: 'réducteur 19',
  body: 'venturi',
}
function initial() {
  return {
    mode: 'exploded' as Mode,
    selected: 'jet' as PartId,
    isolated: null as PartId | null,
    removed: new Set<PartId>(),
    query: '',
    group: '' as Assembly | '',
    marks: true,
    gap: 100,
    opening: 35,
    choke: false,
    playing: false,
  }
}
export function createCarburetor() {
  const state = reactive(initial())
  const hovered = ref<PartId | null>(null)
  const recenter = ref(0)
  const reveal = ref(0)
  const selected = computed(() => parts[state.selected])
  const gone = computed(() => state.removed.has(state.selected))
  const visible = computed(() =>
    partIds.filter(
      (key) =>
        !state.removed.has(key) &&
        (state.mode !== 'cut' || state.isolated || !cutAway.includes(key)) &&
        (state.isolated ? key === state.isolated : !state.group || parts[key].group === state.group),
    ),
  )
  const results = computed(() =>
    partIds.filter((key) => {
      const p = parts[key]
      const q = normalize(state.query)
      if (state.group && state.group !== p.group) return false
      if (/^[abc]$|^\d{1,2}[a-d]$/.test(q)) return q === normalize(p.mark) || '0' + q === normalize(p.mark)
      if (/^\d{1,2}$/.test(q) && partIds.some((id) => parseInt(parts[id].mark, 10) === Number(q)))
        return Number(q) === parseInt(p.mark, 10)
      return (
        normalize(p.title + ' ' + p.code + ' ' + (aliases[key] ?? '')).includes(q) ||
        normalize(groups[p.group]).includes(q)
      )
    }),
  )
  function select(key: PartId, scene = false) {
    state.selected = key
    if (state.isolated) state.isolated = gone.value ? null : key
    if (scene) {
      state.query = ''
      reveal.value++
    }
    hovered.value = null
  }
  function inspect(key: PartId) {
    if (
      !state.isolated &&
      ((state.mode === 'full' && internals.includes(key)) ||
        (state.mode === 'cut' && cutAway.includes(key)))
    )
      setMode('exploded')
    select(key)
  }
  function toggle(key: PartId) {
    state.isolated = null
    if (state.removed.has(key)) state.removed.delete(key)
    else state.removed.add(key)
    select(key)
  }
  function isolate() {
    state.isolated = state.isolated || gone.value ? null : state.selected
    state.playing = false
    hovered.value = null
  }
  function setGroup(group: Assembly | '') {
    state.group = group
    state.query = ''
    state.isolated = null
    hovered.value = null
    if (group && selected.value.group !== group) select(visible.value[0] ?? results.value[0]!)
    reveal.value++
    recenter.value++
  }
  function setMode(mode: Mode) {
    state.isolated = null
    state.playing = false
    state.mode = mode
    if (mode === 'exploded' && !state.gap) state.gap = 100
    if (mode !== 'exploded' && state.group) setGroup('')
    if (mode === 'full' && internals.includes(state.selected)) select('body', true)
    if (mode === 'cut' && cutAway.includes(state.selected)) select('slide', true)
    recenter.value++
  }
  function reset() {
    Object.assign(state, initial())
    hovered.value = null
    recenter.value++
    reveal.value++
  }
  function restore() {
    state.removed.clear()
    state.isolated = null
    recenter.value++
  }
  function change(delta: number) {
    if (state.isolated) return
    state.playing = false
    const key = state.mode === 'exploded' ? 'gap' : 'opening'
    state[key] = Math.max(0, Math.min(100, state[key] + delta))
  }
  return {
    state,
    hovered,
    visible,
    results,
    selected,
    gone,
    recenter,
    reveal,
    select,
    inspect,
    toggle,
    isolate,
    setGroup,
    setMode,
    reset,
    restore,
    change,
  }
}
type Desk = ReturnType<typeof createCarburetor>
const key: InjectionKey<Desk> = Symbol('carburetor')
export function provideCarburetor(): Desk {
  const lab = createCarburetor()
  provide(key, lab)
  return lab
}
export function useCarburetor(): Desk {
  const lab = inject(key)
  if (!lab) throw new Error('Atelier carburateur absent')
  return lab
}
