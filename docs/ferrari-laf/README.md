# LaFerrari · V12 F140 FE

Ouvrir `/?moteur=ferrari-laf` pour examiner le V12 atmosphérique de la LaFerrari de route, présentée à Genève en 2013. En vue complète, retirer la bande centrale puis le plénum pour révéler les douze trompettes. En coupe, passer du cylindre 1 au 7 pour suivre les deux bielles d’un même maneton.

## Données de la voiture

| Caractéristique                   | Valeur                                                     |
| --------------------------------- | ---------------------------------------------------------- |
| Architecture                      | V12 à 65°, quatre soupapes par cylindre, injection directe |
| Alésage et course                 | 94 × 75,2 mm                                               |
| Cylindrée et rapport volumétrique | 6 262 cm³ et 13,5 pour 1                                   |
| Puissance du V12                  | 800 ch à 9 000 tr/min                                      |
| Couple du V12                     | 700 Nm à 6 750 tr/min                                      |
| Régime maximal                    | 9 250 tr/min                                               |
| Moteur électrique de traction     | 120 kW, soit 163 ch                                        |
| Puissance combinée HY-KERS        | 963 ch                                                     |
| Transmission                      | Double embrayage à sept rapports                           |

Le [communiqué de Genève repris par Car Body Design](https://www.carbodydesign.com/2013/03/laferrari/) distingue le régime de puissance maximale du régime limite. La [fiche technique de PistonHeads](https://www.pistonheads.com/news/general-pistonheads/ferrari-laferrari-technical-specifications/27262) confirme la course de 75,2 mm, dont le séparateur décimal manque dans certaines reprises du communiqué. La [table VIN Ferrari déposée auprès de la NHTSA, page 6](https://vpic.nhtsa.dot.gov/mid/home/displayfile/5abd685b-f43e-4903-afd6-b4476075f0e1#page=6) associe le code F140 FE à la LaFerrari.

La [planche 0011 du catalogue LaFerrari Europe](https://www.eurospares.co.uk/ferrari/laferrari/laferrari-europe/part-diagrams/0011/intake-manifold) décrit le plénum en carbone. Les [photographies d’un V12 déposé](https://www.motorauthority.com/news/1114544_this-ferrari-laferrari-v-12-engine-can-be-yours-for-385000) donnent les teintes des couvercles et de l’admission. [Top Gear](https://www.topgear.com/car-news/supercars/official-new-ferrari-laferrari) présente l’injection directe, l’admission à géométrie variable et la pompe à huile à débit variable.

## Cinématique

Une unité de scène correspond à `94 / 2,375` mm. Les douze cylindres balaient `12 × π × 94² × 75,2 / 4 000`, soit 6 262,46 cm³. La hauteur résiduelle de la chambre équivalente vaut `75,2 / (13,5 − 1)` mm au point mort haut. À 9 000 tr/min, la vitesse moyenne du piston vaut 22,56 m/s.

La maquette reprend les six manetons communs aux deux bancs décrits par [Hagerty sur la famille F140](https://www.hagerty.co.uk/articles/epic-engines-how-the-v12-became-ferraris-heart-and-soul/). Un cylindre de chaque banc entre en combustion tous les 120° de vilebrequin. Les deux pistons associés au même maneton atteignent leurs points morts hauts à 65° d’écart. Le prochain événement suit 55° plus tard. La séquence retenue est 1 – 7 – 5 – 11 – 3 – 9 – 6 – 12 – 2 – 8 – 4 – 10. Les sources consultées ne permettent pas de confirmer la numérotation et l’ordre d’allumage d’usine du F140 FE.

La longueur des bielles de 148 mm, l’entraxe de 106 mm et le décalage axial de 24 mm entre les rangées sont des choix de modélisation. Les deux chaînes entraînent les quatre arbres à cames à demi-régime. Les dentures, les levées, les formes de fonderie et les circuits sont simplifiés. La longueur des trompettes et le calage de distribution restent fixes.

## Limites de l’hybridation

[Ferrari, page 51 du prospectus de 2016](https://cdn.ferrari.com/cms/network/media/pdf/ferrari_prospectus_-_final_version_-_14.3.2016.pdf#page=51), décrit les deux machines électriques et la batterie du système HY-KERS. La machine de traction est couplée à la boîte. La seconde entraîne les auxiliaires. La batterie se recharge au freinage ou lorsque le V12 fournit davantage de couple que nécessaire.

La vue Transmission représente le parcours mécanique depuis le volant du V12. Le pont utilise un rapport illustratif. Les machines électriques, l’électronique de puissance et la batterie restent hors du modèle. La maquette ne calcule ni les échanges d’énergie ni le couple à la roue.
