# BMW M4 Competition Coupé G82 · S58B30T0

La maquette correspond à la propulsion de lancement commercialisée en 2021 avec la boîte M Steptronic à huit rapports. Dans MécaLab, choisir **Moteurs → BMW M4 Competition** ou ouvrir `/?moteur=m4`. La BMW 330i E46 conserve son identifiant `bmw`.

![Le S58 côté échappement](../../public/images/m4/1000.jpg)

Activer **Transmission** pour explorer l’embrayage et la boîte en coupe. Voir le [dossier des transmissions](../transmissions/README.md).

## Données du coupé

La [fiche technique BMW de septembre 2020, page 1](https://newsroom.bmwgroup.com/emea/download/5461d164-ef40-47cd-8c53-04b2dd72cb7d/20260827083926646-0.pdf#page=1) fixe les paramètres du moteur. La [fiche de la série G82](https://www.press.bmwgroup.com/canada/article/attachment/T0346032EN/494858#page=2) identifie le type S58B30T0. La [M4 Competition M xDrive de 2024](https://www.press.bmwgroup.com/france/article/detail/T0439430FR/les-nouvelles-bmw-m4-competition-m-xdrive-coup%C3%A9-et-bmw-m4-competition-m-xdrive-cabriolet?language=fr) développe 530 ch et correspond à une évolution ultérieure.

| Paramètre | Valeur de référence |
| --- | --- |
| Architecture | 6 cylindres en ligne, 4 soupapes par cylindre |
| Cylindrée | 2 993 cm³ |
| Alésage et course | 84 mm × 90 mm |
| Rapport volumétrique | 9,3 à 1 |
| Puissance maximale | 375 kW, soit 510 ch à 6 250 tr/min |
| Couple maximal | 650 Nm de 2 750 à 5 500 tr/min |
| Alimentation | Injection directe d’essence jusqu’à 350 bar |
| Suralimentation | Deux turbos simple entrée en parallèle, échangeur air-eau |
| Distribution | Double VANOS, Valvetronic |

## Observer le fonctionnement

1. **Vue complète → Voir l’échappement**. Rechercher « rotor » et isoler successivement les deux arbres. Chaque arbre relie la turbine chaude à la roue du compresseur. Les conduits des cylindres 1, 2 et 3 convergent vers le turbo avant. Les cylindres 4, 5 et 6 alimentent le turbo arrière.
2. **Vue en coupe → Distribution**. Côté boîte, le plateau s’efface provisoirement pour exposer la grande chaîne des arbres à cames et la chaîne courte de la pompe à huile. Revenir aux cylindres rétablit le plateau s’il est monté.
3. **Vue en coupe → Voir l’échappement**. Suivre une impulsion des deux soupapes de sortie jusqu’au catalyseur. Le cylindre 1 se trouve côté accessoires. Sur un cycle de 720°, l’ordre 1–5–3–6–2–4 donne une combustion tous les 120° et une impulsion tous les 240° à chaque turbine.
4. **Vue éclatée**. Isoler une pièce parmi les 152 éléments sélectionnables. Les fixations et les sous-ensembles restent groupés en 72 familles.

## Références de construction

Le [manuel de formation BMW ST1926 sur le S58](https://www.bimmerpost.com/goodiesforyou/docs/ST1926-S58-Engine.pdf) porte sur les X3 M et X4 M F97/F98. Il documente l’architecture de la famille S58. Les dimensions internes et schémas ci-dessous sont transposés à la G82. Les valeurs de puissance, de couple et de régime viennent du dossier propre au coupé. Les pages indiquées sont celles imprimées sur le manuel, soit six pages de moins que le compteur du PDF.

| Pages imprimées | Éléments utilisés |
| --- | --- |
| 13–23 | Carter d’huile, bloc à pont fermé, culasse, cache supérieur |
| 24–27 | Bielle de 151,1 mm, piston forgé, axe de 23 mm, chaîne principale de 154 maillons |
| 28–30 | Entraînement de pompe à huile de 58 maillons, distribution arrière et deux pompes haute pression |
| 31–33 | Diamètres des soupapes de 30,1 et 28,5 mm, levées maximales de 9,9 et 9,7 mm |
| 35, 37–48 | Cheminement des accessoires, pompe à huile et réserve avant |
| 61–71, 77–78, 86 | Admission, volutes, actionneurs électriques, dépollution, injection et échangeur |

## Échelle et limites

Une unité de scène vaut 32 mm. Le rayon du maneton est de 45 mm. Les six volumes balayés donnent 6 × π × 42² × 90 / 1 000 ≈ 2 992,56 cm³. Le volume résiduel au point mort haut est ramené à une hauteur cylindrique équivalente de 90 / (9,3 − 1) ≈ 10,84 mm.

Les entraxes, la hauteur d’axe du piston, les contours du cache, les dimensions des roues et des carters, le cheminement des tuyaux et les positions des accessoires sont reconstitués. Le bloc est redressé. Le revêtement des cylindres est épaissi pour rendre la coupe lisible. Le modèle s’arrête aux raccords des descentes et au plateau d’entraînement.

À 1×, les 720° durent huit secondes. L’ouverture des soupapes suit une loi simplifiée sur 180° par temps, sans croisement ni variation de calage. La maquette illustre les levées maximales. Les gaz colorés et la vitesse des turbos sont schématiques. Aucun calcul de débit, de pression, de température ou de puissance instantanée n’est effectué.

## Documents BMW

| Document | Publication d’origine |
| --- | --- |
| Fiche du coupé Competition | [BMW Group · Specifications](https://newsroom.bmwgroup.com/emea/download/5461d164-ef40-47cd-8c53-04b2dd72cb7d/20260827083926646-0.pdf) |
| Communiqué français | [BMW France · Présentation](https://newsroom.bmwgroup.com/emea/download/45f8d3e6-1cfa-4f4e-81be-a9487f35ee83/20260827083926948-267.pdf) |
| Dossier complet en anglais | [BMW Group · Media Information](https://newsroom.bmwgroup.com/emea/download/1c5e4da4-6712-43de-88f7-93e21fa20cf5/20260827083926462-964.pdf) |
| Synthèse | [BMW Group · Highlights](https://newsroom.bmwgroup.com/emea/download/14b1865b-a22b-4090-b874-078a0a8289a8/20260827083926775-593.pdf) |

Les [empreintes SHA-256](SHA256SUMS) permettent de vérifier les quatre PDF avec `shasum -a 256 -c SHA256SUMS` depuis ce dossier après avoir placé les fichiers dans `originaux/`. Le manuel de formation est référencé en ligne. Les illustrations du [dossier interactif](../../app/simulation/m4/references.json) proviennent de la maquette Three.js.
