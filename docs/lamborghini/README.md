# Lamborghini Revuelto · V12 L545

**MécaLab · Dossier de reconstitution du 12 décembre 2026**

![Moteur L545 vu côté admission](../../public/images/lamborghini/1005.jpg)

Dans le menu **Moteurs**, choisir **Lamborghini Revuelto**. Le lien direct utilise `/?moteur=lamborghini`. Les 234 éléments démontables se répartissent en 58 fiches, dont 16 familles de pièces répétées sur chacun des douze cylindres.

[Film du V12](../../public/media/lamborghini-moteur.mp4) · [Prise en main](../../public/media/lamborghini-demo.mp4) · [Dossier illustré de l’application](../../app/simulation/lamborghini/references.json)

Activer **Transmission** pour explorer l’embrayage et la boîte en coupe. Voir le [dossier des transmissions](../transmissions/README.md).

## Quatre observations dans la maquette

1. **Admission.** Retirer les plénums et la plaque V12 pour voir les conduits individuels. Les deux paires de papillons sont regroupées dans une fiche. Les injecteurs débouchent en amont des soupapes.
2. **Distribution.** Ouvrir la vue en coupe puis **Distribution**. Le regard suit l’axe du vilebrequin. Les deux pignons intérieurs entraînent les arbres d’admission et les deux pignons extérieurs ceux d’échappement.
3. **Allumage.** Choisir **Cylindres**, sélectionner le piston 1, puis le 7. La caméra montre le banc sélectionné. Les deux bielles partagent un maneton et les deux pistons atteignent leur point mort haut à 60° d’intervalle.
4. **Échappement.** Activer **Voir l’échappement** en coupe. Les conduits translucides laissent voir les impulsions qui rejoignent les précatalyseurs. Le retrait d’un collecteur interrompt la visualisation des gaz sur ce côté.

## Caractéristiques et provenance

