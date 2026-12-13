<template>
  <section
    id="stage"
    :class="{
      transmitting: state.transmission && !state.isolated,
      'inline-five-cut': cut && engine.count === 5 && !state.isolated && !state.transmission,
    }"
    aria-label="Exploration 3D"
  >
    <div id="floor" />
    <div id="shadow" />
    <div
      id="viewer"
      ref="host"
      @pointerdown="down"
      @pointermove="move"
      @pointerup="up"
      @pointercancel="clear"
      @pointerleave="clear"
    />
    <div class="caption" :class="{ long: !!state.isolated }">
      <h1>{{ state.isolated ? selected.title : engine.name }}</h1>
      <p>
        <template v-if="state.transmission && !state.isolated"
          >{{ gearbox.name }}<span />{{ gearbox.ratios.length }} rapports<span />{{
            gearbox.layout === 'dual'
              ? 'Double embrayage'
              : gearbox.layout === 'automatic'
                ? 'Automatique'
                : 'Manuelle'
          }}</template
        >
        <template v-else
          >{{ engine.code }}<span />{{ engine.volume }} essence<span />{{ engine.layout }}</template
        >
      </p>
    </div>
    <button
      v-if="!state.isolated"
      id="transmission"
      class="button"
      :aria-pressed="state.transmission"
      title="Afficher ou masquer l’embrayage et la boîte de vitesses"
      @click="toggleTransmission"
    >
      <Cog />Transmission<span class="switch" />
    </button>
    <TransmissionControls
      v-if="!state.isolated && state.transmission && mountedCount"
      @inspect="picked = false"
    />
    <div
      v-if="!state.isolated && !state.transmission && state.mode !== 'exploded' && mountedCount"
      id="viewOptions"
    >
      <button id="turn" class="button" :aria-pressed="cut ? state.showExhaust : undefined" @click="turn">
        <Eye v-if="cut && state.showExhaust" /><EyeOff v-else-if="cut" /><RotateCcw v-else />
        <span
          ><span class="verb">{{ turnVerb }} l’</span><span class="line">{{ turnSide }}</span></span
        >
      </button>
      <button
        id="driveSide"
        class="button"
        :aria-pressed="state.face === (cut ? 'chains' : 'drive')"
        @click="preset(cut ? (state.face === 'chains' ? 'out' : 'chains') : 'drive')"
      >
        <Box /><template v-if="cut">{{ state.face === 'chains' ? 'Cylindres' : 'Distribution' }}</template
        ><template v-else><span class="wide">Accessoires</span><span class="short">Avant</span></template>
      </button>
      <button
        v-if="!cut"
        id="gearSide"
        class="button"
        :aria-pressed="state.face === 'fly'"
        title="Observer le volant, boîte de vitesses déposée"
        @click="preset('fly')"
      >
        <Box /><span class="wide">Côté boîte</span><span class="short">Boîte</span>
      </button>
    </div>
    <button v-if="state.isolated" id="back" class="button" @click="isolate">
      <ArrowLeft />Retour au moteur
    </button>
    <button
      v-else-if="state.mode !== 'exploded'"
      id="marks"
      :aria-pressed="state.marks"
      title="Afficher ou masquer les repères"
      @click="state.marks = !state.marks"
    >
      <Tags />Repères<span class="switch" />
    </button>
    <div v-if="state.marks" id="notes">
      <svg id="leaders" aria-hidden="true">
        <g v-for="tag in tags" :key="tag.key" :color="tag.active ? '#ff7c37' : '#e0e5ec'">
          <path :d="tag.d" stroke="currentColor" :stroke-opacity="tag.active ? 0.91 : 0.58" fill="none" />
          <circle :cx="tag.x" :cy="tag.y" r="6" fill="#14161d" fill-opacity=".72" stroke="currentColor" />
          <circle :cx="tag.x" :cy="tag.y" r="2.7" fill="currentColor" />
        </g>
      </svg>
      <button
        v-for="tag in tags"
        :key="tag.key"
        class="tag"
        :class="{ active: tag.active }"
        :style="tag.style"
        @click="pick(tag.key)"
        @mouseenter="hovered = tag.key"
        @mouseleave="hovered = null"
      >
        {{ tag.text }}
      </button>
    </div>
    <button v-if="picked" id="toDetail" class="button" @click="detail">
      Voir la fiche <ChevronDown />
    </button>
    <div v-if="tip" id="tip" :style="{ left: tip.left, top: tip.top }">{{ tip.name }}</div>
    <svg id="axis" aria-hidden="true" viewBox="0 0 90 90">
      <g v-for="axis in axes" :key="axis.name" :color="axis.color">
        <line
          x1="45"
          y1="45"
          :x2="45 + axis.x * 26"
          :y2="45 + axis.y * 26"
          stroke="currentColor"
          stroke-width="1.7"
        />
        <circle :cx="45 + axis.x * 26" :cy="45 + axis.y * 26" r="2.5" fill="currentColor" />
        <text
          :x="45 + axis.x * 37"
          :y="49 + axis.y * 37"
          text-anchor="middle"
          fill="currentColor"
          font-size="10"
          font-weight="600"
        >
          {{ axis.name }}
        </text>
      </g>
      <circle cx="45" cy="45" r="3" fill="#cfd3d8" />
    </svg>
    <div v-if="mountedCount" class="tools">
      <button id="zoomIn" class="icon" aria-label="Zoom avant" title="Zoom avant" @click="zoom(0.82)">
        <Plus />
      </button>
      <button id="zoomOut" class="icon" aria-label="Zoom arrière" title="Zoom arrière" @click="zoom(1.22)">
        <Minus />
      </button>
      <button
        id="fit"
        class="icon"
        aria-label="Recentrer la vue"
        title="Recentrer la vue"
        @click="recenter++"
      >
        <Scan />
      </button>
    </div>
    <div v-else id="empty">
      <button class="button restore" @click="bulk(false)"><RotateCcw />Remettre toutes les pièces</button>
    </div>
    <div v-if="status !== 'ready'" id="load" role="status">
      <template v-if="status === 'pending'">Préparation du {{ engine.code }}…</template>
      <template v-else
        ><p>La vue 3D est indisponible. Vérifiez la prise en charge de WebGL 2.</p>
        <button class="button" @click="start"><RotateCcw />Réessayer</button></template
      >
    </div>
  </section>
