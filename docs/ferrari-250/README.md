# Ferrari 250 GTO · Tipo 168 Comp/62

Ouvrir [la maquette](/?moteur=ferrari-250) ou [la transmission](/?moteur=ferrari-250&transmission=1). Les 173 éléments démontables comprennent les pièces de la boîte longitudinale.

## Version et cotes

La [250 GTO](https://www.ferrari.com/en-EN/auto/250-gto) de 1962 reçoit le V12 Colombo en position longitudinale avant. La [fiche du 168 Comp/62](https://a1.myautoworld.com/3087) fournit les caractéristiques retenues pour cette version. Ferrari présente aussi [l’ensemble moteur et boîte](https://store.ferrari.com/en-us/cavallino/collectibles/replica-and-scale-models/engines/ferrari-250-gto-engine-and-gearbox-model-in-14-scale-LA0I2f11.html) à l’échelle 1/4.

| Caractéristique | Valeur |
| --- | --- |
| Angle entre les deux bancs | 60° |
| Alésage × course | 73 × 58,8 mm |
| Cylindrée publiée | 2 953,21 cm³ |
| Rapport volumétrique | 9,8 pour 1 |
| Puissance retenue | 221 kW, soit 300 ch, à 7 400 tr/min |
| Admission | Six carburateurs double corps Weber 38 DCN |
| Culasses | Un arbre par banc et deux soupapes par cylindre |
| Allumage | Une bougie par cylindre, deux bobines, deux allumeurs |
| Lubrification | Carter sec |

La [planche de The Car](https://static1.squarespace.com/static/55b17431e4b07de0642552ee/t/577f278a2994caa7930e609d/1467950997436/1985-00_The_Car.pdf#page=3) décrit les sept paliers et la boîte accolée au moteur. Elle indique d’autres valeurs de compression et de régime de puissance maximale. La maquette conserve celles de la fiche du 168 Comp/62.

## Cycle et distribution

Le [manuel de la 250 GT de 1962](https://www.manualslib.com/manual/4045042/Ferrari-250-Gt-1962.html) décrit la commande par chaîne et culbuteurs aux pages 37 et 41. Le modèle anime une boucle triangulaire reliant un pignon de seize dents à deux roues de trente-deux dents. Les cames et les culbuteurs suivent la même loi simplifiée de levée. Le profil de contact et le nombre de maillons ne constituent pas des cotes d’atelier.

La [photographie d’un V12 Colombo de 250 Cabriolet](https://silodrome.com/ferrari-colombo-v12/) montre la séquence 1–7–5–11–3–9–6–12–2–8–4–10. L’animation reprend cette séquence familiale. La vérification ne porte pas sur un numéro de châssis particulier. Les paires 1 et 7 à 6 et 12 ont leurs bielles côte à côte sur chacun des six manetons.

## Transmission et limites

Le [règlement SCCA de 1967, page 259](https://www.svocop.com/Articles/2013UpdatedVintageGCRRuleBook.pdf#page=259) répertorie pour la 250 GTO les cinq rapports de 2,22, 1,56, 1,25, 1,11 et 1,00. La cinquième est en prise directe. Les couples de pont admis vont de 3,67 à 4,85. Le pont arrière et l’arbre longitudinal restent hors du modèle.

Une unité du modèle correspond à 31 mm. Les hypothèses géométriques comprennent une bielle de 115 mm, un entraxe de 85 mm et un décalage longitudinal de 18,6 mm entre les rangées. Le dessin des carters, des accessoires, des circuits et de la distribution vise à rendre leurs fonctions lisibles. Chaque banc possède une sortie d’échappement regroupée. La réserve d’huile, le radiateur, les silencieux et les organes internes des cuves sont omis.

Depuis le répertoire de l’application, exécuter `node --test tests/ferrari-250.test.mjs` pour contrôler la géométrie, les soupapes, la transmission et les douze trajectoires sur deux tours.
