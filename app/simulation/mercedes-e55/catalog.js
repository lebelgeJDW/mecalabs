import { commonParts, createCycle } from '../core/cycle.js'
import { transmissionParts } from '../core/transmissions.js'

export const mm = 2.375 / 97,
  bore = 97 * mm,
  stroke = 92 * mm,
  compression = 9,
  bankSize = 4,
  stagger = 11.4 * mm
export const sign = (n) => (n <= bankSize ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 4
const spec = {
  id: 'mercedes-e55',
  name: 'Mercedes E 55 AMG',
  code: 'M 113.990',
  volume: '5,4 L',
  series: 'W211 · 476 ch · V8 à compresseur',
  firingOrder: [1, 5, 4, 2, 6, 3, 7, 8],
  pitch: 106 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 150 * mm,
  maxLift: [10 * mm, 10 * mm],
  banks: [
    ['exhaust', 'cat', 'pipe'],
    ['exhaustB', 'catB', 'pipeB'],
  ],
  drivePart: 'pulley',
  driveTags: ['pulley', 'superBelt', 'superClutch', 'alternator'],
  flyTags: ['fly', 'throttle', 'catB', 'intake'],
  outTags: ['exhaust', 'cat', 'pipe', 'lid'],
  intakeTags: ['cover', 'intake', 'throttle', 'cooler'],
  note: 'Le V8 de la E 55 AMG W211 délivre 700 Nm dès 2 650 tr/min. Suivez la seconde courroie jusqu’au compresseur à vis, au centre du V. En coupe, repérez les deux bougies autour de l’unique soupape d’échappement de chaque cylindre.',
}
export const journalX = (n) => (1.5 - ((n - 1) % bankSize)) * spec.pitch
export const centerX = (n) => journalX(n) + sign(n) * stagger
export const cycle = { ...createCycle(spec), centerX }
export function world(n, x, y, z) {
  const a = bankAngle(n)
  return [x, y * Math.cos(a) - z * Math.sin(a), z * Math.cos(a) + y * Math.sin(a)]
}

const transmission = transmissionParts(spec.id)
const parts = {
  cover: [
    'Boîtes à air AMG',
    'Les deux boîtiers logés au-dessus des culasses filtrent l’air frais. Leurs conduits se rejoignent derrière le compresseur.',
    [0, 9, 0],
    [1.3, 9.21, -4.68],
  ],
  throttle: [
    'Papillon électronique',
    'Le papillon règle le débit d’air à l’entrée du compresseur. L’ouverture reste fixe sur la maquette.',
    [-4, 3, 0],
    [-6.08, 8.35, 0],
  ],
  intake: [
    'Carter du compresseur',
    'Le carter en aluminium enveloppe deux vis qui emprisonnent puis compriment l’air. Déposez-le pour observer les profils hélicoïdaux.',
    [0, 6, 0],
    [1.2, 9.31, 0],
  ],
  screws: [
    'Vis du compresseur Lysholm',
    'La vis à trois lobes tourne plus vite que celle à cinq lobes. Les engrenages maintiennent un jeu entre les deux profils. La courroie puise cette énergie sur le vilebrequin.',
    [0, 4, 0],
    [0.4, 8.7, -0.57],
  ],
  cooler: [
    'Échangeur air-eau',
    'Le passage entre les ailettes refroidit l’air comprimé avant son admission. À même pression, le cylindre reçoit ainsi une plus grande masse d’air.',
    [0, 2.4, 0],
    [2.67, 6.71, 0.89],
  ],
  rail: [
    'Rampes d’essence',
    'Une rampe par banc distribue le carburant aux quatre injecteurs situés en amont des soupapes d’admission.',
    [0, 3, -2],
    [1.56, 7.2, -4],
  ],
  injector: [
    'Injecteur indirect',
    'L’injecteur pulvérise l’essence dans le conduit d’admission. Le mélange passe ensuite par les deux soupapes d’admission.',
    [0, 3, -4.2],
    [0, 0.45, 0.17],
  ],
  coil: [
    'Bobine à deux sorties',
    'Deux câbles haute tension relient chaque bobine aux bougies de son cylindre. Le calculateur peut décaler les deux étincelles.',
    [0, 4.7, 3],
    [0, 8.54, 1.18],
  ],
  plug: [
    'Bougie A',
    'Cette bougie amorce un front de flamme d’un côté de la soupape d’échappement. Deux points d’allumage réduisent la distance que la flamme doit parcourir.',
    [-0.66, 4, 1.2],
    [0, 2.2, 0.15],
  ],
  plugB: [
    'Bougie B',
    'La seconde bougie débouche de l’autre côté de la soupape d’échappement. La coupe illustre la combustion globale du cylindre.',
    [0.66, 4, 1.2],
    [0, 2.2, 0.15],
  ],
  lid: [
    'Couvre-culasses',
    'Chaque couvercle ferme un banc et retient les projections d’huile dues à la rotation de l’arbre à cames.',
    [0, 5.9, -4],
    [2, 5.92, -7.11],
  ],
  timingCover: [
    'Carter de distribution',
    'Cette pièce ferme la face avant du V et protège les deux rangées de la chaîne de distribution.',
    [4.4, 2, 0],
    [6.26, 4.2, 4.16],
  ],
  chain: [
    'Chaîne duplex',
    'Les deux rangées de maillons tournent ensemble. Les deux grands pignons entraînent chacun un arbre à cames à la moitié du régime du vilebrequin.',
    [3.51, 0, 0],
    [5.8, 7.01, 2.43],
  ],
  camL: [
    'Arbre à cames · cylindres 1 à 4',
    'Ce seul arbre commande les douze soupapes du premier banc. Ses cames agissent par l’intermédiaire de linguets à rouleau.',
    [0, 4, 2],
    [1, 0.2, 0],
  ],
  camR: [
    'Arbre à cames · cylindres 5 à 8',
    'Sur l’autre banc, le second arbre commande lui aussi huit admissions et quatre échappements. Les lobes respectent l’ordre d’allumage du V8.',
    [0, 4, -2],
    [1, 0.2, 0],
  ],
  rockers: [
    'Linguets à rouleau',
    'Les galets suivent le profil des cames. Chaque linguet pivote pour transmettre la levée à la soupape correspondante.',
    [1.2, 2, 0],
    [1.6, 5.9, 5.2],
  ],
  inlet: commonParts.inlet,
  inletB: commonParts.inletB,
  outlet: [
    'Soupape d’échappement',
    'Une seule grande soupape évacue les gaz brûlés. Les deux bougies se trouvent de part et d’autre de sa tête.',
    [0, 2.4, 3],
    [0, 0.4, 0.06],
  ],
  springL: commonParts.springL,
  springLB: commonParts.springLB,
  springR: ['Ressort d’échappement', ...commonParts.springR.slice(1)],
  head: [
    'Culasses à trois soupapes par cylindre',
    'Chaque culasse réunit douze soupapes et huit bougies. L’admission donne sur le centre du V et l’échappement sur l’extérieur.',
    [0, 2.2, 4],
    [1.35, 4.12, 6.0],
  ],
  seal: ['Joints de culasse', commonParts.seal[1], [0, 1.5, -3.2], [1.37, 4.16, -4.12]],
  barrel: [
    'Bloc en aluminium',
    'Les deux rangées de quatre cylindres forment un V à 90°. Un léger décalage longitudinal permet de placer deux bielles côte à côte sur chaque maneton.',
    [0, -1.7, -4],
    [0.9, 2.5, -4.1],
  ],
  liner: [
    'Chemise Silitec',
    'La surface de glissement en alliage aluminium-silicium guide le piston de 97 mm d’alésage.',
    [0, 1, 2.4],
    [0.72, 4.82, 0.8],
  ],
  piston: [
    'Piston',
    'Entre ses deux points morts, ce piston parcourt 92 mm. Le volume balayé par les huit pistons atteint 5 439 cm³.',
    [0, 1.4, 0],
    [0, 0.46, 0.91],
  ],
  rings: [
    'Segments',
    'Les anneaux supérieurs limitent les fuites de gaz entre le piston et la chemise. Le segment racleur dose le film d’huile.',
    [0, 2.18, 0],
    [0, 0.53, 1.17],
  ],
  pin: [
    'Axe de piston',
    'Il traverse les bossages du piston et permet au pied de la bielle de pivoter pendant la course.',
    [2.2, 0.8, 0],
    [1.06, 0, 0],
  ],
  rod: [
    'Bielle',
    'La bielle relie l’axe du piston à un maneton du vilebrequin. La bielle du cylindre opposé prend place juste à côté.',
    [0, -0.8, 1.1],
    [0, 1.82, 0.21],
  ],
  crank: [
    'Vilebrequin en croix',
    'Les quatre manetons occupent deux plans perpendiculaires. Les huit cylindres se relaient tous les 90° dans l’ordre 1, 5, 4, 2, 6, 3, 7, 8.',
    [0, -2.55, 0],
    [0, 0.55, 0],
  ],
  casing: commonParts.casing,
  sump: [
    'Carter d’huile',
    'Sous le vilebrequin, ce réservoir récupère l’huile qui s’écoule du bloc et des culasses.',
    [0, -6, 0],
    [-2.2, -3.32, 1.5],
  ],
  fly: [
    'Plateau d’entraînement',
    'Ce disque solidaire du vilebrequin porte la couronne de démarrage et entraîne le convertisseur de couple de la boîte automatique.',
    [-4.5, 0, 0],
    [0, 2.06, 0],
  ],
  pulley: [
    'Poulie double du vilebrequin',
    'La piste intérieure entraîne les accessoires. La piste extérieure transmet du couple au compresseur par une seconde courroie.',
    [3.7, -2.2, 0],
    [0.8, 0.53, 0],
  ],
  belt: [
    'Courroie des accessoires',
    'La première courroie entraîne notamment l’alternateur et la pompe à eau.',
    [4, 0, -1],
    [6.7, 2.18, -4.37],
  ],
  water: [
    'Pompe à eau',
    'Elle fait circuler le liquide de refroidissement dans le bloc et les culasses. L’échangeur du compresseur possède un circuit séparé.',
    [3.2, 1.9, 0],
    [6.9, 3.8, 0],
  ],
  alternator: [
    'Alternateur',
    'Le mouvement du vilebrequin fait tourner le rotor de l’alternateur pour alimenter les équipements électriques et recharger la batterie.',
    [3, 1, -2.7],
    [6.98, 1.23, -4.01],
  ],
  tension: [
    'Galet tendeur',
    'Ce galet maintient la tension de la courroie des accessoires et guide son retour vers le vilebrequin.',
    [2.4, 1.3, 2],
    [6.92, 1.46, 3.97],
  ],
  superBelt: [
    'Courroie du compresseur',
    'La seconde courroie relie le vilebrequin à la poulie du compresseur située très haut au centre du V.',
    [5, 0, 1],
    [7.24, 5.25, 0.78],
  ],
  superClutch: [
    'Embrayage électromagnétique',
    'L’embrayage accouple le compresseur à sa poulie lorsque le moteur demande du couple. Il reste engagé dans l’animation.',
    [4, 3, 0],
    [7.55, 8.23, -0.56],
  ],
  idler: [
    'Galet du compresseur',
    'Il dévie le brin de la courroie avant la poulie du compresseur.',
    [4, 1, -1.8],
    [7.52, 4.05, -2.33],
  ],
}
for (const s of [1, -1]) {
  const bank = s === 1 ? ' · banc A' : ' · banc B'
  const key = s === 1 ? '' : 'B'
  parts['exhaust' + key] = [
    'Collecteur d’échappement' + bank,
    'Chacun des quatre conduits reçoit les gaz d’une seule soupape. Les impulsions convergent vers l’entrée du catalyseur.',
    [1, 2, 3 * s],
    [1.32, 2.45, 7.32 * s],
  ]
  parts['cat' + key] = [
    'Catalyseur' + bank,
    'Les gaz traversent une structure alvéolaire. Sa surface active favorise les réactions qui réduisent les polluants.',
    [-4, 2, 4 * s],
    [-8.23, 1.37, 7.58 * s],
  ]
  parts['pipe' + key] = [
    'Double sortie' + bank,
    'La ligne se divise en deux sorties à l’arrière. Les tubes sont raccourcis pour rendre les gaz visibles dans le cadre.',
    [-6, 0, 3 * s],
    [-11.3, 0.52, 6.18 * s],
  ]
}
Object.assign(parts, transmission)
export const catalog = { ...spec, ...cycle, transmission, parts, order: Object.keys(parts) }
