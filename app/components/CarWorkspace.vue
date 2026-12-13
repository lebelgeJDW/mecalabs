<template>
  <div id="workspace">
    <main>
      <CarStage />
      <div id="dock">
        <div v-if="state.isolated" class="transport">
          <button class="button" @click="isolate"><ArrowLeft /> Retour</button>
          <span>{{ selected.title }} · {{ selected.code }}</span>
        </div>
        <template v-else>
          <nav class="lab" aria-label="Atelier Clio">
            <button
              v-for="(label, id) in labs"
              :key="id"
              :data-lab="id"
              :aria-pressed="state.lab === id"
              @click="desk.setLab(id)"
            >
              <component :is="icons[id]" />{{ label }}
            </button>
          </nav>
          <div v-if="state.lab === 'electric'" class="circuit">
            <div class="actions-row">
              <label class="button view">
                <Cable />
                <select aria-label="Branche électrique" :value="state.branch" @change="branch">
                  <option v-for="(c, id) in circuits" :key="id" :value="id">{{ c.name }}</option>
                </select>
              </label>
              <button
                id="supply"
                class="button"
                :aria-pressed="state.tests[state.branch]"
                @click="desk.testCircuit"
              >
                {{ circuits[state.branch].action }}<span class="switch" />
              </button>
            </div>
            <div class="route" aria-label="Parcours du circuit">
              <button
                v-for="[key, label] in routes[state.branch]"
                :key="key"
                :class="{ live: diagnostic.live.includes(key), broken: state.removed.has(key) }"
                :aria-pressed="state.selected === key"
                @click="desk.select(key, true)"
              >
                {{ label }}
              </button>
            </div>
            <div class="reading" role="status">
              <strong :class="{ active: diagnostic.active > 0 }">{{
                !state.tests[state.branch]
                  ? 'Hors tension'
                  : diagnostic.active === 0
                    ? 'Circuit ouvert'
                    : diagnostic.active < diagnostic.total
                      ? 'Circuit partiel'
                      : 'Sous tension'
              }}</strong>
              <span
                >{{ diagnostic.active }} / {{ diagnostic.total }}
                {{ diagnostic.total > 1 ? 'sorties' : 'sortie' }}</span
              >
              <button v-if="fault" @click="desk.toggle(fault)">Remettre · {{ parts[fault].title }}</button>
              <span v-else>Retirez une pièce pour tester le circuit.</span>
            </div>
          </div>
          <template v-else>
            <div v-if="state.lab === 'motor'" class="actions-row motor-row">
              <button
                class="button"
                :aria-pressed="state.timingView"
                @click="state.timingView = !state.timingView"
              >
                Distribution
              </button>
              <template v-if="!exploded">
                <label class="button view">
                  <select aria-label="Cylindre observé" v-model="state.cylinder">
                    <option v-for="i in 4" :key="i" :value="i - 1">Cylindre {{ i }}</option>
                  </select>
                </label>
                <strong class="stroke-name" :style="{ color: colors[phase] }">{{ phases[phase] }}</strong>
              </template>
              <button v-else class="button" @click="desk.setMode('cut')">Revoir le cycle</button>
            </div>
            <div v-else class="actions-row">
              <label class="button view">
                <Camera />
                <select aria-label="Angle de vue" :value="state.view" @change="camera">
                  <option v-for="(label, key) in carViews" :key="key" :value="key">
                    {{ key === 'front' && state.mode !== 'full' ? 'Vue d’ensemble' : label }}
                  </option>
                </select>
              </label>
              <template v-if="state.mode === 'full'">
                <button
                  v-for="(label, key) in panels"
                  :key="key"
                  class="button"
                  :data-panel="key"
                  :aria-pressed="state[key]"
                  :disabled="absent(key)"
                  @click="togglePanel(key)"
                >
                  {{ label }} <span class="switch" />
                </button>
                <button
                  class="button"
                  :aria-pressed="state.tests.lights"
                  data-panel="lights"
                  @click="state.tests.lights = !state.tests.lights"
                >
                  Phares<span class="switch" />
                </button>
              </template>
              <label v-else-if="exploded" class="button view">
                <Layers />
                <select :value="state.group" aria-label="Ensemble à examiner" @change="filter">
                  <option value="">Tous les ensembles</option>
                  <option v-for="(label, key) in groups" :key="key" :value="key">{{ label }}</option>
                </select>
              </label>
              <span v-else class="hint">Coupe côté conducteur · moteur et habitacle</span>
            </div>
            <div class="transport">
              <button
                id="play"
                :class="{ playing: state.playing }"
                :aria-label="
                  state.playing ? 'Suspendre' : exploded ? 'Animer l’éclaté' : 'Animer la mécanique'
                "
                @click="state.playing = !state.playing"
              >
                <Pause v-if="state.playing" /><Play v-else />
              </button>
              <div v-if="state.lab === 'motor' && !exploded" class="slider">
                <label for="phase">Vilebrequin</label>
                <input id="phase" type="range" min="0" max="720" :value="degrees" @input="seek" />
                <output for="phase">{{ degrees }}°</output>
              </div>
              <template v-else>
                <div v-if="!exploded" class="ratios" role="group" aria-label="Rapport de boîte">
                  <button
                    v-for="(name, i) in ['N', '1', '2', '3', '4', '5']"
                    :key="name"
                    :data-gear="i"
                    :aria-label="i ? 'Rapport ' + name : 'Point mort'"
                    :aria-pressed="state.gear === i"
                    @click="state.gear = i"
                  >
                    {{ name }}
                  </button>
                </div>
                <div class="slider">
                  <label for="travel">{{ exploded ? 'Écartement' : 'Braquage' }}</label>
                  <input
                    id="travel"
                    type="range"
                    :min="exploded ? 0 : -27"
                    :max="exploded ? 100 : 27"
                    :value="exploded ? state.gap : state.steer"
                    @input="scrub"
                  />
                  <output for="travel">{{ exploded ? state.gap + ' %' : state.steer + '°' }}</output>
                  <button
                    v-if="!exploded"
                    class="icon"
                    aria-label="Redresser les roues"
                    title="Redresser les roues"
                    @click="state.steer = 0"
                  >
                    <RotateCcw />
                  </button>
                </div>
              </template>
            </div>
          </template>
        </template>
      </div>
    </main>
    <AssemblyParts
      :desk="desk"
      :parts="parts"
      :groups="groups"
      :thumbnail="thumbnail"
      subject="de la voiture"
      brand="Renault"
    />
  </div>
