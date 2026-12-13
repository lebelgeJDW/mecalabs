# Renault Mégane III R.S. 250 · F4R 874

**Dossier de reconstitution de MécaLab · 12 décembre 2026**

La scène reproduit le **2,0 L turbo essence 16 soupapes de la R.S. 250 de lancement**. La [brochure belge de 2009, p. 26](https://autocatalogarchive.com/wp-content/uploads/2019/04/Renault-Megane-Coupe-RS-2009-BE.pdf#page=26) associe le type véhicule DZ1N06 au moteur F4R 874. La désignation F4Rt désigne ici la famille turbo. La 250 sert de référence pour conserver une configuration cohérente. Les 265 et 275 sont documentées pour comparaison.

![Moteur complet de la Mégane III R.S. 250 dans MécaLab](../../public/images/renault/1005.jpg)

Dans MécaLab, ouvrir **Moteurs → Renault Mégane III R.S. 250**, ou ajouter `/?moteur=renault` à l’adresse du site. Retirer le cache pour voir les bobines. En coupe, choisir **Distribution** pour observer les deux arbres à cames et leur entraînement. Activer **Échappement** pour suivre les deux voies du collecteur. Le bouton en forme de livre ouvre le dossier illustré et ses 37 références.

[Film du moteur](../../public/media/renault-moteur.mp4) · [Démonstration de la maquette](../../public/media/renault-demo.mp4) · [Sources PDF](#sources-pdf) · [Fichiers de simulation](../../app/simulation/renault/)

Activer **Transmission** pour explorer l’embrayage et la boîte en coupe. Voir le [dossier des transmissions](../transmissions/README.md).

## Identifier la version

| Modèle | Puissance à 5 500 tr/min | Couple maximal | Particularités et sources |
| --- | --- | --- | --- |
| [R.S. 250 de 2009](https://media.renault.ch/fr/article/19012) | 184 kW, 250 ch | 340 Nm à 3 000 tr/min | 80 % du couple dès 1 900 tr/min, soit 272 Nm. Coupure indiquée à 6 500 tr/min. [Essai et présentation technique](https://www.nextcar.com.au/n.renault.megane.101108.rs250.html) et [fiche belge](https://autocatalogarchive.com/wp-content/uploads/2019/04/Renault-Megane-Coupe-RS-2009-BE.pdf#page=26). |
| [Trophy 265 de 2011](https://media.alpinecars.com/megane-rs-trophy-benchmark-performance-and-versatility/?lang=eng) et [Collection 2012](https://www.planeterenault.com/UserFiles/files/doc/caracMegRS2012.pdf) | 195 kW, 265 ch | 360 Nm de 3 000 à 5 000 tr/min | Renault annonce une pression maximale de 2,5 bar, en hausse de 0,2 bar, et une admission adaptée. Le communiqué ne précise pas le référentiel de pression. |
| [Trophy 275 de 2014](https://media.alpinecars.com/new-megane-rs-275-trophy-powerful-and-exclusive/?lang=eng) | 202 kW, 275 ch | 360 Nm de 3 000 à 5 000 tr/min | La Trophy reçoit une ligne en titane Akrapovič. Voir également le [comparatif australien, p. 10](https://imotorrenault.s3.amazonaws.com/brochure-pdf/_megane-rs265.pdf#page=10). |

**Deux divergences entre documents Renault influent sur la lecture de ces chiffres.**

- La fiche belge de la 250 donne un rapport volumétrique de **8,5 à 1**. La [brochure australienne de la 250, p. 6](https://xr793.org/wp-content/uploads/2023/04/2010-Renault-Megane-RS-250-AUS.pdf#page=6) et la [fiche française de la 265, p. 1](https://www.planeterenault.com/UserFiles/files/doc/caracMegRS2012.pdf#page=1) donnent **8,6 à 1**. La scène suit la fiche belge. La documentation réunie ne permet pas d’attribuer l’écart à une modification physique.
- Pour la 275, la [rétrospective de 2017](https://media.alpinecars.com/la-saga-megane-rs-retour-sur-deux-generations-de-la-compacte-sportive-de-reference/?lang=fra) cite 349 Nm. Le tableau privilégie les **360 Nm** spécifiés avec leur plage de régime dans le [communiqué de 2014](https://media.alpinecars.com/new-megane-rs-275-trophy-powerful-and-exclusive/?lang=eng).

## Architecture et implantation

Le bloc en fonte et la culasse en aluminium sont installés transversalement à l’avant, avec une inclinaison de **8° vers l’arrière**. Le collecteur d’admission est en façade et le turbo côté tablier. Les [photographies côté admission](https://i.ebayimg.com/images/g/cqMAAeSwBjtpLvZy/s-l1200.jpg) et [côté échappement](https://i.ebayimg.com/images/g/FvQAAeSwDphpLvZy/s-l1200.jpg) servent à situer les organes. Les formes de fonderie et les fixations sont redessinées à partir de ces vues.

| Ensemble | Éléments documentés et traitement dans la scène |
| --- | --- |
| Bas moteur | Quatre cylindres en ligne, vilebrequin à manetons opposés, pistons et bielles renforcés, volant bimasse. Les parois sont isolables pour observer le mouvement. |
| Culasse | Deux arbres à cames, deux soupapes d’admission et deux d’échappement par cylindre, déphaseur côté admission. La [fiche 2012](https://www.planeterenault.com/UserFiles/files/doc/caracMegRS2012.pdf) précise les linguets, le rattrapage hydraulique, l’absence de levée variable et d’arbres d’équilibrage. |
| Injection et allumage | Essence sans plomb, injection multipoint séquentielle dans les conduits, quatre bobines individuelles et bougies centrales. Le calculateur Continental EMS 3110 est documenté sur la 265 de 2012. La scène ne simule aucune cartographie. |
| Refroidissement et huile | Échangeur air-air frontal, échangeur eau-huile au filtre et alimentation du turbo. Les évolutions de la 250 incluent des soupapes refroidies au sodium et des éléments renforcés selon la [présentation australienne](https://www.nextcar.com.au/n.renault.megane.101108.rs250.html). Les circuits intérieurs restent schématiques. |
| Sortie moteur | Un catalyseur primaire. La [fiche belge](https://autocatalogarchive.com/wp-content/uploads/2019/04/Renault-Megane-Coupe-RS-2009-BE.pdf#page=26) indique une boîte manuelle six rapports PK4*019 avec châssis Sport et PK4*018 avec châssis Cup et différentiel à glissement limité. La maquette reprend la PK4 019 du châssis Sport. |

## Cotes utilisées

Une unité de la scène vaut **35 mm**. Les données constructeur fixent la cylindrée et l’implantation. Les catalogues de pièces complètent les dimensions accessibles. Les valeurs déduites ou estimées sont signalées dans le tableau.

| Élément | Valeur retenue | Provenance et degré de certitude |
| --- | --- | --- |
| Alésage et course | 82,7 × 93 mm | [Renault 250](https://autocatalogarchive.com/wp-content/uploads/2019/04/Renault-Megane-Coupe-RS-2009-BE.pdf#page=26) et [Renault 265](https://www.planeterenault.com/UserFiles/files/doc/caracMegRS2012.pdf). |
| Rayon de manivelle | 46,5 mm | Demi-course calculée. |
| Entraxe de bielle et diamètre d’axe | 144 mm et 21 mm | [Bielles vendues comme pièces Renault par D-TechRacing](https://www.d-techracing.com/kit-4-bielles-origine-renault-pour-megane-3rs-c2x40051229). |
| Hauteur d’axe du piston | 30,2 mm | Estimation à partir du [piston adaptable Wössner pour 265 ch](https://lorrtec-racing-parts.com/produit/kit-piston-wossner-renault-megane-3-rs-265cv/). La cote d’un piston d’origine de 250 reste à confirmer. |
| Entraxe des cylindres | 90 mm | Hypothèse géométrique de la scène. |
| Soupapes d’admission | 32,3 / 5,48 / 110 mm | Diamètre de tête, diamètre de tige, longueur. [D-TechRacing](https://www.d-techracing.com/8-soupapes-admission-origine-renault-pour-megane-3rs-c2x40524615). |
| Soupapes d’échappement | 29 / 5,97 / 108,8 mm | Même ordre. [D-TechRacing](https://www.d-techracing.com/8-soupapes-echappement-origine-renault-pour-megane-3rs-c2x40030142). |
| Courroie de distribution | 126 dents, pas de 9,525 mm, largeur de 27 mm | [Kit Renault 130C13130R](https://www.renault.mu/CountriesData/Mauritius/images/PDF/2025/MEGANE-III-RS.pdf#page=2), [équivalences](https://www.piecesauto.fr/oenumber/130c13130r.html) et [dimensions](https://www.piecesauto24.be/renault-pieces/megane-iii-coupe-dz0-1/3/10504/courroie-de-distribution). |
| Poulies de distribution | 38 dents en haut et 19 au vilebrequin | [Déphaseur référencé à 38 dents](https://www.auto-doc.fr/pieces-detachees/poulie-darbre-a-came-15053/renault/megane/megane-iii-coupe-dz0-1/57297-2-0-r-s). Le rapport de vitesse de 2 à 1 impose 19 dents en bas. |
| Entraînement de pompe à eau | 24 dents dans le modèle | Estimation. Les positions des galets sont ajustées pour retrouver la longueur de courroie. |

![Distribution, courroie et déphaseur](../../public/images/renault/1003.jpg)

## Vérifications numériques et mouvement

| Grandeur | Calcul et résultat |
| --- | --- |
| Cylindrée totale | 4 × π × (82,7 / 2)² × 93 / 1 000 ≈ **1 998,22 cm³**. |
| Cylindrée unitaire | 499,56 cm³ par cylindre. |
| Volume au point mort haut | 499,56 / (8,5 − 1) ≈ **66,61 cm³**. Avec 8,6, on obtiendrait 65,73 cm³. |
| Hauteur équivalente | 93 / (8,5 − 1) = **12,4 mm**. Un plafond plat conserve ce rapport de volumes dans l’animation. Cette hauteur ne mesure pas le jeu réel entre piston et culasse. |
| Vitesse moyenne du piston | Deux courses par tour, soit 2 × 0,093 × régime / 60. On obtient 17,05 m/s à 5 500 tr/min et 20,15 m/s à 6 500 tr/min. |
| Longueur primitive de courroie | 126 × 9,525 = **1 200,15 mm**. Le chemin polygonal mesuré dans le modèle fait 1 200,04 mm. |

Pour un angle de vilebrequin θ, la hauteur du centre de l’axe au-dessus du vilebrequin vaut `r cos(θ) + √(L² − r² sin²(θ))`, avec r = 46,5 mm et L = 144 mm. La vitesse du piston varie avec l’obliquité de la bielle. Les pistons 1 et 4 montent ensemble, comme les 2 et 3. Au sein de chaque paire, les combustions sont décalées d’un tour.

La scène place le **n° 1 côté volant** et suit l’ordre **1 → 3 → 4 → 2**. La [numérotation](https://aubito.ru/fr/duster/reglage-du-point-mort-haut-du-premier-cylindre-du-renault-duster) et l’[ordre d’allumage](https://fr.e-guide.renault.com/sites/default/files/olds_pdfs/647_2_D66_Avantime/Avantime_-_647-2_FRA.pdf#page=168) s’appuient sur des références Renault d’autres applications. Leur portée est indirecte. La graduation démarre au début de l’admission du cylindre sélectionné.

| Angle du cylindre 1 | Cylindre 1 | Cylindre 2 | Cylindre 3 | Cylindre 4 |
| --- | --- | --- | --- | --- |
| 0 à 180° | Admission | Compression | Échappement | Détente |
| 180 à 360° | Compression | Détente | Admission | Échappement |
| 360 à 540° | Détente | Échappement | Compression | Admission |
| 540 à 720° | Échappement | Admission | Détente | Compression |

Le cycle dure huit secondes à vitesse 1×. Les cames font un tour pour deux tours de vilebrequin. La levée affichée suit une sinusoïde au carré sur 180°, avec un maximum illustratif de 8,225 mm. La simulation maintient le déphaseur à angle fixe et simplifie le croisement, le mouvement des linguets et l’avance à l’allumage.

## Suivre l’air et les gaz

![Collecteur à deux voies, turbine et circuit d’air](../../public/images/renault/1004.jpg)

1. **Admission.** L’air filtré rejoint le centre du compresseur, puis la volute l’envoie vers l’échangeur frontal. La durite de retour rejoint le papillon et le plénum. Le [reportage photographique de Forge, p. 7 à 10](https://www.mtk-tuning.com/media/documentspdf/montage_echangeur_megane_3_rs_.pdf#page=7) permet d’identifier les raccords du circuit d’origine.
2. **Échappement.** Dans le collecteur, les cylindres 1 et 4 alimentent une entrée de la turbine, les 2 et 3 l’autre. Ce regroupement est déduit de l’ordre d’allumage et du [principe twin-scroll](https://www.borgwarner.com/aftermarket/news/2021/04/12/tech-tip-twin-scroll-turbo-housing). Il espace les impulsions de 360° dans chaque voie. À la sortie de la turbine, un seul conduit rejoint le catalyseur primaire.
3. **Régulation.** La wastegate dévie des gaz d’échappement autour de la turbine. À la fermeture du papillon, la soupape de recirculation renvoie l’air comprimé à l’entrée du compresseur. Les [photos de la pièce déposée, p. 5](https://www.mtk-tuning.com/media/documentspdf/Forge/Renault/Notice_montage_dump_megane_3_rs_FMDVRMA.pdf#page=5) montrent les trois vis. Les deux pièces se démontent séparément dans MécaLab.
4. **Rotor.** Les deux roues partagent un arbre. La [référence commerciale MHI TD04L](https://racing-shop.fr/accueil/39-renault-td04l-oem-megane-3-rs.html) donne une piste d’identification. Le nombre d’aubes, les profils et les diamètres internes restent illustratifs. Le rotor tourne à cinq fois la vitesse du vilebrequin pour rendre le mouvement lisible. Ce facteur graphique ne décrit aucune liaison mécanique.

### Limites de la reconstitution

Les 119 éléments démontables comprennent des sous-ensembles et des pièces répétées par cylindre. Le cache, le bloc, les collecteurs, le faisceau, la tuyauterie, les carters et les accessoires reprennent les proportions visibles sur les photographies. Les conduits ouverts indiquent les raccords vers la boîte à air, l’échangeur frontal et la ligne sous caisse. Ces trois organes restent hors du cadre.

Les couleurs et le flux animé servent à suivre le cycle. Aucun calcul de pression de suralimentation, de débit, de température, de puissance ou de couple ne pilote la maquette. Les données qui permettraient d’aller plus loin sont les plans cotés des fonderies, le diagramme de distribution du F4R 874, les levées mesurées, la géométrie interne du turbo et les cartes de fonctionnement. Les sources réunies ne suffisent pas à établir ces valeurs.

Les [tests mécaniques](../../tests/model.test.mjs) contrôlent notamment la course, l’ordre du cycle, l’inclinaison, le rapport de volumes, les diamètres de tête de soupape, le parcours de courroie et la continuité des voies d’échappement. Les [tests du navigateur](../../tests/browser.mjs) couvrent le démontage, les changements de moteur, les ressources et l’affichage à plusieurs largeurs.

## Sources PDF

Les liens web ci-dessous permettent de remonter aux publications. La brochure belge de lancement et le document de référence 2009 sont accessibles par lien uniquement, avec une disponibilité qui dépend du site d’archives.

| Document | Repères utiles | Publication |
| --- | --- | --- |
| Renault Australie · R.S. 250 | p. 6, moteur, carburant et transmission | [Brochure](https://xr793.org/wp-content/uploads/2023/04/2010-Renault-Megane-RS-250-AUS.pdf#page=6) |
| Renault France · Collection 2012 | p. 1, F4R 874, matériaux, distribution, injection, variantes de boîte | [Fiche](https://www.planeterenault.com/UserFiles/files/doc/caracMegRS2012.pdf#page=1) |
| Renault Australie · R.S. 265 et 275 | p. 10, comparaison des deux puissances | [Brochure](https://imotorrenault.s3.amazonaws.com/brochure-pdf/_megane-rs265.pdf#page=10) |
| Renault Sport · La saga Mégane R.S. | Chronologie des générations et séries Trophy | [Dossier de presse](https://forum.lesptitesrenault.fr/Files/News/201705/MeganeRS/Renault_91558_global_fr.pdf) |
| Renault Maurice · Pièces Mégane III R.S. | p. 2, référence constructeur de distribution | [Catalogue](https://www.renault.mu/CountriesData/Mauritius/images/PDF/2025/MEGANE-III-RS.pdf#page=2) |
| Forge · Échangeur | p. 7 à 10, durites et échangeur en place | [Notice](https://www.mtk-tuning.com/media/documentspdf/montage_echangeur_megane_3_rs_.pdf#page=7) |
| Forge · Soupape de recirculation | p. 5, pièce d’origine et points de fixation | [Notice](https://www.mtk-tuning.com/media/documentspdf/Forge/Renault/Notice_montage_dump_megane_3_rs_FMDVRMA.pdf#page=5) |

Les deux notices Forge montrent aussi des composants de remplacement. Seules les vues du montage d’origine ont servi à dessiner les éléments de série. Les [empreintes SHA-256](SHA256SUMS) permettent de vérifier chaque copie avec `shasum -a 256 -c SHA256SUMS` depuis ce dossier après avoir placé les fichiers dans `originaux/`.

## Index des 37 références

Les documents constructeur servent à identifier la version et ses caractéristiques. Les annonces, catalogues et photos apportent des indications géométriques. Les publications généralistes de BorgWarner expliquent le principe du turbo. Les liens vers des photos d’annonces peuvent expirer.

### La version de lancement

- [Présentation de la R.S. 250 · mars 2009](https://media.alpinecars.com/nouvelle-megane-renault-sport-250-ch-de-pur-plaisir/?lang=fra)
- [Lancement commercial · octobre 2009](https://media.renault.ch/fr/article/19012)
- [Brochure belge · moteur, p. 26](https://autocatalogarchive.com/wp-content/uploads/2019/04/Renault-Megane-Coupe-RS-2009-BE.pdf#page=26)
- [R.S. 250 australienne · fiche, p. 6](https://xr793.org/wp-content/uploads/2023/04/2010-Renault-Megane-RS-250-AUS.pdf#page=6)
- [Cache en place · Esprit Moteur](https://www.espritmoteur.fr/wp-content/uploads/IMG_20200819_141313-1-1024x472.jpg)

### Injection et allumage

- [Culasse et bobines · Renomotive](https://i.ebayimg.com/images/g/FCoAAeSw1blpLvZy/s-l1200.jpg)
- [Admission et filtre à huile · Renomotive](https://i.ebayimg.com/images/g/cqMAAeSwBjtpLvZy/s-l1200.jpg)
- [Emplacement de l’échangeur d’origine · Forge Motorsport, p. 7–10](https://www.mtk-tuning.com/media/documentspdf/montage_echangeur_megane_3_rs_.pdf#page=7)
- [Conduit entre turbo et échangeur · Optimiz Access](https://www.optimiz-access.fr/fr/optimiz-access/10530-durite-conduit-air-echangeur-turbo-megane-3-rs.html)

### Du piston au volant bimasse

- [Bielles Renault · entraxe et axe, D-TechRacing](https://www.d-techracing.com/kit-4-bielles-origine-renault-pour-megane-3rs-c2x40051229)
- [Pistons Wössner · hauteur d’axe, Lorrtec](https://lorrtec-racing-parts.com/produit/kit-piston-wossner-renault-megane-3-rs-265cv/)
- [Numérotation côté volant · exemple Duster](https://aubito.ru/fr/duster/reglage-du-point-mort-haut-du-premier-cylindre-du-renault-duster)
- [Ordre d’allumage · notice Renault Avantime, p. 168](https://fr.e-guide.renault.com/sites/default/files/olds_pdfs/647_2_D66_Avantime/Avantime_-_647-2_FRA.pdf#page=168)

### Distribution et 16 soupapes

- [Renault Collection 2012 · distribution du F4R 874, p. 1](https://www.planeterenault.com/UserFiles/files/doc/caracMegRS2012.pdf#page=1)
- [Déphaseur d’admission · 38 dents, F4R 874](https://www.auto-doc.fr/pieces-detachees/poulie-darbre-a-came-15053/renault/megane/megane-iii-coupe-dz0-1/57297-2-0-r-s)
- [Soupape d’admission · D-TechRacing](https://www.d-techracing.com/8-soupapes-admission-origine-renault-pour-megane-3rs-c2x40524615)
- [Soupape d’échappement · D-TechRacing](https://www.d-techracing.com/8-soupapes-echappement-origine-renault-pour-megane-3rs-c2x40030142)
- [Mégane III X95 2.0 RS 250, F4R 874 · Vivid Automotive Data, 26 p.](https://fliphtml5.com/wbqu/svir/Courroie_de_distribution%3A_d%C3%A9poseinstallation%26%2339%3B/)

### Deux courroies distinctes

- [Poulies et support moteur · Renomotive](https://i.ebayimg.com/images/g/CekAAeSwrX9pLvZy/s-l1200.jpg)
- [Renault Maurice · kit 130C13130R, p. 2](https://www.renault.mu/CountriesData/Mauritius/images/PDF/2025/MEGANE-III-RS.pdf#page=2)
- [Équivalences 130C13130R · Piècesauto](https://www.piecesauto.fr/oenumber/130c13130r.html)
- [Pas de la courroie · R.S. 250, Piècesauto24](https://www.piecesauto24.be/renault-pieces/megane-iii-coupe-dz0-1/3/10504/courroie-de-distribution)
- [Kits avec pompe à eau · R.S. 250, Autodoc](https://www.auto-doc.fr/pieces-detachees/pompe-a-eau-kit-de-distribution-10553/renault/megane/megane-iii-coupe-dz0-1/3-2-0-tce-dz1n)

### Une turbine à deux entrées

- [Turbo monté côté tablier · Renomotive](https://i.ebayimg.com/images/g/FvQAAeSwDphpLvZy/s-l1200.jpg)
- [Document de référence 2009 · moteur F4Rt RS, p. 13](https://www.bnains.org/archives/communiques/Renault/20100325_Document_de_reference_2009_Renault.pdf#page=13)
- [Évolutions du moteur · Planète Renault](https://www.planeterenault.com/1-gamme/1713-anciennes-renault-sport/5014-megane-3-rs/)
- [Séparation des impulsions · BorgWarner](https://www.borgwarner.com/aftermarket/news/2021/04/12/tech-tip-twin-scroll-turbo-housing)
- [Évolutions mécaniques de la 250 · Next Car, novembre 2010](https://www.nextcar.com.au/n.renault.megane.101108.rs250.html)

### Le rotor et la régulation

- [Turbo MHI TD04L d’origine · Racing Shop](https://racing-shop.fr/accueil/39-renault-td04l-oem-megane-3-rs.html)
- [Coupes et fonctionnement des turbos EFR · BorgWarner, p. 21](https://www.borgwarner.com/docs/default-source/iam/boosting-technologies/efr_technical_training_book.pdf#page=21)
- [Soupape d’origine et ses trois vis · Forge Motorsport, p. 5](https://www.mtk-tuning.com/media/documentspdf/Forge/Renault/Notice_montage_dump_megane_3_rs_FMDVRMA.pdf#page=5)

### De la chambre au catalyseur

- [Turbo et raccords de la DZ1N · PartSouq](https://partsouq.com/en/catalog/genuine/parts?c=Renault&gid=344&q=&ssd=%24%2AKwHD9-bAvJu-uMSxtIzc95uPr6i2j5OFtZnY15SegpWelJKnx8nOsb3EwI-AlofNyM6xvcTAj4eex-iXgsnIx8TAxcfGAAAAAPOe4mM%3D%24&vid=1495)

### 250, 265 et 275 ch

- [Trophy 265 · juin 2011](https://media.alpinecars.com/megane-rs-trophy-benchmark-performance-and-versatility/?lang=eng)
- [Trophy 275 · mai 2014](https://media.alpinecars.com/new-megane-rs-275-trophy-powerful-and-exclusive/?lang=eng)
- [Comparatif australien 265 et 275 · p. 10](https://imotorrenault.s3.amazonaws.com/brochure-pdf/_megane-rs265.pdf#page=10)

### Historique Renault Sport

- [Historique des deux premières générations de Mégane R.S.](https://media.alpinecars.com/la-saga-megane-rs-retour-sur-deux-generations-de-la-compacte-sportive-de-reference/?lang=fra)
- [Dossier de presse « La saga Mégane R.S. » · mai 2017](https://forum.lesptitesrenault.fr/Files/News/201705/MeganeRS/Renault_91558_global_fr.pdf)
