<template>
  <dialog ref="dialog" aria-labelledby="library-title" @close="emit('close')" @click.self="outside">
    <div class="modal-head">
      <div>
        <span class="overline">{{
          car ? 'Phase 1 · 1993' : carb ? 'Peugeot 103 SPX · 02045' : engine.code + ' · ' + engine.volume
        }}</span>
        <h2 id="library-title">{{ car ? carName : carb ? modelName : engine.name }}</h2>
      </div>
      <button class="icon" aria-label="Fermer" autofocus @click="dialog?.close()"><X /></button>
    </div>
    <div class="modal-body">
      <nav aria-label="Ressources">
        <button
          v-for="tab in visibleTabs"
          :key="tab.key"
          class="button"
          :aria-pressed="section === tab.key"
          @click="panel = tab.key"
        >
          {{ tab.text }}
        </button>
      </nav>
      <div v-if="car && section === 'videos'" class="car-film">
        <video
          controls
          playsinline
          preload="metadata"
          poster="/images/clio/front.webp"
          src="/media/clio-williams.mp4"
          aria-label="Renault Clio Williams de 1993 en 3D"
        ></video>
        <a href="/media/clio-williams.mp4" download>Télécharger le film · MP4 · 30 s</a>
      </div>
      <LazyCarReferences v-else-if="car" :help="section === 'help'" />
      <LazyCarbReferences v-else-if="carb" :help="section === 'help'" />
      <EngineFilms v-else-if="section === 'videos'" />
      <EngineReferences v-else-if="section === 'sources'" />
      <template v-else>
        <h3>Explorer le moteur</h3>
        <p>
          Faites tourner le moteur par glissement. Utilisez la molette ou pincez avec deux doigts pour
          zoomer. Pour déplacer la vue, glissez avec le bouton droit ou avec deux doigts. Le bouton de
          recentrage retrouve l’angle initial.
        </p>
        <h3>Étudier une pièce</h3>
        <p>
          Cliquez sur une pièce ou cherchez son nom dans la liste. « Isoler » la présente seule. L’œil
          permet de la retirer et de la remettre en place. Le menu à trois points agit sur tout le moteur ou
          sur les pièces propres au cylindre choisi.
        </p>
        <h3>Observer la transmission</h3>
        <p>
          Activez « Transmission » puis lancez la lecture. Choisissez un rapport pour ouvrir la coupe. « N »
          met la boîte au point mort.
          <template v-if="'noLockup' in gearbox">
            Le convertisseur reste hydraulique. « Disques » montre l’embrayage interne de la boîte. La
            simulation néglige le glissement.
          </template>
          <template v-else-if="gearbox.layout === 'automatic'"
            >Le bouton de pontage permet de comparer liaison hydraulique et liaison directe. Le glissement
            est illustratif.</template
          >
          <template v-else-if="engine.parts.evenClutch">
            Les rapports pairs et impairs sollicitent chacun un embrayage différent.
          </template>
          <template v-else>« Débrayer » libère le disque sans arrêter le vilebrequin. </template>
          <span v-if="'illustrative' in gearbox">Les démultiplications sont illustratives.</span>
          <span v-else-if="'illustrativeFinal' in gearbox">Le rapport de pont est illustratif.</span>
        </p>
        <h3>Lire le cycle</h3>
        <p>
          Passez en vue en coupe pour observer les pistons. L’ordre d’allumage
          {{ engine.id === 'porsche-917' ? 'illustratif' : '' }} est {{ engine.firingOrder.join(' → ') }}.
          Le curseur suit le cylindre sélectionné. Cliquez sur un temps pour figer le mouvement.
        </p>
        <p>
          <kbd>Espace</kbd> lance ou suspend la lecture. <kbd>←</kbd> et <kbd>→</kbd> modifient l’angle de
          5° quand la vue 3D a le focus.
        </p>
        <h3>Changer de moteur</h3>
        <p>
          Dans « Moteurs », choisissez une marque ou recherchez un modèle, un code moteur ou une
          architecture. MécaLab garde vos réglages et vos pièces retirées séparément pour chaque modèle
          pendant la visite. La lecture s’arrête au changement de moteur. « Réinitialiser » restaure le
          modèle affiché.
        </p>
        <h3>{{ engine.series }}</h3>
        <p>{{ engine.note }}</p>
      </template>
    </div>
  </dialog>
</template>
<script setup lang="ts">
import { X } from '@lucide/vue'
import type { Panel } from '../domain/engines'
import { modelName } from '../simulation/sha/catalog'
import { carName } from '../simulation/clio/catalog'
const props = defineProps<{ section: Panel; carb: boolean; car: boolean }>()
const emit = defineEmits<{ close: [] }>()
const { engine, gearbox, panel } = useWorkbench()
const dialog = ref<HTMLDialogElement>()
const tabs = [
  { key: 'videos', text: 'Vidéos' },
  { key: 'sources', text: 'Dossier illustré' },
  { key: 'help', text: 'Aide' },
] as const
const visibleTabs = computed(() => (props.carb || props.car ? tabs.slice(1) : tabs))
onMounted(() => dialog.value?.showModal())
watch(
  () => props.section,
  () => dialog.value?.scrollTo(0, 0),
)
function outside(event: MouseEvent) {
  const r = dialog.value?.getBoundingClientRect()
  if (
    r &&
    (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
  )
    dialog.value?.close()
}
</script>
<style scoped>
.car-film video {
  display: block;
  width: 100%;
  margin-bottom: 14px;
  max-height: 55dvh;
  background: #10151d;
  border-radius: 10px;
  aspect-ratio: 16/9;
}

dialog {
  width: min(94vw, 900px);
  max-width: 95vw;
  overscroll-behavior: contain;
}
.modal-head {
  z-index: 1;
}
h2 {
  margin-top: 5px;
}
nav {
  display: flex;
  gap: 7px;
  margin: 17px 0;
}
nav .button {
  height: 34px;
}
nav button[aria-pressed='true'] {
  color: var(--accent);
  border-color: #b75f32;
  background: #32251e;
}
@media (max-width: 540px) {
  .modal-head,
  .modal-body {
    padding-inline: 15px;
  }
  nav button {
    font-size: 12px;
    padding: 0 10px;
  }
}
</style>
