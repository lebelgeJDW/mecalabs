# Ferrari 458 Italia · F136 FB

[Ouvrir la 458 Italia](/?moteur=ferrari-458). En vue complète, retirez les plénums rouges pour découvrir les huit conduits et les rampes haute pression. En coupe, la vue **Distribution** montre les deux chaînes en mouvement. En vue éclatée, isolez le silencieux pour distinguer la sortie centrale des deux voies à clapet.

## Caractéristiques de la version de route

Les données de série proviennent du [manuel Ferrari, page 27](https://www.manualslib.com/manual/900232/Ferrari-458-Italia.html?page=27) et de la [brochure de présentation Ferrari 458 Italia](https://manuals.plus/m/ebb3d97c14d82502caf00d05052a3ed531456f8ded5133ae48288da5f80a8bdf).

| Élément | Valeur |
| --- | --- |
| Architecture | V8 à 90° atmosphérique, position centrale arrière, vilebrequin plat |
| Alésage et course | 94 × 81 mm |
| Cylindrée annoncée | 4 499 cm³ |
| Rapport volumétrique | 12,5 pour 1 |
| Puissance maximale | 570 ch à 9 000 tr/min |
| Couple maximal | 540 Nm à 6 000 tr/min |
| Distribution | Quatre arbres à cames, 32 soupapes, calage variable à l’admission et à l’échappement |
| Injection | Essence, injection directe à 200 bar, possibilité de fractionner la dose |
| Lubrification | Carter sec avec une pompe de pression à cylindrée variable et quatre pompes de récupération |

Les cotes de 94 × 81 mm donnent une cylindrée calculée de 4 496,98 cm³. La simulation emploie ces dimensions et la fiche affiche la valeur publiée par Ferrari. À 9 000 tr/min, le piston effectue 150 allers-retours par seconde, soit une vitesse moyenne de 24,3 m/s.

## Assemblage et cinématique

La [vidéo de montage de Ferrari](https://www.youtube.com/watch?v=F4uSn-0Qfjg) et les [planches de pièces de la 458 européenne](https://www.eurospares.co.uk/ferrari/458/458-italia-europe/part-diagrams) permettent de repérer les sous-ensembles. Les cylindres du premier banc portent les numéros 1 à 4. Le second regroupe les cylindres 5 à 8. Leurs bielles partagent les quatre manetons par paires 1–5, 2–6, 3–7 et 4–8. La maquette retient la séquence 1–5–3–7–4–8–2–6 [indiquée pour la famille F136](https://bmwchofu-blog.tomeiyokohama-bmw.co.jp/241/). Une combustion commence tous les 90° de vilebrequin, en alternant les bancs.

La [fiche technique SCCA de la 458 Italia GT3, section 2.G](https://www.scribd.com/document/944013920/Ferrari-458-VTS-Ver2) sert de référence pour l’entraxe de bielle de 144 mm. Cette valeur est une hypothèse pour la version routière. Une unité de scène vaut 39,6 mm. Les cylindres sont espacés de 110 mm avec un décalage axial de 23,6 mm entre les rangées. La hauteur de piston au-dessus de son axe est estimée à 27 mm. Les soupapes adoptent des diamètres indicatifs de 36,5 et 31 mm et des levées de 10,5 et 9,5 mm. Les pignons de 16 et 32 dents conservent le rapport de distribution avec un tracé de chaîne simplifié. Le calage reste fixe pour la lecture du cycle de 720°.

## Circuits et limites

Le [dossier technique de lancement](https://www.pistonheads.com/news/general-pistonheads/ferrari-458-italia/20627) détaille les circuits et le calage. Les papillons à l’entrée des plénums régulent le débit d’air. Les trois volets entre les plénums modifient l’accord acoustique de l’admission selon quatre configurations sur la voiture. La maquette les présente dans une position fixe. Les rampes alimentent huit injecteurs directs. La simulation représente les volumes de gaz sans modéliser les jets de carburant.

Les deux collecteurs rejoignent chacun un catalyseur et une voie directe. Les clapets restent ouverts et les panaches apparaissent sur les sorties extérieures. Le silencieux et la conduite centrale se retirent ensemble. Le tracé des tubes est raccourci. Les cinq pompes à huile sont regroupées. Le réservoir séparé et les radiateurs avant sont hors champ.

La [documentation technique Ferrari, page 740](https://www.manualslib.com/manual/1584687/Ferrari-458-Italia.html?page=740) donne les sept rapports de la boîte F1 DCT (3,077, 2,185, 1,626, 1,286, 1,028, 0,839 et 0,693) et la réduction finale de 5,143. La représentation sépare l’embrayage des rapports pairs de celui des rapports impairs.

Depuis la racine de l’application, exécuter `node --test tests/ferrari-458.test.mjs` pour contrôler les cotes, le mouvement des bielles, les deux chaînes, les soupapes, les buses et les deux circuits de gaz.