</template>
<script setup lang="ts">
import {
  ArrowLeft,
  Cog,
  Eye,
  EyeOff,
  Box,
  ChevronDown,
  Minus,
  Plus,
  RotateCcw,
  Scan,
  Tags,
} from '@lucide/vue'
const {
  state,
  engine,
  gearbox,
  setTransmission,
  selected,
  hovered,
  recenter,
  mountedCount,
  preset,
  turn,
  bulk,
  isolate,
} = useWorkbench()
const cut = computed(() => state.value.mode === 'cut')
const turnVerb = computed(() => (cut.value && state.value.showExhaust ? 'Masquer' : 'Voir'))
const turnSide = computed(() => (!cut.value && state.value.face === 'out' ? 'admission' : 'échappement'))
const host = ref<HTMLElement>()
const { status, tags, axes, tip, picked, start, down, move, up, clear, pick, zoom } = useEngineScene(host)
function toggleTransmission() {
  picked.value = false
  setTransmission(!state.value.transmission)
}
function detail() {
  picked.value = false
  document.getElementById('detail')?.scrollIntoView({ block: 'end' })
}
</script>
<style scoped>
#transmission {
  position: absolute;
  right: calc(var(--pad) + 145px);
  top: var(--pad);
  z-index: 3;
  height: 36px;
  padding: 0 11px;
  background: #191c22f5;
  color: #e7e9ef;
  border: 1px solid #ffffff27;
  font-size: 12px;
  font-weight: 550;
  gap: 8px;
}
#transmission svg {
  width: 16px;
  height: 16px;
  color: var(--accent);
}
#transmission:hover {
  background: #292c32;
}
#transmission[aria-pressed='true'] {
  border-color: #ff7c3766;
  color: #ff995e;
}
/* Keep the long camshaft and its sprockets clear of the caption. */
@media (min-width: 1181px) and (min-height: 721px) {
  .inline-five-cut #viewer {
    top: 54px;
    bottom: 30px;
  }
}
.transmitting #viewer {
  top: 54px;
  bottom: 66px;
}
.transmitting #shadow {
  bottom: 11%;
}
@media (max-width: 1180px), (max-height: 720px) {
  #transmission {
    right: var(--pad);
    top: 62px;
    height: 31px;
    font-size: 11px;
    padding: 0 7px;
    gap: 5px;
  }
  .transmitting #viewer {
    top: 80px;
    bottom: 56px;
  }
}
@media (max-width: 850px), (max-height: 610px) {
  #transmission {
    top: 53px;
    height: 30px;
  }
  .transmitting #viewer {
    top: 84px;
    bottom: 55px;
  }
  .transmitting .tools {
    bottom: 60px;
  }
  .transmitting #axis {
    display: none;
  }
  .transmitting #toDetail {
    bottom: 59px;
  }
}
@media (max-width: 555px) {
  #transmission svg {
    display: none;
  }
  .transmitting .caption p {
    max-width: 53vw;
    gap: 4px;
    flex-wrap: wrap;
    font-size: 10px;
  }
  .transmitting .caption p span {
    width: 3px;
    height: 3px;
  }
  .transmitting #viewer {
    top: 93px;
  }
}
#load {
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  text-align: center;
}
.tag {
  height: 30px;
}
#tip {
  max-width: 222px;
}
@media (max-width: 555px) {
  #back {
    font-size: 11px;
    padding: 0 6px;
    gap: 3px;
  }
  #back svg {
    width: 13px;
  }
}
.short {
  display: none;
}
@media (max-width: 555px) {
  #viewOptions {
    left: 12px;
  }
  #viewOptions .button {
    font-size: 11px;
    padding: 0 6px;
  }
  #viewOptions svg,
  #axis,
  #turn .verb {
    display: none;
  }
  #driveSide {
    display: inline-flex;
  }
  #turn .line {
    display: inline-block;
  }
  #turn .line::first-letter {
    text-transform: uppercase;
  }
  #turn[aria-pressed] svg {
    display: inline-block;
  }
  #turn[aria-pressed='true'] {
    color: #ff9158;
  }
}
@media (max-width: 409px) {
  #viewOptions .button {
    font-size: 10.5px;
    padding: 0 5px;
  }
  .wide {
    display: none;
  }
  .short {
    display: inline;
  }
}
@media (max-width: 350px) {
  #viewOptions {
    left: 6px;
    gap: 3px;
  }
  #viewOptions .button {
    padding: 0 4px;
    font-size: 10px;
  }
  .tools {
    right: 6px;
  }
  .tools .icon {
    width: 26px;
  }
  .caption p {
    font-size: 9.5px;
  }
}
</style>
