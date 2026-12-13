# Ferrari 365 GTB/4 Daytona · Tipo 251

Ouvrir [la maquette](/?moteur=ferrari-365) ou [la transmission](/?moteur=ferrari-365&transmission=1). Le modèle compte 175 éléments démontables.

## Version représentée

Ferrari a présenté [la 365 GTB/4 au Salon de Paris de 1968](https://www.ferrari.com/content/dam/ferrari-fcom/old/pdf/cos_ferrari_inizio_celebrazioni_70_anni_eng.pdf#page=3). La maquette illustre la version routière. Le [manuel Ferrari de 1970](https://www.iw1axr.eu/manuali_uso/1970%20FERRARI%20365%20GTB4.pdf) décrit le Tipo 251. La [fiche d’homologation FIA n° 633 déposée par Ferrari](https://historicdb.fia.com/sites/default/files/car_attachment/1601036402/homologation_form_number_633_group_4.pdf#page=5) complète les indications du manuel pour les organes internes.

| Caractéristique | Valeur |
| --- | --- |
| Architecture | V12 à 60°, longitudinal avant |
| Alésage × course | 81 × 71 mm |
| Cylindrée | 4 390 cm³ |
| Rapport volumétrique | 8,8 pour 1 |
| Puissance | 352 ch |
| Distribution | Quatre arbres à cames en tête, poussoirs à godet, 24 soupapes |
| Soupapes d’admission | Diamètre de 42 mm, levée de 8,8 mm |
| Soupapes d’échappement | Diamètre de 37,4 mm, levée de 8,1 mm |
| Admission | Six carburateurs double corps Weber 40 DCN |
| Allumage | Deux bobines, deux allumeurs, douze bougies |
| Lubrification | Carter sec avec réservoir séparé |

Le manuel de 1970 donne 352 ch à 7 500 tr/min. La [fiche d’homologation de 1972, page 7](https://historicdb.fia.com/sites/default/files/car_attachment/1601036402/homologation_form_number_633_group_4.pdf#page=7) indique 352 ch à 6 800 tr/min. Le catalogue retient la puissance commune aux deux documents. Le [compartiment moteur d’une voiture de 1970](https://jeremycottingham.com/stock/ferrari-365-gtb4-daytona-only-plexiglass-model-delivered-new-in-pino-verde/13618) sert de repère pour les couleurs des fils, des filtres à huile et du boîtier d’admission.

## Cinématique

Le [schéma Ferrari, figure 23](https://www.iw1axr.eu/manuali_uso/1970%20FERRARI%20365%20GTB4.pdf#page=58) donne l’ordre d’allumage 1–7–5–11–3–9–6–12–2–8–4–10. Les paires 1 et 7 à 6 et 12 ont leurs bielles côte à côte sur six manetons. À 360° dans la simulation, le premier piston arrive au point mort haut de combustion. Le septième l’atteint à 420°.

La [figure 21 du manuel Ferrari](https://www.iw1axr.eu/manuali_uso/1970%20FERRARI%20365%20GTB4.pdf#page=55) montre le renvoi entre le vilebrequin et la chaîne. Le modèle utilise deux roues identiques de 28 dents qui inversent le sens de rotation. Un pignon de 16 dents solidaire du renvoi entraîne quatre roues de 32 dents. Ces nombres de dents illustrent le rapport de vitesse. Chaque soupape possède son poussoir et deux ressorts concentriques. Les ouvertures suivent la loi simplifiée du simulateur sans croisement des soupapes.

La [fiche SCCA de 1972, page 51](https://rmvr.com/rules/1972-pcs.pdf#page=60) répertorie les rapports de série de 3,08, 2,12, 1,57, 1,25 et 0,96. Le couple de pont de 10 × 33 donne une réduction de 3,30. La boîte et le différentiel sont montés à l’arrière de la voiture. Leur liaison avec le moteur est raccourcie à l’écran.

## Limites de la maquette

Une unité de scène correspond à 34 mm. La longueur de bielle de 124 mm, l’entraxe de 93,2 mm et le décalage des rangées de 20,4 mm sont des estimations. Les carters inférieurs, les accessoires et les doubles corps reprennent la géométrie de la 250 GTO à la nouvelle échelle. Les circuits de refroidissement et d’huile, le contour de la chaîne, les éléments filtrants et les branchements des collecteurs sont schématiques. Les papillons restent fixes. Le réservoir d’huile et le radiateur sont hors cadre.

Depuis le répertoire de l’application, exécuter `node --test tests/ferrari-365.test.mjs` pour contrôler la cylindrée, les manetons, les quatre arbres à cames, les levées et les circuits d’échappement.
