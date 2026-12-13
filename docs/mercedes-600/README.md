# Mercedes-Benz 600 SEL · V 140 · M 120.980

[Ouvrir la maquette de la Mercedes 600 SEL](http://127.0.0.1:3271/?moteur=mercedes-600)

La 600 SEL est la berline à empattement long de la série 140. La maquette retient la version 140.057 du lancement d’avril 1991. Les [archives Mercedes-Benz](https://mercedes-benz-publicarchive.com/marsClassic/en/instance/ko/600-SEL-from-061993-S-600-long-wheelbase.xhtml?oid=4934) distinguent cette version de celle de septembre 1992, qui développe 394 ch et 570 N·m.

| Donnée | Version 1991 |
| --- | --- |
| Moteur | M 120 E 60, type 120.980, longitudinal avant |
| Architecture | V12 à 60°, bloc en alliage léger, sept paliers |
| Alésage et course | 89 × 80,2 mm |
| Cylindrée et rapport volumétrique | 5 987 cm³, 10 pour 1 |
| Puissance maximale | 300 kW, soit 408 ch à 5 200 tr/min |
| Couple maximal | 580 N·m à 3 800 tr/min |
| Distribution | Chaîne double, quatre arbres à cames en tête, 48 soupapes |
| Alimentation | Injection indirecte Bosch LH-Jetronic |
| Allumage | 1 → 12 → 5 → 8 → 3 → 10 → 6 → 7 → 2 → 11 → 4 → 9 |
| Transmission | Propulsion, convertisseur hydraulique et boîte automatique à quatre rapports |

## Un maneton pour deux bielles

Dans la vue en coupe, suivez les pieds de bielle des cylindres 1 et 7. Leurs têtes de bielle sont côte à côte sur le même maneton. Les deux pistons atteignent leur point mort haut à 60° d’intervalle, mais au terme de temps différents. Quand le 1 allume son mélange, le 7 termine bientôt son échappement. Il lui reste ensuite un tour complet pour aspirer et comprimer la charge.

Le [manuel Mercedes-Benz de la 600 SEL, p. 120](https://mercedes-benz.manymanuals.de/cars/600-sel/operators-manual-25541/120) indique l’ordre d’allumage. Les bancs alternent à intervalles de 60° sur les 720° du cycle. Les six combustions d’un même banc sont espacées de 120°. Avec les cotes du constructeur, π × 89² × 80,2 × 12 / 4 000 donne 5 987,22 cm³.

## Parcours dans l’atelier

- **Admission.** Déposez le cache V12 et suivez le trajet d’un conduit jusqu’à la culasse opposée. Isolez un injecteur, puis les deux soupapes d’admission du même cylindre.
- **Allumage.** Suivez les six câbles haute tension qui partent d’une tête de distributeur vers les bougies. La [présentation du M120](https://australiancar.reviews/mercedes-benz-m120-engine-1991-98/) décrit les deux distributeurs et les deux débitmètres à fil chaud de cette génération.
- **Distribution.** Comparez les deux rangées de la chaîne à l’avant du bloc. Un tour des quatre arbres à cames correspond à deux tours du vilebrequin. Les arbres intérieurs commandent l’admission et les extérieurs l’échappement.
- **Échappement.** Suivez la pulsation d’un cylindre à travers ses deux soupapes d’échappement. Chaque banc possède sa propre ligne. Le retrait d’un catalyseur interrompt le panache du seul banc concerné.
- **Transmission.** La [fiche technique de la 600 SEL](https://mb-w140.de/Technische_Daten/Limousine/600_SEL_S_600_lang.htm) précise les rapports de 3,87, 2,25, 1,44 et 1,00. En quatrième, la sortie tourne à la vitesse de la turbine du convertisseur. Le pont arrière de 2,65 reste hors du modèle.

## Limites de la reconstitution

L’entraxe des cylindres de 100 mm, le décalage entre les bancs de 22 mm, la longueur de bielle de 149 mm et la hauteur d’axe de 27 mm sont des hypothèses de dessin. Les soupapes suivent des lois de levée simplifiées. Le moteur réel possède deux arbres d’admission à calage variable. L’animation maintient leur calage fixe. Le trajet de la chaîne et les dentures illustrent le rapport de transmission.

Les [photographies d’un M120 de coupé de 1995](https://thembmarket.com/m120-6-0-liter-v12-engine-w-20k-miles) servent de repère pour les formes des collecteurs et du faisceau. Les couvercles, fonderies, conduites, accessoires et raccords sont reconstitués. Le parcours de courroie est réduit à l’alternateur, à la pompe à eau et au galet. Les deux échappements sont raccourcis et les silencieux sont omis.

## Vérification

Depuis le répertoire de l’application, `node --test tests/mercedes-600.test.mjs` contrôle les volumes, l’ordre d’allumage, les six manetons partagés, les deux rangées de chaîne, les quatre arbres à cames, les gaz d’échappement, la boîte et les 238 pièces démontables.
