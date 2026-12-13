import { transmissionParts } from '../core/transmissions.js'
import { commonParts, createCycle } from '../core/cycle.js'

export const mm = 1 / 41.25
export const bore = 98 * mm
export const stroke = 76 * mm
export const compression = 12
export const halfAngle = 34
export const bankSize = 5
export const stagger = 12 * mm
export const sign = (n) => (n <= bankSize ? 1 : -1)
export const bankAngle = (n) => (sign(n) * halfAngle * Math.PI) / 180

const spec = {
  id: 'porsche-gt',
  name: 'Porsche Carrera GT',
  code: 'M80.01',
  volume: '5,7 L',
  series: 'Type 980 · 612 ch · V10 à 68°',
  firingOrder: [1, 6, 3, 8, 5, 10, 4, 9, 2, 7],
  pitch: 110 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 147 * mm,
  maxLift: [11.8 * mm, 10.5 * mm],
  banks: [
    ['exhaust', 'cat', 'pipe'],
    ['exhaustB', 'catB', 'pipeB'],
  ],
  drivePart: 'pulley',
  intakeTags: ['throttle','intake','oilFilter','cover'],
  driveTags: ['alternator', 'water', 'pulley', 'ac'],
  flyTags: ['fly', 'catB', 'pipe', 'cover'],
  outTags: ['exhaust', 'cat', 'pipe', 'sensor'],
  note: 'Le V10 de la Carrera GT développe 612 ch à 8 000 tr/min et 590 Nm à 5 750 tr/min. Dans chaque paire, les bielles des deux bancs partagent un maneton. L’angle de 68° entre les bancs explique le rythme irrégulier de l’allumage. Entre deux combustions, le vilebrequin parcourt alternativement 68° et 76°.',
}
export const journalX = (n) => (2 - ((n - 1) % bankSize)) * spec.pitch
export const centerX = (n) => journalX(n) + sign(n) * stagger

// One shared throw per pair. Successive ignitions in a given bank are 144° apart.
const phaseOffset = (n) => {
  const i = spec.firingOrder.indexOf(n)
  return Math.floor(i / 2) * 144 + (i % 2) * 2 * halfAngle
}
const localAngle = (global, n) => (((global - phaseOffset(n)) % 720) + 720) % 720
export const cycle = { ...createCycle(spec), centerX, phaseOffset, localAngle }
export function world(n, x, y, z) {
  const a = bankAngle(n)
  return [x, y * Math.cos(a) - z * Math.sin(a), z * Math.cos(a) + y * Math.sin(a)]
}

const transmission = transmissionParts(spec.id)
transmission.clutch[0] = 'Embrayage céramique PCCC'
transmission.clutch[1] =
  'Deux disques de 169 mm réduisent l’inertie et permettent d’abaisser le vilebrequin. La coupe les regroupe en un disque pédagogique.'
transmission.primary[1] =
  'Sur la G80, un renvoi conique transmet le couple à la pignonnerie transversale. Le dessin déplie cette liaison pour montrer les six rapports.'
