<template>
  <AssemblyStage
    ref="stage"
    :desk="desk"
    :parts="parts"
    :model-name="carName"
    subject="Exploration de la Clio Williams"
    :status="status"
    :tags="tags"
    :view="view"
    @retry="start"
  >
    <template v-if="state.lab === 'motor'">F7R · 16 soupapes <span /> 1 – 3 – 4 – 2</template>
    <template v-else-if="state.lab === 'electric'"
      >12 V <span /> {{ circuits[state.branch].name }}</template
    >
    <template v-else>Phase 1 · 1993 <span /> F7R · 2,0 L <span /> 150 ch</template>
  </AssemblyStage>
</template>
<script setup lang="ts">
import { circuits } from '../simulation/clio/circuits'
import { parts, carName, type PartId } from '../simulation/clio/catalog'
import { labelLayout } from '../simulation/core/labels'
const labels = labelLayout<PartId>(parts, {
  full: [
    'wheelFL',
    'hood',
    'doorL',
    'hatch',
    'roof',
    'bumper',
    'lightL',
    'windshield',
    'quarterL',
    'wheelBL',
  ],
  cut: [
    'crank',
    'piston0',
    'head',
    'seatL',
    'steering',
    'suspensionBL',
    'exhaust',
    'bench',
    'dash',
    'wheelBL',
  ],
  exploded: [
    'head',
    'hood',
    'roof',
    'seatL',
    'hatch',
    'bumper',
    'wheelFL',
    'wheelBL',
    'doorL',
    'exhaust',
    'dash',
  ],
})
const desk = useCar()
const { state, visible, hovered, recenter, advance } = desk
const { panel } = useWorkbench()
const stage = ref<{ host?: HTMLElement }>()
const tags = shallowRef<ReturnType<typeof labels>>([])
const status = ref<'pending' | 'ready' | 'error'>('pending')
const view = shallowRef<ReturnType<typeof import('../simulation/clio/viewport.js').viewport>>()
const panels = ['hood', 'doors', 'hatch'] as const
const hinges = reactive({ hood: +state.hood, doors: +state.doors, hatch: +state.hatch })
let frame = 0,
  previous = 0,
  phase = 0
function animate(now: number) {
  frame = 0
  const dt = Math.min(0.06, (now - previous) / 1000)
  previous = now
  let moving = false
  for (const key of panels) {
    const target = +state[key]
    hinges[key] += Math.sign(target - hinges[key]) * Math.min(dt * 1.85, Math.abs(target - hinges[key]))
    if (hinges[key] !== target) moving = true
  }
  if (state.playing && !panel.value) {
    if (state.mode === 'exploded') {
      phase += (dt * Math.PI) / 4
      state.gap = Math.round(50 * (1 - Math.cos(phase)))
    } else advance(dt)
  }
  if (moving || state.playing) frame = requestAnimationFrame(animate)
}
watch(
  () => [state.playing, state.hood, state.hatch, state.doors],
  () => {
    if (state.playing) phase = Math.acos(1 - state.gap / 50)
    if (!frame) {
      previous = performance.now()
      frame = requestAnimationFrame(animate)
    }
  },
)
function sync() {
  const full = state.mode === 'full' && !state.isolated && state.lab === 'car'
  const open = (v: number) => (full ? v * v * (3 - 2 * v) : 0)
  view.value?.show({
    mode: state.mode,
    view:
      state.lab === 'electric'
        ? { lights: 'harness', charge: 'charge', cooling: 'cooling', start: 'start', engine: 'injection' }[
            state.branch
          ]
        : state.lab === 'motor'
          ? state.timingView
            ? 'cams'
            : state.mode === 'cut'
              ? 'engine'
              : state.mode === 'full'
                ? 'solo'
                : 'exploded'
          : state.view,
    power: desk.power.value,
    context: desk.context.value,
    fanAngle: state.fanAngle,
    solo: state.isolated,
    visible: visible.value,
    assembly: state.lab === 'car' ? state.group : state.lab,
    gap: state.mode === 'exploded' && !state.isolated ? state.gap / 100 : 0,
    hood: open(hinges.hood),
    doors: open(hinges.doors),
    hatch: open(hinges.hatch),
    // Positive rotation around Y turns the nose towards the driver's left.
    steer: state.isolated || state.mode === 'exploded' ? 0 : (-state.steer * Math.PI) / 180,
    angle: state.angle,
    cylinder: state.lab === 'motor' ? state.cylinder : undefined,
    roll: state.roll,
    marks: state.marks && !state.isolated,
    hover: hovered.value,
    selected: state.highlight ? state.selected : null,
    recenter: recenter.value,
  })
}
watchEffect(sync)
async function start() {
  status.value = 'pending'
  try {
    const { viewport } = await import('../simulation/clio/viewport.js')
    if (!stage.value?.host) return
    view.value = viewport(
      stage.value.host,
      (points: Parameters<typeof labels>[0], w: number, h: number) => {
        tags.value = labels(points, w, h, state.mode, state.selected, !!state.group || state.lab !== 'car')
      },
    )
    sync()
    status.value = 'ready'
  } catch (error) {
    view.value?.dispose()
    view.value = undefined
    stage.value?.host?.querySelector('canvas')?.remove()
    status.value = 'error'
    console.error(error)
  }
}
onMounted(start)
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  view.value?.dispose()
})
</script>
