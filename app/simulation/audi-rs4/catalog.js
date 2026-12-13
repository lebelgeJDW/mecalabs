import { commonParts, createCycle } from '../core/cycle.js'
import { transmissionParts } from '../core/transmissions.js'

// SSP 377, pp. 8–11. A bank is shifted by half the 18.5 mm cylinder offset.
export const mm = 2.375 / 84.5,
  bore = 84.5 * mm,
  stroke = 92.8 * mm,
  compression = 12.5,
  bankSize = 4,
  stagger = 9.25 * mm
export const sign = (n) => (n <= bankSize ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 4
const spec = {
  id: 'audi-rs4',
  name: 'Audi RS 4 B7',
  code: 'BNS',
  volume: '4,2 L FSI',
  series: 'B7 · 420 ch · V8 à 90°',
  firingOrder: [1, 5, 4, 8, 6, 3, 7, 2],
  pitch: 90 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 154 * mm,
  maxLift: [11 * mm, 11 * mm],
  banks: [
    ['exhaust', 'cat', 'pipe'],
    ['exhaustB', 'catB', 'pipeB'],
  ],
  drivePart: 'pulley',
  driveTags: ['belt', 'pulley', 'alternator', 'intake'],
  flyTags: ['timingCover', 'fly', 'pumps', 'catB'],
  outTags: ['exhaust', 'cat', 'pipe', 'lid'],
  intakeTags: ['cover', 'intake', 'throttle', 'lid'],
  note: 'Le V8 atmosphérique de la RS 4 B7 atteint 420 ch à 7 800 tr/min. Un seul papillon de 90 mm alimente huit conduits de longueur fixe. Côté boîte, les chaînes passent par deux pignons doubles. Observez les quatre arbres à cames tourner à la moitié du régime du vilebrequin.',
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
    'Collecteur FSI en aluminium',
    'Ce collecteur coulé au sable distribue l’air aux huit cylindres par des conduits de longueur fixe. Leur section favorise le remplissage à haut régime.',
    [0, 6, 0],
    [2.25, 10.06, -2.14],
  ],
  cover: [
    'Plaque RS 4',
    'La plaque centrale porte les anneaux Audi et la signature RS 4. Retirez-la pour voir la jonction des conduits du collecteur.',
    [0, 9, 0],
    [-1.28, 10.61, 0],
  ],
  throttle: [
    'Papillon de 90 mm',
    'Un seul volet motorisé règle le débit d’air de tout le V8. Le grand diamètre limite les pertes de charge.',
    [-4, 3, -4],
    [-5.48, 9.17, -0.87],
  ],
  airDuct: [
    'Manchon du débitmètre',
    'L’air filtré passe par un débitmètre à film chaud avant d’atteindre le papillon. La maquette s’arrête au manchon.',
    [-3, 4, 5],
    [-7.46, 9.06, 2.52],
  ],
  flaps: [
    'Volets de turbulence',
    'Chaque banc possède quatre volets reliés à une capsule à dépression. À faible charge ils orientent le flux pour améliorer la formation du mélange. Leur position est fixe ici.',
    [2, 3, -3],
    [4.67, 7.46, -3.25],
  ],
  rail: [
    'Rampes d’essence',
    'Les deux rampes alimentent les injecteurs directs, une pour les cylindres 1 à 4 et l’autre pour les cylindres 5 à 8.',
    [0, 2, -3],
    [1.68, 6.57, -2.22],
  ],
  pumps: [
    'Pompes haute pression',
    'Deux pompes mécaniques fournissent la pression nécessaire à l’injection d’essence dans les chambres de combustion.',
    [-5, 4, 4],
    [-4.7, 8.48, 5.67],
  ],
  coil: [
    'Bobine individuelle',
    'Chaque bobine applique une haute tension à la bougie placée au centre des quatre soupapes.',
    [0, 4, 0],
    [0, 9.64, 0],
  ],
  lid: [
    'Couvre-culasses rouges',
    'Une paire de couvercles ferme les logements des arbres à cames. Les puits centraux reçoivent les bobines.',
    [0, 3, -4],
    [1.52, 7.81, -5.95],
  ],
  harness: [
    'Faisceaux des bobines',
    'Les huit connecteurs relient les bobines individuelles aux circuits de commande de l’allumage.',
    [0, 4, 4],
    [1.23, 6.46, -7.71],
  ],
  ...commonParts,
  injector: [
    'Injecteur FSI',
    'Le nez de l’injecteur entre dans la chambre par le côté admission de la culasse, entre les deux conduits d’air.',
    [0, 3, 2],
    [0, 1.3, 0],
  ],
  head: [
    'Culasses à quatre soupapes',
    'Chaque culasse en aluminium porte deux arbres à cames, huit soupapes d’admission et huit d’échappement.',
    [0, 2, 3],
    [2.48, 4.66, 6.2],
  ],
  seal: [
    'Joints de culasse métalliques',
    'Les joints isolent les chambres de combustion et les passages d’huile et de liquide de refroidissement.',
    [0, 2, 3],
    [3.98, 3.98, 5.26],
  ],
  barrel: [
    'Bloc V8 en aluminium',
    'Les axes des deux bancs forment un angle de 90°. L’alésage atteint 84,5 mm pour un entraxe de 90 mm. La course de 92,8 mm porte la cylindrée à 4 163 cm³.',
    [0, -1, -3],
    [0, 1.94, -4.39],
  ],
  liner: [
    'Paroi de cylindre',
    'Le piston coulisse dans le bloc en alliage aluminium-silicium. Le demi-cylindre démontable rend visible la surface de frottement.',
    [0, 3, 0],
    [0, 4, 1.2],
  ],
  piston: [
    'Piston',
    'Entre les deux points morts, chaque piston balaie environ 520 cm³. À 7 800 tr/min, sa vitesse moyenne dépasse 24 m/s.',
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
    'Bielle de 154 mm',
    'Chaque bielle relie un piston à un maneton commun aux deux bancs. Le décalage entre les bancs de 18,5 mm laisse de la place aux deux têtes de bielle.',
    [0, 1, 2.1],
    [0, 1.75, 0.18],
  ],
  crank: [
    'Vilebrequin en croix',
    'Les quatre manetons occupent deux plans perpendiculaires. Cinq paliers soutiennent le vilebrequin. Les combustions se succèdent tous les 90°.',
    [0, -3, 0],
    [1.39, 0.33, 0.18],
  ],
  fly: [
    'Volant bimasse',
    'Les ressorts entre les deux masses amortissent les irrégularités du couple transmis à la boîte manuelle à six rapports. Les masses tournent ensemble dans la maquette.',
    [-5, 0, 0],
    [0, 2.1, 0.6],
  ],
  pulley: [
    'Poulie amortisseuse',
    'L’amortisseur en bout de vilebrequin limite les vibrations de torsion. La poulie entraîne la courroie de l’alternateur.',
    [5, 0, 0],
    [0.38, 0.6, 0.39],
  ],
  belt: [
    'Courroie de l’alternateur',
    'La courroie à nervures transmet la rotation du vilebrequin à l’alternateur par adhérence.',
    [5, 2, 0],
    [6.58, 2, -2.2],
  ],
  alternator: [
    'Alternateur',
    'Le rotor tourne plus vite que le vilebrequin. L’alternateur fournit l’énergie électrique du réseau de bord.',
    [4, 0, -3],
    [6.59, 1.25, -3.93],
  ],
  tension: [
    'Galet tendeur',
    'Le galet maintient la tension de la courroie sur ses poulies.',
    [4, 3, 1],
    [6.59, 3.29, -1.23],
  ],
  timingCover: [
    'Carter de distribution',
    'Derrière le moteur, le carter enferme les quatre chaînes. La vue Distribution dégage les pignons et les maillons.',
    [-4, 3, 0],
    [-6.47, 3, 0],
  ],
  sump: [
    'Carter d’huile cloisonné',
    'Le réservoir reçoit l’huile qui redescend du moteur. Des clapets internes, omis ici, la retiennent près de la crépine lors des virages.',
    [0, -5, 0],
    [2, -3.22, -1.53],
  ],
  chain: [
    'Chaîne primaire A',
    'La chaîne arrière entraîne deux roues de 38 dents depuis le vilebrequin. Chacune est solidaire d’un pignon de 19 dents qui entraîne la chaîne de son banc.',
    [-4, 1, 0],
    [-5.81, 3.63, 0],
  ],
  upper: [
    'Chaînes B et C',
    'Une chaîne par banc relie les pignons de 19 dents aux déphaseurs de 25 dents. Avec l’étage primaire, les arbres tournent à demi-vitesse.',
    [-6, 4, 0],
    [-6.39, 4.6, -4.91],
  ],
  ancillary: [
    'Chaîne D des auxiliaires',
    'Cette chaîne entraîne le module des pompes à huile, à eau et de direction assistée ainsi que le compresseur de climatisation. La maquette réduit le module à son pignon d’entrée.',
    [-6, -2, 0],
    [-6.38, -1.56, 2],
  ],
}
for (const key of ['inlet', 'inletB'])
  parts[key] = [
    commonParts[key][0],
    'Elle laisse entrer l’air du collecteur au centre du V. L’injecteur pulvérise l’essence directement dans la chambre.',
    ...commonParts[key].slice(2),
  ]
