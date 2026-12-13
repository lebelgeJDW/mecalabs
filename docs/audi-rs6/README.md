# Audi RS 6 Avant C8 · 4.0 TFSI

[Ouvrir la maquette](http://127.0.0.1:3271/?moteur=audi-rs6) · [Examiner la tiptronic](http://127.0.0.1:3271/?moteur=audi-rs6&transmission=1)

![V8 biturbo de la RS 6 Avant](../../public/images/audi-rs6/1000.jpg)

Ce modèle illustre la RS 6 Avant C8 de 600 ch. Le [catalogue Bosch, page 73](https://www.boschaftermarket.com/xrm/media/images/country_specific/no/services_10/download_cen/filter_online_version.pdf#page=73) associe le code DJPB à cette motorisation. Le [dossier Audi du lancement](https://uploads.audi-mediacenter.com/system/production/uploaded_files/15950/file/00f52e48ecf386a2df7f60327d91f2e96ce93a50/de_BasisInfo_RS_6_Avant.pdf?1573802095=&disposition=attachment#page=7) détaille les circuits et l’assistance électrique en 48 V.

## Caractéristiques retenues

La [fiche Audi du 13 juin 2024](https://uploads.audi-mediacenter.com/system/production/car_motorizations/1184/file_en/6124caef9007249169df603b05d8cb70b2982f3f/eTD-Audi-RS6-Avant-TFSI-441kW_240613.pdf?1718380177=&disposition=attachment#page=1) fournit les caractéristiques suivantes.

| Donnée | Valeur |
| --- | --- |
| Architecture | V8 à 90°, deux turbos, injection directe |
| Alésage et course | 86 mm × 86 mm |
| Cylindrée | 3 996 cm³ |
| Puissance | 441 kW, soit 600 ch de 6 000 à 6 250 tr/min |
| Couple | 800 Nm de 2 050 à 4 500 tr/min |
| Rapport volumétrique | 9,7 pour 1 |
| Distribution | 4 arbres à cames, 32 soupapes |
| Boîte | tiptronic à 8 rapports, convertisseur de couple avec pontage |

Le dossier de lancement indique un rapport volumétrique de 10,1 pour 1. La simulation retient 9,7 pour 1 d’après la fiche de la version 441 kW de juin 2024. Les deux valeurs sont donc documentées. Le code DJPB sert de repère pour identifier la famille de modèles de 600 ch.

## Suivre l’air puis les gaz brûlés

Retirez le **Cache RS** et les **Prises d’air des turbos**. Les deux compresseurs se trouvent à l’avant du V, face aux accessoires. Chaque circuit passe par un échangeur puis un papillon avant d’alimenter le côté extérieur d’une culasse. Les injecteurs introduisent directement l’essence dans les chambres.

Sélectionnez **Vue en coupe**, puis affichez l’échappement. Les gaz sortent de la culasse vers le centre du V. Un collecteur à double entrée sépare les impulsions de deux paires de cylindres jusqu’à la turbine. Isolez le rotor du premier banc et comparez-le à celui du second. Les deux arbres tournent en sens opposés, conformément aux [schémas Audi de la famille EA825, pages 73 à 75](https://static.nhtsa.gov/odi/tsbs/2020/MC-10172005-0001.pdf#page=73).

## Comprendre le vilebrequin en croix

![Vilebrequin et chaînes de la RS 6 Avant](../../public/images/audi-rs6/1001.jpg)

Les quatre manetons décrivent deux plans perpendiculaires. Les bielles des cylindres 1 et 5 partagent le premier maneton, celles des cylindres 2 et 6 le deuxième, et ainsi de suite. Les bancs étant inclinés à 90° l’un par rapport à l’autre, les deux pistons d’une paire franchissent leurs points morts hauts à un quart de tour d’écart.

La maquette suit l’[ordre d’allumage publié par Audi pour la famille EA825, page 7](https://static.nhtsa.gov/odi/tsbs/2020/MC-10172005-0001.pdf#page=7). Sur 720° de vilebrequin, une combustion commence tous les 90° selon l’ordre 1–3–7–2–6–5–4–8. Le programme Audi 920493 illustre principalement le moteur CXYA. Les valeurs de puissance et de compression propres à la RS 6 viennent de sa fiche technique.

## Examiner la distribution

![Ensembles du moteur en vue éclatée](../../public/images/audi-rs6/1002.jpg)

En coupe, choisissez **Distribution**. Le plateau d’entraînement s’efface côté boîte. Le pignon du vilebrequin entraîne la roue intermédiaire en sens inverse. Deux chaînes placées dans des plans décalés transmettent ensuite la rotation aux quatre arbres à cames. Chaque arbre tourne à la moitié du régime moteur. Le [schéma Audi, page 31](https://static.nhtsa.gov/odi/tsbs/2020/MC-10172005-0001.pdf#page=31) situe le renvoi et les chaînes.

## Hypothèses et limites

- La géométrie des chambres représente le volume résiduel par une hauteur équivalente de 86 / (9,7 − 1) mm. L’entraxe des cylindres de 96 mm, le décalage entre les bancs de 23 mm, la longueur de bielle de 154 mm et la hauteur d’axe du piston de 30 mm sont des estimations de visualisation.
- Les levées de 9,8 et 9 mm, les profils de cames, les engrenages et le trajet des chaînes sont schématiques. La maquette anime les soupapes directement et garde les huit cylindres actifs. La voiture réelle peut désactiver les cylindres 2, 3, 5 et 8 à charge partielle, comme le décrit [Audi, page 26](https://static.nhtsa.gov/odi/tsbs/2020/MC-10172005-0001.pdf#page=26).
- La position des échangeurs sur les côtés, l’écartement des collecteurs et le regroupement du filtre à particules et du catalyseur facilitent la lecture. Le trajet des gaz jusqu’à chaque volute suit l’ordre d’allumage. Après les turbines, la cadence visuelle du flux est régularisée. Les rotors suivent une vitesse illustrative.
- Le renvoi de distribution entraîne aussi la pompe à eau sur la voiture. La maquette représente sa commande à l’avant avec la courroie et les accessoires. L’alterno-démarreur est visible mais la récupération électrique et la batterie restent hors champ.
- La transmission représente la sortie de boîte. Les essieux, les différentiels et la répartition quattro sont hors champ. Voir le [dossier des transmissions](../transmissions/README.md).
