<template>
  <div>
    <video
      :key="url"
      controls
      playsinline
      preload="metadata"
      :poster="'/images/' + id + (id.includes('-') ? '/1000.jpg' : '/1005.jpg')"
      :src="url"
      :aria-label="films[active].name + ' · ' + engine.name"
    />
    <div class="clips">
      <button v-for="(film, key) in films" :key="key" :aria-pressed="key === active" @click="active = key">
        <Play /><span
          >{{ film.name }}<small>{{ film.info }} · 30 s</small></span
        >
      </button>
    </div>
    <a :href="url" download><Download />Télécharger le MP4</a>
  </div>
</template>
<script setup lang="ts">
import { Download, Play } from '@lucide/vue'
const { id, engine } = useWorkbench()
const films = {
  demo: { name: 'Prise en main', info: 'Visite du tableau de bord' },
  moteur: { name: 'Le moteur en action', info: 'Cycle et vues en coupe' },
}
const active = ref<keyof typeof films>('demo')
const url = computed(() => '/media/' + id.value + '-' + active.value + '.mp4')
</script>
<style scoped>
video {
  display: block;
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: contain;
  max-height: 49dvh;
  background: #0e1013;
  border-radius: 10px;
}
.clips {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin: 15px 0;
}
.clips button {
  padding: 12px;
  text-align: left;
  background: #21242b;
  border-radius: 10px;
  justify-content: flex-start;
  border: 1px solid var(--light);
  white-space: normal;
}
.clips button[aria-pressed='true'] {
  border-color: #a95b37;
  color: #ff945d;
  background: #33251f;
}
small {
  display: block;
  font-size: 12px;
  color: var(--sub);
  margin-top: 2px;
}
a {
  display: inline-flex;
  gap: 7px;
  align-items: center;
  font-size: 13px;
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
@media (max-width: 550px) {
  .clips {
    grid-template-columns: 1fr;
  }
}
</style>
