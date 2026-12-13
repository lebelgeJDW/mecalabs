<template>
  <section id="stage" :aria-label="subject">
    <div id="floor" />
    <div v-if="shadow && (state.mode !== 'exploded' || state.isolated)" id="shadow" />
    <div class="caption" :class="{ long: !!state.isolated }">
      <h1>{{ state.isolated ? selected.title : modelName }}</h1>
      <p><slot /></p>
    </div>
    <button v-if="state.isolated" id="back" class="button" @click="isolate"><ArrowLeft />Retour</button>
    <button v-else id="marks" :aria-pressed="state.marks" @click="state.marks = !state.marks">
      <Tags />Repères<span class="switch" />
    </button>
    <div
      id="viewer"
      ref="host"
      @pointerdown="down"
      @pointermove="move"
      @pointerup="up"
      @pointercancel="clear"
      @pointerleave="clear"
    >
      <div v-if="state.marks && !state.isolated" id="notes">
        <svg id="leaders" aria-hidden="true">
          <g v-for="tag in tags" :key="tag.key" :color="tag.active ? '#ff8b49' : '#c3d1e2'">
            <path :d="tag.path" fill="none" stroke="currentColor" :stroke-opacity="tag.active ? 1 : 0.49" />
            <circle :cx="tag.x" :cy="tag.y" r="4.3" fill="#13171d" stroke="currentColor" />
            <circle :cx="tag.x" :cy="tag.y" r="1.9" fill="currentColor" />
          </g>
        </svg>
        <button
          v-for="tag in tags"
          :key="tag.key"
          :aria-label="tag.label"
          :title="tag.label"
          class="tag"
          :data-key="tag.key"
          :class="{ active: tag.active, compact: tag.compact }"
          :style="{ top: tag.top + 'px', [tag.right ? 'right' : 'left']: '10px' }"
          @pointerdown.stop
          @pointerup.stop
          @pointermove.stop
          @mouseenter="hovered = tag.key"
          @mouseleave="hovered = null"
          @click="pick(tag.key)"
        >
          <span>{{ tag.mark }}</span>
          <template v-if="!tag.compact">{{ tag.label }}</template>
        </button>
      </div>
      <div v-if="tip" id="tip" :style="{ left: tip.x + 'px', top: tip.y + 'px' }">{{ tip.name }}</div>
    </div>
    <div v-if="visible.length" class="tools">
      <button id="zoomIn" class="icon" aria-label="Zoom avant" @click="view?.zoom(1.25)"><Plus /></button>
      <button id="zoomOut" class="icon" aria-label="Zoom arrière" @click="view?.zoom(0.8)">
        <Minus />
      </button>
      <button id="fit" class="icon" aria-label="Recentrer la vue" @click="recenter++"><Scan /></button>
    </div>
    <div v-else id="empty">
      <button class="button" @click="restore"><RotateCcw />Remettre toutes les pièces</button>
    </div>
    <button v-if="picked" id="toDetail" class="button" @click="detail">
      Voir la fiche <ChevronDown />
    </button>
    <div v-if="status !== 'ready'" id="load" role="status">
      <template v-if="status === 'pending'">Préparation du modèle 3D…</template>
      <template v-else
        >Impossible d’afficher le modèle 3D. Vérifiez WebGL 2 ou la connexion.
        <button class="button" @click="$emit('retry')"><RotateCcw />Réessayer</button>
      </template>
    </div>
  </section>
</template>
<script setup lang="ts" generic="PartId extends string, Group extends string">
import { ArrowLeft, ChevronDown, Tags, Minus, Plus, Scan, RotateCcw } from '@lucide/vue'
import type { AssemblyDesk, Part, Label, Viewport } from '../domain/assembly'
const props = defineProps<{
  desk: AssemblyDesk<PartId, Group>
  parts: Record<PartId, Part<Group>>
  modelName: string
  subject: string
  status: 'pending' | 'ready' | 'error'
  tags: Label<PartId>[]
  view?: Viewport
  shadow?: boolean
}>()
defineEmits<{ retry: [] }>()
const { state, visible, selected, hovered, recenter, restore, isolate, select } = props.desk
const host = ref<HTMLElement>()
defineExpose({ host })
const picked = ref(false)
const tip = shallowRef<{ name: string; x: number; y: number }>()
let origin: PointerEvent | undefined
watch(() => state.mode, clear)
function clear() {
  hovered.value = null
  tip.value = undefined
  origin = undefined
}
function down(e: PointerEvent) {
  clear()
  if (e.isPrimary && e.button === 0) origin = e
}
function move(e: PointerEvent) {
  if (!props.view || e.buttons || !host.value || e.pointerType !== 'mouse') return
  const key = props.view.pick(e.clientX, e.clientY) as PartId | null
  hovered.value = key
  const r = host.value.getBoundingClientRect()
  tip.value = key
    ? {
        name: props.parts[key].title,
        x: Math.min(r.width - 205, e.clientX - r.left + 14),
        y: Math.max(3, e.clientY - r.top - 38),
      }
    : undefined
}
function up(e: PointerEvent) {
  const start = origin
  origin = undefined
  if (
    !start ||
    start.pointerId !== e.pointerId ||
    Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY) > 5
  )
    return
  const key = props.view?.pick(e.clientX, e.clientY) as PartId | null
  if (key) pick(key)
  else picked.value = false
}
function pick(key: PartId) {
  clear()
  select(key, true)
  picked.value = true
}
function detail() {
  picked.value = false
  document.getElementById('detail')?.scrollIntoView({ block: 'end' })
}
</script>
<style scoped>
#floor {
  opacity: 0.52;
}
#viewer {
  top: max(94px, calc(var(--pad) + 71px));
  bottom: 18px;
}
#load {
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  text-align: center;
}
.tag {
  transform: translateY(-50%);
  padding: 5px 8px;
  gap: 6px;
  font-size: 11.5px;
}
.tag span {
  color: #abb9ca;
  font-size: 10px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}
.tag.active span {
  color: inherit;
}
.tag.compact {
  width: 29px;
  height: 29px;
  padding: 0;
  border-radius: 50%;
}
.tag svg {
  width: 14px;
}
.tools {
  bottom: 42%;
  right: 12px;
}
#viewer {
  right: 60px;
}
@media (min-width: 851px) and (max-height: 750px) {
  #viewer {
    top: 85px;
    bottom: 6px;
  }
}
@media (max-width: 850px), (max-height: 610px) {
  #stage {
    height: clamp(415px, 80vw, 620px);
  }
  #viewer {
    inset: 75px 0 52px;
  }
  .tools {
    bottom: 10px;
  }
  .caption h1 {
    max-width: 65vw;
  }
  #toDetail {
    left: 15px;
  }
}
@media (max-width: 555px) {
  .caption h1 {
    font-size: clamp(16px, 4.7vw, 21px);
  }
  .caption {
    max-width: 69%;
  }
}
</style>
