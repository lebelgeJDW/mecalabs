<template>
  <div id="dock">
    <div class="transport">
      <div class="player">
        <button
          id="prev"
          class="icon"
          aria-label="Temps précédent"
          title="Temps précédent"
          @click="step(-1)"
        >
          <SkipBack />
        </button>
        <button
          id="play"
          :class="{ playing: state.playing }"
          :aria-label="playLabel"
          :title="playLabel + ' (espace)'"
          @click="play"
        >
          <Pause v-if="state.playing" /><Play v-else />
        </button>
        <button id="next" class="icon" aria-label="Temps suivant" title="Temps suivant" @click="step(1)">
          <SkipForward />
        </button>
      </div>
      <div class="scrub">
        <div class="ticks" />
        <input
          id="angle"
          type="range"
          min="0"
          max="720"
          step="1"
          :value="degrees"
          :style="{ '--percent': angle / 7.2 + '%' }"
          aria-label="Angle du vilebrequin"
          :aria-valuetext="degrees + ' degrés, ' + current.name"
          @input="scrub"
        />
      </div>
      <div class="angle">
        <output for="angle">{{ degrees }}°</output><span> / 720°</span>
      </div>
      <label class="speed"
        ><Gauge />
        <select id="speed" v-model.number="state.speed" aria-label="Vitesse de lecture">
          <option v-for="speed in [0.25, 0.5, 1, 2, 4]" :key="speed" :value="speed">
            {{ String(speed).replace('.', ',') }}×
          </option></select
        ><ChevronDown />
      </label>
    </div>
    <div id="phases" role="group" aria-label="Les quatre temps">
      <button
        v-for="(stroke, i) in strokes"
        :key="stroke.name"
        class="phase"
        :data-phase="i"
        :aria-pressed="phase === i"
        @click="seek(stroke.angle)"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 28 34"
          fill="none"
          stroke-linejoin="round"
          stroke-linecap="round"
        >
          <g stroke="currentColor" opacity=".8">
            <path d="M3 26V6m22 2v18M10 4h3m4 0h3" />
            <path
              :d="'M6 ' + piston(i) + 'h16v6H6zM6 ' + (piston(i) + 3) + 'h16M14 ' + (piston(i) + 6) + 'V32'"
            />
          </g>
          <g :color="stroke.color" stroke="currentColor">
            <path
              :d="'M5 8h18v' + (piston(i) - 9) + 'H5z'"
              fill="currentColor"
              opacity=".15"
              stroke="none"
            />
            <path v-if="i === 0" d="M1 3h7v8m-3-3 3 3 3-3M15 10v6m-2.5-2.5L15 16l2.5-2.5" />
            <path v-else-if="i === 1" d="M14 16v8m-3-5 3-3 3 3M7 6l3 3m11-3-3 3" />
            <path
              v-else-if="i === 2"
              fill="currentColor"
              stroke="none"
              d="M14.5 2c1 6-7 7-5.3 12.3 1.4 4.4 8.5 4.5 10 0 1.1-3-.8-5.1-1.6-6-.2 1.3-.6 2.1-1.3 2.7C17.3 7 16 4 14.5 2z"
            />
            <path v-else d="M14 13V9q0-3 3-3h7m-2.5-2.5L24 6l-2.5 2.5M7 12l2-2" />
          </g></svg
        >{{ stroke.name }}
      </button>
    </div>
    <div class="explain">
      <strong id="cycleName">Cylindre {{ state.cyl }}</strong
      ><span id="phaseText" aria-live="polite">{{ current.description }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
import { Pause, Play, SkipBack, SkipForward, Gauge, ChevronDown } from '@lucide/vue'
import { strokes } from '../domain/engines'
const { engine, state, angle, phase, step, play, seek } = useWorkbench()
const degrees = computed(() => Math.floor(angle.value))
const current = computed(() => {
  const stroke = strokes[phase.value]!
  if (!engine.value.parts.outletB) {
    const descriptions = [
      engine.value.id === 'mercedes-300sl'
        ? 'L’air entre par la soupape d’admission. L’injecteur envoie l’essence dans le cylindre.'
        : engine.value.parts.inletB
          ? stroke.description
          : 'Le piston aspire le mélange par la soupape d’admission ouverte.',
      engine.value.parts.inletB
        ? 'Les trois soupapes sont fermées. Le piston comprime le mélange.'
        : 'Les deux soupapes sont fermées. Le piston comprime le mélange.',
      engine.value.id === 'porsche-917' || engine.value.parts.plugB
        ? 'Deux bougies enflamment le mélange. Les gaz repoussent le piston.'
        : stroke.description,
      'Le piston chasse les gaz brûlés par la soupape d’échappement.',
    ]
    return { ...stroke, description: descriptions[phase.value] }
  }
  if (phase.value !== 0) return stroke
  if (engine.value.id === 'audi-tt') {
    return {
      ...stroke,
      description:
        'Les injecteurs de la TT RS peuvent pulvériser l’essence dans le conduit ou directement dans le cylindre.',
    }
  }
  if (
    ![
      'm4',
      'dacia',
      'porsche-gt3',
      'ferrari-458',
      'ferrari-laf',
      'audi-rs4',
      'audi-r8',
      'audi-rs6',
      'mercedes-gts',
    ].includes(engine.value.id)
  )
    return stroke
  return {
    ...stroke,
    description:
      'L’air entre par les soupapes. L’injecteur pulvérise l’essence directement dans le cylindre.',
  }
})
const playLabel = computed(() => (state.value.playing ? 'Pause' : 'Lire le cycle'))
const piston = (i: number) => [20, 13, 19, 17][i]!
function scrub(e: Event) {
  seek((e.target as HTMLInputElement).valueAsNumber)
}
</script>
