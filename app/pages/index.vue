<template>
  <LabHeader :car="car" :carb="carb" @switch="choose" />
  <LazyCarWorkspace v-if="car" />
  <LazyCarbWorkspace v-else-if="carb" />
  <div v-else id="workspace">
    <main>
      <EngineStage :key="id" />
      <CyclePlayer />
    </main>
    <PartsPanel :key="id" />
  </div>
  <LazyLibraryDialog v-if="panel" :car="car" :carb="carb" :section="panel" @close="panel = null" />
</template>
<script setup lang="ts">
import { isEngineId, defaultEngine, type EngineId } from '../domain/engines'
import { carbId, modelName } from '../simulation/sha/catalog'
import { carId, carName } from '../simulation/clio/catalog'
const car = ref(false)
const clio = provideCar()
const carb = ref(false)
const sha = provideCarburetor()
const { id, engine, panel, state, hovered, setTransmission, switchEngine, play, angle, seek } =
  provideWorkbench()
const route = useRoute()
function choose(next: EngineId) {
  if (id.value !== next || carb.value || car.value)
    void navigateTo({
      path: '/',
      query: {
        ...route.query,
        voiture: undefined,
        carburateur: undefined,
        moteur: next,
        transmission: state.value.transmission ? '1' : undefined,
      },
    })
}
function syncEngine() {
  car.value = route.query.voiture === carId
  clio.hovered.value = null
  clio.state.playing = false
  carb.value = !car.value && route.query.carburateur === carbId
  panel.value = null
  hovered.value = null
  sha.hovered.value = null
  sha.state.playing = false
  if (carb.value || car.value) {
    state.value.playing = false
    return
  }
  switchEngine(isEngineId(route.query.moteur) ? route.query.moteur : defaultEngine)
  if (route.query.transmission === '1') setTransmission(true)
}
watch(
  [
    () => route.query.voiture,
    () => route.query.carburateur,
    () => route.query.moteur,
    () => route.query.transmission,
  ],
  syncEngine,
)
useHead(() => {
  if (car.value) return { title: carName + ' · 1993 | MécaLab' }
  if (carb.value) return { title: modelName + ' · Peugeot 103 SPX | MécaLab' }
  if (isEngineId(route.query.moteur)) {
    return { title: engine.value.name + ' · ' + engine.value.code + ' | MécaLab' }
  }
  return {}
})
function shortcut(event: KeyboardEvent) {
  if (panel.value || event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return
  if ((event.target as HTMLElement)?.closest('input,textarea,select,button,[contenteditable]')) return
  if (carb.value || car.value) {
    const lab = car.value ? clio : sha
    if (!lab.state.isolated && ['Space', 'ArrowRight', 'ArrowLeft'].includes(event.code)) {
      event.preventDefault()
      if (event.code === 'Space') {
        if (!event.repeat) {
          if (car.value && clio.state.lab === 'electric') clio.testCircuit()
          else lab.state.playing = !lab.state.playing
        }
      } else lab.change(event.code === 'ArrowRight' ? 5 : -5)
    }
    return
  }
  if (event.code === 'Space') {
    event.preventDefault()
    if (!event.repeat) play()
  }
  if (['ArrowRight', 'ArrowLeft'].includes(event.key)) {
    event.preventDefault()
    seek((angle.value + (event.key === 'ArrowRight' ? 5 : 715)) % 720)
  }
}
onMounted(() => {
  syncEngine()
  window.addEventListener('keydown', shortcut)
})
onBeforeUnmount(() => window.removeEventListener('keydown', shortcut))
</script>