</template>
<script setup lang="ts">
import { Cable, Car, Cog, Zap, ArrowLeft, Camera, Layers, Pause, Play, RotateCcw } from '@lucide/vue'
import { parts, groups, thumbnail, type Assembly } from '../simulation/clio/catalog'
import type { PartId } from '../simulation/clio/catalog'
import { circuits, type Circuit } from '../simulation/clio/circuits'
import { phaseAt, phases } from '../simulation/clio/cycle.js'
import { labs, carViews, type CarView } from '../composables/useCar'
const desk = useCar()
const { state, diagnostic, selected, isolate, setView, setGroup } = desk
const routes: Record<Circuit, [PartId, string][]> = {
  lights: [
    ['battery', '12 V'],
    ['fuseBox', 'Fusibles'],
    ['headLoom', 'Avant'],
    ['tailLoom', 'Arrière'],
    ['ground', 'Masse'],
  ],
  start: [
    ['battery', '12 V'],
    ['keySwitch', 'Clé'],
    ['startWire', 'Câbles'],
    ['starter', 'Démarreur'],
    ['ground', 'Masse'],
  ],
  charge: [
    ['auxBelt', 'Courroie'],
    ['alternator', 'Alternateur'],
    ['chargeWire', 'Câble'],
    ['battery', '12 V'],
    ['ground', 'Masse'],
  ],
  engine: [
    ['battery', '12 V'],
    ['relays', 'Relais'],
    ['ecu', 'Calculateur'],
    ['coil', 'Bobine'],
    ['ignition', 'Faisceau'],
  ],
  cooling: [
    ['battery', '12 V'],
    ['fuseBox', 'Fusibles'],
    ['thermo', 'Sonde'],
    ['relays', 'Relais'],
    ['fan', 'Ventilateur'],
  ],
}
const icons = { car: Car, motor: Cog, electric: Zap }
const colors = ['#ff9b50', '#c1ccdb', '#6fcaff', '#d6abff']
const phase = computed(() => Math.floor(phaseAt(state.angle, state.cylinder) / Math.PI))
const degrees = computed(() => Math.round((state.angle * 180) / Math.PI))
const fault = computed(() => diagnostic.value.missing[0])
function branch(event: Event) {
  desk.setBranch((event.target as HTMLSelectElement).value as Circuit)
}
function seek(event: Event) {
  state.playing = false
  state.angle = (Number((event.target as HTMLInputElement).value) * Math.PI) / 180
}
const exploded = computed(() => state.mode === 'exploded')
const panels = { hood: 'Capot', doors: 'Portes', hatch: 'Hayon' }
function absent(key: keyof typeof panels) {
  return key === 'doors' ? state.removed.has('doorL') && state.removed.has('doorR') : state.removed.has(key)
}
function togglePanel(key: keyof typeof panels) {
  state[key] = !state[key]
  if (
    !state[key] &&
    ((state.view === 'engine' && key === 'hood') || (state.view === 'cabin' && key === 'doors'))
  )
    setView('front')
}
function camera(event: Event) {
  setView((event.target as HTMLSelectElement).value as CarView)
}
function filter(event: Event) {
  setGroup((event.target as HTMLSelectElement).value as Assembly | '')
}
function scrub(event: Event) {
  const n = Number((event.target as HTMLInputElement).value)
  if (exploded.value) {
    state.playing = false
    state.gap = n
  } else state.steer = n
}
</script>
<style scoped>
.route {
  display: flex;
  align-items: center;
  gap: 6px;
  position: relative;
  isolation: isolate;
}
.route::before {
  content: '';
  position: absolute;
  left: 2px;
  right: 2px;
  top: 50%;
  border-top: 1px solid #636c7a;
  z-index: -1;
}
.route button {
  border: 1px solid #494e5a;
  border-radius: 6px;
  background: #1a1e25;
  padding: 5px 2px;
  color: var(--sub);
  font-size: 12px;
  flex: auto;
}
.route button.live {
  border-color: #276d66;
  background: #153331;
  color: #85e6d7;
}
.route button.broken {
  border-color: #bf5943;
  background: #341f1d;
  color: #fa9b8c;
  text-decoration: line-through;
}
.route button[aria-pressed='true'] {
  border-color: var(--accent);
  color: var(--accent);
  background: #30221d;
}
@container (max-width:465px) {
  .route {
    gap: 3px;
  }
  .route button {
    font-size: 10px;
    letter-spacing: -0.25px;
  }
}

