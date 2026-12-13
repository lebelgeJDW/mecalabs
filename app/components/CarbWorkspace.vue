<template>
  <div id="workspace">
    <main>
      <CarbStage />
      <div id="dock" class="carb-dock">
        <div v-if="state.isolated" class="transport">
          <button class="button" @click="isolate"><ArrowLeft />Retour</button>
          <span>{{ selected.title }} · {{ selected.code }}</span>
        </div>
        <div v-else class="transport">
          <button
            id="play"
            :class="{ playing: state.playing }"
            :aria-label="state.playing ? 'Suspendre' : 'Animer'"
            @click="state.playing = !state.playing"
          >
            <Pause v-if="state.playing" /><Play v-else />
          </button>
          <label for="travel">{{ exploded ? 'Écartement' : 'Ouverture des gaz' }}</label>
          <input id="travel" type="range" min="0" max="100" step="1" :value="value" @input="scrub" />
          <output for="travel">{{ value }} %</output>
          <label v-if="exploded" class="filter">
            <Layers /><select aria-label="Ensemble à examiner" :value="state.group" @change="filter">
              <option value="">Tous les ensembles</option>
              <option v-for="(label, key) in groups" :key="key" :value="key">{{ label }}</option>
            </select>
          </label>
          <button v-else class="button" :aria-pressed="state.choke" @click="state.choke = !state.choke">
            Starter <span class="switch" />
          </button>
        </div>
      </div>
    </main>
    <AssemblyParts
      :desk="desk"
      :parts="parts"
      :groups="groups"
      :thumbnail="thumbnail"
      subject="du carburateur"
      brand="Dell’Orto"
    />
  </div>
</template>
<script setup lang="ts">
import { Layers, ArrowLeft, Play, Pause } from '@lucide/vue'
import { parts, thumbnail, groups, type Assembly } from '../simulation/sha/catalog'
const desk = useCarburetor()
const { state, selected, isolate, setGroup } = desk
const exploded = computed(() => state.mode === 'exploded')
const value = computed(() => (exploded.value ? state.gap : state.opening))
function filter(event: Event) {
  setGroup((event.target as HTMLSelectElement).value as Assembly | '')
}
function scrub(event: Event) {
  state.playing = false
  state[exploded.value ? 'gap' : 'opening'] = Number((event.target as HTMLInputElement).value)
}
</script>
<style scoped>
.carb-dock {
  font-size: 13px;
  font-weight: 550;
}
.transport {
  gap: 16px;
}
#play {
  flex: none;
}
#play svg {
  margin: 0;
}
#travel {
  flex: 1;
  min-width: 45px;
  accent-color: var(--accent);
  height: 30px;
  cursor: pointer;
}
output {
  width: 49px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.filter {
  display: flex;
  align-items: center;
  gap: 6px;
  border: 1px solid var(--light);
  border-radius: 8px;
  padding: 0 10px;
  background: var(--surface);
}
.filter svg {
  width: 16px;
  color: var(--accent);
}
select {
  height: 36px;
  font-size: 12px;
}
option {
  background: var(--panel);
}
@media (max-width: 1090px) {
  .transport {
    gap: 8px;
  }
  .carb-dock {
    font-size: 12px;
  }
}
@media (max-width: 600px) {
  .transport {
    flex-wrap: wrap;
  }
  .filter,
  .transport button[aria-pressed] {
    flex: 1 0 100%;
    height: 34px;
    justify-content: center;
  }
  select {
    width: 100%;
  }
}
</style>
