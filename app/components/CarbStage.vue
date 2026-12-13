<template>
  <AssemblyStage
    ref="stage"
    :desk="desk"
    :parts="parts"
    :model-name="modelName"
    subject="Exploration du carburateur"
    :status="status"
    :tags="tags"
    :view="view"
    shadow
    @retry="start"
  >
    Peugeot 103 SPX <span /> Ø 15 mm <span /> Réf. 02045
  </AssemblyStage>
</template>
<script setup lang="ts">
import { parts, modelName } from '../simulation/sha/catalog'
import { labels } from '../simulation/sha/labels'
const desk = useCarburetor()
const { state, visible, hovered, recenter } = desk
const { panel } = useWorkbench()
const stage = ref<{ host?: HTMLElement }>()
const tags = shallowRef<ReturnType<typeof labels>>([])
const status = ref<'pending' | 'ready' | 'error'>('pending')
const controller = new AbortController()
const view = shallowRef<ReturnType<typeof import('../simulation/sha/viewport.js').viewport>>()

let frame = 0,
  last = 0,
  phase = 0
function sync() {
  const exploded = state.mode === 'exploded' && !state.isolated
  view.value?.show({
    mode: state.mode,
    solo: state.isolated,
    visible: visible.value,
    assembly: state.group,
    gap: exploded ? state.gap / 100 : 0,
    opening: exploded || state.isolated ? 0 : state.opening / 100,
    choke: !exploded && !state.isolated && state.choke,
    selected: state.selected,
    hover: hovered.value,
    recenter: recenter.value,
  })
}
watch(
  () => [
    state.mode,
    state.isolated,
    state.gap,
    state.choke,
    state.opening,
    state.selected,
    state.group,
    visible.value,
    hovered.value,
    recenter.value,
  ],
  sync,
)
function tick(time: number) {
  if (!state.playing || controller.signal.aborted) return
  if (!panel.value) {
    phase += (Math.min(0.08, (time - last) / 1000) * Math.PI) / 3
    state[state.mode === 'exploded' ? 'gap' : 'opening'] = Math.round(50 * (1 - Math.cos(phase)))
  }
  last = time
  frame = requestAnimationFrame(tick)
}
watch(
  () => state.playing,
  (playing) => {
    cancelAnimationFrame(frame)
    if (!playing) return
    const fraction = (state.mode === 'exploded' ? state.gap : state.opening) / 100
    phase = Math.acos(1 - 2 * fraction)
    last = performance.now()
    frame = requestAnimationFrame(tick)
  },
)
async function start() {
  status.value = 'pending'
  try {
    const { viewport, loadCarburetor } = await import('../simulation/sha/viewport.js')
    const model = await loadCarburetor(controller.signal)
    if (controller.signal.aborted || !stage.value?.host) return
    view.value = viewport(
      stage.value?.host,
      model,
      (points: Parameters<typeof labels>[0], w: number, h: number) => {
        tags.value = labels(points, w, h, state.mode, state.selected, !!state.group)
      },
    )
    sync()
    status.value = 'ready'
  } catch (error) {
    if (controller.signal.aborted) return
    view.value?.dispose()
    view.value = undefined
    stage.value?.host?.querySelector('canvas')?.remove()
    status.value = 'error'
    console.error(error)
  }
}
onMounted(start)
onBeforeUnmount(() => {
  controller.abort()
  cancelAnimationFrame(frame)
  view.value?.dispose()
})
</script>