.lab {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  background: #101216;
  border-radius: 10px;
  padding: 3px;
  margin-bottom: 13px;
  border: 1px solid var(--line);
}
.lab button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 7px;
  font-size: 12px;
  height: 32px;
  color: var(--sub);
}
.lab button:hover {
  color: var(--text);
}
.lab svg {
  width: 15px;
  height: 15px;
}
.stroke-name {
  flex: 1;
  text-align: center;
}
.reading {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 43px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--sub);
}
.reading strong {
  color: var(--text);
}
.reading strong.active {
  color: #65dfca;
}
.reading button {
  color: var(--accent);
}
.reading :last-child {
  margin-left: auto;
}
@container (max-width:600px) {
  .lab button {
    font-size: 11px;
    gap: 4px;
  }
  .lab svg {
    display: none;
  }
  .reading {
    padding-top: 8px;
    gap: 6px;
  }
  .reading :last-child {
    margin: 0;
    flex-basis: 100%;
    text-align: left;
  }
}
#dock {
  font-size: 13px;
  font-weight: 550;
  container-type: inline-size;
}
.actions-row,
.slider,
.ratios {
  display: flex;
  align-items: center;
  gap: 10px;
}
.actions-row {
  margin-bottom: 14px;
}
.actions-row .button {
  flex: 1;
  height: 36px;
  font-size: 12px;
}
.actions-row .view {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1.55;
  min-width: 0;
}
.view svg {
  color: var(--accent);
}
.view select {
  height: 100%;
  width: 100%;
  min-width: 0;
  text-overflow: ellipsis;
}
option {
  background: var(--panel);
}
.hint {
  color: var(--sub);
  flex: 2;
}
.transport {
  gap: 15px;
}
.ratios {
  background: #101216;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 3px;
  gap: 2px;
}
.ratios button {
  width: 34px;
  height: 31px;
  color: var(--sub);
  border-radius: 7px;
  font-variant-numeric: tabular-nums;
}
.ratios button:hover {
  background: var(--hover);
}
button[aria-pressed='true'] {
  color: var(--accent);
  border-color: var(--selectline);
  background: var(--selected);
}
.ratios button[aria-pressed='true'] {
  background: var(--accent);
  color: #141414;
  font-weight: 700;
}
.slider {
  flex: 1;
  color: var(--sub);
}
.slider input {
  width: 100%;
  min-width: 44px;
  flex: 1;
  height: 32px;
  accent-color: var(--accent);
  cursor: pointer;
}
output {
  min-width: 42px;
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: var(--text);
}
.slider button {
  width: 24px;
}
.slider svg {
  width: 15px;
}
#play {
  flex: none;
}
@container (max-width:670px) {
  .actions-row,
  .transport,
  .slider {
    gap: 6px;
  }
  .actions-row .button {
    padding-inline: 7px;
    gap: 5px;
  }
  .actions-row .view {
    flex: 1.7;
  }
  .actions-row [data-panel] .switch {
    display: none;
  }
  .ratios button {
    width: 26px;
  }
  .slider,
  .hint {
    font-size: 12px;
  }
}
@container (max-width:530px) {
  .actions-row,
  .transport {
    flex-wrap: wrap;
  }
  .actions-row .view,
  .slider {
    flex: 1 0 100%;
  }
  .actions-row {
    margin-bottom: 10px;
  }
  .actions-row button {
    font-size: 11px;
    padding-inline: 4px;
  }
  .ratios,
  .ratios button {
    flex: 1;
  }
  .motor-row .view {
    flex: 1;
    order: -1;
    min-width: 85px;
  }
  .motor-row {
    font-size: 11px;
  }
  .motor-row button {
    flex: none;
  }
  .hint {
    text-align: center;
  }
}
</style>
