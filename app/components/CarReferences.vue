<template>
  <section v-if="help">
    <h3>Faire le tour de la Clio</h3>
    <p>
      Glissez pour tourner, utilisez la molette ou pincez pour zoomer. Glissez avec deux doigts ou le bouton
      droit pour déplacer la vue. Le menu caméra propose huit angles. En vue complète, les vues du moteur et
      de l’habitacle ouvrent automatiquement le capot et les portes.
    </p>
    <h3>Voir la mécanique en mouvement</h3>
    <p>
      Lancez la lecture pour entraîner le moteur au ralenti pédagogique. Choisissez un rapport de 1 à 5 pour
      faire tourner les roues. Au point mort (N), seul le moteur continue. Braquez pour suivre le volant et
      les deux roues avant.
    </p>
    <h3>Suivre les quatre temps</h3>
    <p>
      Choisissez « Moteur F7R » pour dégager la mécanique. Sélectionnez un cylindre et déplacez le curseur
      sur 720°. Le bleu indique l’admission, le violet la compression, l’orange la détente et le gris
      l’échappement. « Distribution » présente les poulies de face.
    </p>
    <h3>Tester le circuit 12 V</h3>
    <p>
      Sélectionnez une branche puis actionnez sa commande. Les fils actifs s’éclairent. Essayez de retirer
      le faisceau arrière, puis le boîtier de fusibles. Observez le nombre de sorties encore alimentées. Les
      boutons du parcours donnent accès aux fiches et « Remettre » rétablit la liaison.
    </p>
    <h3>Démonter la voiture</h3>
    <p>
      La coupe dégage le côté conducteur et l’intérieur du moteur. En vue éclatée, choisissez un ensemble et
      modifiez l’écartement. Cliquez sur un repère, une pièce ou sa ligne dans la liste. « Isoler » la
      présente seule, l’œil permet de la retirer ou de la remettre.
    </p>
    <p>
      Quand la scène a le focus, <kbd>Espace</kbd> commande la lecture. Les flèches <kbd>←</kbd> et
      <kbd>→</kbd> modifient le braquage, la position du vilebrequin ou l’écartement. En vue électrique,
      Espace actionne la commande de la branche.
    </p>
  </section>
  <section v-else>
    <div class="plates">
      <img src="/images/clio/front.webp" alt="Clio Williams de trois quarts avant" />
      <img src="/images/clio/rear.webp" alt="Clio Williams de trois quarts arrière" />
    </div>
    <h3>La première Williams</h3>
    <p>
      La maquette représente la trois-portes française de 1993. Elle associe le bleu Sport 449, les jantes
      Speedline dorées de 15 pouces et la plaque numérotée sur la planche de bord. Le numéro est fictif.
    </p>
    <p>
      <a
        href="https://www.motorlegend.com/voiture-collection/renault-clio-williams-1993-1995/2%2C22643.html"
        target="_blank"
        rel="noopener"
        >Historique et versions · Motorlegend</a
      >
      ·
      <a
        href="https://www.planetcarsz.com/carros/renault-clio-williams-phase-1"
        target="_blank"
        rel="noopener"
        >Galerie de la phase 1 · PlanetCarsZ</a
      >
    </p>
    <div class="plates">
      <img src="/images/clio/engine.webp" alt="Implantation du moteur transversal" />
      <img src="/images/clio/exploded.webp" alt="Éclaté de la voiture entière" />
    </div>
    <h3>Du vilebrequin aux roues</h3>
    <p>
      Le F7R de 1 998 cm³ développe 150 ch à 6 100 tr/min. L’alésage de 82,7 mm et la course de 93 mm
      donnent les proportions de l’attelage mobile. La boîte à cinq rapports entraîne les roues avant.
    </p>
    <p>
      Pour 1 000 tr/min, les cinq rapports correspondent approximativement à 8,5, 14,2, 20,0, 25,7 et 33,2
      km/h. Le modèle ralentit le mouvement à un tour de vilebrequin par seconde. La roue intérieure braque
      davantage que l’extérieure.
    </p>
    <p>
      <a href="https://blogcliowilliams.wordpress.com/fiche-technique/" target="_blank" rel="noopener"
        >Cotes, trains roulants et étagement · Blog Clio Williams</a
      >
    </p>
    <div class="plates">
      <img src="/images/clio/f7r.webp" alt="Soupapes, cylindres et vilebrequin du F7R" />
      <img src="/images/clio/wires.webp" alt="Faisceau d’éclairage vu à travers la caisse" />
    </div>
    <h3>Distribution et électricité</h3>
    <p>
      Les deux arbres à cames tournent à demi-vitesse. L’ordre 1–3–4–2 suit la
      <a
        href="https://www.carrepairdata.com/service/repair/manual/eng/renault/clio/2_0-williams/1993-1996/f7r-700/1998/108/"
        target="_blank"
        rel="noopener"
        >fiche du F7R 700</a
      >. La durée des quatre temps et la levée des soupapes sont idéalisées.
    </p>
    <p>
      Les cinq branches sont des démonstrations indépendantes de continuité. Couleurs, connexions, rôles des
      fusibles et emplacements sont simplifiés. Le câblage ne convient pas à une intervention sur véhicule.
      La lecture mécanique reste possible avec des pièces retirées.
    </p>
    <h3>Limites de la reconstitution</h3>
    <p>
      Les {{ partIds.length }} repères regroupent des sous-ensembles. Les formes sont reconstituées d’après
      des photos et des cotes publiques. La coupe masque certaines pièces. Les suspensions, les cardans, la
      distribution et l’intérieur de la boîte restent schématiques. Les roues arrière suivent le roulement
      sans calcul de trajectoire ni de charge.
    </p>
  </section>
</template>
<script setup lang="ts">
import { partIds } from '../simulation/clio/catalog'
defineProps<{ help: boolean }>()
</script>
<style scoped>
.plates {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  background: radial-gradient(#303845, #10141b);
  border-radius: 12px;
  padding: 12px;
  margin: 16px 0;
}
.plates img {
  width: 100%;
}
@media (max-width: 540px) {
  .plates {
    grid-template-columns: 1fr;
  }
}
</style>
