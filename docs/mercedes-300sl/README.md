# Mercedes 300 SL · M 198 I

[Ouvrir la maquette](http://127.0.0.1:3271/?moteur=mercedes-300sl) · [Dossier illustré](../../app/simulation/mercedes-300sl/references.json) · [Tests mécaniques](../../tests/mercedes-300sl.test.mjs)

![Coupé W 198, six longs conduits d’admission et ventilateur frontal](../../public/images/mercedes-300sl/1000.jpg)

Le [coupé papillon présenté en 1954](https://media.mercedes-benz.com/en/article/35d4b3c7-87e9-4c0a-a536-7c4964268f72) reçoit le six-cylindres M 198 I à injection directe. La [fiche du 300 SL-Club Deutschland](https://300sl-club.mercedes-benz-clubs.com/300-sl/informationen-zum-w-198-300-sl-coupe/) identifie la variante 198.980 de 2 996 cm³. Avec un alésage de 85 mm, une course de 88 mm et un rapport volumétrique de 8,55 pour 1, elle développe 215 ch à 5 800 tr/min.

## Lire la distribution

![Coupe de la rangée de cylindres et du vilebrequin](../../public/images/mercedes-300sl/1001.jpg)

- Le cylindre 1 se trouve côté ventilateur. Les pistons 1 et 6 arrivent ensemble au point mort haut. Placez le premier à 360°, puis revenez à 0° pour voir les deux cylindres échanger leurs rôles. La [brochure de 1955](https://www.longstonetyres.co.uk/media/wysiwyg/longstone/english-website/mercedes/300/300-sl-gullwing/mercedes-300-sl-1955-international.pdf#page=7) donne l’ordre d’allumage 1, 5, 3, 6, 2, 4.
- En vue Distribution, suivez la chaîne à double rangée. Son grand pignon entraîne l’unique arbre à cames à demi-vitesse. Les douze culbuteurs transmettent les levées aux soupapes. Le vilebrequin repose sur sept paliers et l’arbre à cames sur quatre.
- La boîte mécanique compte quatre rapports de 3,34, 1,97, 1,39 et 1. Le pont arrière reste hors champ.

## Distinguer l’injection et l’allumage

![Pièces du moteur en vue éclatée](../../public/images/mercedes-300sl/1002.jpg)

En vue éclatée, repérez les six raccords sur la [pompe d’injection Bosch](https://www.bosch.com/stories/the-history-of-the-bosch-gasoline-injection/). Les conduites métalliques aboutissent aux injecteurs latéraux vissés dans le bloc. L’essence entre directement dans le cylindre pendant l’admission. L’air seul traverse les six longs conduits en aluminium. Les fils noirs relient l’allumeur aux bougies de la culasse. La pièce `coil` correspond ici à l’antiparasite de chaque bougie.

## Choix de modélisation

- L’angle retenu est de 45° vers la gauche selon le club allemand. Le [Gull Wing Group](https://gullwinggroup.org/content.aspx?club_id=143201&module_id=546532&page_id=22), source du détail des organes et des matériaux, donne 50°. Le moteur entier, les accessoires et les flux suivent la même inclinaison.
- Une unité vaut 36 mm. L’entraxe de 96 mm, la bielle de 150 mm, la hauteur du piston au-dessus de son axe de 36 mm et les levées de 9 et 8,5 mm sont des hypothèses géométriques. La chambre a un toit plat de hauteur équivalente à la course divisée par 7,55. Les têtes de soupapes sont réduites à 38 et 34 mm pour tenir dans cette section simplifiée. La paroi de chaque alésage est démontable pour l’observation.
- Les pignons de 16 et 32 dents illustrent le rapport de distribution. Le cycle idéal dure 720° sans croisement des soupapes. Les contours des carters, le ventilateur et les trajets des tuyaux sont reconstitués. Le réservoir d’huile externe du carter sec reste hors champ. Les débits, pressions et corrections d’avance ne sont pas simulés.
