# Mercedes-AMG GT S · M 178.980

[Ouvrir la maquette](http://127.0.0.1:3271/?moteur=mercedes-gts) · [Voir la boîte à double embrayage](http://127.0.0.1:3271/?moteur=mercedes-gts&transmission=1)

![Moteur de la GT S, ses deux boîtiers de filtre à air et le réservoir à bouchon cerclé de jaune](../../public/images/mercedes-gts/1000.jpg)

La maquette représente le coupé C 190 GT S après sa montée en puissance. [Mercedes-Benz France](https://media.mercedes-benz.fr/mercedes-amg-agrandit-la-famille-amg-gt/) donne 522 ch métriques et la [fiche américaine du millésime 2019](https://media.mbusa.com/news/2019-mercedes-amg-gt-and-gt-s-coupe-specifications) annonce 515 hp. Les deux valeurs correspondent à 384 kW, exprimés dans des unités différentes.

| Caractéristique | Valeur |
| --- | --- |
| Architecture | V8 à 90°, deux turbos entre les bancs |
| Cylindrée | 3 982 cm³ |
| Alésage et course | 83 × 92 mm |
| Rapport volumétrique | 10,5 pour 1 |
| Distribution | 4 arbres à cames en tête, 32 soupapes |
| Essence | Injection directe piézoélectrique |
| Puissance | 384 kW à 6 250 tr/min |
| Couple maximal | 670 Nm de 1 800 à 5 000 tr/min |
| Transmission | Double embrayage à 7 rapports, boîte et pont arrière |

La [documentation technique Daimler sur la série 190](https://de.scribd.com/document/662493683/Einfuhrung-Neuer-AMG-GT-Und-AMG-GT-S-Typenreihe-190-Mit-Motor-M178-01-01) identifie le moteur 178.980 et décrit la construction des culasses, l’injection, le carter sec et les circuits de refroidissement aux pages 30 à 38. Cette documentation porte sur la première version de la GT S, alors donnée pour 375 kW. La maquette reprend les valeurs de puissance et de couple de la version restylée.

## Deux trajets à suivre sous le cache AMG

1. Retirez le **Cache AMG**. Suivez les conduits qui relient les deux **Boîtiers de filtre à air** aux compresseurs des turbos. Les échangeurs air-eau refroidissent l’air comprimé. Chaque papillon règle ensuite le débit vers un répartiteur à quatre conduits.
2. En coupe, activez l’échappement. Les gaz quittent chaque cylindre par les deux soupapes tournées vers le milieu du V. Un collecteur alimente la turbine de chaque banc. Isolez un **Rotor du turbo** pour voir les deux roues solidaires. La vitesse est réduite pour rendre les aubes lisibles.

[Mercedes-Benz explique cette disposition](https://media.mbusa.com/news/the-new-mercedes-amg-gt-driving-performance-for-sports-car-enthusiasts-1) ainsi que la lubrification à carter sec et le choix d’une boîte à l’arrière.

![Vilebrequin en croix, arbres à cames, soupapes et chaînes du M178](../../public/images/mercedes-gts/1001.jpg)

## Les huit combustions

Réglez le premier cylindre à 360°, puis avancez de 90°. Le piston 5 atteint à son tour le point mort haut. Les bielles des cylindres 1 et 5 partagent le même maneton. Les trois autres paires sont 2 et 6, 3 et 7, puis 4 et 8.

La simulation suit l’ordre **1 → 5 → 4 → 2 → 6 → 3 → 7 → 8**, rapporté pour le M178 à vilebrequin en croix dans [cette discussion technique MBWorld](https://mbworld.org/forums/coupe-roadster/849887-amg-gtr-twin-scroll-turbos.html). Les fiches générales du constructeur consultées ne précisent pas cet ordre. Il diffère de celui de la [GT Black Series à vilebrequin plat](https://media.mbusa.com/news/the-new-mercedes-amg-gt-black-series).

La vue **Distribution** ouvre le carter avant. Suivez la chaîne primaire puis les deux chaînes secondaires. Les arbres à cames accomplissent un tour pendant que le vilebrequin en effectue deux. Une [note technique Daimler](https://static.nhtsa.gov/odi/tsbs/2018/MC-10151973-9999.pdf#page=1) situe les entraînements à l’avant du M178.

## Une réserve d’huile à part

![Vue éclatée montrant le plateau de récupération, les pompes et le réservoir séparé](../../public/images/mercedes-gts/1002.jpg)

Isolez successivement **Carter sec**, **Pompes de lubrification** et **Réservoir d’huile séparé**. Le plateau sous le vilebrequin recueille l’huile. L’étage de récupération la renvoie au réservoir et l’étage de pression alimente le moteur. Cette disposition réduit la hauteur du carter et maintient l’alimentation en huile en virage.

## Choix de modélisation

- Les 180 éléments manipulables comprennent la [transmission](../transmissions/README.md). Pour garder la boîte à l’écran, la maquette rapproche la boîte arrière du volant et omet le long arbre en fibre de carbone. Les rapports et le pont sont ceux de la [fiche américaine, page 2](https://media.mbusa.com/storage/media/api/1/releases/79708d14bcfb8a2790547587d3452269-specs-2019-amg-gt-and-gt-s-coupe.pdf#page=2).
- L’entraxe de 91 mm, le décalage entre les bancs de 22 mm, la longueur de bielle de 143 mm et la hauteur d’axe du piston de 30 mm sont des estimations pour l’animation. La hauteur équivalente de la chambre à volume minimal vaut 92 / (10,5 − 1) mm.
- La distribution conserve un calage fixe. Les levées de 9,3 et 8,7 mm, le dessin des pignons, les chemins de chaîne et la disposition des accessoires sont schématiques. La maquette commande directement les soupapes et omet les linguets à rouleau.
- Le trajet des gaz jusqu’à chaque turbine suit l’ordre d’allumage. Après les turbines, les impulsions sont régularisées. Le sens et la vitesse des rotors, la position du réservoir et les raccordements des pompes sont illustratifs. Les débits de fluides, la suralimentation et les pressions de combustion ne sont pas calculés.
