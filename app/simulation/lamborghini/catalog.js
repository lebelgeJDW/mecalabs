import { transmissionParts } from '../core/transmissions.js'
import { commonParts, createCycle } from '../core/cycle.js'

export const mm = 1 / 40,
  bore = 95 * mm,
  stroke = 76.4 * mm,
  compression = 12.6
export const sign = (n) => (n <= 6 ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 6
export const stagger = 12 * mm
const spec = {
  id: 'lamborghini',
  name: 'Lamborghini Revuelto',
  code: 'L545',
  volume: '6,5 L',
  series: 'Revuelto · 825 ch · V12 à 60°',
  firingOrder: [1, 7, 4, 10, 2, 8, 6, 12, 3, 9, 5, 11],
  pitch: 107 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 148 * mm,
  banks: [
    ['exhaust', 'cat', 'pipe'],
    ['exhaustB', 'catB', 'pipeB'],
  ],
  drivePart: 'pulley',
  driveTags: ['timingCover', 'water', 'pulley', 'oilPump'],
  flyTags: ['fly', 'catB', 'pipe', 'cover'],
  outTags: ['exhaust', 'cat', 'pipe', 'sensor'],
  note: 'Le V12 atmosphérique L545 délivre 825 ch à 9 250 tr/min. Les trois machines électriques portent la puissance combinée à 1 015 ch. La chaîne électrique reste hors du modèle. Les cylindres 1 à 6 et 7 à 12 forment deux bancs à 60°. Chaque paire partage un maneton et les combustions se succèdent tous les 60° de vilebrequin.',
}
export const journalX = (n) => (2.5 - ((n - 1) % 6)) * spec.pitch
export const centerX = (n) => journalX(n) + sign(n) * stagger
export const cycle = { ...createCycle(spec), centerX }
// Rotate bank-local coordinates into the engine frame around the crankshaft.
export function world(n, x, y, z) {
  const a = bankAngle(n)
  return [x, y * Math.cos(a) - z * Math.sin(a), z * Math.cos(a) + y * Math.sin(a)]
}
const transmission = transmissionParts(spec.id)
const parts = {
  intake: [
    'Plénums d’admission',
    'Deux chambres noires surmontent le V. Elles distribuent l’air aux douze conduits, sans turbocompresseur. Retirez-les pour découvrir les conduits individuels.',
    [0, 7, 0],
    [2.65, 11.06, -2.16],
  ],
  cover: [
    'Plaque V12',
    'La plaque centrale porte le drapeau italien et l’ordre d’allumage. Chaque nombre indique le cylindre qui entre en combustion.',
    [-5, 6, 0],
    [-7.43, 10.36, 0],
  ],
  throttle: [
    'Quatre papillons',
    'Deux boîtiers motorisés par côté dosent l’air qui rejoint les plénums. Les conduits allant aux filtres à air sont hors du cadre.',
    [1, 5, 3],
    [4.8, 9.87, -6.33],
  ],
  runners: [
    'Conduits d’admission',
    'Un conduit par cylindre descend entre les deux culasses. Sa géométrie influence le remplissage selon le régime moteur.',
    [0, 5, -2],
    [1, 8.35, -1.7],
  ],
  rail: [
    'Rampes d’injection',
    'Les deux rampes alimentent les injecteurs Bosch. Le carburant est pulvérisé dans les conduits avant les soupapes d’admission.',
    [0, 4, 3],
    [2.9, 7.36, 1.98],
  ],
  coil: [
    'Bobine individuelle',
    'Chaque cylindre possède une bobine au-dessus de la bougie. Le calculateur déclenche ses impulsions dans l’ordre gravé sur la plaque.',
    [0, 4, 0],
    [0, 8.44, 0],
  ],
  harness: [
    'Faisceaux des bobines',
    'Les connecteurs longent chaque couvre-culasse et distribuent les commandes d’allumage aux douze bobines.',
    [0, 3, -4],
    [0, 7.12, -4.9],
  ],
  lid: [
    'Couvre-culasses',
    'Les deux couvercles protègent les quatre arbres à cames et laissent passer les puits de bougies.',
    [0, 4, 0],
    [1, 7.48, 4.52],
  ],
  ...commonParts,
  head: [
    'Culasses',
    'Chaque culasse regroupe six chambres, douze soupapes d’admission et douze d’échappement. Les bougies sont au centre des chambres.',
    [0, 2.4, 0],
    [1.5, 5.2, 4.47],
  ],
  seal: [
    'Joints de culasse',
    'Les deux joints isolent les chambres de combustion et les passages de fluides au sommet de chaque banc.',
    [0, 1.4, 0],
    [2, 4, 4.07],
  ],
  barrel: [
    'Bloc en V à 60°',
    'Les axes de chaque rangée sont inclinés de 30° par rapport à la verticale. Le décalage longitudinal laisse les bielles partager les manetons.',
    [0, -0.8, 0],
    [2.4, 2.51, 3.8],
  ],
  liner: [
    'Paroi du cylindre',
    'Le piston coulisse dans un alésage de 95 mm. La maquette rend cette paroi amovible pour montrer le mouvement du piston.',
    [0, 1.8, 0],
    [0, 4, 1.18],
  ],
  piston: [
    'Piston',
    'La course est de 76,4 mm. À 9 250 tr/min, le piston parcourt en moyenne 23,6 mètres par seconde.',
    [0, 3, 0],
    [0, 0.32, 1.13],
  ],
  pin: [
    'Axe de piston',
    'L’axe permet à la bielle de pivoter sous le piston. Il est parallèle au vilebrequin.',
    [1.2, 2, 0],
    [0.93, 0, 0],
  ],
  rings: [
    'Segments',
    'Les segments limitent le passage des gaz vers le carter et régulent le film d’huile sur la paroi.',
    [0, 3.9, 0],
    [0, 0.43, 1.17],
  ],
  rod: [
    'Bielle',
    'Chaque maneton reçoit deux bielles côte à côte, par exemple celles des cylindres 1 et 7. Leurs pistons atteignent le point mort haut à 60° d’intervalle.',
    [0, 1, 0],
    [0, 1.45, 0.18],
  ],
  crank: [
    'Vilebrequin',
    'Six manetons portent douze bielles. Le vilebrequin accomplit deux tours pendant un cycle de 720°, avec une combustion tous les 60°.',
    [0, -2.1, 0],
    [2.73, 0, 0.4],
  ],
  fly: [
    'Volant moteur',
    'Cette face transmet le couple du V12 à la boîte à double embrayage installée transversalement derrière lui. Le moteur électrique arrière reste hors du cadre.',
    [-5, 0, 0],
    [0, 1, 2.5],
  ],
  pulley: [
    'Poulie de vilebrequin',
    'À l’opposé de la boîte, le nez du vilebrequin entraîne la distribution et porte l’amortisseur de vibrations de torsion.',
    [5, 0, 0],
    [0, 0, 0.3],
  ],
  camL: [
    'Arbre d’admission · banc A',
    'Ses douze cames ouvrent les soupapes d’admission des cylindres 1 à 6. Il tourne à la moitié du régime moteur.',
    [0, 3.2, -2],
    [1, 0, 0],
  ],
  camR: [
    'Arbre d’échappement · banc A',
    'Il commande les douze soupapes extérieures des cylindres 1 à 6.',
    [0, 3.2, 3],
    [1, 0, 0],
  ],
  camLB: [
    'Arbre d’admission · banc B',
    'Cet arbre longe la vallée du V et commande les soupapes d’admission des cylindres 7 à 12.',
    [0, 3.2, 2],
    [1, 0, 0],
  ],
  camRB: [
    'Arbre d’échappement · banc B',
    'Ses douze cames commandent les soupapes d’échappement des cylindres 7 à 12.',
    [0, 3.2, -3],
    [1, 0, 0],
  ],
  chain: [
    'Chaîne · banc A',
    'La boucle du banc 1 à 6 synchronise les deux arbres avec le vilebrequin. Les trajets et le nombre de maillons sont schématiques.',
    [4.4, 0, 1],
    [9.27, 5.42, 4.64],
  ],
  upper: [
    'Chaîne · banc B',
    'Cette boucle décalée dans la profondeur anime les deux arbres des cylindres 7 à 12. Le mouvement reste synchronisé avec le banc A.',
    [3.4, 0, -1],
    [8.8, 5.42, -4.64],
  ],
  timingCover: [
    'Carter de distribution',
    'Le carter en façade ferme la distribution. La commande Distribution en coupe dévoile les quatre pignons et les deux boucles animées.',
    [5.6, 0, 0],
    [9.7, 5.77, 3.44],
  ],
  casing: [
    'Carter inférieur',
    'Ce carter commun aux deux bancs porte les sept paliers du vilebrequin. Les six espaces qui les séparent correspondent aux six manetons, chacun partagé par deux bielles.',
    [0, -3.3, 0],
    [3, -0.93, 2.82],
  ],
  sump: [
    'Carter sec',
    'Un carter peu profond recueille l’huile que les pompes de récupération renvoient vers un réservoir séparé. Ce dernier reste hors du cadre.',
    [0, -5, 0],
    [-2, -2.31, 2],
  ],
  oilPump: [
    'Pompe à huile',
    'Le graissage par carter sec sépare la récupération de l’huile et son alimentation sous pression. Le dessin regroupe les étages de pompage.',
    [3, -4, 2],
    [7.2, -1.62, 3.1],
  ],
  oilFilter: [
    'Filtre à huile',
    'La cartouche retient les particules du circuit de graissage avant le retour de l’huile vers les paliers.',
    [0, -2, -4],
    [3.5, -0.51, -3.67],
  ],
  water: [
    'Pompe à eau',
    'Le liquide absorbe la chaleur dans le bloc et les culasses. Les composants haute tension disposent d’un circuit dédié.',
    [4, 0, -3],
    [9.62, 2.48, -2.68],
  ],
  coolant: [
    'Durites de refroidissement',
    'Ces raccords illustrent le circuit du V12 jusqu’aux liaisons avec les radiateurs du véhicule.',
    [1, -1, -5],
    [2, 1, -4.45],
  ],
}
for (const [suffix, side, bank] of [
  ['', 1, 'A'],
  ['B', -1, 'B'],
]) {
  parts['exhaust' + suffix] = [
    'Collecteur · banc ' + bank,
    'Les conduits extérieurs récupèrent les gaz des six cylindres du banc ' +
      bank +
      '. Leurs courbes et leurs jonctions sont reconstituées.',
    [0, 0, side * 4],
    [1, 2.55, side * 7.7],
  ]
  parts['cat' + suffix] = [
    'Précatalyseurs · banc ' + bank,
    'Quatre précatalyseurs sont placés près du V12. La maquette groupe les éléments de chaque côté sous un habillage thermique.',
    [-2, 1, side * 5],
    [-5, 3.12, side * 7.93],
  ]
  parts['sensor' + suffix] = [
    'Sondes lambda · banc ' + bank,
    'Ces sondes mesurent l’oxygène résiduel pour corriger la richesse et surveiller la dépollution.',
    [-2, 3, side * 4],
    [-5.48, 4.31, side * 8.33],
  ]
  parts['pipe' + suffix] = [
    'Tube de sortie · banc ' + bank,
    'Le tube rejoint l’échappement arrière. Le panache indique le sens des gaz à la limite du modèle, en amont du silencieux.',
    [-5, 0, side * 3],
    [-9.87, 3.31, side * 7.17],
  ]
}
Object.assign(parts, transmission)
export const catalog = { transmission, ...spec, ...cycle, parts, order: Object.keys(parts) }
