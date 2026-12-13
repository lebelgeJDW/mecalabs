<template>
  <div
    class="cylinders"
    :class="{ banks: twoBanks }"
    :style="{ '--bank-size': engine.bankSize }"
    role="group"
    aria-label="Choisir le cylindre à étudier"
  >
    <span v-if="!twoBanks">Cylindre</span>
    <span v-else>Banc A</span>
    <span v-if="twoBanks" class="second">Banc B</span>
    <button
      v-for="(index, i) in phases"
      :key="i"
      :data-cyl="i + 1"
      :aria-pressed="state.cyl === i + 1"
      :data-phase-index="index"
      :title="'Cylindre ' + (i + 1) + ' · ' + strokes[index]!.name"
      @click="changeCylinder(i + 1)"
    >
      {{ i + 1 }}
    </button>
  </div>
</template>
<script setup lang="ts">
import { strokes } from '../domain/engines'
const { engine, state, phase, changeCylinder } = useWorkbench()
const twoBanks = computed(() => engine.value.bankSize < engine.value.count)
const phases = computed(() =>
  Array.from({ length: engine.value.count }, (_, i) =>
    i + 1 === state.value.cyl
      ? phase.value
      : Math.floor(engine.value.localAngle(state.value.angle, i + 1) / 180),
  ),
)
</script>
<style scoped>
.cylinders.banks {
  display: grid;
  grid-template-columns: auto repeat(var(--bank-size), minmax(0, 1fr));
  gap: 5px;
}
.banks .second {
  grid-row: 2;
  grid-column: 1;
}
.banks button {
  width: 100%;
}
.banks span {
  padding-right: 5px;
}
</style>
