# Dell’Orto SHA 15/15 C · Peugeot 103 SPX

Ouvrir `/?carburateur=sha-15-15`. La maquette du 02045 s’ouvre en éclaté. La [planche A3 à imprimer](../../public/images/sha/eclate-02045.pdf) reprend les 38 éléments de la scène et leur nomenclature. Le dossier illustré donne accès aux fiches des pièces.

## Version étudiée

La [fiche du distributeur Dell’Orto France](https://www.dellorto.fr/sha/264-carburateur-sha-15-15c-3760287730201.html) associe au 02045 les groupes A, B, F, K, L, N, R et V de la planche SHA4. Les trois photos montrent la disposition des deux guides, la vis de ralenti opposée à la pipette, la bague blanche, la cuve noire et l’étrier du capot. Le [kit pour SPX et RCX](https://www.rrd-preparation.com/fr/kit-carburation-peugeot-103/37031-kit-carburation-15mm-eco-sha-peugeot-103-spx-rcx-mvx-clip-vogue-mvl-depuis-1995-polini-dellorto.html) documente l’adaptation sur Peugeot avec pipe et commandes adaptées. La [fiche Solex-Motobécane](https://www.solex-motobecane.com/3-pieces-pour-mobylettes-motobecane-mbk/carburateurs-dellorto/carburateur-origine-dellorto-sha-1515c-pour-mobylette-motobecane-motoconfort-mbk-51-peugeot-103-starter-a-cable-2045-268-958.htm) confirme le réducteur et le gicleur.

Cette représentation correspond à une adaptation sur un moteur deux-temps. Elle ne prétend pas identifier la monte usine d’une année de SPX. La pipe, les clapets, les câbles, les gaines et la durite ne sont pas inclus.

## Documents Dell’Orto

| Document | Source | Utilisation |
| --- | --- | --- |
| Catalogue des pièces | [Dell’Orto, édition de novembre 2014](https://www.dellorto.it/wp-content/uploads/DELLORTO_CATALOGO-16.pdf#page=52) | Page imprimée 48, page 52 du PDF. Éclaté des SHA à câble, repères, variantes et kits. |
| Gamme SHA4 | [Table des réglages](https://www.dellorto.it/wp-content/uploads/GAMMA_SHA4.pdf) | Ligne 2045. Volet 10148.50, boisseau 6108.12, gicleur 1486.68 et capot 6183.85. |
| Manuel | [Tableau des carburateurs](https://www.dellorto.it/wp-content/uploads/DELLORTO_MANUALE-7.pdf#page=2) | Page 2. Bague 21 → 19 mm, prise d’air de 59 mm et starter à câble. Le 2043 utilise un levier. |

Les [empreintes SHA-256](SHA256SUMS) permettent de contrôler ces trois fichiers. Les PDF du constructeur restent hors du dépôt. Les liens web et la planche MécaLab sont disponibles dans l’application.

## Lire les repères

- Les numéros proviennent de la planche du catalogue Dell’Orto. Les suffixes minuscules séparent les pièces d’un kit ou les exemplaires. Par exemple, 44a et 44b sont deux vis 11837. Une recherche de « 44 » les retrouve toutes les deux.
- Les lettres A, B et C **sur la planche MécaLab** désignent le corps, le capot et l’agrafe. Elles sont propres à cette légende. La référence 02045 identifie le carburateur complet. Les références 53030, 53045, 53049 et 9604 identifient les kits ou ensembles correspondants.
- La pochette 49 (52579) fournit les joints des repères 17, 22, 39 et 41. Elle n’est pas comptée comme un élément supplémentaire. La bague 24 remplace les autres solutions de montage. La cuve est la variante 47 du groupe K.
- Le [jeu de filtre SHA](https://www.jmpbparts.com/filterset-dellorto-15-16mm.html) précise le trio 6117, 6183 et 6235. La grille de 56 × 11 mm s’insère sous le capot de 59 mm. Le [catalogue Eurocarb](https://www.dellorto.co.uk/product-category/dellorto-motorcycle-carburettors-parts/carburettor-parts/sha-14-15-16-parts/) complète les références d’accessoires. Le [relevé Myrons Mopeds](https://www.myronsmopeds.com/2014/12/dellorto-parts/) indique les dimensions d’axe et de pointeau pour la famille SHA. Les variantes étrangères de réglage ne sont pas transposées au 02045.
- Les [20 fiches de détail](../../app/simulation/sha/references.ts) sont accessibles depuis le dossier. Les dimensions retenues incluent l’axe de 16,5 mm, le tamis de 25 mm, le gicleur de 8 mm, la longueur de 14 mm de la bague et les vis de cuve de 20,5 mm. Le flotteur de la fiche française pèse 3,5 g.

## Construction et limites

L’axe X pointe vers le filtre à air, Y vers le couvercle, Z vers l’arrivée d’essence. Le [générateur](../../tools/sha.py) construit les pièces rigides par opérations sur des solides en millimètres et crée les faces de coupe. Le [modèle Three.js](../../app/simulation/sha/model.js) ajoute les ressorts, les filets, les treillis, l’agrafe et les mouvements. La coupe dégage notamment la pipette, le pointeau et l’axe qui masqueraient le puits central.

Les profils de fonderie, perçages internes, entraxes, jeux, rayons des coudes, pas non publiés, angles, ressorts et débattements sont reconstitués. Le choix du guidage à 90° suit les photos. La maquette ne simule ni les débits ni la hauteur de carburant. Les pointillés indiquent des liaisons et les distances en éclaté sont choisies pour la lecture. Le curseur n’indique pas une procédure de démontage.

Les contrôles du générateur portent sur les intersections entre les volumes rigides en position assemblée, à trois ouvertures du boisseau et trois angles du volet. Ils excluent les détails ajoutés en JavaScript. Les tests Node examinent les cotes, la présence de chaque pièce et l’absence de recouvrement des 38 rectangles projetés dans l’angle initial d’éclatement maximal. La rotation libre peut naturellement superposer des pièces.

## Régénération facultative

Le site statique inclut déjà le GLB, les miniatures et la planche A3. Python n’intervient pas dans la construction Nuxt. Pour modifier la géométrie, depuis le dossier de l’application, avec Python 3.12, Manifold3D 4.0.0 et NumPy 2.5.5 dans un environnement isolé, puis Playwright et Chromium disponibles, exécuter les commandes suivantes.

```sh
python tools/sha.py
node tools/sha-images.mjs
npm run check
npm run test:e2e
```

Après un changement des décalages de pièces, contrôler la position des étiquettes dans la planche générée par [sha-sheet.mjs](../../tools/sha-sheet.mjs).