for (const s of [1, -1]) {
  const add = (id, name, detail, offset, tip) => {
    parts[id + (s < 0 ? 'B' : '')] = [name + ' · banc ' + (s > 0 ? 'A' : 'B'), detail, offset, tip]
  }
  add(
    'camL',
    'Arbre d’admission',
    'Les cames intérieures commandent les deux soupapes d’admission de chaque cylindre. Le calage reste fixe ici.',
    [0, 4, -3 * s],
    [1, 0.2, 0],
  )
  add(
    'camR',
    'Arbre d’échappement',
    'Cet arbre côté extérieur ouvre les soupapes qui évacuent les gaz vers le collecteur.',
    [0, 6, 2 * s],
    [1, 0.2, 0],
  )
  add(
    'exhaust',
    'Collecteur quatre en un',
    'Quatre tubes distincts réunissent les gaz des quatre cylindres à l’entrée du précatalyseur. Les impulsions restent séparées le long des tubes.',
    [1, 2, 3 * s],
    [1.32, 2.45, 7.32 * s],
  )
  add(
    'cat',
    'Catalyseurs métalliques',
    'Un précatalyseur puis un catalyseur principal traitent les gaz de ce banc. Les substrats métalliques à faible résistance favorisent le débit à haut régime.',
    [-4, 2, 4 * s],
    [-8.23, 1.37, 7.58 * s],
  )
  add(
    'pipe',
    'Sortie d’échappement',
    'Le tube prolonge le circuit de ce banc. Les deux lignes restent séparées. La maquette raccourcit les sorties et omet les silencieux.',
    [-6, 0, 3 * s],
    [-11.3, 0.52, 6.18 * s],
  )
}
Object.assign(parts, transmission)
export const catalog = { ...spec, ...cycle, transmission, parts, order: Object.keys(parts) }
