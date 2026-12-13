# Audi R8 V10 · Type 42 · BUJ

[Ouvrir la maquette de la R8 V10](http://127.0.0.1:3271/?moteur=audi-r8)

La première R8 V10 reçoit un moteur central arrière longitudinal, atmosphérique, à injection directe. La maquette retient le coupé de 2009–2010 et sa boîte manuelle à six rapports. Le [catalogue Pierburg, p. 428](https://aparotomotiv.com/wp-content/uploads/2021/01/PIERBURG.pdf#page=428) associe le code BUJ à la variante de 386 kW à partir d’avril 2009.

| Donnée | Valeur |
| --- | --- |
| Architecture | V10 à 90°, cinq cylindres par banc |
| Alésage et course | 84,5 × 92,8 mm |
| Cylindrée et compression | 5 204 cm³, 12,5 pour 1 |
| Puissance maximale | 386 kW, soit 525 ch à 8 000 tr/min |
| Couple maximal | 530 Nm à 6 500 tr/min |
| Régime maximal | 8 700 tr/min |
| Distribution | 4 arbres à cames, 40 soupapes |
| Allumage | 1 → 6 → 5 → 10 → 2 → 7 → 3 → 8 → 4 → 9 |

La [fiche technique Audi du coupé V10 2010](https://www.audiworld.com/model/r8/10/Pages%20from%2010R8_v10tech.pdf#page=1) et le [document de formation Audi 990193, p. 6 du PDF](https://www.vaglinks.com/Docs/SSP/VWUSA.COM_SSP_990193_2009-10_Audi_New_Technology.pdf#page=6) donnent une course de 92,8 mm. Une seconde table du même manuel imprime 9,28 mm à côté de la valeur en pouces. La première cote est cohérente avec la cylindrée. Le calcul π × 84,5² × 92,8 × 10 / 4 000 donne environ 5 204 cm³. La vitesse moyenne des pistons au régime maximal atteint 26,9 m/s.

## Suivre l’allumage

Dans la vue en coupe, sélectionnez les cylindres 1 puis 6. Les bielles partagent un même maneton et leurs axes sont décalés de 90°. Un banc produit une combustion tous les 144° de vilebrequin. Le cylindre 6 s’allume donc 90° après le 1, puis le 5 s’allume 54° plus tard. Sur un cycle complet, les angles de départ relatifs au premier allumage sont 0°, 90°, 144°, 234°, 288°, 378°, 432°, 522°, 576° et 666°. Le retour au 1 referme les 720°.

Le [manuel Audi 990193, p. 13 du PDF](https://www.vaglinks.com/Docs/SSP/VWUSA.COM_SSP_990193_2009-10_Audi_New_Technology.pdf#page=13) distingue les manetons communs de la R8 des manetons décalés du V10 de la S6. [Audi décrit aussi l’alternance 54° / 90°](https://www.audi.com/en/the-audi-r8-until-2024-updated-dynamics-for-the-high-performance-sports-car-11734/engine-11738) pour la génération suivante, qui conserve le même ordre de mise à feu.

## Parcours dans l’atelier

- **Admission** — Retirez la plaque V10 FSI et les deux plénums. Repérez les papillons et les dix conduits, puis isolez un injecteur. L’air arrive côté intérieur du V et les gaz brûlés ressortent vers les flancs.
- **Distribution** — En coupe, les trois chaînes se trouvent du côté du volant moteur. Le modèle relie les deux renvois au vilebrequin par la première chaîne, puis aux quatre arbres à cames par deux chaînes de banc. Chaque arbre tourne à mi-vitesse. La chaîne primaire et la chaîne du banc A se retirent ensemble.
- **Graissage** — En vue éclatée, examinez la plaque de récupération sous le cadre des paliers. Le [circuit de carter sec et le module de pompes](https://www.vaglinks.com/Docs/SSP/VWUSA.COM_SSP_990193_2009-10_Audi_New_Technology.pdf#page=14) renvoient l’huile vers un réservoir séparé.
- **Transmission** — Les rapports suivent la [fiche Audi 2010](https://www.audiworld.com/model/r8/10/Pages%20from%2010R8_v10tech.pdf#page=1). Le modèle regroupe les deux disques de l’[embrayage à sec de la version manuelle](https://www.caranddriver.com/audi/r8/specs/2010/audi_r8_audi-r8_2010) et représente un seul différentiel. Voir aussi les [hypothèses communes aux transmissions](../transmissions/README.md#audi).

## Cotes et simplifications

Les bielles de 154 mm suivent l’application R8 V10 du [catalogue JE Pistons, p. 125](https://www.zerbracing.com/wp-content/uploads/2024/11/JE22_Catalog_PRI_Final-web.pdf#page=125). La hauteur d’axe de 27,6 mm et le diamètre d’axe de 20 mm reprennent des dimensions de [pistons de remplacement Wiseco](https://www.em-racing.de/mediafiles/Sonstiges/WISECO_Katalog.pdf#page=111). L’entraxe de 90 mm, le décalage axial des bielles de 22,4 mm, les levées de 11 et 10 mm, l’inclinaison des soupapes et les dentures visibles sont des hypothèses de modélisation.

Les linguets à rouleaux et la commande auxiliaire par chaîne sont omis. Les levées suivent des lois simplifiées à calage fixe. La plage réelle de réglage des quatre arbres atteint 42° de vilebrequin. Les pompes et conduites extérieures décrivent les raccordements principaux. Le circuit d’huile s’arrête aux raccords. Chaque ligne d’échappement regroupe les catalyseurs dans un corps et deux sondes visibles, puis se termine par un tube court. Les formes de fonderie, raccords et caches sont des reconstitutions pédagogiques.

## Vérification

Depuis le répertoire de l’application, `node --test tests/audi-r8.test.mjs` contrôle les volumes, les dix combustions, les cinq manetons, les trois boucles de chaîne et les deux lignes d’échappement. Le contrôle `node --test --test-name-pattern=audi-r8 tests/collections.test.mjs` vérifie également les 207 éléments démontables, les illustrations, les films et la transmission.
