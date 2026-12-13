<template>
  <div class="switcher">
    <button
      ref="trigger"
      class="switch-trigger"
      aria-haspopup="dialog"
      :aria-controls="open ? 'engine-list' : undefined"
      :aria-expanded="open"
      :aria-label="current ? 'Changer de moteur · ' + engines[current].name : 'Choisir un moteur'"
      title="Changer de moteur"
      @click="show"
      @keydown.down.prevent="show"
    >
      <ArrowLeftRight /><span>Moteurs</span><ChevronDown class="chevron" />
    </button>
    <dialog
      v-if="open"
      ref="dialog"
      id="engine-list"
      aria-labelledby="engine-title"
      @cancel.prevent="close"
      @click.self="close"
      @keydown.stop
      @keydown.esc.prevent="close"
    >
      <div class="picker">
        <div class="picker-head">
          <h2 id="engine-title">Choisir un moteur</h2>
          <span class="result-count" role="status">
            {{ matches.length
            }}<span class="visually-hidden"> {{ matches.length > 1 ? 'moteurs' : 'moteur' }}</span>
          </span>
          <button ref="dismiss" class="icon close-picker" aria-label="Fermer" @click="close"><X /></button>
          <div class="engine-search">
            <Search aria-hidden="true" />
            <input
              ref="search"
              v-model="query"
              type="search"
              placeholder="Modèle, code, architecture…"
              aria-label="Rechercher un moteur"
              autocomplete="off"
              spellcheck="false"
              @keydown.down.prevent="focusItem(0)"
              @keydown.enter.prevent="chooseFirst"
            />
            <button v-if="query" class="icon" aria-label="Effacer la recherche" @click="clearSearch">
              <X />
            </button>
          </div>
        </div>
        <div class="brand-filters" role="group" aria-label="Filtrer par marque">
          <div class="overline">Marques</div>
          <button
            v-for="group in groups"
            :key="group.name"
            :aria-pressed="brand === group.name"
            @click="brand = group.name"
          >
            {{ group.name || 'Toutes les marques' }}<span>{{ group.count }}</span>
          </button>
        </div>
        <label class="brand-select">
          <ListFilter aria-hidden="true" />
          <select v-model="brand" aria-label="Filtrer par marque">
            <option v-for="group in groups" :key="group.name" :value="group.name">
              {{ group.name || 'Toutes les marques' }} ({{ group.count }})
            </option>
          </select>
          <ChevronDown aria-hidden="true" />
        </label>
        <div ref="results" class="engine-results" role="group" aria-label="Moteurs disponibles">
          <button
            v-for="({ key, model, architecture }, index) in matches"
            :key="key"
            class="engine-item"
            :aria-pressed="current === key"
            @click="choose(key)"
            @keydown="navigate($event, index)"
          >
            <img :src="'/images/' + key + '/1005.jpg'" width="372" height="240" alt="" />
            <span class="engine-info">
              <strong>{{ model.name }}</strong>
              <small>{{ model.code }} · {{ architecture }} · {{ model.volume }}</small>
            </span>
            <span v-if="current === key" class="selected-mark"><Check aria-hidden="true" /></span>
          </button>
          <div v-if="!matches.length" class="empty-results">
            <SearchX aria-hidden="true" />
            <strong>Aucun moteur trouvé</strong>
            <button class="button" @click="reset">Réinitialiser les filtres</button>
          </div>
        </div>
      </div>
    </dialog>
  </div>
</template>
<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { ArrowLeftRight, ChevronDown, Check, ListFilter, Search, SearchX, X } from '@lucide/vue'
import { engines, normalize, type EngineId } from '../domain/engines'
const props = defineProps<{ current?: EngineId }>()
const emit = defineEmits<{ select: [id: EngineId] }>()
const open = ref(false)
const trigger = ref<HTMLButtonElement>()
const dialog = ref<HTMLDialogElement>()
const search = ref<HTMLInputElement>()
const dismiss = ref<HTMLButtonElement>()
const results = ref<HTMLElement>()
const query = ref('')
const brand = ref('')

