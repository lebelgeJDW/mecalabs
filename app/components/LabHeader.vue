<template>
  <header>
    <div class="identity">
      <LabLogo />
      <EngineSwitcher :current="carb || car ? undefined : id" @select="emit('switch', $event)" />
    </div>
    <nav
      class="tabs"
      :aria-label="car ? 'Vue de la voiture' : carb ? 'Vue du carburateur' : 'Vue du moteur'"
    >
      <button
        v-for="mode in modes"
        :key="mode.id"
        :data-mode="mode.id"
        :aria-pressed="active.mode === mode.id && !active.isolated"
        @click="setMode(mode.id)"
      >
        <component :is="mode.icon" />{{ mode.label }}
      </button>
    </nav>
    <div class="actions">
      <button
        id="reset"
        :title="
          car
            ? 'Réinitialiser la voiture'
            : carb
              ? 'Réinitialiser le carburateur'
              : 'Réinitialiser ce moteur'
        "
        aria-label="Réinitialiser"
        @click="reset()"
      >
        <RotateCcw /><span>Réinitialiser</span>
      </button>
      <span class="divider" />
      <button
        v-for="tool in visibleTools"
        :id="tool.id"
        :key="tool.id"
        class="icon"
        :title="tool.label"
        :aria-label="tool.label"
        @click="panel = tool.id"
      >
        <component :is="tool.icon" />
      </button>
      <button
        v-if="available"
        id="fullscreen"
        class="icon"
        :title="screenText"
        :aria-label="screenText"
        @click="toggleScreen"
      >
        <Minimize v-if="fullscreen" /><Maximize v-else />
      </button>
    </div>
  </header>
</template>
<script setup lang="ts">
import { RotateCcw, BookOpen, Clapperboard, CircleHelp, Maximize, Minimize, Box, Layers } from '@lucide/vue'
import SectionIcon from './SectionIcon.vue'
import type { EngineId } from '../domain/engines'
const props = defineProps<{ carb: boolean; car: boolean }>()
const emit = defineEmits<{ switch: [id: EngineId] }>()
const sha = useCarburetor()
const clio = useCar()
const engine = useWorkbench()
const { id, panel } = engine
const active = computed(() => (props.car ? clio.state : props.carb ? sha.state : engine.state.value))
function reset() {
  ;(props.car ? clio : props.carb ? sha : engine).reset()
}
function setMode(mode: (typeof modes)[number]['id']) {
  ;(props.car ? clio : props.carb ? sha : engine).setMode(mode)
}
const modes = [
  { id: 'full', label: 'Vue complète', icon: Box },
  { id: 'cut', label: 'Vue en coupe', icon: SectionIcon },
  { id: 'exploded', label: 'Vue éclatée', icon: Layers },
] as const
const tools = [
  { id: 'videos', label: 'Vidéos', icon: Clapperboard },
  { id: 'sources', label: 'Dossier illustré', icon: BookOpen },
  { id: 'help', label: 'Aide et raccourcis', icon: CircleHelp },
] as const
const visibleTools = computed(() => (props.carb ? tools.slice(1) : tools))
const fullscreen = ref(false),
  available = ref(false)
const screenText = computed(() => (fullscreen.value ? 'Quitter le plein écran' : 'Plein écran'))
function onChange() {
  fullscreen.value = Boolean(document.fullscreenElement)
}
async function toggleScreen() {
  try {
    if (fullscreen.value) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    available.value = false
  }
}
onMounted(() => {
  available.value = document.fullscreenEnabled
  onChange()
  document.addEventListener('fullscreenchange', onChange)
})
onBeforeUnmount(() => document.removeEventListener('fullscreenchange', onChange))
</script>
<style scoped>
header {
  position: relative;
  z-index: 10;
}
.identity {
  display: flex;
  align-items: center;
  gap: clamp(14px, 1.8vw, 32px);
}
@media (max-width: 1230px) {
  #reset span,
  .actions .divider {
    display: none;
  }
  .actions {
    gap: 4px;
  }
  .identity {
    gap: 12px;
  }
}
@media (min-width: 851px) and (max-width: 1040px) and (min-height: 611px) {
  header {
    padding: 0 13px;
    grid-template-columns: auto 1fr auto;
    gap: 8px;
  }
  .tabs {
    justify-self: center;
  }
  .tabs button {
    padding: 0 8px;
    gap: 6px;
    font-size: 12px;
  }
  .identity :deep(.brand) {
    font-size: 19px;
    gap: 4px;
  }
  .identity :deep(.brand svg) {
    width: 29px;
  }
  .actions .icon,
  #reset {
    width: 30px;
    padding: 0;
  }
}
@media (max-width: 550px) {
  .identity {
    gap: 9px;
  }
  .identity :deep(.brand) {
    font-size: 18px;
    gap: 4px;
  }
  .identity :deep(.brand svg) {
    width: 26px;
  }
  .actions {
    gap: 2px;
  }
  .actions .icon,
  #reset {
    width: 31px;
    height: 36px;
    padding: 0;
  }
  .actions .icon svg,
  #reset svg {
    width: 17px;
  }
}
@media (max-width: 415px) {
  .identity :deep(.brand) {
    font-size: 0;
    gap: 0;
  }
}
@media (max-width: 373px) {
  header {
    padding: 0 8px;
  }
  .actions .icon,
  #reset {
    width: 28px;
  }
}
</style>
