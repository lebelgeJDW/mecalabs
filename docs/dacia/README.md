# Dacia Dokker 1.3 TCe 130 FAP

La maquette représente le **Dokker TCe 130 FAP du marché français en 2020**, avec boîte manuelle à six rapports. Dans l’application, choisir **Moteurs → Dacia Dokker 1.3 TCe** ou ouvrir [le lien direct de l’aperçu local](http://127.0.0.1:4173/?moteur=dacia).

![Vue côté admission](../../public/images/dacia/1005.jpg)

Activer **Transmission** pour explorer l’embrayage et la boîte en coupe. Voir le [dossier des transmissions](../transmissions/README.md).

## Identifier la version

Le [guide Dacia, p. 6.3 à 6.7](https://dacia-guadeloupe.fr/CountriesData/Guadeloupe/images/TutorialVideos/TutorialVideos/guide_utilisation_Dokker_FRA.pdf#page=225) indique l’emplacement de la plaque moteur et le type **H5Ht**. Le [catalogue de compatibilité BBT, p. 63](<https://www.bbt-automotive.com/wp-content/uploads/2024/09/Katalog_Zuendspulen.pdf#page=32>) associe les indices **H5H 470** et **H5H 490** au TCe 130 KENE. La représentation du 470 s’appuie sur des [vues du moteur installé](<https://cdn.proxyparts.com/parts/100141/22527429/large/4a039e02-9257-4137-b94c-e733ca81192d.jpg>) et des photos de pièces déposées. L’indice d’un véhicule donné reste à vérifier sur sa plaque.

Les deux lignes du tableau viennent de la [brochure française Dacia Dokker 2020, p. 15](<https://autocatalogarchive.com/wp-content/uploads/2020/03/Dacia-Dokker-2020-FR.pdf#page=15>). Seul le 130 ch est animé.

| Version française | Puissance annoncée | Couple maximal | Injection |
| --- | --- | --- | --- |
| TCe 100 FAP | 100 ch à 4 500 tr/min | 200 Nm à 1 500 tr/min | Directe |
| **TCe 130 FAP** | **130 ch à 5 000 tr/min** | **240 Nm à 1 600 tr/min** | Directe |

La brochure française indique 1 333 cm³. Le [guide d’utilisation, p. 6.7](https://dacia-guadeloupe.fr/CountriesData/Guadeloupe/images/TutorialVideos/TutorialVideos/guide_utilisation_Dokker_FRA.pdf#page=229) et la [brochure belge, p. 15](https://cdn.group.renault.com/dac/be/dacia-new-cars/documents/vn/fr/DOKKER_FR.pdf#page=15) indiquent 1 332 cm³. La fiche belge donne aussi un autre couple pour la version 130. Les chiffres affichés dans MécaLab suivent la fiche française.

## Bloc et équipage mobile

![Plan de joint, galerie d’eau, fixations et nervures du carter](../../public/images/dacia/1010.jpg)

Les photos du [plan de joint](<https://www.motorteiledirekt.de/media/catalog/product/2/0/2025-10-06-087fe7ba-6261-49d1-8d0c-fda1cc9a11aa.jpeg>) et du [flanc de la fonderie](<https://www.motorteiledirekt.de/media/catalog/product/2/0/2025-10-06-9cf9e66a-3bbf-4b2e-9b9f-17925a00f95d.jpeg>) montrent l’espace ouvert autour des quatre alésages, des conduits latéraux et deux zones quadrillées. Côté boîte, les renforts convergent autour de la sortie du vilebrequin comme sur la [vue du H5H 470 sans volant](<https://a.allegroimg.com/s400/113b6b/a765f4e34cef8ab24572eaff931d/Silnik-Dacia-DOKKER-1-3-TCE-H5H-470-H5HB470-Typ-silnika-benzynowy>). La paroi d’alésage est une couche métallique projetée. Son épaisseur et sa séparation sont accentuées pour l’étude.

Les [cotes attribuées au H5H 470 du Dokker](<https://www.powerconcept.ma/reprogrammation/dacia/dokker/2017-g/13-tce-130hp>) donnent un alésage de 72,2 mm, une course de 81,4 mm et un rapport volumétrique de 10,5 à 1. La cylindrée calculée vaut 4 × π × (72,2 / 2)² × 81,4 / 1 000, soit 1 333,06 cm³. Le rayon des manetons vaut 40,7 mm. Le modèle anime les pistons par paires et respecte [l’ordre d’allumage 1, 3, 4, 2 de la famille H5Ht](<https://www.motorreviewer.com/engine.php?engine_id=198>).

## Culasse, alimentation et suralimentation

Le [dossier Renault, p. 6](https://www.am-today.com/www.am-today.com/w/pdf/21204262-1-3-tce-une-nouvelle-g-n-ration-motorisation-essence-inaugur-e-par.pdf#page=6) présente la culasse Delta, le revêtement des cylindres, l’injection centrale à six trous, les linguets et la commande électrique du turbo. Le [communiqué du constructeur](<https://media.renault.com/moteur-13-tce-une-nouvelle-generation-de-motorisation-au-service-de-la-gamme-renault/?lang=fra>) explique la pression d’injection allant jusqu’à 250 bar et le déphasage des deux arbres à cames.

- Retirer le conduit de suralimentation et le faisceau pour voir les bobines et la rampe. La [vue du dessus](<https://a.allegroimg.com/s720/11ec04/8bb3893b4d75a28bc87947705541/Silnik-RENAULT-Dacia-1-3-TCE-SILNIK-H5HB470-H5H470-nie-naprawiany-gwarancja>) sert de repère pour les conduites, le bouchon et la jauge.
- Dans le dossier illustré, ouvrir la [vue du circuit haute pression](../../public/images/dacia/1012.jpg). Elle réunit la pompe, la conduite, la rampe et les quatre injecteurs.
- Côté échappement, déposer l’écran thermique et isoler le rotor. Les gaz entraînent la roue chaude. Le même arbre entraîne la roue du compresseur. La [description de Guillaume Darding](<https://www.guillaumedarding.fr/presentation-moteur-renault-1-3l-tce-mercedes-a-200-1381955.html>) complète le dossier Renault sur la culasse et la wastegate.
- En coupe, afficher la ligne pour suivre les impulsions. Le catalyseur et le filtre à particules sont séparés dans la maquette. La forme exacte de leurs enveloppes et leur implantation restent approximatives.

## Deux entraînements par chaîne

![Les deux chaînes en vue Distribution](../../public/images/dacia/1003.jpg)

La [notice Bilstein Group, p. 3](https://cdn.partsfinder.bilsteingroup.com/pf-document/FLTCinstall193083_D.PDF#page=3) distingue la chaîne des deux arbres à cames et la chaîne de pompe à huile. Le [catalogue de chaînes pour Dokker KENE](<https://www.autodoc.parts/car-parts/timing-chain-10511/dacia/dokker/dokker-2012/135957-1-3-tce-130-kene>) référence des ensembles de **154 et 52 maillons**. La vue Distribution dégage le carter inférieur et la poulie d’accessoires. Le défilement du cycle fonctionne aussi en sens inverse.

## Hypothèses et contrôles

- MécaLab utilise une unité pour 30,5 mm. Les axes des cylindres sont espacés de 82,4 mm et les bielles mesurent 130 mm entre axes dans la maquette. Ces deux valeurs, la hauteur de piston, le sens de numérotation depuis la distribution et les levées de 8,1 et 7,6 mm sont des choix de représentation.
- Le train de distribution utilise des pignons de 16 et 32 dents pour reproduire le rapport de deux à un. Le pignon de pompe à 24 dents, les rayons de guidage et les points de fixation sont estimés. Les déphaseurs restent au calage de référence.
- Le circuit de refroidissement, les liaisons électriques, le routage des accessoires, les conduits internes et les contours de fonderie sont simplifiés. Le modèle laisse hors champ l’échangeur frontal et la fin de la ligne. Les pressions, la richesse et le régime du turbo ne sont pas calculés.
- Les [tests du modèle](../../tests/model.test.mjs) contrôlent notamment la course, la cylindrée, les paliers, les deux chaînes, le mouvement inverse, l’opacité et le passage des gaz. Les [tests navigateur](../../tests/browser.mjs) couvrent le démontage, les fiches et les deux films.

## Documents de référence

Les [empreintes SHA-256](SHA256SUMS) identifient les copies de travail. Le site statique contient les rendus et les liens publics. Les quatre PDF restent hors du dépôt.

| Document | Source |
| --- | --- |
| Guide du Dokker | [Dacia](<https://dacia-guadeloupe.fr/CountriesData/Guadeloupe/images/TutorialVideos/TutorialVideos/guide_utilisation_Dokker_FRA.pdf#page=225>) |
| Brochure belge | [Dacia Belgique](<https://cdn.group.renault.com/dac/be/dacia-new-cars/documents/vn/fr/DOKKER_FR.pdf#page=15>) |
| Le moteur 1.3 TCe dans le détail | [Dossier de presse Renault, copie AM Today](<https://www.am-today.com/www.am-today.com/w/pdf/21204262-1-3-tce-une-nouvelle-g-n-ration-motorisation-essence-inaugur-e-par.pdf#page=6>) |
| Entraînement des arbres à cames et de la pompe | [Bilstein Group](<https://cdn.partsfinder.bilsteingroup.com/pf-document/FLTCinstall193083_D.PDF#page=3>) |
