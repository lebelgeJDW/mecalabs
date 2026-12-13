<template>
  <div id="gearControls" role="group" aria-label="Boîte de vitesses">
    <button
      v-for="gear in gears"
      :key="gear"
      :data-gear="gear"
      :aria-pressed="state.gear === gear"
      :aria-label="gear ? 'Rapport ' + gear : 'Point mort'"
      :title="gearLabel(gear)"
      @click="engage(gear)"
    >
      {{ gear || 'N' }}
    </button>
    <span class="divider" />
    <button
      v-if="dual"
      class="clutch"
      id="clutch"
      title="Observer les disques de l’embrayage"
      @click="inspect(activePack)"
    >
      {{ state.gear ? (state.gear % 2 ? 'Impairs' : 'Pairs') : 'Ouvert' }}
    </button>
    <button
      v-else-if="'noLockup' in gearbox"
      class="clutch"
      id="clutch"
      title="Observer les disques de la boîte automatique"
      @click="inspect('clutch')"
    >
      Disques
    </button>
    <button
      v-else
      id="clutch"
      :title="automatic ? 'Activer ou désactiver le pontage du convertisseur' : undefined"
      class="clutch"
      :aria-pressed="automatic ? !state.disengaged : state.disengaged"
      @click="release"
    >
      {{ automatic ? 'Pontage' : state.disengaged ? 'Embrayer' : 'Débrayer' }}
    </button>
    <output aria-live="polite">{{ status }}</output>
  </div>
</template>
<script setup lang="ts">
const emit = defineEmits<{ inspect: [] }>()
const { state, gearbox, select, shift, setMode } = useWorkbench()
const dual = computed(() => gearbox.value.layout === 'dual')
const automatic = computed(() => gearbox.value.layout === 'automatic')
const activePack = computed(() => (state.value.gear && !(state.value.gear % 2) ? 'evenClutch' : 'clutch'))
const gears = computed(() => Array.from({ length: gearbox.value.ratios.length + 1 }, (_, i) => i))
const decimal = (n: number) => n.toFixed(3).replace('.', ',')
function finalDrive(gear: number) {
  const box = gearbox.value
  return 'finalByGear' in box ? box.finalByGear[gear - 1] : undefined
}
function gearLabel(gear: number) {
  if (!gear) return 'Point mort'
  const final = finalDrive(gear)
  return 'Rapport ' + gear + (final ? ' · Pont ' + decimal(final) : '')
}
const status = computed(() => {
  const s = state.value
  if (!s.gear) return 'Point mort'
  if (s.disengaged) return automatic.value ? 'Glissement' : 'Débrayé'
  if ('illustrative' in gearbox.value) return 'Rapport ' + s.gear
  const final = finalDrive(s.gear)
  const ratio = gearbox.value.ratios[s.gear - 1] ?? 1
  if (final) return decimal(ratio) + ' ∶ 1 · Pont ' + decimal(final)
  return ratio.toFixed(2).replace('.', ',') + ' ∶ 1'
})
function inspect(key: string) {
  emit('inspect')
  if (state.value.mode === 'full') setMode('cut')
  select(key, 'preset')
}
function engage(gear: number) {
  shift(gear)
  inspect(dual.value ? activePack.value : gear ? 'primary' : 'secondary')
}
function release() {
  state.value.disengaged = !state.value.disengaged
  inspect('clutch')
}
</script>
<style scoped>
#gearControls {
  position: absolute;
  left: 50%;
  bottom: 16px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 5px;
  background: #161920f5;
  border: 1px solid #ffffff24;
  border-radius: 11px;
  box-shadow: 0 4px 12px #0004;
  z-index: 3;
  font-variant-numeric: tabular-nums;
}
button {
  color: #d8dce2;
  font-size: 12px;
  border-radius: 6px;
  min-width: 31px;
  height: 31px;
  background: #282c34;
  font-weight: 600;
}
button:hover {
  background: #343941;
}
button[aria-pressed='true'] {
  background: var(--accent);
  color: #1b1612;
}
.divider {
  width: 1px;
  height: 19px;
  background: #ffffff25;
  margin: 0 4px;
}
.clutch {
  padding: 0 10px;
  color: #ff965e;
}
output {
  white-space: nowrap;
  font-size: 11px;
  color: var(--sub);
  text-align: center;
  min-width: 74px;
  padding: 0 4px;
}
@media (max-width: 1190px), (max-height: 720px) {
  output {
    display: none;
  }
  #gearControls {
    bottom: 10px;
  }
}
@media (max-width: 970px), (max-height: 610px) {
  button {
    height: 28px;
    min-width: 26px;
    font-size: 11px;
  }
  .clutch {
    padding: 0 7px;
  }
}
@media (max-width: 425px) {
  #gearControls {
    gap: 2px;
    max-width: 99%;
    padding: 4px;
  }
  .divider {
    margin: 0 1px;
  }
  button {
    min-width: clamp(23px, 6.9vw, 28px);
  }
}
</style>