const parts = {
  intake: [
    'Plénums d’admission',
    'Chaque chambre alimente cinq cylindres. Retirez les plénums pour suivre le trajet de l’air jusqu’aux conduits individuels.',
    [0, 7, 0],
    [1, 10.8, -2.36],
  ],
  cover: [
    'Cache central',
    'Entre les deux admissions, ce cache protège les raccords du haut du moteur. Retirez-le pour voir la vallée du V.',
    [3, 5, 0],
    [0, 10.12, 0],
  ],
  throttle: [
    'Papillons motorisés',
    'Chaque banc possède son propre papillon. Deux calculateurs Motronic commandent leur ouverture pour doser l’air admis.',
    [-3, 4, 3],
    [-2.4, 9.12, -4.96],
  ],
  runners: [
    'Conduits d’admission',
    'Dix conduits courbes descendent vers les culasses. L’essence y est pulvérisée en amont des deux soupapes d’admission.',
    [0, 4, -2],
    [0, 7.44, -1.28],
  ],
  rail: [
    'Rampes d’injection',
    'Chaque rampe alimente cinq injecteurs Bosch EV12. Leur orientation guide le jet d’essence vers les soupapes.',
    [0, 3, -4],
    [2.91, 7.06, -2.08],
  ],
  coil: [
    'Bobine individuelle',
    'La bobine placée sur la bougie produit la haute tension qui déclenche l’étincelle.',
    [0, 4, 0],
    [0, 8.48, 0],
  ],
  harness: [
    'Faisceaux d’allumage',
    'Les deux faisceaux relient les dix bobines à leurs commandes. Un calculateur dessert les cylindres 1 à 5, le second les cylindres 6 à 10.',
    [0, 3, -4],
    [0, 6.21, -5.64],
  ],
  lid: [
    'Couvre-culasses',
    'Les deux couvercles protègent les arbres à cames et laissent les puits de bougies accessibles.',
    [0, 4, 0],
    [1, 6.2, 5.63],
  ],
  ...commonParts,
  head: [
    'Culasses',
    'Chaque culasse en aluminium porte vingt soupapes. Les deux rangées de soupapes forment un angle de 21,4° autour des bougies.',
    [0, 2.4, 0],
    [1.5, 4.52, 4.96],
  ],
  seal: [
    'Joints de culasse',
    'Chaque joint assure l’étanchéité des cinq chambres et sépare les circuits d’huile et de liquide de refroidissement.',
    [0, 1.4, 0],
    [2, 3.54, 4.27],
  ],
  barrel: [
    'Bloc en V à 68°',
    'Les deux rangées de cinq cylindres se rejoignent dans le carter supérieur en aluminium. Le plan de joint fermé rigidifie le sommet des cylindres.',
    [0, -0.8, 0],
    [2.4, 2.51, 3.8],
  ],
  liner: [
    'Paroi du cylindre',
    'Chaque alésage de 98 mm reçoit un revêtement au nickel et au carbure de silicium. La maquette sépare cette paroi du bloc pour montrer la course du piston.',
    [0, 1.8, 0],
    [0, 4, 1.18],
  ],
  piston: [
    'Piston forgé',
    'La course de 76 mm donne une vitesse moyenne de 20,3 m/s au régime de puissance maximale, à 8 000 tr/min.',
    [0, 3, 0],
    [0, 0.32, 1.13],
  ],
  pin: [
    'Axe de piston',
    'Logé dans les bossages du piston, cet axe permet au pied de la bielle de pivoter pendant la course.',
    [1.2, 2, 0],
    [0.93, 0, 0],
  ],
  rings: [
    'Segments',
    'Deux segments de compression limitent les fuites de gaz. Le segment racleur dose le film d’huile sur le cylindre.',
    [0, 3.9, 0],
    [0, 0.43, 1.17],
  ],
  rod: [
    'Bielle en titane',
    'Les dix bielles en titane forgé travaillent par paires. Celles des cylindres 1 et 6, par exemple, pivotent sur le même maneton.',
    [0, 1, 0],
    [0, 1.45, 0.18],
  ],
  crank: [
    'Vilebrequin à cinq manetons',
    'Les cinq manetons sont répartis à 72° autour de l’axe du vilebrequin. Six paliers le soutiennent et dix contrepoids équilibrent les masses en rotation.',
    [0, -2.1, 0],
    [2.7, 0, 0.4],
  ],
  fly: [
    'Volant moteur allégé',
    'Le volant de 192 mm transmet le couple à l’embrayage céramique. La souplesse en torsion de l’arbre d’entrée de boîte aide à amortir les vibrations.',
    [-5, 0, 0],
    [0, 1, 1.85],
  ],
  pulley: [
    'Poulie amortisseuse',
    'La poulie entraîne deux courroies. À l’intérieur, une bague d’acier et un gel de silicone atténuent les vibrations de torsion du vilebrequin.',
    [5, 0, 0],
    [0.81, 0, 0.3],
  ],
  timingCover: [
    'Carter de distribution',
    'Ce carter enferme les deux chaînes courtes et les pignons intermédiaires. Choisissez Distribution en coupe pour observer les renvois.',
    [5.6, 0, 0],
    [8.52, 5.77, 3.44],
  ],
  casing: [
    'Demi-carter inférieur',
    'Le demi-carter inférieur porte les six paliers et recueille l’huile aux points d’aspiration. Son fond forme la base du moteur.',
    [0, -3.3, 0],
    [3, -0.93, 2.82],
  ],
  oilPump: [
    'Pompes de récupération',
    'Le graissage par carter sec évacue l’huile de chaque compartiment du vilebrequin. Le réservoir séparé est intégré au carter de boîte sur la voiture.',
    [3, -4, 2],
    [2.6, -1.04, 3.67],
  ],
  oilFilter: [
    'Filtre à huile',
    'La pompe de pression envoie l’huile vers le filtre. Les particules restent dans la cartouche avant que l’huile ne rejoigne les paliers.',
    [0, -2, -4],
    [1.5, -0.4, -4.61],
  ],
  water: [
    'Pompe à eau',
    'Entraînée par la même courroie que l’alternateur, elle fait circuler le liquide de refroidissement dans le bloc et les culasses.',
    [4, 0, 3],
    [9.18, 0.12, 3.32],
  ],
  coolant: [
    'Durites de refroidissement',
    'Ces durites relient le circuit du moteur à celui des radiateurs. Le modèle s’arrête aux raccords.',
    [1, -1, 5],
    [2, 0.72, 4.31],
  ],
  belt: [
    'Courroie d’alternateur',
    'Cette courroie à nervures entraîne l’alternateur et la pompe à eau à partir de la poulie du vilebrequin.',
    [4, 0, 2],
    [8.97, 1.32, 4.76],
  ],
  acBelt: [
    'Courroie de climatisation',
    'La seconde courroie entraîne le compresseur de climatisation et la pompe de direction assistée.',
    [5, 0, -2],
    [9.49, 1.3, -4.71],
  ],
  alternator: [
    'Alternateur',
    'Entraîné par le vilebrequin, cet alternateur de 150 A fournit le courant de bord et recharge la batterie.',
    [3, 1, 5],
    [8.94, 3.27, 5.28],
  ],
  power: [
    'Pompe de direction',
    'La pompe à palettes alimente en fluide sous pression la direction assistée.',
    [3, 0, -4],
    [9.62, 3.35, -5.45],
  ],
  ac: [
    'Compresseur de climatisation',
    'La courroie transmet au compresseur la puissance nécessaire à la circulation du fluide frigorigène.',
    [3, -2, -3],
    [9.52, 0, -4.32],
  ],
  tension: [
    'Galet tendeur',
    'Son bras à ressort maintient la tension de la courroie de l’alternateur et de la pompe à eau.',
    [4, 2, 1],
    [9.12, 3.94, 1.77],
  ],
  acTension: [
    'Galet de climatisation',
    'Ce galet maintient tendue la courroie commune à la climatisation et à la direction assistée.',
    [4, 2, -1],
    [9.65, 3.94, -1.77],
  ],
}

