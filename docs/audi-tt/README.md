# Audi TT RS Coupé 8S · 2.5 TFSI DAZA

[Ouvrir la TT RS sur le serveur local](http://127.0.0.1:3271/?moteur=audi-tt) · [Dossier des transmissions](../transmissions/README.md)

La maquette suit la version européenne présentée en 2016, avec injection directe et indirecte et un seul turbocompresseur. Ce cinq-cylindres de la famille EA855 evo tient en travers du compartiment moteur. La distribution se loge côté boîte et une courroie unique entraîne les accessoires à l’autre bout du vilebrequin.

![TT RS assemblée, côté admission](../../public/images/audi-tt/1000.jpg)

## Cotes et fonctionnement

| Paramètre | Valeur |
| --- | --- |
| Alésage et course | 82,5 × 92,8 mm |
| Entraxe des cylindres | 88 mm |
| Cylindrée | 2 480 cm³ |
| Rapport volumétrique | 10 pour 1 |
| Distribution | Deux arbres à cames en tête, 20 soupapes |
| Levées maximales | 10,7 mm à l’admission et 10 mm à l’échappement |
| Puissance | 294 kW, soit 400 ch, de 5 850 à 7 000 tr/min |
| Couple | 480 Nm de 1 700 à 5 850 tr/min |
| Ordre d’allumage | 1, 2, 4, 5, 3 |
| Suralimentation | 2,35 bar absolus au maximum |
| Pressions maximales d’injection | 7 bar côté MPI et 250 bar côté FSI |

La [fiche technique Audi de juillet 2016](https://sport-auto.ch/essais/wp-content/uploads/2016/09/etd-TT-RS-Coup%C3%A9-2.5-TFSI-294-kW_0716.pdf) fournit les caractéristiques européennes et les rapports de boîte. Le [dossier Audi TT RS Coupé et Roadster](https://uploads.audi-mediacenter.com/system/production/uploaded_files/873/file/07b84e9ae43aafe66c235dacc447a2b7194ef0eb/enBasisinfo_Audi_TT_RS.pdf?disposition=attachment) décrit le travail sur la masse, le revêtement des cylindres et l’acoustique du moteur. Le [programme Audi Academy 920273](https://static.nhtsa.gov/odi/tsbs/2017/MC-10127901-9999.pdf) précise le code DAZA, les cotes, les levées et les circuits d’injection.

## Suivre deux tours de vilebrequin

![Cinq cylindres et deux chaînes en coupe](../../public/images/audi-tt/1001.jpg)

Le modèle utilise 33 mm par unité pour la course, l’alésage, l’entraxe et la longueur de bielle. À partir du diamètre et de la course, le calcul géométrique donne 496,07 cm³ par cylindre, soit 2 480,37 cm³ pour l’ensemble. La chambre résiduelle est un volume cylindrique de hauteur équivalente à 92,8 ÷ 9 mm. Le modèle reproduit ainsi le rapport volumétrique sans modéliser la forme exacte du toit de chambre.

Chaque cylindre amorce une combustion en 720°. Si le premier s’allume à 360°, le deuxième suit à 504°, le quatrième à 648°, le cinquième à 72° du cycle suivant puis le troisième à 216°. Le pas est toujours de 144°.

En vue **Distribution**, le volant et la cuve d’huile disparaissent pour dégager les deux chaînes. Les roues reprennent les dentures de la [planche Audi, page 17](https://static.nhtsa.gov/odi/tsbs/2017/MC-10127901-9999.pdf#page=21).

- Les 25 dents du vilebrequin entraînent une roue de 40 dents sur l’arbre intermédiaire. Celui-ci tourne à 5/8 du régime moteur. La même chaîne entraîne une pompe à huile à 25/24 de ce régime.
- Les 24 dents du second pignon de l’arbre intermédiaire entraînent les roues de 30 dents des arbres à cames. Le rapport total vaut (25 ÷ 40) × (24 ÷ 30), soit 1/2.
- Les chaînes défilent respectivement de 25 et 15 pas par tour de vilebrequin. Les deux utilisent ici un maillon à rouleau pour la lisibilité. Sur le moteur de série, la première chaîne est dentée.

## Examiner les circuits

![Éclaté du turbo et de la distribution](../../public/images/audi-tt/1002.jpg)

1. Retirer le cache RS puis isoler la rampe MPI. Ses cinq injecteurs alimentent les conduits. Les injecteurs FSI restent dans la culasse, chacun associé à son cylindre. Le [schéma Audi du circuit d’essence, page 46](https://static.nhtsa.gov/odi/tsbs/2017/MC-10127901-9999.pdf#page=50) permet de situer les deux rampes.
2. En coupe, afficher l’échappement et suivre la jonction des cinq conduits avec la turbine. Retirer le collecteur interrompt le flux visible. Isoler l’arbre du turbo permet de comparer les aubes des deux roues.
3. Activer **Transmission** et comparer les 3ᵉ et 4ᵉ rapports. La boîte à double embrayage utilise une réduction finale de 3,450 en 2ᵉ, 3ᵉ, 6ᵉ et 7ᵉ, puis de 4,059 en 1ʳᵉ, 4ᵉ et 5ᵉ. La transmission intégrale en aval reste hors champ.

## Hypothèses et limites

- La bielle de 144 mm et l’axe de 23 mm reprennent les dimensions d’une [pièce BoostLine compatible DAZA](https://boost-parts.de/en/1924-4084-audi-2-5-tfsi-evo-daza-dnwa-boostline-i-beam-connecting-rod-144-mm-pin-23-mm.html). Le déport de 0,5 mm de l’axe de série est omis. La hauteur de compression de 30 mm est estimée.
- Les levées suivent des lois simplifiées sur 180°. Le déphasage variable et les deux profils d’échappement AVS restent fixes. La commande des soupapes par linguets à rouleau est résumée par un contact direct. Les entraxes des pignons et les longueurs de chaîne sont schématiques.
- Le cache, les carters, les conduits et la visserie sont des reconstructions. Le filtre à huile regroupe ses durites de refroidissement et le faisceau du capteur. Le revêtement plasma est épaissi et détachable. Les diamètres des poulies conservent leurs proportions à une échelle réduite.
- L’échangeur frontal et la fin de la ligne d’échappement sont hors cadre. Le régime du turbo est illustratif. Le modèle ne calcule pas les pressions, la commutation MPI/FSI, le temps de réponse du turbo ou les émissions.
- Les tests spécifiques s’exécutent depuis le dossier de l’application avec `node --test tests/audi-tt.test.mjs`.