Les chiffres du V12 sont ceux de la [brochure Lamborghini 2024, p. 31](https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/facelift_2019/model_detail/revuelto/2024/brochure/REVUELTO_DIGITAL_BROCHURE_EN_2024.pdf#page=31), de la [fiche 2026, p. 33](https://www.lamborghini.com/original/DAM/lamborghini/0_facelift_2025/model_details/revuelto/2026/brochure/03_05/Lamborghini_REVUELTO_DIGITAL_BROCHURE_EN_2026_WCAG.pdf#page=33) et de la [présentation du projet LB744](https://www.lamborghini.com/cn-en/%E6%96%B0%E9%97%BB/lamborghini-lb744-new-benchmark-for-hybrid-super-sports-cars). L545 désigne le moteur thermique. Le projet de véhicule portait le nom LB744.

| Caractéristique | Valeur |
| --- | --- |
| Architecture | V12 atmosphérique à 60°, central arrière longitudinal, orientation inversée par rapport à l’Aventador |
| Alésage × course | 95 × 76,4 mm |
| Cylindrée nominale | 6 498,5 cm³ |
| Rapport volumétrique | 12,6 à 1 |
| Masse annoncée du moteur | 218 kg |
| Puissance du V12 | 825 ch à 9 250 tr/min |
| Couple du V12 | 725 Nm à 6 750 tr/min |
| Régime maximal annoncé | 9 500 tr/min |
| Alimentation | Injection indirecte Bosch PFI et quatre papillons visibles sur les photographies |
| Culasses | Deux bancs de six cylindres, quatre arbres à cames en tête et 48 soupapes |
| Lubrification et refroidissement | Carter sec et refroidissement liquide. Circuit dédié aux composants haute tension |
| Dépollution | Quatre précatalyseurs proches du moteur et quatre sondes lambda sur la fiche 2024 |
| Groupe hybride complet | 1 015 ch avec trois machines électriques et une boîte transversale à double embrayage à huit rapports |

Le périmètre s’arrête aux entrées des boîtiers papillon et aux tubes en aval des précatalyseurs. Les moteurs électriques, la batterie, le réservoir d’huile déporté, les filtres à air, les radiateurs et le silencieux arrière restent hors champ. Les deux tubes courts visibles sur la scène sont les raccords du moteur vers la ligne du véhicule.

## Ordre d’allumage et cinématique

La [diapositive 65 de Luca Pacini, Lamborghini, juin 2024](https://media.audi.com/is/content/audi/microsites/audi-com/assets/downloads/events-and-presentations/investor-presentations/2024/Bank_of_America_investor_field_trip_27-06-2024.pdf#page=65) reproduit la plaque du moteur. Deux vues du compartiment moteur permettent de la comparer à la [plaque de série](https://www.dubicars.com/images/028a81/w_1300x760/seredin-motors/ad8a7154-3671-4227-8dc5-f125ea820f85.jpeg). La séquence suit cette inscription.

| Degrés après l’allumage du n° 1 | 0 | 60 | 120 | 180 | 240 | 300 | 360 | 420 | 480 | 540 | 600 | 660 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cylindre | 1 | 7 | 4 | 10 | 2 | 8 | 6 | 12 | 3 | 9 | 5 | 11 |
| Banc | A | B | A | B | A | B | A | B | A | B | A | B |

Dans le lecteur de MécaLab, **0° correspond au début de l’admission** du cylindre sélectionné. La détente commence à 360°. La référence du tableau est donc décalée de 360° par rapport à celle du lecteur.

![Les deux bancs vus du côté de la distribution](../../public/images/lamborghini/1003.jpg)

- Le cycle dure 720°. Les intervalles entre combustions sont de 60° pour le moteur et de 120° pour chaque banc.
- Les paires 1–7, 2–8, 3–9, 4–10, 5–11 et 6–12 occupent les six manetons. La position de chaque pied de bielle est calculée dans le repère du banc incliné de +30° ou −30°.
- Le rayon de manivelle est de **38,2 mm**. Pour un angle local θ, la hauteur de l’axe de piston vaut `r cos(θ) + √(L² − r² sin²(θ))`, où L désigne l’entraxe de la bielle.
- La cylindrée calculée vaut `12 × π × (95 / 2)² × 76,4 / 1 000`, soit **6 498,48 cm³**. Le volume résiduel théorique par cylindre vaut **46,68 cm³**. Un plafond plat équivalent de 6,59 mm conserve le rapport volumétrique dans l’animation des gaz.
- La vitesse moyenne des pistons vaut `2 × 0,0764 × régime / 60`, soit 23,56 m/s à 9 250 tr/min et 24,19 m/s à 9 500 tr/min. Dans la scène, le cycle à vitesse 1× dure huit secondes pour permettre l’observation des mouvements.

## Hypothèses et limites

Une unité de dessin représente 40 mm. Les [paramètres de géométrie](../../app/simulation/lamborghini/dimensions.js) et le [catalogue](../../app/simulation/lamborghini/catalog.js) permettent d’identifier les hypothèses suivantes.

| Paramètre | Choix pour la maquette |
| --- | --- |
| Entraxe des cylindres, longueur de bielle et hauteur d’axe | 107, 148 et 30 mm, estimés faute de plans cotés |
| Décalage entre bancs | 24 mm entre les axes des bielles adjacentes, soit ±12 mm autour du centre du maneton |
| Repérage physique | Numérotation croissante depuis la distribution et noms A et B propres à la maquette. La plaque confirme la séquence de combustion |
| Distribution | Deux boucles simplifiées avec pignons de 16 et 32 dents pour reproduire le rapport 2 à 1. Les positions des guides, le calage variable, les rampes et le croisement réels demanderaient les données de définition |
| Collecteurs | Deux voies de trois cylindres par banc représentées jusqu’aux précatalyseurs, avec une sortie commune par banc. Les trajectoires, longueurs et profils sont estimés |
| Apparence et montage | Dessin des fonderies, accessoires, fixations, marquages et circuits à partir des vues disponibles. Plusieurs pièces réelles sont regroupées dans une même fiche |

Les couleurs des gaz et les panaches permettent de suivre les phases. L’animation ne calcule pas la pression, la combustion, la température, le couple ou les pannes liées au démontage. Les [tests du modèle](../../tests/model.test.mjs) contrôlent les positions des axes, la rotation des quatre arbres à cames, la continuité des passages de gaz et la réversibilité des chaînes.

## Documents originaux et index

- Brochure Revuelto 2024 · caractéristiques du moteur et du système hybride, p. 31. [Publication Lamborghini](https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/facelift_2019/model_detail/revuelto/2024/brochure/REVUELTO_DIGITAL_BROCHURE_EN_2024.pdf#page=31).
- Présentation Audi et Lamborghini du 27 juin 2024 · plaque d’allumage, p. 65. [Publication Audi](https://media.audi.com/is/content/audi/microsites/audi-com/assets/downloads/events-and-presentations/investor-presentations/2024/Bank_of_America_investor_field_trip_27-06-2024.pdf#page=65).

Les [empreintes SHA-256](SHA256SUMS) identifient les copies locales. La brochure 2026 est référencée en ligne. Les numéros des planches de pièces viennent de l’[index Eurospares de la Revuelto Coupé](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams). Certaines planches individuelles n’ont pas pu être ouvertes directement. Leur référencement sert à retrouver les groupes de pièces dans l’index. Aucune cote estimée n’est attribuée à ces planches.

### Le V12 de 6,5 litres

- [Présentation technique du projet LB744](https://www.lamborghini.com/cn-en/%E6%96%B0%E9%97%BB/lamborghini-lb744-new-benchmark-for-hybrid-super-sports-cars)
- [Fiche technique de la Revuelto · p. 33](https://www.lamborghini.com/original/DAM/lamborghini/0_facelift_2025/model_details/revuelto/2026/brochure/03_05/Lamborghini_REVUELTO_DIGITAL_BROCHURE_EN_2026_WCAG.pdf#page=33)
- [Angle de 60° · PistonHeads](https://www.pistonheads.com/news/Lamborghini/Revuelto/49360)

### Au centre du V

- [Vue du dessus · Top Gear España](https://www.topgear.es/deportivos/sera-motor-v12-hibrido-enchufable-nuevo-lamborghini-revuelto-1211070)
- [Plénums · 133.02.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/133-02-00/intake-manifold)
- [Conduits · 133.03.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/133-03-00/intake-manifold)
- [Rampes · 133.04.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/133-04-00/fuel-rail)

### Douze pistons pour six manetons

- [Cotes du V12 · brochure 2024, p. 31](https://www.lamborghini.com/sites/it-en/files/DAM/lamborghini/facelift_2019/model_detail/revuelto/2024/brochure/REVUELTO_DIGITAL_BROCHURE_EN_2024.pdf#page=31)
- [Vilebrequin et paliers · 105.01.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/105-01-00/crankshaft-with-bearings)
- [Bloc · 103.01.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/103-01-00/crankcase-housing)

### Quatre arbres à cames

- [Arbres des deux culasses · 109.03.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/109-03-00/camshaft)
- [Entraînement inférieur · 109.01.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/109-01-00/timing-chain-low-parts)
- [Chaînes et guides · 109.02.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/109-02-00/timing-chain-w-tension-rail)
- [Évolution des poussoirs hydrauliques · p. 16](https://www.lamborghini.com/original/DAM/lamborghini/0_facelift_2025/model_details/revuelto/2026/brochure/03_05/Lamborghini_REVUELTO_DIGITAL_BROCHURE_EN_2026_WCAG.pdf#page=16)

### Deux circuits d’échappement

- [Tubes avec catalyseurs · 253.02.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/253-02-00/exhaust-pipe-with-catalyst)
- [Silencieux arrière hors de la scène · 253.01.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/253-01-00/rear-silencer-with-twin-tail-pipe)

### Une combustion tous les 60°

- [Plaque de la Revuelto · Luca Pacini, p. 65](https://media.audi.com/is/content/audi/microsites/audi-com/assets/downloads/events-and-presentations/investor-presentations/2024/Bank_of_America_investor_field_trip_27-06-2024.pdf#page=65)
- [Plaque V12 en place · DubiCars](https://www.dubicars.com/images/028a81/w_1300x760/seredin-motors/ad8a7154-3671-4227-8dc5-f125ea820f85.jpeg)
- [Deuxième vue de la plaque · DubiCars](https://www.dubicars.com/images/73f59c/w_1300x760/f1rst-motors-llc/e4924668-bcfb-4bb0-b26d-5d5ac53845ee.jpeg)

### Le graissage par carter sec

- [Carter d’huile · 103.02.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/103-02-00/oil-sump)
- [Pompe à huile · 115.04.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/115-04-00/oil-pump)
- [Pompe à eau · 121.04.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/121-04-00/coolant-pump-water-system)

### Du vilebrequin à la transmission

- [Architecture hybride et performances](https://www.lamborghini.com/models/revuelto)
- [Implantation dans le véhicule · p. 1](https://www.lamborghini.com/original/DAM/lamborghini/legal/emergency/2025/02_18/REVUELTO%20RESCUE%20DATA%20SHEET_V10_HQ.pdf#page=1)

### Démontage du L545

- [Culasse droite · 103.03.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/103-03-00/cylinder-head-right-side)
- [Culasse gauche · 103.04.00](https://eurospares.co.uk/lamborghini/revuelto/revuelto-coupe-2026/part-diagrams/103-04-00/cylinder-head-left-side)
