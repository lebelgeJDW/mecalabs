# Porsche 917 K · Type 912/00 · Le Mans 1970

Ouvrir [la maquette](/?moteur=porsche-917). La 917 K n° 23 de Hans Herrmann et Richard Attwood a offert à Porsche [sa première victoire au classement général des 24 Heures du Mans](https://newsroom.porsche.com/christophorus/en/2019/390/market-great-britain-natural-born-winner-917-k-17047.html).

## Cotes et architecture

- [La fiche de la n° 23](https://24h-en-piste.com/fr/AfficherDetails.php?Annee=1970&Numero=23&Type=Course) donne l’alésage de 85 mm, la course de 66 mm, le rapport volumétrique de 10,5 à 1 et les 8 paliers. Le calcul 12 × π × 85² × 66 / 4 donne 4 494 cm³ après arrondi.
- [Hans Mezger décrit la disposition en V à 180°](https://www.auto-motor-und-sport.de/oldtimer/porsche-917-motor-kraftwerk-ohne-gleichen/). Les cylindres opposés ont deux bielles côte à côte sur le même maneton. Un décalage d’un demi-tour entre leurs points morts hauts en découle.
- [La brochure Porsche de 1969](https://www.stuttcars.com/wp-content/uploads/2025/02/Porsche-917-1969-INT-.pdf#page=5) précise la prise de mouvement de la turbine horizontale, la pompe d’injection à douze éléments, les bielles en titane et la lubrification par carter sec. Sa boîte à cinq rapports précède [la version à quatre rapports choisie par Attwood au Mans en 1970](https://www.motorsportmagazine.com/archive/article/october-2008/74/lunch-richard-attwood/).
- [L’Automobile Club de l’Ouest](https://www.24h-lemans.com/en/news/917-exhibition-a-12-cylinder-powerhouse-54515) distingue le 4,5 litres de 1970 du moteur de 4 907 cm³ victorieux en 1971.

## Hypothèses et contrôle

L’échelle est de 36 mm par unité. Les hypothèses de construction comprennent une bielle de 132 mm entre axes, un entraxe de 105 mm, un décalage entre les bancs de 22 mm et un espace additionnel de 40 mm au centre. Les profils des cames, les conduits, les câbles, les carters et les ailettes traduisent les fonctions des pièces. La vue Distribution dégage les six cylindres côté nez du vilebrequin. Le pignon de 16 dents commande les roues de 32 dents par trois intermédiaires de chaque côté. Le rapport de vitesse des arbres à cames est de 1/2. Les dentures et le régime de turbine sont illustratifs.

L’ordre retenu pour l’animation est 1–9–5–7–3–11–6–10–2–12–4–8. Il garantit 60° entre deux combustions et des manetons communs aux cylindres opposés. La séquence réelle de la n° 23 n’a pas été établie. La maquette regroupe les bougies par paire et les pompes à huile en un ensemble. L’arbre intermédiaire de sortie est omis. La transmission commune à MécaLab présente un embrayage simplifié et des rapports illustratifs.

Depuis le répertoire de l’application, exécuter `node --test tests/porsche-917.test.mjs` pour contrôler les manetons, les soupapes, l’échappement, la turbine et la visibilité des pièces dans les différentes vues.
