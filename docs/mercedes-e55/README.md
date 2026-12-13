# Mercedes E 55 AMG · W211

![V8 M 113.990 et courroies avant](../../public/images/mercedes-e55/1000.jpg)

[Mercedes-Benz situe les débuts de la E 55 AMG de la série 211 en 2002](https://media.mercedes-benz.com/article/80c034f7-82c7-4232-8530-f6176b63405c). La berline 211.076 reçoit le V8 M 113.990 à compresseur. À 6 100 tr/min, ses 350 kW correspondent à 476 ch métriques ou 469 hp américains. Le couple de 700 Nm reste disponible de 2 650 à 4 500 tr/min. Le [dossier Mercedes-Benz sur la Classe E 2004](https://benzbits.com/manuals/PG/2004/E_00a.pdf#page=68) décrit la boîte automatique AMG Speedshift à cinq rapports qui transmet ce couple aux roues arrière.

## Du vilebrequin aux deux vis

1. En vue extérieure, regarder la poulie basse de face. La courroie la plus proche du moteur entraîne notamment l’alternateur et la pompe à eau. L’autre monte vers la poulie du compresseur, sous l’étoile.
2. Retirer les boîtes à air AMG et le carter du compresseur. Les deux conduits venant des filtres se rejoignent près du papillon, à l’arrière du V8.
3. Isoler les vis pour voir leurs deux pignons. La vis à trois lobes effectue cinq tours pendant que celle à cinq lobes en fait trois, dans l’autre sens. Ce synchronisme empêche les profils de se heurter.
4. Retirer les vis pour retrouver l’échangeur air-eau. En refroidissant l’air comprimé, le liquide permet d’augmenter la masse d’air admise à pression égale. L’injection indirecte ajoute le carburant dans les conduits d’admission.

La [brochure AMG consacrée au V8 suralimenté](https://dgv4.xr793.org/wp-content/uploads/2019/01/2007-Mercedes-Benz-AMG.pdf#page=110) donne un régime maximal de 23 000 tr/min pour le compresseur et décrit son embrayage électromagnétique. Le dessin des vis s’appuie sur les [photographies d’un compresseur de la famille M113 K, section 1.2](https://www.julianehehl.de/r230/motorg55-7.htm). Le profil hélicoïdal est illustratif. L’animation maintient l’embrayage engagé et utilise des rapports de vitesse de 1,5 et −2,5 par rapport au vilebrequin. Les vitesses absolues, les dimensions des poulies et le débit à pleine charge ne sont pas reproduits.

## Trois soupapes et deux bougies par cylindre

![Culasses ouvertes et compresseur en coupe](../../public/images/mercedes-e55/1001.jpg)

En coupe, suivre le cylindre 1. Les deux soupapes du côté intérieur du V s’ouvrent ensemble pendant l’admission. À l’extérieur, les deux bougies encadrent une seule grande soupape d’échappement. Chaque bobine possède deux sorties haute tension. La combustion colorée représente la chambre entière et ne sépare pas les deux fronts de flamme.

La [description technique du M113](https://www.australiancar.reviews/mercedes-benz-m113-engine-1997-2012/) précise l’entraxe des cylindres, les chemises Silitec, les linguets à rouleau et la distribution. En vue Distribution, les deux rangées de la chaîne avancent ensemble. Chaque arbre à cames actionne huit soupapes d’admission et quatre d’échappement. Son pignon tourne à la moitié du régime du vilebrequin.

| Grandeur                 | Valeur                            |
| ------------------------ | --------------------------------- |
| Architecture             | V8 à 90°, quatre manetons communs |
| Alésage et course        | 97 et 92 mm                       |
| Cylindrée                | 5 439 cm³                         |
| Entraxe des cylindres    | 106 mm                            |
| Rapport volumétrique     | 9 pour 1                          |
| Ordre d’allumage         | 1 → 5 → 4 → 2 → 6 → 3 → 7 → 8     |
| Régime maximal du moteur | 6 500 tr/min                      |

Les cotes et le régime viennent de la [notice Mercedes-Benz Classe E 2004, page 393](https://www.manualowl.com/am/Mercedes/2004-E-Class/Manual/1396?page=393). L’[ordre d’allumage du M 113.990](https://workshop-manuals.com/mercedesbenz/e_55_amg_sedan_%28211.076%29/v8-5.5l_sc_%28113.990%29/powertrain_management/ignition_system/firing_order/component_information/specifications/firing_order/) place le cylindre 2 juste après le 4. En deux tours de vilebrequin, les huit combustions se succèdent à intervalles de 90°.

## Périmètre de la maquette

![Vue éclatée de la E 55 AMG](../../public/images/mercedes-e55/1002.jpg)

La maquette propose 162 pièces ou ensembles sélectionnables. Les deux arbres à cames, les 24 linguets, les 24 soupapes et leurs ressorts suivent le cycle. L’entraxe de bielle de 150 mm, le décalage axial des bancs de 22,8 mm, les levées de 10 mm sur 180° et les dentures de 18 et 36 dents sont des choix de modélisation. Le tracé de la chaîne et des courroies, les carters, les conduits et les accessoires sont simplifiés. Chaque ligne d’échappement est raccourcie et sa double sortie partage un seul flux de gaz.

L’embrayage du compresseur et l’embrayage de pontage de la boîte peuvent être isolés séparément. Le [dossier des transmissions](../transmissions/README.md) décrit le fonctionnement et les limites de la boîte automatique.

## Vérification

Depuis le dossier `app/`, lancer `node --test tests/mercedes-e55.test.mjs`. Les tests contrôlent la cylindrée, les manetons, les soupapes, l’implantation des bougies, la distribution et l’entraînement des deux vis sur le cycle.
