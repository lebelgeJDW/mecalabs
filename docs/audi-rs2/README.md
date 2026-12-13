# Audi RS 2 Avant · ADU

[Ouvrir la maquette](http://127.0.0.1:3271/?moteur=audi-rs2) · [Voir la boîte manuelle 01E](../transmissions/README.md#audi)

![Moteur ADU en vue complète](../../public/images/audi-rs2/1000.jpg)

Le cinq-cylindres longitudinal de la RS 2 Avant reprend la base de la S2. Audi et Porsche ont retravaillé le turbocompresseur, l’échangeur, l’admission, l’échappement et la gestion du moteur. La version commercialisée en 1994 développe 232 kW (315 ch) à 6 500 tr/min, avec un couple maximal de 410 Nm à 3 000 tr/min.

## Trois observations

1. Retirer la plaque « 20V turbo » pour retrouver les cinq bobines au centre de la culasse. Côté admission, le plénum en aluminium distribue l’air aux cinq conduits courbes. Les injecteurs déposent l’essence en amont des soupapes. Les inscriptions reproduites sur le plénum et la plaque sont tracées dans la scène.
2. En coupe, sélectionner « Courroie crantée » puis « Chaîne entre les arbres à cames » pour changer de côté. La courroie relie le vilebrequin à l’arbre d’échappement. La chaîne synchronise les deux arbres. Chaque arbre tourne de 360° en deux tours de vilebrequin.
3. En vue complète, examiner l’échappement puis isoler le rotor. Les deux roues du turbo sont solidaires. La désactivation d’une pièce du circuit, par exemple la descente ou les catalyseurs, interrompt l’affichage du flux.

![Cinématique du cinq-cylindres](../../public/images/audi-rs2/1001.jpg)

## Cotes et conventions

| Grandeur             | Valeur                   | Utilisation                                                                           |
| -------------------- | ------------------------ | ------------------------------------------------------------------------------------- |
| Alésage et course    | 81 × 86,4 mm             | 2 226 cm³ pour les cinq cylindres, rayon de manivelle de 43,2 mm                      |
| Rapport volumétrique | 9,3 pour 1               | La chambre équivalente présente une hauteur de 86,4 / 8,3 mm au point mort haut       |
| Bielle et bloc       | 144 et 220 mm            | L’axe de piston se trouve à 32,8 mm du sommet dans la maquette                        |
| Distribution         | 20 soupapes, 2 arbres    | Les dix paires de soupapes travaillent avec des levées d’environ 8,3 et 9,5 mm        |
| Allumage             | 1 → 2 → 4 → 5 → 3        | Les phases sont espacées de 144° sur un cycle de 720°                                 |
| Courroie             | 150 dents                | Poulies de 26 dents au vilebrequin et à la pompe à eau, de 52 à l’arbre d’échappement |
| Chaîne courte        | Deux pignons de 25 dents | Rapport de 1 entre les arbres, longueur et pas adaptés à la géométrie de la scène     |

Les levées suivent des lois sinusoïdales au carré sur 180° de vilebrequin. Les relevés publiés diffèrent légèrement sur la levée d’admission (8,2 ou 8,3 mm). La maquette retient 8,3 mm. Elle ne modélise ni le croisement réel des soupapes, ni les repères de montage, ni la position du capteur de phase. Le trajet de la courroie simplifie les galets et les variations de tension.

La fonderie en fonte, le carter inférieur, les accessoires et les volumes des volutes réemploient des formes de la maquette WR. Les dimensions internes, la culasse, la double distribution, les cheminements de gaz, les collecteurs et le circuit de suralimentation sont adaptés à l’ADU. L’entraxe des cylindres est fixé à 88 mm. Les épaisseurs, proportions du K24-7200, raccords, ailettes et supports sont illustratifs. Le rotor tourne à une vitesse réduite liée au vilebrequin. L’échangeur et les deux catalyseurs sont rapprochés du bloc. L’animation des gaz montre leur trajet sans résoudre leur pression ni leur température.

![Éclaté du moteur et de ses périphériques](../../public/images/audi-rs2/1002.jpg)

## Sources

- [Dossier de presse Audi · données de novembre 1994](https://a1.myautoworld.com/wp-content/uploads/2025/07/40761-audi-avant-rs-2-avant-press-release.pdf#page=9) pour les cotes, la puissance, les cinq bobines, l’injection multipoint et les deux catalyseurs. [Brochure RS 2, page 11](https://autocatalogarchive.com/wp-content/uploads/2022/02/Audi-RS2-1994-INT-.pdf#page=11) pour la distribution et l’étagement de la boîte.
- [Audi · le premier moteur RS à cinq cylindres](https://www.audi.com/en/photos/detail/audi-avant-rs-2-b4-model-year-1994-37228) et [Motor1 · photographies du compartiment moteur](https://de.motor1.com/news/519606/audi-avant-rs2-porsche-historie/) pour le contexte et l’aspect.
- [Performance Motorsport Catalogue 2020, page 108](https://www.kfz-ersatzteile-schneider.de/app/download/11818088/EA20_LR.pdf#page=108) pour les cotes de la famille 3B, RR, AAN, ABY et ADU. [TAVEA · famille des 2.2 turbo](https://tavea.de/en/engine-encyclopedia/audi-5-zylinder-20v-turbo) pour l’ordre d’allumage et la variante du K24.
- [Lspeed · courroie 034 109 119 C](https://www.lspeed-racing.de/Zahnriemen-Audi-RS2.html) pour les 150 dents et la pompe à 26 dents. [Comparaison des arbres à cames et des pignons 20V](https://www.audiurquattro.de/rebuild/20v_umbau2007_Motor/rebuild.htm) et [S2Forum · relevés des levées](https://www.s2forum.com/forum/technical/engine-and-turbo/66070-please-help-to-identify-20v-cams) pour les paramètres illustratifs de la distribution.

## Vérification

Depuis le dossier `app/`, lancer `node --test tests/audi-rs2.test.mjs`, puis `node --test --test-name-pattern=audi-rs2 tests/collections.test.mjs`. Les contrôles portent sur le mouvement des soupapes et des deux entraînements, les chambres, les cinq injecteurs, le circuit des gaz, les 124 éléments, les médias et les six rapports.
