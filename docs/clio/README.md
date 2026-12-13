# Renault Clio Williams · phase 1 de 1993

Ajouter `/?voiture=clio-williams` à l’adresse de MécaLab. Cette maquette représente la trois-portes française à conduite à gauche. Elle comprend 172 éléments répartis en huit ensembles. Le [film de 30 secondes](../../public/media/clio-williams.mp4) présente le modèle en sept séquences.

![Clio Williams de trois quarts avant](../../public/images/clio/front.webp)

## Parcours conseillé

1. Ouvrir le capot, les portes et le hayon. Tourner la voiture par glissement. Choisir **Habitacle** pour voir les cadrans bleus et les sièges.
2. En **Vue en coupe**, choisir **Compartiment moteur** et lancer la lecture. Observer les pistons 1 et 4 puis les pistons 2 et 3.
3. Revenir en **Vue complète**. Comparer les rapports 1 et 5 à régime constant. En position **N**, le moteur tourne et les roues s’arrêtent.
4. En **Vue éclatée**, filtrer les trains roulants et varier l’écartement. Isoler la roue avant gauche. Revenir à la voiture puis retirer la roue pour examiner le disque et la jambe de force.

5. Choisir **Moteur F7R** et faire varier l’angle de 0 à 720°. Le cylindre observé se distingue par une couleur plus soutenue. Le bleu correspond à l’admission, le violet à la compression, l’orange à la détente et le gris à l’échappement. La commande **Distribution** place la caméra devant les poulies.
6. Choisir **Circuit 12 V** puis **Éclairage** et activer **Phares**. Retirer le faisceau arrière laisse quatre sorties sur six en service. Déposer le boîtier de fusibles coupe toutes les sorties de cette branche. Les raccourcis au-dessus de l’état du circuit sélectionnent les pièces.

![Cycle du F7R](../../public/images/clio/f7r.webp)
![Circuit d’éclairage](../../public/images/clio/wires.webp)

Les numéros de repère sont propres à MécaLab. Le filtre accepte les noms des éléments, les repères et les caractéristiques indiquées sur la fiche. Chaque ensemble conserve ses pièces retirées pendant la visite. La touche Espace lance ou suspend l’animation, les flèches modifient le braquage ou l’écartement.

## Références et hypothèses

- Les [photos de profil et de trois quarts de PlanetCarsZ](https://www.planetcarsz.com/carros/renault-clio-williams-phase-1) ont servi de référence visuelle pour la silhouette, les baguettes, les optiques, les vitres et les jantes. La voiture photographiée est britannique. Le poste de conduite de la maquette est placé à gauche.
- [Motorlegend](https://www.motorlegend.com/voiture-collection/renault-clio-williams-1993-1995/2%2C22643.html) décrit la série de lancement, sa finition et l’élargissement du train avant. La plaque de planche de bord porte un numéro fictif. La teinte dépend de l’éclairage du rendu.
- La [fiche technique du Blog Clio Williams](https://blogcliowilliams.wordpress.com/fiche-technique/) donne les cotes du F7R, les voies, les freins, la monte pneumatique et les vitesses par rapport. [Culture Auto](https://cultureauto.fr/fiche-technique-renault-clio-williams-2-0/) donne un empattement de 2 472 mm.

| Paramètre | Valeur retenue |
| --- | --- |
| Empattement | 2 472 mm |
| Voie avant / arrière | 1 410 / 1 350 mm |
| Pneus | 185/55 R15, rayon théorique de 292,25 mm |
| Disques avant / arrière | 259 / 238 mm |
| Alésage × course | 82,7 × 93 mm |
| Longueur de bielle | 145 mm, hypothèse géométrique |
| Vitesses à 1 000 tr/min de la première à la cinquième | 8,5 / 14,2 / 20,0 / 25,7 / 33,2 km/h |

La scène est construite en millimètres avec Three.js. Le vilebrequin effectue un tour par seconde en lecture. La vitesse de rotation des roues est calculée à partir des vitesses par rapport et du diamètre théorique du pneu. La direction applique une géométrie d’Ackermann simplifiée aux roues avant. Le rapport du volant est illustratif. Les quatre roues tournent à la même cadence sans simulation de trajectoire, de charge ou de différentiel.

La coupe masque certains sous-ensembles côté conducteur. Les pièces ne sont pas toutes représentées individuellement. Les suspensions, le faisceau, les cardans, la distribution et les carters sont schématiques. La boîte est représentée extérieurement. L’écartement sert à la lecture et ne définit pas un ordre de démontage. Le [F7R 700](https://www.carrepairdata.com/service/repair/manual/eng/renault/clio/2_0-williams/1993-1996/f7r-700/1998/108/) suit l’ordre 1–3–4–2. Les cylindres sont numérotés à partir du volant moteur. Les cames tournent à demi-vitesse. L’animation suppose quatre temps égaux sans croisement des soupapes, une levée de démonstration de 9 mm et un allumage au point mort haut. Les volumes colorés indiquent les phases. La lecture pédagogique fonctionne même en cas de dépose.

Le modèle de continuité traite séparément le démarrage, la charge, l’injection et l’allumage, l’éclairage et le refroidissement. Dans chaque essai, la dépose d’un organe commun interrompt la branche et celle d’un récepteur laisse les autres voies intactes. Les raccourcis indiquent des points à explorer. Le câblage, les commandes, les fusibles et les couleurs sont illustratifs. Il n’y a ni calcul de tension, ni simulation de collisions, ni brochage utilisable pour intervenir sur un véhicule.

## Reproduire les médias

Depuis `app/`, avec Chromium Playwright et FFmpeg doté de libx264, exécuter les commandes suivantes. Les variables `CHROMIUM_PATH` et `FFMPEG` permettent de spécifier les chemins locaux.

```sh
node tools/clio-images.mjs
node tools/clio-film.mjs
npm run check
npm run test:e2e
```

Le rendu interactif, les illustrations et le film utilisent tous le modèle de `app/simulation/clio/`. Le build statique pour Linux est généré dans `dist/`.
