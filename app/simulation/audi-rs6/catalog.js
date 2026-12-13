import { commonParts, createCycle } from '../core/cycle.js'
import { transmissionParts } from '../core/transmissions.js'

export const mm = 2.375 / 86,
  bore = 86 * mm,
  stroke = 86 * mm,
  compression = 9.7,
  bankSize = 4,
  stagger = 11.5 * mm
export const sign = (n) => (n <= bankSize ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 4
const spec = {
  id: 'audi-rs6',
  name: 'Audi RS 6 Avant',
  code: 'DJPB',
  volume: '4,0 L',
  series: 'C8 · 600 ch · V8 biturbo à 90°',
  firingOrder: [1, 3, 7, 2, 6, 5, 4, 8],
  pitch: 96 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 154 * mm,
  maxLift: [9.8 * mm, 9 * mm],
  banks: [
    ['exhaust', 'turbo', 'cat', 'pipe'],
    ['exhaustB', 'turboB', 'catB', 'pipeB'],
  ],
  drivePart: 'pulley',
  driveTags: ['belt', 'water', 'alternator', 'pulley'],
  flyTags: ['timingCover', 'fly', 'pipe', 'catB'],
  outTags: ['turbo', 'pipe', 'cat', 'wastegate'],
  intakeTags: ['cover', 'intake', 'charge', 'cooler'],
  note: 'Le V8 4.0 TFSI développe 600 ch et 800 Nm. Les culasses inversent le trajet habituel des gaz. L’air entre par les côtés et les gaz brûlés ressortent au centre du V. Retirez le cache RS pour découvrir les deux turbocompresseurs à double entrée. Leurs roues tournent en sens opposés.',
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
  intake: [
    'Collecteurs d’admission latéraux',
    'Chaque collecteur distribue l’air refroidi aux quatre cylindres de son banc. Les conduits rejoignent le côté extérieur des culasses.',
    [0, 2, -5],
    [1, 4.4, -8.7],
  ],
  cover: [
    'Cache RS',
    'Retirez ce cache pour dégager les deux turbos côte à côte dans le V et voir les canalisations qui repartent vers les échangeurs.',
    [0, 7, 0],
    [1, 11.43, -1.7],
  ],
  airDuct: [
    'Prises d’air des turbos',
    'Les deux manchons noirs amènent l’air filtré au centre des compresseurs. Le boîtier de filtre de la voiture reste hors de la maquette.',
    [6, 3, 0],
    [5.3, 9, -2.4],
  ],
  charge: [
    'Conduits de suralimentation',
    'À la sortie de chaque compresseur, l’air comprimé et réchauffé rejoint un échangeur latéral. Le petit tube transversal atténue les pulsations.',
    [4, 5, 0],
    [3.1, 9.65, -4.8],
  ],
  cooler: [
    'Échangeurs de suralimentation',
    'Deux échangeurs refroidissent l’air comprimé avant son admission pour en augmenter la densité. Leurs canaux internes et leur circuit de refroidissement sont simplifiés.',
    [3, 1, 5],
    [2.5, 6.12, -8.25],
  ],
  throttle: [
    'Deux papillons motorisés',
    'Un volet circulaire dose le débit d’air de chaque banc. Le calculateur adapte son ouverture au couple demandé.',
    [-2, 1, -5],
    [-1.6, 5.9, -8.76],
  ],
  rail: [
    'Rampes haute pression',
    'Une rampe par culasse répartit l’essence entre les quatre injecteurs centraux du banc.',
    [0, 4, 4],
    [1.6, 6.2, -6.8],
  ],
  coil: [
    'Bobine individuelle',
    'La bobine fournit la haute tension qui produit l’étincelle entre les électrodes de la bougie.',
    [0, 4, 0],
    [0, 9.4, 0],
  ],
  lid: [
    'Couvre-culasses',
    'Les couvercles ferment les logements des arbres à cames et ménagent un passage pour chaque bobine.',
    [0, 3, -4],
    [2.1, 7.23, -5.7],
  ],
  ...commonParts,
  injector: [
    'Injecteur direct',
    'Placé entre les quatre soupapes, l’injecteur pulvérise l’essence dans le cylindre. Il est légèrement décalé dans la coupe pour dégager la bougie.',
    [0, 3, 2],
    [0, 1.3, 0],
  ],
  head: [
    'Culasses à échappement intérieur',
    'Le côté chaud des deux culasses fait face au centre du V. Les gaz brûlés parcourent ainsi une faible distance avant d’atteindre les turbines.',
    [0, 3, 3],
    [2.48, 4.66, 6.2],
  ],
  seal: [
    'Joints de culasse métalliques',
    'Les joints isolent les chambres de combustion des passages d’huile et de liquide de refroidissement.',
    [0, 2, 3],
    [3.98, 3.98, 5.26],
  ],
  barrel: [
    'Bloc en aluminium',
    'Deux bancs de quatre cylindres forment un V à 90°. L’alésage et la course mesurent tous deux 86 mm, ce qui donne 3 996 cm³ au total.',
    [0, -1, -3],
    [0, 1.94, -4.39],
  ],
  liner: [
    'Paroi de cylindre',
    'Le piston et ses segments coulissent contre la paroi traitée. La demi-paroi démontable sert à montrer l’alésage en coupe.',
    [0, 3, 0],
    [0, 4, 1.2],
  ],
  piston: [
    'Piston',
    'À chaque course, le piston balaie près de 500 cm³. La pression de combustion le repousse vers le vilebrequin.',
    [0, 4, 0],
    [0, 0.27, 1.13],
  ],
  rings: [
    'Segments',
    'Les segments limitent le passage des gaz vers le carter et règlent le film d’huile sur la paroi.',
    [0, 4.7, 0],
    [0, 0.56, 1.18],
  ],
  pin: [
    'Axe de piston',
    'Cet axe creux articule le piston et le pied de la bielle.',
    [1.9, 1, 0],
    [1.1, 0, 0],
  ],
  rod: [
    'Bielle',
    'Chaque bielle transmet l’effort du piston au vilebrequin. Deux bielles voisines se partagent un même maneton.',
    [0, 1, 2.1],
    [0, 1.75, 0.18],
  ],
  crank: [
    'Vilebrequin en croix',
    'Les quatre manetons occupent deux plans perpendiculaires. Les huit combustions se succèdent tous les 90° sur deux tours de vilebrequin.',
    [0, -3, 0],
    [1.39, 0.33, 0.18],
  ],
  fly: [
    'Plateau d’entraînement',
    'Ce plateau est fixé au vilebrequin côté boîte. Il entraîne le convertisseur de couple de la tiptronic à huit rapports.',
    [-5, 0, 0],
    [0, 2.1, 0.6],
  ],
  pulley: [
    'Poulie amortisseuse',
    'Fixée au nez du vilebrequin, elle entraîne la courroie et amortit les vibrations de torsion.',
    [5, 0, 0],
    [0.38, 0.6, 0.39],
  ],
  belt: [
    'Courroie d’accessoires',
    'La courroie relie la poulie amortisseuse aux accessoires, dont l’alterno-démarreur du réseau 48 V.',
    [5, 2, 0],
    [7, 2, -2.2],
  ],
  alternator: [
    'Alterno-démarreur 48 V',
    'Par la courroie, il peut récupérer de l’énergie à la décélération et relancer le V8. La batterie et le circuit électrique restent hors de la scène.',
    [4, 0, -3],
    [7, 2.13, -4.07],
  ],
  water: [
    'Pompe de refroidissement',
    'Sur la RS 6, l’arbre intermédiaire de distribution entraîne la pompe. La maquette situe symboliquement sa commande sur la courroie des accessoires.',
    [4, 3, 1],
    [7, 4.35, 0],
  ],
  ac: [
    'Compresseur de climatisation',
    'Cette poulie entraîne le compresseur du circuit de climatisation du véhicule.',
    [4, 0, 3],
    [7, 1.39, 4.14],
  ],
  timingCover: [
    'Carter de distribution arrière',
    'La distribution se trouve côté boîte. Ouvrez la vue Distribution pour dégager les deux chaînes et la roue de renvoi.',
    [-4, 3, 0],
    [-7.05, 3, 0],
  ],
  sump: [
    'Carter d’huile',
    'Sous le vilebrequin, ce réservoir récupère l’huile qui redescend par gravité après avoir lubrifié les paliers et les deux turbocompresseurs.',
    [0, -5, 0],
    [2, -3.22, -1.53],
  ],
  wastegate: [
    'Soupapes de décharge',
    'Deux capsules agissent sur les clapets de dérivation des turbines. En déviant une partie des gaz brûlés, elles limitent la pression de suralimentation.',
    [-2, 4, 1],
    [-1.18, 9.22, 3.41],
  ],
}
for (const key of ['inlet', 'inletB']) {
  parts[key] = [
    commonParts[key][0],
    'Elle laisse entrer l’air comprimé depuis le côté extérieur de la culasse. L’injecteur introduit ensuite l’essence directement dans la chambre.',
    ...commonParts[key].slice(2),
  ]
}
for (const s of [1, -1]) {
  const add = (id, name, detail, offset, tip) => {
    parts[id + (s < 0 ? 'B' : '')] = [name + ' · banc ' + (s > 0 ? 'A' : 'B'), detail, offset, tip]
  }
  const chain = s > 0 ? 'chain' : 'upper'
  parts[chain] = [
    'Chaîne de distribution · banc ' + (s > 0 ? 'A' : 'B'),
    'Un pignon de renvoi reçoit le mouvement du vilebrequin. Chaque chaîne entraîne deux arbres à cames à demi-vitesse, dans le sens opposé au vilebrequin.',
    [-4, 2, 3 * s],
    [-6.56, 3.3, 2.91 * s],
  ]
  add(
    'camL',
    'Arbre d’admission',
    'Les cames extérieures commandent les deux soupapes d’admission de chaque cylindre. Le calage reste fixe ici.',
    [0, 4, 4 * s],
    [1, 0.2, 0],
  )
  add(
    'camR',
    'Arbre d’échappement',
    'Cet arbre côté V ouvre les deux soupapes par lesquelles les gaz brûlés alimentent la turbine.',
    [0, 6, -2 * s],
    [1, 0.2, 0],
  )
  add(
    'exhaust',
    'Collecteur à double entrée',
    'Deux canaux conduisent séparément les impulsions de deux paires de cylindres jusqu’à la turbine.',
    [1, 2, 2 * s],
    [1.6, 6.93, 2.63 * s],
  )
  add(
    'turbo',
    'Turbine à double entrée',
    'Au centre du V, la volute chaude transforme l’énergie des gaz brûlés en rotation. Sa roue partage un arbre avec le compresseur.',
    [-2, 4, 3 * s],
    [-1.32, 9.34, 2.22 * s],
  )
  add(
    'compressor',
    'Compresseur du turbo',
    'La roue centrifuge comprime l’air frais et l’envoie vers l’échangeur du même banc.',
    [3, 3, 2 * s],
    [1.48, 9.46, 2.53 * s],
  )
  add(
    'rotor',
    'Rotor du turbo',
    'Les deux roues solidaires tournent autour du même axe. Les rotors des deux bancs tournent en sens opposés à une vitesse illustrative.',
    [1, 5, 3 * s],
    [0.2, 8.94, 1.87 * s],
  )
  add(
    'cat',
    'Catalyseur et filtre à particules',
    'Après la turbine, le catalyseur traite les gaz et le filtre retient les particules. La maquette réunit ces fonctions dans un boîtier court.',
    [-4, 2, 4 * s],
    [-5.79, 8.82, 2.14 * s],
  )
  add(
    'pipe',
    'Tube de sortie',
    'Après le traitement des gaz, chaque ligne se prolonge sous la voiture. La maquette raccourcit les tubes et omet les silencieux.',
    [-6, 0, 3 * s],
    [-10.19, 3.68, 4.47 * s],
  )
}
Object.assign(parts, transmission)
export const catalog = { ...spec, ...cycle, transmission, parts, order: Object.keys(parts) }
