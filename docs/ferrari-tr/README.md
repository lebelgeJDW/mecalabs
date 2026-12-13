# Ferrari Testarossa · F113 A

Ouvrir `/?moteur=ferrari-tr` pour voir le modèle européen de 1984. Les deux doseurs Bosch K-Jetronic et les sorties sans catalyseur correspondent à la [première version européenne](https://www.red-headed.com/testarossa_versions.html). [Mitorosso](https://mitorosso.com/testarossa/) indique la présentation à Paris et le graissage par carter sec.

## Cotes et cinématique

La [notice Ferrari de 1985](https://www.iw1axr.eu/manuali_uso/1985%20Owners%20Manual%20Testarossa.pdf#page=11), pages imprimées 10 à 13, donne les valeurs suivantes.

| Donnée               | Valeur                                           |
| -------------------- | ------------------------------------------------ |
| Architecture         | V12 à 180° longitudinal                          |
| Alésage et course    | 82 × 78 mm                                       |
| Cylindrée indiquée   | 4 942 cm³                                        |
| Rapport volumétrique | 9,2 pour 1                                       |
| Puissance            | 390 ch à 6 300 tr/min                            |
| Couple               | 490,3 N·m à 4 500 tr/min                         |
| Ordre d’allumage     | 1 – 9 – 5 – 12 – 3 – 8 – 6 – 10 – 2 – 7 – 4 – 11 |

Le calcul 12 × π × 82² × 78 / 4 000 donne 4 943,03 cm³ à partir des cotes nominales. Le modèle garde ces cotes. Il utilise 34,5 mm par unité. La bielle de 136 mm, l’entraxe de 96 mm et le décalage total de 21 mm entre les rangées sont estimés. Chaque paire de bielles repose sur un seul maneton. Sélectionner les cylindres 1 puis 7 permet d’observer le décalage d’un demi-tour entre leurs points morts hauts.

## Distribution et circuits

[La figure 40 et la section Distribution](https://www.iw1axr.eu/manuali_uso/1985%20Owners%20Manual%20Testarossa.pdf#page=61) montrent quatre arbres à cames, un galet par courroie et un angle de 41° entre soupapes. La maquette choisit 116 dents par courroie et des poulies de 16 et 32 dents pour reproduire le rapport de vitesse. Le rayon primitif ferme le tracé à un nombre entier de pas. Les poulies menantes sont ramenées dans l’axe du vilebrequin. Les profils, le calage sans croisement et les levées sont simplifiés.

La [notice Ferrari sur l’alimentation](https://www.iw1axr.eu/manuali_uso/1985%20Owners%20Manual%20Testarossa.pdf#page=64) détaille les circuits indépendants des deux bancs. Les quatre sorties sont représentées avec des trajets séparés par groupe de trois cylindres. La géométrie des silencieux, des tuyaux et des conduits est pédagogique. Les radiateurs latéraux et le réservoir d’huile font partie des éléments hors champ.

## Transmission et vérification

Les [rapports indiqués page 13](https://www.iw1axr.eu/manuali_uso/1985%20Owners%20Manual%20Testarossa.pdf#page=14) intègrent le renvoi 27/29. Le couple de pont a 14 et 45 dents. L’embrayage à sec de série comporte deux disques. Pour permettre la comparaison avec les autres modèles, la maquette réunit les disques et déploie la boîte dans le prolongement du moteur au lieu de sa position sous le bloc.

Depuis `app/`, lancer `node --test tests/ferrari-tr.test.mjs` pour contrôler les géométries, les articulations des bielles, les courroies et les quatre circuits d’échappement.
