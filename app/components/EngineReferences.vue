<template>
  <div v-if="book">
    <h3>{{ book.title }}</h3>
    <p>{{ book.intro }}</p>
    <div v-if="!book.sections.some((section) => section.plate === 1000)" class="plate">
      <img :src="folder + '1000.jpg'" :alt="book.title" /><img
        :src="folder + 'legend.svg'"
        alt="Repères sur le moteur assemblé"
      />
    </div>
    <section
      v-for="chapter in book.sections"
      :key="chapter.plate"
      :class="{ hero: chapter.plate === 1000 }"
    >
      <figure>
        <img :src="folder + chapter.plate + '.jpg'" loading="lazy" :alt="chapter.caption" />
        <figcaption>{{ chapter.caption }}</figcaption>
      </figure>
      <div>
        <h3>{{ chapter.title }}</h3>
        <p>{{ chapter.description }}</p>
        <ReferenceLinks :links="chapter.links" />
      </div>
    </section>
    <h3>Repères et limites de la maquette</h3>
    <p v-for="note in book.notes" :key="note">{{ note }}</p>
    <ReferenceLinks :links="book.links" />
  </div>
  <p v-else-if="failed">Dossier indisponible. <button class="button" @click="read">Réessayer</button></p>
  <p v-else role="status">Chargement du dossier…</p>
</template>
<script setup lang="ts">
import type { Reference } from '../domain/engines'
const { id, engine } = useWorkbench()
const book = shallowRef<Reference>()
const failed = ref(false)
const folder = computed(() => '/images/' + id.value + '/')
async function read() {
  failed.value = false
  try {
    book.value = (await engine.value.references()).default
  } catch {
    failed.value = true
  }
}
onMounted(read)
</script>
<style scoped>
.plate {
  position: relative;
  margin: 12px 0;
}
.plate img + img {
  position: absolute;
  inset: 0;
  height: 100%;
}
img {
  display: block;
  width: 100%;
  border-radius: 8px;
}
section {
  display: grid;
  grid-template-columns: 45% 1fr;
  gap: 20px;
  align-items: center;
  padding: 22px 0;
  border-bottom: 1px solid var(--line);
}
.hero {
  display: block;
}
.hero figure {
  margin-bottom: 20px;
}
section h3 {
  margin-top: 0;
  font-size: 17px;
}
figure {
  margin: 0;
}
figcaption {
  font-size: 12px;
  color: var(--muted);
  margin: 7px 0;
}
@media (max-width: 680px) {
  section {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
</style>
