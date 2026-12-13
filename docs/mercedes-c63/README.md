# Mercedes C 63 AMG · M 156.985

[Ouvrir la maquette](/?moteur=mercedes-c63) · [Afficher la boîte automatique](/?moteur=mercedes-c63&transmission=1)

La berline de 2008 (W 204, type 204.077) reçoit le V8 atmosphérique M 156.985 et la boîte AMG SPEEDSHIFT PLUS 7G-TRONIC à convertisseur. La désignation commerciale « 6.3 » correspond à une cylindrée de 6 208 cm³. Le [tableau des types Mercedes-Benz](https://dam.oneweb.mercedes-benz.com/api/public/content/18ceb756-310e-4a47-ad2c-6156e6d6676a-modeldesignationhistoricaldocument__83ba4b97-7201-4346-91e5-561ba73a3ba0.pdf?v=bcb2b63e#page=4) associe cette variante au moteur 156.985 et à la boîte 722.9. Le [catalogue AMG 2008, pages 106 et 107](https://ragtop.org/mbbrochures/2009/amg/cars.pdf#page=111) fournit les caractéristiques suivantes.

| Caractéristique | Valeur |
| --- | --- |
| Alésage et course | 102,2 × 94,6 mm |
| Rapport volumétrique | 11,3 pour 1 |
| Puissance | 336 kW (457 ch) à 6 800 tr/min |
| Couple | 600 Nm à 5 000 tr/min |
| Régime maximal | 7 200 tr/min |

## Admission

![Le collecteur nervuré et les deux filtres AMG](../../public/images/mercedes-c63/1000.jpg)

Les boîtes à air encadrent le collecteur en magnésium. Suivez les manchons jusqu’aux deux papillons arrière. Déposez le collecteur puis isolez successivement **Double papillon** et **Volets de commutation**. Les premiers règlent le débit entrant. Les seconds modifient la longueur du trajet de l’air et influent ainsi sur les pulsations de pression dans l’admission. Les huit injecteurs déposent le carburant dans les conduits.

Le [dossier Mercedes-Benz sur le M156, p. 12](https://www.australiancar.reviews/_pdfs/Mercedes-Benz_C63AMG_C204_PressKit_201110.pdf#page=12) décrit les deux papillons, le collecteur variable et les poussoirs à godet. Ce dossier concerne le coupé plus tardif et documente les organes communs au M156. Les performances et la transmission retenues sont celles de la berline de 2008.

## Cycle du V8

![Les deux bancs de quatre cylindres en coupe](../../public/images/mercedes-c63/1001.jpg)

Sélectionnez le cylindre 1 et cliquez sur **Combustion**. À 428°, le piston descend. Passez au cylindre 5 sans déplacer le curseur. L’angle local vaut maintenant 338°, en fin de compression. Les deux bielles partagent un maneton et les deux bancs forment un angle de 90°. L’ordre d’allumage suit la [figure 22 du manuel de la 204.077](https://qualityservicemanual.com/sites/default/files/Mercedes-Benz%20204%20C63%202007-2015.pdf#page=2).

**1 → 5 → 4 → 2 → 6 → 3 → 7 → 8**

Chaque cylindre possède une bougie centrale, deux soupapes d’admission de 40 mm et deux soupapes d’échappement de 34 mm. La maquette épaissit le revêtement des alésages pour le rendre démontable. [Australian Car Reviews](https://www.australiancar.reviews/mercedes-benz-m156-and-m159-engines-2006-14/) détaille les dimensions des soupapes et la projection métallique par arc électrique.

## Distribution et démontage

![Les deux rangées de chaîne, les renvois et les quatre arbres à cames](../../public/images/mercedes-c63/1002.jpg)

En vue **Distribution**, la chaîne duplex relie le vilebrequin aux deux renvois. Les pignons de chaque renvoi entraînent les deux arbres à cames du banc en sens inverse. Les arbres tournent à demi-vitesse, avec un tour complet pour les 720° du cycle. Les [pignons intermédiaires](https://mbparts.mbusa.com/oem-parts/mercedes-benz-intermediate-gear-1560501105) et les [déphaseurs](https://classicparts.mbusa.com/oem-parts/mercedes-benz-engine-timing-camshaft-gear-156050364764) ont des références distinctes au catalogue Mercedes-Benz. La représentation avec un renvoi commun aux deux arbres de chaque banc suit la [description des utilisateurs du M156](https://mbworld.org/forums/c63-amg-w204/912147-rebuilt-all-camshaft-adjusters-now-have-problem-camshaft-position-sensors.html).

Les cotes de bielle, le décalage entre bancs, l’entraxe, le nombre de dents des roues et les levées sont des choix pédagogiques. Le dessin retient une réduction de 16 à 32 dents suivie de roues de 28 dents à rapport unitaire. Les déphaseurs et les volets gardent une position fixe. Les lois de levée s’étendent sur les temps théoriques de 180°. La plaque centrale est stylisée. Les accessoires, les échappements et les [trains de la boîte](../transmissions/README.md) sont simplifiés.

Le test de la maquette contrôle cinq aspects du modèle, dont la liaison entre les huit bielles et les quatre manetons, les seize conduits d’échappement en sortie de soupape et la synchronisation des renvois. Depuis le répertoire de l’application, lancez `node --test tests/mercedes-c63.test.mjs`.
