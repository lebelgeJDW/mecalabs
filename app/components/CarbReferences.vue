<template>
  <section v-if="help">
    <h3>Décomposer le carburateur</h3>
    <p>
      En vue éclatée, faites glisser le curseur pour séparer les pièces ou lancez l’animation. Choisissez un
      ensemble pour le voir en plus grand. Les pointillés relient les pièces qui se montent ensemble.
    </p>
    <h3>Retrouver un repère</h3>
    <p>
      Cliquez sur une pièce ou cherchez son nom, son numéro sur la planche ou sa référence. Un repère peut
      réunir plusieurs pièces d’un kit. Une lettre minuscule distingue les éléments d’un même repère. A, B
      et C complètent la planche Dell’Orto. « Isoler » présente la pièce seule. L’œil la retire ou la remet.
    </p>
    <h3>Explorer la coupe</h3>
    <p>
      Les surfaces orange montrent la section. Certains éléments côté pipette sont masqués pour dégager la
      vue. Faites varier l’ouverture des gaz pour suivre le boisseau et son ressort. Le bouton Starter fait
      pivoter le volet côté filtre.
    </p>
    <h3>Manipuler la vue</h3>
    <p>
      Glissez pour tourner, pincez ou utilisez la molette pour zoomer. Glissez avec deux doigts ou le bouton
      droit pour déplacer la vue. Sur la scène, <kbd>Espace</kbd> commande la lecture et <kbd>←</kbd>
      <kbd>→</kbd> déplacent le curseur de 5 %.
    </p>
  </section>
  <section v-else>
    <div class="plates">
      <img src="/images/sha/assembled.webp" alt="SHA 15/15 C assemblé, côté pipette" /><img
        src="/images/sha/plate.webp"
        alt="Éclaté du SHA 15/15 C"
      />
    </div>
    <p>
      <a class="sheet" href="/images/sha/eclate-02045.pdf" target="_blank" rel="noopener"
        >Ouvrir la planche A3 · 38 pièces et références (PDF)</a
      >
    </p>
    <h3>Montage sur Peugeot 103 SPX</h3>
    <p>
      Cette adaptation pour moteur deux-temps utilise une pipe compatible de 19 mm de diamètre extérieur. Le
      02045 possède un starter à câble, un venturi de 15 mm et une prise d’air de 59 mm. La pipe, les câbles
      et la durite appartiennent au véhicule.
    </p>
    <p>
      <a :href="sources.product" target="_blank" rel="noopener">Photos et nomenclature du 02045</a> ·
      <a :href="sources.spx" target="_blank" rel="noopener">Montage SPX et RCX</a>
    </p>
    <h3>Lire la planche Dell’Orto</h3>
    <p>
      La planche commune aux SHA à câble présente des variantes. Les 38 éléments de la maquette incluent les
      deux vis de cuve, les deux vis du couvercle et les composants des kits. Le joint de cuve 41, par
      exemple, est vendu dans la pochette 49.
    </p>
    <p>
      <a :href="sources.plate" target="_blank" rel="noopener">Catalogue de pièces · page 48</a> ·
      <a :href="sources.setup" target="_blank" rel="noopener">Table SHA4 · ligne 2045</a> ·
      <a :href="sources.manual" target="_blank" rel="noopener">Montages et diamètres</a>
    </p>
    <h3>Pièces et dimensions</h3>
    <p>
      Le montage représenté associe un boisseau de taille 12, un gicleur principal de 68 et un flotteur de
      3,5 g. Le diamètre de la cartouche filtrante est de 56 mm. Le capot et son agrafe complètent la grille
      40.
    </p>
    <div class="links">
      <a v-for="(url, name) in details" :key="name" :href="url" target="_blank" rel="noopener">{{
        name
      }}</a>
    </div>
    <h3>Précision de la reconstitution</h3>
    <p>
      Les diamètres de raccordement et les longueurs publiées sont repris en 3D. La fonderie, les galeries
      internes, les entraxes, les ressorts, les filetages et la course des commandes sont reconstitués.
      L’écartement et les décalages latéraux servent à lire le montage. Cette maquette pédagogique ne
      constitue pas un plan d’usinage.
    </p>
  </section>
</template>
<script setup lang="ts">
import { sources, details } from '../simulation/sha/references'
defineProps<{ help: boolean }>()
</script>
<style scoped>
.plates {
  display: grid;
  grid-template-columns: 2fr 3fr;
  align-items: center;
  background: radial-gradient(#303845, #10141b);
  border-radius: 12px;
  padding: 12px;
}
.plates img {
  width: 100%;
}
.sheet {
  display: inline-block;
  margin-top: 12px;
  font-weight: 600;
}
.links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 15px;
  font-size: 13px;
  margin-top: 12px;
}
</style>
