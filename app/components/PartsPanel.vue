<template>
  <aside aria-label="Pièces et fiches techniques">
    <div class="panel-top">
      <div ref="actions" class="panel-heading" @keydown.esc="closeMenu">
        <Layers />
        <h2>Pièces<span class="ensembles"> et ensembles</span></h2>
        <span id="count" title="Pièces en place">{{ mountedCount }} / {{ engine.keys.length }}</span>
        <button
          id="all"
          ref="trigger"
          class="icon"
          aria-label="Affichage des pièces"
          title="Affichage des pièces"
          :aria-expanded="menu"
          @click="menu = !menu"
        >
          <Ellipsis />
        </button>
        <div v-if="menu" id="menu" @click="closeMenu">
          <button class="restore" @click="bulk(false)"><Eye />Tout afficher</button>
          <button id="hideAll" @click="bulk(true)"><EyeOff />Tout retirer</button>
          <button id="showCyl" @click="bulk(false, true)"><Plus />Remonter ce cylindre</button>
          <button id="hideCyl" @click="bulk(true, true)"><Minus />Retirer ce cylindre</button>
        </div>
      </div>
      <div class="search">
        <Search /><input
          id="find"
          ref="input"
          v-model="state.query"
          aria-label="Rechercher une pièce"
          placeholder="Rechercher une pièce…"
          type="search"
          autocomplete="off"
          spellcheck="false"
        />
        <button v-if="state.query" id="erase" class="icon" aria-label="Effacer la recherche" @click="erase">
          <X />
        </button>
      </div>
      <CylinderPicker />
    </div>
    <div id="list" ref="list" aria-label="Liste des pièces">
      <div
        v-for="{ part, key, removed } in rows"
        :key="key"
        class="row"
        :data-id="part.id"
        :class="{ active: key === currentKey, removed }"
        @mouseenter="hovered = removed ? null : key"
        @mouseleave="hovered = null"
      >
        <button class="selectpart" :aria-pressed="key === currentKey" @click="select(key)">
          <img :src="part.thumbnail" loading="lazy" alt="" />{{ part.title }}
        </button>
        <button
          class="icon eye"
          :aria-label="(removed ? 'Remettre ' : 'Retirer ') + part.title"
          :title="removed ? 'Remettre' : 'Retirer'"
          @click="togglePart(part.id)"
        >
          <EyeOff v-if="removed" /><Eye v-else />
        </button>
      </div>
      <div v-if="!rows.length" class="noresult">
        Aucune pièce trouvée.<br /><button class="button" @click="erase">Effacer la recherche</button>
      </div>
    </div>
    <div id="detail">
      <div class="part-title">
        <div>
          <span id="detailKey" class="overline"
            >{{ gone ? 'Pièce retirée' : state.isolated ? 'Pièce isolée' : 'Pièce sélectionnée'
            }}{{ selected.individual ? ' · Cyl. ' + state.cyl : '' }}</span
          >
          <h2 id="partName">{{ selected.title }}</h2>
        </div>
        <img id="photo" :src="selected.thumbnail" alt="" />
      </div>
      <p id="description">{{ selected.description }}</p>
      <div class="part-actions">
        <button id="toView" title="Retour à la vue 3D" class="button" @click="toView"><Box />Vue 3D</button>
        <button
          id="isolate"
          class="button"
          :aria-pressed="!!state.isolated"
          :disabled="gone"
          @click="isolate"
        >
          <Focus />{{ state.isolated ? 'Revenir' : 'Isoler' }}
        </button>
        <button id="remove" class="button" :class="{ add: gone }" @click="togglePart(selected.id)">
          <Eye v-if="gone" /><EyeOff v-else />{{ gone ? 'Remettre' : 'Retirer' }}
        </button>
      </div>
    </div>
  </aside>
</template>
<script setup lang="ts">
import { Layers, Ellipsis, Eye, EyeOff, Plus, Minus, Search, X, Box, Focus } from '@lucide/vue'
import { normalize, keyFor } from '../domain/engines'
const {
  state,
  engine,
  mountedCount,
  selected,
  currentKey,
  hovered,
  gone,
  focusRequest,
  select,
  bulk,
  togglePart,
  isolate,
} = useWorkbench()
const list = ref<HTMLElement>(),
  input = ref<HTMLInputElement>(),
  trigger = ref<HTMLButtonElement>(),
  actions = ref<HTMLElement>()
const menu = ref(false)
const rows = computed(() => {
  const s = state.value,
    model = engine.value,
    query = normalize(s.query)
  return model.order.flatMap((id) => {
    const part = model.parts[id]!
    const key = keyFor(id, s.cyl)
    return part.search.includes(query) ? [{ part, key, removed: s.removed.has(key) }] : []
  })
})
function erase() {
  state.value.query = ''
  input.value?.focus()
}
function closeMenu() {
  menu.value = false
  trigger.value?.focus()
}
function outside(event: PointerEvent) {
  if (!actions.value?.contains(event.target as Node)) menu.value = false
}
function toView() {
  document.getElementById('stage')?.scrollIntoView({ block: 'start' })
}
function reveal() {
  const root = list.value,
    item = root?.querySelector<HTMLElement>('.active')
  if (!root || !item) return
  const bounds = root.getBoundingClientRect(),
    row = item.getBoundingClientRect()
  if (row.top < bounds.top || row.bottom > bounds.bottom)
    root.scrollTop += row.top - bounds.top - (bounds.height - row.height) / 2
}
watch(
  () => state.value.query,
  () => {
    if (list.value) list.value.scrollTop = 0
  },
)
watch(focusRequest, reveal, { flush: 'post' })
onMounted(() => {
  document.addEventListener('pointerdown', outside)
  reveal()
})
onBeforeUnmount(() => document.removeEventListener('pointerdown', outside))
</script>
<style scoped>
#count {
  white-space: nowrap;
}
@media (min-width: 851px) and (max-width: 1280px), (max-width: 390px) {
  .ensembles {
    display: none;
  }
}
#isolate:disabled {
  opacity: 0.42;
  cursor: default;
}
.noresult button {
  margin-top: 10px;
}
</style>
