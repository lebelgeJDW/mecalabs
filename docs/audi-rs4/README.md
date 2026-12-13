# Audi RS 4 B7 · V8 FSI BNS

[Ouvrir la berline dans MécaLab](http://127.0.0.1:3271/?moteur=audi-rs4)

![Vue d’ensemble du V8 BNS](../../public/images/audi-rs4/1000.jpg)

La maquette représente la deuxième génération de RS 4, avec son V8 atmosphérique et sa boîte manuelle à six rapports. Le moteur développe 430 Nm à 5 500 tr/min et 309 kW (420 ch) à 7 800 tr/min. À la limite de 8 250 tr/min, la vitesse moyenne du piston atteint 25,52 m/s, soit deux courses de 92,8 mm par tour multipliées par 8 250/60. [Historique Audi Sport](https://www.audi.com/en/on-a-different-level-the-audi-rs-4-avant-14951/legendary-the-history-14958) et [Audi, programme d’autoformation 377, p. 8](https://www.vag-technique.fr/ext_files/ssp/vw/SSP_377_Audi_4.2-litre_V8_FSI_engine_EN.pdf#page=8).

## Suivre l’air

1. Retirer la plaque RS 4 pour observer le collecteur entre les rangées de cylindres. L’air arrive par le [papillon à l’arrière du collecteur](https://workshop-manuals.com/audi/rs_4_quattro_sedan/v8-4.2l_%28bns%29/powertrain_management/relays_and_modules_powertrain_management/relays_and_modules_computers_and_control_systems/electronic_throttle_control_module/component_information/locations/engine_rear_view/page_3193/).
2. Isoler le papillon de 90 mm, puis les volets de turbulence. Le papillon dose le débit total. Les volets orientent l’air à faible charge. Les conduits du BNS ont une longueur fixe. Audi distingue cette admission de celle du Q7 BAR dans le [programme 377, p. 23 à 25](https://www.vag-technique.fr/ext_files/ssp/vw/SSP_377_Audi_4.2-litre_V8_FSI_engine_EN.pdf#page=25).
3. En coupe, choisir un cylindre et activer l’échappement. Chaque banc possède quatre tubes séparés jusqu’à leur jonction. Le précatalyseur et le catalyseur principal emploient des supports métalliques. La maquette réunit les deux dans un seul boîtier par banc et raccourcit les sorties. Les silencieux et les clapets terminaux restent hors champ. [Audi, programme 377, p. 31 à 33](https://www.volkspage.net/technik/ssp/ssp/SSP_377.pdf#page=31).

## Mesures et cinématique

![Coupe longitudinale](../../public/images/audi-rs4/1001.jpg)

| Paramètre | Valeur de la maquette |
| --- | --- |
| Architecture | V8 à 90°, cinq paliers, quatre manetons communs |
| Alésage et course | 84,5 et 92,8 mm |
| Cylindrée nominale | 4 163 cm³ |
| Rapport volumétrique | 12,5 pour 1 |
| Entraxe des cylindres | 90 mm |
| Décalage axial des bancs | 18,5 mm |
| Entraxe de bielle | 154 mm |
| Ordre d’allumage | 1 → 5 → 4 → 8 → 6 → 3 → 7 → 2 |

Les valeurs viennent des [tableaux et dessins Audi, programme 377, p. 8 à 11](https://www.vag-technique.fr/ext_files/ssp/vw/SSP_377_Audi_4.2-litre_V8_FSI_engine_EN.pdf#page=9). Chaque rangée se décale de 9,25 mm par rapport au centre des manetons. À l’écran, choisir les cylindres 1 puis 5 permet de comparer deux pistons entraînés par le même maneton.

## Quatre chaînes sur deux plans

![Vue éclatée](../../public/images/audi-rs4/1002.jpg)

Dans **Vue en coupe → Distribution**, la chaîne A entraîne deux pignons doubles. Les chaînes B et C commandent deux arbres à cames par banc. La chaîne D entraîne les auxiliaires. Le [programme 377, p. 14 à 16](https://www.vag-technique.fr/ext_files/ssp/vw/SSP_377_Audi_4.2-litre_V8_FSI_engine_EN.pdf#page=14) montre le schéma général sur le moteur Q7 et précise séparément les nombres de dents de la version à haut régime.

La réduction de moitié des arbres à cames donne un pignon de vilebrequin de 25 dents par calcul. Le premier étage transmet 25/38 du régime moteur, le second 19/25 du régime intermédiaire. Leur produit donne exactement 1/2. Les deux chaînes supérieures forment une seule pièce démontable. Les positions des renvois, les nombres de maillons et les pignons de la chaîne D sont illustratifs. Le module des pompes et du compresseur est réduit à sa roue d’entrée.

Les soupapes utilisent une levée de 11 mm. Chaque ouverture dure 180° dans le lecteur pédagogique, contre des durées annoncées de 230° à l’admission et 220° à l’échappement sur le BNS. Les linguets à rouleau et la commande hydraulique des déphaseurs sont omis. Les volets restent fixes. La hauteur du piston, les dimensions des carters et les accessoires sont des reconstitutions.

Le [dossier des transmissions](../transmissions/README.md#audi) reprend les rapports de la [fiche technique Audi RS 4 2007](https://www.audiworld.com/model/rs4/07/07AudiRS4_TechSpecs.pdf#page=1). Les deux masses du volant restent solidaires et la répartition quattro entre les essieux est hors du modèle.

## Contrôle

Depuis le dossier `app/`, lancer `node --test tests/audi-rs4.test.mjs` pour contrôler les dimensions, le calage des deux bancs, les passages d’échappement, les quatre chaînes et l’indépendance des deux lignes de gaz.