const entries = (Object.keys(engines) as EngineId[]).map((key) => {
  const model = engines[key]
  const make = key.startsWith('mercedes-') ? 'Mercedes' : model.name.split(' ')[0]!
  const architecture = model.layout.replace(/ à .+| cylindres/g, '')
  const terms = [
    key,
    model.name,
    model.code,
    model.volume,
    architecture,
    model.layout,
    model.series,
    model.count + ' cylindres',
  ]
  if (make === 'Mercedes') terms.push('Mercedes-Benz')
  if (key === 'mercedes-e55') terms.push('M113K', 'Kompressor')
  return { key, model, make, architecture, terms: terms.map(normalize) }
})
const groups = [
  { name: '', count: entries.length },
  ...Array.from(
    Map.groupBy(entries, (entry) => entry.make),
    ([name, list]) => ({ name, count: list.length }),
  ).sort((a, b) => a.name.localeCompare(b.name, 'fr')),
]
const matches = computed(() => {
  const words = query.value.trim().split(/\s+/).map(normalize)
  const filtered = entries.filter(
    ({ make, terms }) =>
      (!brand.value || make === brand.value) &&
      words.every((word) => terms.some((term) => term.includes(word))),
  )
  if (!brand.value && !query.value) {
    const index = filtered.findIndex(({ key }) => key === props.current)
    if (index > 0) filtered.unshift(...filtered.splice(index, 1))
  }
  return filtered
})
watch([brand, query], () => {
  if (results.value) results.value.scrollTop = 0
})
async function show() {
  brand.value = query.value = ''
  open.value = true
  await nextTick()
  dialog.value?.showModal()
  if (window.matchMedia('(pointer: coarse)').matches) dismiss.value?.focus()
  else search.value?.focus()
}
function clearSearch() {
  query.value = ''
  search.value?.focus()
}
function reset() {
  brand.value = ''
  clearSearch()
}
function close() {
  dialog.value?.close()
  open.value = false
  trigger.value?.focus({ preventScroll: true })
}
function choose(next: EngineId) {
  close()
  if (next !== props.current) emit('select', next)
}
function chooseFirst(event: KeyboardEvent) {
  if (!event.isComposing && matches.value[0]) choose(matches.value[0].key)
}
function focusItem(index: number) {
  results.value?.querySelectorAll<HTMLButtonElement>('.engine-item')[index]?.focus()
}
function navigate(event: KeyboardEvent, index: number) {
  if (!event.key.startsWith('Arrow') || !results.value) return
  event.preventDefault()
  const columns = getComputedStyle(results.value).gridTemplateColumns.split(' ').length
  const offsets: Record<string, number> = {
    ArrowRight: 1,
    ArrowLeft: -1,
    ArrowDown: columns,
    ArrowUp: -columns,
  }
  const next = index + offsets[event.key]!
  if (next < 0) search.value?.focus()
  else focusItem(Math.min(next, matches.value.length - 1))
}
</script>
<style scoped>
.switch-trigger {
  background: #24272d;
  border: 1px solid #3c4047;
  color: var(--text);
  border-radius: 9px;
  padding: 0 12px;
  height: 36px;
  font-size: 13px;
  font-weight: 560;
}
.switch-trigger svg:first-child {
  color: var(--accent);
  width: 16px;
}
.chevron {
  width: 14px;
  color: #c4c9d0;
}
.switch-trigger[aria-expanded='true'],
.switch-trigger:hover {
  border-color: var(--accent);
  background: #32261f;
}
.switch-trigger[aria-expanded='true'] .chevron {
  transform: rotate(180deg);
}
:global(html:has(#engine-list[open])) {
  overflow: hidden;
}
#engine-list {
  width: min(1056px, 95vw);
  height: min(608px, 92dvh);
  max-height: none;
  max-width: none;
  overflow: hidden;
  background: var(--panel);
}
.picker {
  height: 100%;
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
}
.picker-head {
  grid-column: 1/-1;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 20px 18px 24px;
  border-bottom: 1px solid var(--line);
}
.picker-head h2 {
  font-size: 21px;
  letter-spacing: -0.04em;
  font-weight: 660;
}
.result-count {
  background: var(--hover);
  border-radius: 20px;
  padding: 3px 10px;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  color: var(--sub);
}
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.engine-search,
.brand-select {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--sub);
  border: 1px solid var(--light);
  background: var(--bg);
  border-radius: 9px;
}
.engine-search {
  margin-left: auto;
  width: min(42vw, 390px);
  padding: 0 4px 0 12px;
}
.engine-search:focus-within,
.brand-select:focus-within {
  border-color: var(--accent);
}
.engine-search > svg,
.brand-select svg {
  flex: none;
  width: 18px;
  height: 18px;
}
.engine-search input,
.brand-select select {
  min-width: 0;
  width: 100%;
  height: 40px;
  outline: none;
  color: var(--text);
}
.engine-search input::placeholder {
  color: var(--muted);
}
.engine-search input::-webkit-search-cancel-button {
  display: none;
}
.close-picker {
  order: 2;
}
.close-picker svg {
  width: 22px;
  height: 22px;
}
.brand-select {
  display: none;
}
.brand-filters,
.engine-results {
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #50545d transparent;
}
.brand-filters {
  padding: 21px 14px;
  border-right: 1px solid var(--line);
}
.brand-filters .overline {
  padding: 0 10px 12px;
  color: var(--muted);
}
.brand-filters button {
  justify-content: space-between;
  width: 100%;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 14px;
  margin-bottom: 3px;
  color: #d5dae2;
}
.brand-filters button span {
  color: var(--muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.brand-filters button:hover {
  background: var(--hover);
}
.brand-filters button[aria-pressed='true'] {
  color: var(--accent);
  background: var(--selected);
}
.brand-filters button[aria-pressed='true'] span {
  color: inherit;
}
.engine-results {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: max-content;
  gap: 14px;
  background: var(--bg);
  padding: 20px;
  align-content: start;
  scroll-padding: 16px;
}
.engine-item {
  display: flex;
  flex-direction: column;
  position: relative;
  gap: 0;
  white-space: normal;
  text-align: left;
  justify-content: flex-start;
  align-items: stretch;
  border: 1px solid var(--line);
  background: var(--surface);
  border-radius: 12px;
  overflow: hidden;
}
.engine-item img {
  width: 100%;
  height: clamp(115px, 14vw, 154px);
  object-fit: contain;
  background: #181b20;
}
.engine-info {
  display: block;
  padding: 12px 14px 14px;
}
.engine-info strong {
  display: block;
  font-size: 15px;
  letter-spacing: -0.025em;
  font-weight: 630;
}
.engine-info small {
  display: block;
  color: #bac1cb;
  font-size: 12px;
  font-weight: 460;
  margin-top: 4px;
}
.engine-item:hover {
  border-color: #757c89;
  background: var(--hover);
}
.engine-item[aria-pressed='true'] {
  border-color: var(--accent);
}
.selected-mark {
  position: absolute;
  top: 10px;
  right: 10px;
  display: grid;
  place-items: center;
  width: 23px;
  height: 23px;
  background: var(--accent);
  color: #14161a;
  border-radius: 50%;
}
.selected-mark svg {
  width: 15px;
  height: 15px;
  stroke-width: 3;
}
.empty-results {
  grid-column: 1/-1;
  display: grid;
  justify-items: center;
  gap: 14px;
  margin-top: min(12vh, 106px);
}
.empty-results strong {
  font-size: 17px;
}
.empty-results svg {
  width: 34px;
  height: 34px;
  color: var(--sub);
}
@media (max-width: 1150px) {
  .switch-trigger {
    padding: 0 9px;
    gap: 6px;
    font-size: 12px;
  }
}
@media (max-width: 975px) {
  .picker {
    grid-template-columns: 200px minmax(0, 1fr);
  }
  .engine-results {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .brand-filters {
    padding-inline: 10px;
  }
  .switch-trigger {
    height: 31px;
  }
}
@media (max-width: 760px), (max-height: 510px) {
  #engine-list {
    height: 96dvh;
    width: 96vw;
  }
  .picker {
    display: flex;
    flex-direction: column;
  }
  .picker-head {
    display: flex;
    flex-wrap: wrap;
    padding: 12px 16px;
    gap: 10px;
    border: 0;
  }
  .picker-head h2 {
    font-size: 19px;
  }
  .close-picker {
    order: 0;
    margin-left: auto;
  }
  .engine-search {
    order: 1;
    width: 100%;
  }
  .engine-search input {
    font-size: 16px;
  }
  .brand-filters {
    display: none;
  }
  .brand-select {
    display: flex;
    position: relative;
    margin: 0 16px 14px;
    background: var(--surface);
  }
  .brand-select select {
    appearance: none;
    padding: 0 40px;
    font-size: 15px;
  }
  .brand-select svg {
    position: absolute;
    pointer-events: none;
    left: 12px;
    color: var(--accent);
  }
  .brand-select svg:last-child {
    left: auto;
    right: 12px;
    color: var(--sub);
  }
  .engine-results {
    flex: 1;
    gap: 10px;
    padding: 14px;
    border-top: 1px solid var(--line);
  }
}
@media (max-width: 560px), (max-height: 510px) {
  .engine-results {
    grid-template-columns: minmax(0, 1fr);
    padding: 12px;
    gap: 8px;
  }
  .engine-item {
    flex-direction: row;
    align-items: center;
  }
  .engine-item img {
    width: min(28%, 120px);
    height: auto;
    min-height: 76px;
    align-self: stretch;
  }
  .engine-info {
    padding: 12px 10px;
  }
  .engine-info strong {
    font-size: 14px;
  }
  .selected-mark {
    top: 5px;
    left: 5px;
    width: 18px;
    height: 18px;
  }
  .selected-mark svg {
    width: 12px;
    height: 12px;
  }
  .empty-results {
    margin-top: 10px;
  }
}
@media (max-width: 490px) {
  .switch-trigger svg:first-child {
    display: none;
  }
  .switch-trigger {
    gap: 4px;
    padding: 0 7px;
  }
}
</style>
