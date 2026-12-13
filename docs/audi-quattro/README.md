# Audi quattro · WR

[Ouvrir la maquette](http://127.0.0.1:3271/?moteur=audi-quattro) · [Dossier illustré](../../app/simulation/audi-quattro/references.json) · [Tests mécaniques](../../tests/audi-quattro.test.mjs)

![Moteur WR, échangeur et allumage](../../public/images/audi-quattro/1000.jpg)

Le modèle représente le coupé européen présenté à Genève en 1980. Audi reprend le cinq-cylindres turbo de la 200 5T et ajoute un échangeur air-air. Le moteur WR de la quattro atteint 147 kW (200 ch) à 5 500 tr/min et 285 Nm à 3 500 tr/min. [Audi retrace cette évolution dans son historique des cinq-cylindres, page 5](https://www.audi-mediacenter.com/en/press-releases/40-years-of-audi-five-cylinder-engines-6616/download#page=5).

## Repères dans la scène

1. Repérez le distributeur rouge et les cinq fils qui desservent les bougies sur le côté de la culasse. La bobine est commune aux cinq cylindres. La clé de pièce `coil` désigne ici le capuchon individuel au bout de chaque câble.
2. Affichez la face échappement, puis isolez l’arbre du turbo. Les gaz poussent la turbine du KKK K26. L’arbre transmet sa rotation au compresseur. La soupape de dérivation externe, ou wastegate, permet à une partie des gaz de contourner la turbine.
3. Suivez la durite basse depuis le compresseur jusqu’au faisceau de l’échangeur, puis la durite haute vers le papillon. Le plénum distribue l’air entre les cinq conduits.
4. En vue éclatée, repérez les cinq conduites dorées de la K-Jetronic. Le déplacement du plateau-sonde agit sur le piston doseur. L’essence arrive à chaque injecteur sous pression et se pulvérise en continu en amont de la soupape. [La planche Bosch Classic détaille cette commande](https://www.bosch-classic.com/de/media/pdfs/downloads/lehrtafeln/en/k-jetronic_lehrtafel_bosch_en.pdf).

## Cinématique

![Coupe longitudinale du cinq-cylindres](../../public/images/audi-quattro/1001.jpg)

| Caractéristique | Valeur retenue |
| --- | --- |
| Alésage et course | 79,5 × 86,4 mm |
| Cylindrée nominale | 2 144 cm³ |
| Rapport volumétrique | 7 pour 1 |
| Rayon de manivelle | 43,2 mm |
| Ordre d’allumage | 1, 2, 4, 5, 3 |
| Soupapes d’admission et d’échappement | 38 et 33 mm, une de chaque par cylindre |
| Distribution | Un arbre à cames en tête, poussoirs mécaniques, courroie crantée |
| Boîte manuelle 016 | 3,60 · 2,13 · 1,36 · 0,97 · 0,78 |
| Réduction finale | 3,89 |

La formule `5 × π × 79,5² × 86,4 / 4 000` donne 2 144,41 cm³. La simulation place le premier cylindre côté distribution. Tous les 144° de rotation, un nouveau cylindre commence son temps moteur. En ramenant ces phases sur un tour, les cinq manetons occupent les positions 0°, 72°, 144°, 216° et 288°. Les dix cames entraînent directement les poussoirs alignés dans la longueur de la culasse.

Les [caractéristiques du WR](https://www.sealtd.net/quattro/ishamresearch/quattro/ur_quattro/10v_engine/00-1.html) distinguent ce moteur des versions GV et MB. [UK quattro Network](https://www.audifans.com/mirror/www.isham-research.co.uk/quattro/specifications.html) donne les soupapes, le K26, le monodisque sec de 240 mm et les rapports de la boîte 016. Le modèle garde les troisième et quatrième rapports antérieurs à la modification de 1983. La [fiche technique du club autrichien](https://urquattro.at/modellgesch/mod_td.htm) confirme l’injection mécanique et les caractéristiques du groupe motopropulseur.

## Conventions de la maquette

![Vue éclatée des sous-ensembles du WR](../../public/images/audi-quattro/1002.jpg)

- Le bloc reste vertical pour la lecture de la coupe. Le dessin des carters, les teintes, la plaque « quattro », le trajet des canalisations et l’implantation de la bobine et de l’échangeur servent de repères. [Le compartiment moteur d’une voiture de mars 1981](https://rmsothebys.com/auctions/sm23/lots/p0016-1981-audi-quattro/) illustre une installation de série. Les variantes de compétition de la [fiche FIA 671](https://historicdb.fia.com/node/94059) sont exclues.
- L’échelle vaut 33,6 mm par unité. L’entraxe des cylindres de 88 mm, la longueur de bielle de 136 mm, la hauteur du piston au-dessus de son axe de 40,3 mm et les levées de 10 et 9,5 mm sont des hypothèses géométriques. La chambre a une hauteur équivalente à la course divisée par six pour respecter le rapport volumétrique. La paroi d’alésage est démontable pour l’observation.
- Les soupapes s’ouvrent chacune sur un temps idéal de 180° sans croisement. Les dents modélisées sur les poulies, 20 et 40, matérialisent la réduction de moitié. Le K26 tourne à cinq fois la vitesse du vilebrequin pour visualiser le mouvement. Les débits, la pression, les corrections de richesse et l’avance à l’allumage restent hors calcul.
- En coupe, le siège de chaque injecteur et une portion du conduit restent attachés à l’injecteur. La descente d’échappement s’arrête en amont des silencieux. Le modèle de boîte préserve les rapports et la réduction finale. Les différentiels central et arrière, leurs blocages et le renvoi aux essieux restent hors champ.
