import { transmissionParts } from '../core/transmissions.js'
import { commonParts, createCycle } from '../core/cycle.js'

export const mm = 2.375 / 84.5,
  bore = 84.5 * mm,
  stroke = 92.8 * mm,
  compression = 12.5
export const bankSize = 5,
  stagger = 11.2 * mm
export const sign = (n) => (n <= bankSize ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 4
const spec = {
  id: 'audi-r8',
  name: 'Audi R8 V10',
  code: 'BUJ',
  volume: '5,2 L FSI',
  series: 'Type 42 · 525 ch · V10 à 90°',
  firingOrder: [1, 6, 5, 10, 2, 7, 3, 8, 4, 9],
  pitch: 90 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 154 * mm,
  maxLift: [11 * mm, 10 * mm],
  banks: [
    ['exhaust', 'cat', 'pipe'],
    ['exhaustB', 'catB', 'pipeB'],
  ],
  drivePart: 'pulley',
  driveTags: ['belt', 'alternator', 'pulley', 'ac'],
  flyTags: ['timingCover', 'fly', 'catB', 'throttle'],
  outTags: ['exhaust', 'cat', 'pipe', 'sensor'],
  intakeTags: ['cover', 'intake', 'throttle', 'lid'],
  note: 'Le V10 atmosphérique de la R8 de première génération délivre 525 ch à 8 000 tr/min. Dans la vue en coupe, comparez les cylindres 1 et 6. Leurs bielles partagent un maneton et leurs combustions se suivent à 90°. Le cylindre 5 prend le relais 54° plus tard. Cette alternance donne au V10 son rythme caractéristique.',
}
export const journalX = (n) => (2 - ((n - 1) % bankSize)) * spec.pitch
export const centerX = (n) => journalX(n) + sign(n) * stagger
// Identical spacing within each bank, 90° between opposite rods on the same throw.
const phaseOffset = (n) => {
  const slot = spec.firingOrder.indexOf(n)
  return Math.floor(slot / 2) * 144 + (slot % 2) * 90
}
const localAngle = (angle, n) => (((angle - phaseOffset(n)) % 720) + 720) % 720
export const cycle = { ...createCycle(spec), centerX, phaseOffset, localAngle }
export function world(n, x, y, z) {
  const a = bankAngle(n)
  return [x, y * Math.cos(a) - z * Math.sin(a), z * Math.cos(a) + y * Math.sin(a)]
}

const transmission = transmissionParts(spec.id)
transmission.clutch[0] = 'Embrayage bidisque à sec'
transmission.clutch[1] =
  'Deux disques transmettent les 530 Nm du V10 à la boîte manuelle. Le modèle regroupe les deux disques en un seul élément démontable.'
const parts = {
  intake: [
    'Plénums d’admission',
    'Deux chambres argentées distribuent l’air admis par les papillons. Retirez-les pour suivre les dix conduits qui descendent vers les culasses.',
    [0, 6, 0],
    [2.5, 10.68, -2.62],
  ],
  cover: [
    'Plaque V10 FSI',
    'Cette garniture centrale masque le passage des câbles et des conduites entre les deux volumes d’admission.',
    [0, 9, 0],
    [-0.32, 10.91, 0],
  ],
  throttle: [
    'Deux papillons motorisés',
    'Chaque papillon commande l’arrivée d’air vers un banc de cinq cylindres. Les calculateurs synchronisent les deux ouvertures.',
    [-4, 3, -4],
    [-7.51, 9.79, -2.74],
  ],
  airDuct: [
    'Manchons et débitmètres',
    'Dans chaque conduit, un débitmètre mesure la masse d’air aspirée. Le moteur respire à la pression atmosphérique, sans turbo.',
    [-4, 2, 5],
    [-8.75, 9.2, -4.37],
  ],
  runners: [
    'Dix conduits d’admission',
    'Les volets de turbulence orientent l’air à l’entrée des culasses. Sur la maquette, les commandes des volets restent fixes.',
    [0, 4, -2],
    [0.12, 8.48, -3.95],
  ],
  rail: [
    'Rampes haute pression',
    'Chaque rampe dessert les cinq injecteurs directs de son banc. Les conduites métalliques transportent le carburant sous pression.',
    [2, 3, -3],
    [3.1, 7.23, -2.18],
  ],
  lid: [
    'Couvre-culasses',
    'Les couvercles protègent les arbres à cames et les linguets à rouleaux. Leurs dix puits laissent passer les bobines.',
    [0, 3, -4],
    [2.28, 7.42, -6.14],
  ],
  coil: [
    'Bobine individuelle',
    'Une bobine par cylindre élève la tension pour déclencher l’étincelle entre les électrodes de la bougie.',
    [0, 4, 0],
    [0, 9.77, 0.04],
  ],
  harness: [
    'Faisceaux des bobines',
    'Les connecteurs desservent les cinq bobines de chaque banc. Un calculateur par banc coordonne injection et allumage.',
    [0, 5, 3],
    [2.71, 7.34, 6.03],
  ],
  ...commonParts,
  injector: [
    'Injecteur direct FSI',
    'Le nez de l’injecteur entre dans la chambre près des soupapes d’admission. L’essence se mélange à l’air dans le cylindre.',
    [0, 3, -2],
    [0, 1.56, 0],
  ],
  head: [
    'Culasses à vingt soupapes',
    'Chaque culasse réunit cinq chambres, vingt soupapes et deux arbres à cames. Les linguets réels sont omis pour dégager la vue des cames.',
    [0, 2.4, 0],
    [1.44, 4.24, 6.43],
  ],
  barrel: [
    'Bloc aluminium-silicium',
    'Deux rangées de cinq cylindres forment un angle de 90°. Les cristaux de silicium de l’alliage résistent au frottement des segments.',
    [0, -1.89, 0],
    [2.23, 2.1, 4.39],
  ],
  liner: [
    'Surface d’alésage',
    'Le piston coulisse dans un alésage de 84,5 mm. La maquette sépare la surface du bloc pour rendre le déplacement visible.',
    [0, 1.8, 0],
    [0, 4, 1.18],
  ],
  piston: [
    'Piston en aluminium forgé',
    'La course de 92,8 mm donne une vitesse moyenne de 26,9 m/s au régime maximal de 8 700 tr/min.',
    [0, 3, 0],
    [0, 0.36, 1.138],
  ],
  rings: [
    'Segments',
    'Les segments limitent le passage de gaz vers le carter et règlent l’épaisseur du film d’huile sur la paroi.',
    [0, 3.8, 0],
    [0, 0.45, 1.17],
  ],
  pin: [
    'Axe de piston',
    'L’axe permet au pied de la bielle de pivoter pendant les montées et descentes du piston.',
    [1.2, 2, 0],
    [0.93, 0, 0],
  ],
  rod: [
    'Bielle en acier forgé',
    'La tête de bielle suit le maneton. Deux bielles de bancs opposés se côtoient sur chacun des cinq manetons.',
    [0, 1, 0],
    [0, 1.45, 0.18],
  ],
  crank: [
    'Vilebrequin à manetons communs',
    'Les cinq manetons portent chacun deux bielles. Les intervalles entre combustions alternent entre 90° et 54° sur deux tours.',
    [0, -2.1, 0],
    [2.61, 0, 0.4],
  ],
  casing: [
    'Cadre de paliers',
    'Le cadre inférieur réunit les supports des paliers du vilebrequin. Des inserts en fonte limitent la dilatation locale du carter en aluminium.',
    [0, -3.3, 0],
    [3, -0.93, 2.82],
  ],
  sump: [
    'Plaque de récupération d’huile',
    'Sous le vilebrequin, une plaque recueille l’huile qui retourne au réservoir séparé. Le carter sec réduit la hauteur du groupe moteur.',
    [0, -6, 0],
    [2.58, -2.17, 1.77],
  ],
  oilPump: [
    'Pompes à huile et à eau',
    'Le module extérieur réunit la récupération et la mise en pression de l’huile avec la pompe à eau. L’entraînement auxiliaire par chaîne reste hors de la coupe.',
    [-1, -3, 4],
    [-3.14, -1.03, 3.73],
  ],
  oilFilter: [
    'Filtre à huile',
    'La cartouche retient les impuretés en suspension dans l’huile avant le retour aux paliers.',
    [0, -2, -4],
    [1.5, -0.4, -4.61],
  ],
  coolant: [
    'Circuit de refroidissement',
    'La pompe commune au module d’huile fait circuler le liquide entre le bloc, les culasses et les radiateurs avant. Les durites s’arrêtent ici aux raccords.',
    [1, -1, 5],
    [2, 0.72, 4.31],
  ],
  fly: [
    'Volant moteur',
    'Le volant régularise la rotation et transmet le mouvement à l’embrayage bidisque de la version manuelle.',
    [-5, 0, 0],
    [0, 1, 1.85],
  ],
  timingCover: [
    'Carter arrière de distribution',
    'Du côté du volant moteur, ce carter ferme le passage des chaînes. La vue Distribution permet de les observer en mouvement.',
    [-5, 0, 0],
    [-8.41, 5.75, -5.72],
  ],
  pulley: [
    'Poulie de vilebrequin',
    'La poulie à gorges transmet la rotation du vilebrequin à la courroie des accessoires.',
    [5, 0, 0],
    [0.81, 0, 0.3],
  ],
  belt: [
    'Courroie des accessoires',
    'La maquette montre un circuit simplifié entre le vilebrequin, l’alternateur et le compresseur de climatisation.',
    [4, 0, 2],
    [7.42, 1.36, 4.12],
  ],
  alternator: [
    'Alternateur',
    'L’alternateur transforme une partie de la puissance mécanique en énergie électrique pour le réseau de bord.',
    [3, 1, 5],
    [7.42, 0.51, 4.52],
  ],
  ac: [
    'Compresseur de climatisation',
    'Le compresseur reçoit son mouvement par la courroie et comprime le fluide frigorigène.',
    [3, -2, -3],
    [7.42, 0.6, -4.12],
  ],
  tension: [
    'Galet tendeur',
    'Le galet maintient la tension de la courroie et guide son passage devant le moteur.',
    [4, 2, 1],
    [7.42, 3.31, 0.45],
  ],
}
for (const id of ['inlet', 'inletB'])
  parts[id] = [
    parts[id][0],
    'En descendant, le piston aspire l’air frais par les deux soupapes d’admission. L’essence arrive séparément par injection directe.',
    ...parts[id].slice(2),
  ]
for (const [suffix, s, bank, range] of [
  ['', 1, 'A', '1 à 5'],
  ['B', -1, 'B', '6 à 10'],
]) {
  parts['camL' + suffix] = [
    'Arbre d’admission · banc ' + bank,
    'Les dix cames ouvrent les soupapes d’admission des cylindres ' +
      range +
      '. Le déphaseur peut décaler le calage sur 42° de vilebrequin. La visualisation garde un réglage fixe.',
    [0, 3.2, -2 * s],
    [1, 0, 0],
  ]
  parts['camR' + suffix] = [
    'Arbre d’échappement · banc ' + bank,
    'Les cames ouvrent les dix soupapes d’échappement du banc. Sur le moteur réel, du sodium dans les soupapes facilite le transfert de chaleur.',
    [0, 3.2, 3 * s],
    [1, 0, 0],
  ]
  parts[suffix ? 'upper' : 'chain'] = [
    suffix ? 'Chaîne du banc B' : 'Chaîne primaire et banc A',
    'La chaîne primaire entraîne les deux renvois. Chaque chaîne de banc relie ensuite son renvoi aux deux déphaseurs. Les arbres tournent à la moitié du régime moteur.',
    [-4, 0, s],
    [-7.72, 5.29, 5.58 * s],
  ]
  parts['exhaust' + suffix] = [
    'Collecteur · banc ' + bank,
    'Les cinq conduits recueillent les gaz des cylindres ' +
      range +
      '. La maquette regroupe leur sortie avant le catalyseur.',
    [0, 0, 4 * s],
    [1, 2.77, 8.09 * s],
  ]
  parts['cat' + suffix] = [
    'Catalyseurs · banc ' + bank,
    'Les catalyseurs trois voies transforment le monoxyde de carbone, les hydrocarbures et les oxydes d’azote. Un seul corps représente ici chaque ensemble.',
    [-2, 1, 5 * s],
    [-8.32, 3.08, 8.39 * s],
  ]
  parts['sensor' + suffix] = [
    'Sondes lambda · banc ' + bank,
    'Les mesures d’oxygène en amont et en aval des catalyseurs permettent de corriger la richesse et de contrôler la dépollution. Deux sondes par banc sont représentées.',
    [-2, 3, 4 * s],
    [-7.17, 3.63, 8.3 * s],
  ]
  parts['pipe' + suffix] = [
    'Sortie d’échappement · banc ' + bank,
    'La ligne écourtée se termine après le catalyseur pour laisser la boîte visible. Le panache indique la direction de sortie des gaz.',
    [-5, 0, 3 * s],
    [-10.76, 3.31, 7.17 * s],
  ]
}
Object.assign(parts, transmission)
export const catalog = { transmission, ...spec, ...cycle, parts, order: Object.keys(parts) }