for (const [suffix, side, bank, range] of [
  ['', 1, 'A', '1 à 5'],
  ['B', -1, 'B', '6 à 10'],
]) {
  parts['camL' + suffix] = [
    'Arbre d’admission · banc ' + bank,
    'Les dix cames commandent les soupapes des cylindres ' +
      range +
      '. Le système VarioCam ajuste le calage. La levée maximale atteint 11,8 mm.',
    [0, 3.2, -2 * side],
    [1, 0, 0],
  ]
  parts['camR' + suffix] = [
    'Arbre d’échappement · banc ' + bank,
    'Cet arbre ouvre les dix soupapes d’échappement des cylindres ' +
      range +
      '. Leur levée maximale est de 10,5 mm.',
    [0, 3.2, 3 * side],
    [1, 0, 0],
  ]
  parts[suffix ? 'upper' : 'chain'] = [
    'Chaîne et renvois · banc ' + bank,
    'Une chaîne relie le pignon intermédiaire du bloc à celui de la culasse. Ce dernier entraîne les deux arbres des cylindres ' +
      range +
      ' à la moitié du régime moteur.',
    [4, 0, side],
    [8.15, 4.85, 3.42 * side],
  ]
  parts['exhaust' + suffix] = [
    'Collecteur · banc ' + bank,
    'Les gaz des cylindres ' +
      range +
      ' empruntent cinq tubes en acier qui convergent avant le catalyseur. Leurs courbes sont simplifiées.',
    [0, 0, side * 4],
    [1, 2.77, 7.75 * side],
  ]
  parts['cat' + suffix] = [
    'Catalyseur · banc ' + bank,
    'Le catalyseur trois voies traite le monoxyde de carbone, les hydrocarbures imbrûlés et les oxydes d’azote.',
    [-2, 1, side * 5],
    [-8.32, 3.08, 8.39 * side],
  ]
  parts['sensor' + suffix] = [
    'Sondes lambda · banc ' + bank,
    'Une sonde en amont mesure l’oxygène résiduel pour corriger la richesse. L’autre, en aval, sert au diagnostic du catalyseur.',
    [-2, 3, side * 4],
    [-7.17, 3.63, 8.3 * side],
  ]
  parts['pipe' + suffix] = [
    'Tube de sortie · banc ' + bank,
    'Après dépollution, les gaz rejoignent le silencieux arrière, hors du modèle. Le panache indique leur sens de circulation.',
    [-5, 0, side * 3],
    [-10.76, 3.31, 7.17 * side],
  ]
}
Object.assign(parts, transmission)
export const catalog = { transmission, ...spec, ...cycle, parts, order: Object.keys(parts) }
