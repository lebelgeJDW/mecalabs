<template>
  <aside :aria-label="'Pièces et fiches ' + subject">
    <div class="panel-top">
      <div class="panel-heading">
        <Layers />
        <h2>Pièces {{ subject }}</h2>
        <span id="count" title="Pièces en place"
          >{{ Object.keys(parts).length - state.removed.size }} / {{ Object.keys(parts).length }}</span
        >
        <button
          v-if="state.removed.size"
          class="icon"
          title="Remettre toutes les pièces"
          aria-label="Remettre toutes les pièces"
          @click="restore"
        >
          <RotateCcw />
        </button>
      </div>
      <div class="search">
        <Search />
        <input
          id="find"
          v-model="state.query"
          type="search"
          autocomplete="off"
          placeholder="Pièce, repère ou référence…"
          aria-label="Rechercher une pièce, un repère ou une référence"
        />
        <button
          v-if="state.query"
          id="erase"
          class="icon"
          aria-label="Effacer la recherche"
          @click="state.query = ''"
        >
          <X />
        </button>
      </div>
      <button v-if="state.group" class="remove-filter" @click="setGroup('')">
        {{ groups[state.group] }} <X />
      </button>
    </div>
    <div id="list" ref="list" aria-label="Liste des pièces">
      <template v-for="(key, i) in results" :key="key">
        <h3 v-if="!i || parts[results[i - 1]!].group !== parts[key].group" class="assembly">
          {{ groups[parts[key].group] }}
        </h3>
        <div
          :data-id="key"
          class="row"
          :class="{ active: key === state.selected, removed: state.removed.has(key) }"
          @mouseenter="hovered = key"
          @mouseleave="hovered = null"
        >
          <button class="selectpart" :aria-pressed="key === state.selected" @click="inspect(key)">
            <span class="number">{{ parts[key].mark }}</span
            ><img :src="thumbnail(key)" alt="" />{{ parts[key].title }}
          </button>
          <button
            class="icon eye"
            :aria-label="(state.removed.has(key) ? 'Remettre ' : 'Retirer ') + parts[key].title"
            @click="toggle(key)"
          >
            <EyeOff v-if="state.removed.has(key)" /><Eye v-else />
          </button>
        </div>
      </template>
      <div v-if="!results.length" class="noresult">
        Aucune pièce trouvée.<br /><button class="button" @click="setGroup('')">Tout afficher</button>
      </div>
    </div>
    <div id="detail">
      <div class="part-title">
        <div>
          <span id="detailKey" class="overline">{{
            gone ? 'Retirée' : state.isolated ? 'Isolée' : 'Repère ' + selected.mark
          }}</span>
          <h2 id="partName">{{ selected.title }}</h2>
          <span class="code">{{ brand }} · {{ selected.code }}</span>
        </div>
        <img id="photo" :src="thumbnail(state.selected)" alt="" />
      </div>
      <p id="description">{{ selected.description }}</p>
      <div class="part-actions">
        <button id="toView" class="button" @click="toView"><Box />Vue 3D</button>
        <button
          id="isolate"
          class="button"
          :aria-pressed="!!state.isolated"
          :disabled="gone"
          @click="inspectInViewer"
        >
          <Focus />{{ state.isolated ? 'Revenir' : 'Isoler' }}
        </button>
        <button id="remove" class="button" :class="{ add: gone }" @click="toggle(state.selected)">
          <Eye v-if="gone" /><EyeOff v-else />{{ gone ? 'Remettre' : 'Retirer' }}
        </button>
      </div>
    </div>
  </aside>
</template>
<script setup lang="ts" generic="Id extends string, Group extends string">
import { Eye, EyeOff, Focus, Layers, RotateCcw, Search, X, Box } from '@lucide/vue'
import type { AssemblyDesk, Part } from '../domain/assembly'
const props = defineProps<{
  desk: AssemblyDesk<Id, Group>
  parts: Record<Id, Part<Group>>
  groups: Record<Group, string>
  thumbnail: (key: Id) => string
  subject: string
  brand: string
}>()
const { state, results, selected, hovered, gone, reveal, inspect, toggle, isolate, restore, setGroup } =
  props.desk
const list = ref<HTMLElement>()
function inspectInViewer() {
  isolate()
  toView()
}
function toView() {
  document.getElementById('stage')?.scrollIntoView({ block: 'nearest' })
}
function focusPart() {
  const root = list.value
  const row = root?.querySelector<HTMLElement>('.active')
  if (!root || !row) return
  const holder = root.getBoundingClientRect()
  const bounds = row.getBoundingClientRect()
  if (bounds.top < holder.top || bounds.bottom > holder.bottom)
    root.scrollTop += bounds.top - holder.top - (holder.height - bounds.height) / 2
}
watch(
  () => state.query,
  () => {
    if (list.value) list.value.scrollTop = 0
  },
)
watch(reveal, focusPart, { flush: 'post' })
onMounted(focusPart)
</script>
<style scoped>
.panel-heading {
  gap: 7px;
}
.panel-heading h2 {
  font-size: clamp(14px, 1.1vw, 17px);
}
.panel-heading .icon {
  height: 22px;
  width: 22px;
  margin-left: auto;
}
.assembly {
  color: var(--muted);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 12px 10px 6px;
}
.row {
  height: clamp(42px, 5.25vh, 54px);
  padding-left: 7px;
}
.selectpart {
  gap: 8px;
  font-size: 13px;
}
.selectpart img {
  width: 33px;
  height: 33px;
}
.number {
  color: var(--muted);
  font-size: 11px;
  width: 23px;
  font-variant-numeric: tabular-nums;
  flex: none;
}
.row.active .number,
.remove-filter {
  color: var(--accent);
}
.remove-filter {
  margin-top: 7px;
  font-size: 12px;
}
.remove-filter svg {
  width: 14px;
}
.code {
  display: inline-block;
  font-size: 12px;
  color: var(--sub);
  margin-top: 5px;
}
#partName {
  font-size: 20px;
}
@media (max-width: 1100px) {
  .panel-heading > svg {
    display: none;
  }
  .row button {
    font-size: 12px;
  }
}
</style>
