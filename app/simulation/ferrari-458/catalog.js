import { commonParts, createCycle } from '../core/cycle.js'
import { transmissionParts } from '../core/transmissions.js'

export const mm = 1 / 39.6,
  bore = 94 * mm,
  stroke = 81 * mm,
  compression = 12.5,
  bankSize = 4,
  stagger = 11.8 * mm
export const sign = (n) => (n <= bankSize ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 4
const spec = {
  id: 'ferrari-458',
  name: 'Ferrari 458 Italia',
  code: 'F136 FB',
  volume: '4,5 L',
  series: '2009 · 570 ch · V8 à 90°',
  firingOrder: [1, 5, 3, 7, 4, 8, 2, 6],
  pitch: 110 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 144 * mm,
  maxLift: [10.5 * mm, 9.5 * mm],
  banks: [
    ['exhaust', 'catalyst', 'pipe'],
    ['exhaustB', 'catalystB', 'pipeB'],
  ],
  drivePart: 'pulley',
  driveTags: ['timingCover', 'belt', 'water', 'alternator'],
  flyTags: ['fly', 'throttle', 'silencer', 'pipe'],
  outTags: ['exhaust', 'catalyst', 'pipe', 'silencer'],
  intakeTags: ['intake', 'bridge', 'throttle', 'runners'],
  note: 'Le V8 atmosphérique de la 458 Italia délivre 570 ch à 9 000 tr/min et 540 Nm à 6 000 tr/min. Trois volets relient les deux chambres rouges d’admission. L’air rejoint les cylindres par huit conduits courts et les injecteurs pulvérisent l’essence directement dans les chambres de combustion.',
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
    'Plénums d’admission',
    'Ces deux chambres rouges en aluminium répartissent l’air aspiré. Chaque plénum dessert les quatre cylindres d’un banc.',
    [0, 6, 0],
    [1, 10.37, -2.35],
  ],
  bridge: [
    'Trois volets de résonance',
    'Les trois volets pneumatiques mettent les deux plénums en communication. Le calculateur sélectionne quatre configurations selon le régime. Les volets restent fixes dans la maquette.',
    [1, 8, 0],
    [0, 9.47, 0],
  ],
  runners: [
    'Huit conduits courts',
    'Ces conduits presque rectilignes guident l’air entre les plénums et les deux soupapes d’admission de chaque cylindre.',
    [0, 3, -2],
    [1.71, 7.24, -2.68],
  ],
  throttle: [
    'Papillons motorisés',
    'À l’entrée des plénums, deux boîtiers motorisés règlent le débit d’air en fonction de la demande du conducteur.',
    [-3, 4, 1],
    [-6.18, 9.12, 2.44],
  ],
  airDuct: [
    'Manchons d’air',
    'Les manchons souples amènent l’air filtré aux papillons et absorbent les vibrations du groupe motopropulseur.',
    [-4, 3, -2],
    [-7.95, 9.1, -3.32],
  ],
  rail: [
    'Rampes haute pression',
    'Les deux rampes alimentent les injecteurs en essence sous haute pression. Le système peut atteindre 200 bar.',
    [-2, 4, 2],
    [1.59, 6.18, 2.14],
  ],
  coil: [
    'Bobine crayon',
    'Chaque bougie possède sa propre bobine. En coupant le courant primaire, le calculateur déclenche une impulsion de haute tension.',
    [0, 3, 0],
    [0, 8.53, 0],
  ],
  harness: [
    'Faisceaux d’allumage',
    'Ces câbles alimentent les huit bobines et transmettent les commandes d’allumage du calculateur.',
    [-2, 4, 2],
    [1, 6.38, 6.96],
  ],
  lid: [
    'Couvre-culasses',
    'Les deux couvercles ferment les logements des quatre arbres à cames et laissent les puits de bougies accessibles.',
    [0, 3, 4],
    [1, 5.32, 6.77],
  ],
  ...commonParts,
  injector: [
    'Injecteur direct',
    'La buse débouche dans le cylindre. Le calculateur peut fractionner la dose d’essence en deux injections au cours d’un cycle.',
    [0, 3, -4],
    [0, 1.33, 0.13],
  ],
  head: [
    'Culasses en alliage léger',
    'Chaque culasse réunit quatre chambres, huit soupapes d’admission et huit soupapes d’échappement.',
    [0, 3, -3],
    [2, 4.76, 5.03],
  ],
  seal: [
    'Joints de culasse',
    'Les plans de joint à la base des culasses séparent les chambres des passages d’huile et de liquide de refroidissement.',
    [0, 2, 2],
    [2, 4.06, 4.4],
  ],
  barrel: [
    'Bloc en aluminium',
    'Les deux bancs forment un angle de 90°. Le décalage entre les rangées permet à deux bielles de se partager un maneton.',
    [0, -2, 2],
    [0.71, 2.3, 4.31],
  ],
  liner: [
    'Chemise',
    'Le piston coulisse dans cet alésage de 94 mm. Une demi-chemise reste visible en coupe pour montrer le contact des segments.',
    [0, 2, 0],
    [0, 4, 1.14],
  ],
  piston: [
    'Piston',
    'La course de 81 mm donne une vitesse moyenne du piston de 24,3 mètres par seconde à 9 000 tr/min.',
    [0, 3, 0],
    [0, 0.33, 1.07],
  ],
  pin: [
    'Axe de piston',
    'Parallèle au vilebrequin, cet axe autorise le pivotement du pied de bielle dans le piston.',
    [1.4, 2, 0],
    [1, 0, 0],
  ],
  rings: [
    'Segments',
    'Ces anneaux limitent le passage des gaz vers le carter et régulent le film d’huile sur la chemise.',
    [0, 4, 0],
    [0, 0.45, 1.18],
  ],
  rod: [
    'Bielle',
    'Le pied pivote autour de l’axe du piston. La tête démontable entoure un maneton commun aux deux bancs.',
    [0, 1.2, 0],
    [0, 1.3, 0.17],
  ],
  crank: [
    'Vilebrequin plat',
    'Quatre manetons dans un même plan portent les huit bielles. Cinq paliers guident la rotation de cet arbre en acier forgé.',
    [0, -3, 0],
    [1.44, 0, 0.4],
  ],
  fly: [
    'Volant moteur',
    'Le volant régularise la rotation du vilebrequin et transmet le couple au double embrayage de la boîte F1 DCT.',
    [-4, 0, 0],
    [0, 1, 2.5],
  ],
  pulley: [
    'Poulie de vilebrequin',
    'La poulie sur le nez du vilebrequin entraîne la courroie des accessoires. Deux pignons coaxiaux entraînent les chaînes de distribution.',
    [4, 0, 0],
    [0.35, 0, 0.75],
  ],
  timingCover: [
    'Carter de distribution',
    'Le carter en aluminium protège les chaînes et retient le lubrifiant. En coupe, la vue Distribution révèle les quatre déphaseurs en bout d’arbre.',
    [5, 0, 0],
    [6.94, 4.9, 5.16],
  ],
  casing: [
    'Carter moteur',
    'Le carter entoure les paliers du vilebrequin. Les pompes de récupération évacuent l’huile tombée dans le bas du bloc.',
    [0, -3, 1],
    [2, 0.43, 3.1],
  ],
  sump: [
    'Fond du carter sec',
    'Ce fond peu profond recueille brièvement le lubrifiant. La réserve séparée reste hors de la maquette.',
    [0, -5, 0],
    [1, -2.46, 1.12],
  ],
  oilPump: [
    'Pompes à huile',
    'La pompe à cylindrée variable alimente le moteur en huile. Quatre pompes de récupération aspirent l’huile dans le bloc et les culasses.',
    [1, -3, 3],
    [0, -1.1, 3.72],
  ],
  water: [
    'Pompe à eau',
    'La pompe fait circuler le liquide de refroidissement autour des chemises puis dans les culasses.',
    [4, 0, -1],
    [7.62, 3.91, 0],
  ],
  coolant: [
    'Durites de refroidissement',
    'Ces durites relient la pompe au moteur. La maquette s’arrête avant les conduites qui mènent aux deux radiateurs avant.',
    [2, 1, -4],
    [6.49, 3.95, -1.48],
  ],
  alternator: [
    'Alternateur',
    'Entraîné par le vilebrequin, il recharge la batterie et alimente notamment les calculateurs et l’allumage.',
    [5, -1, 2],
    [7.57, 1.52, 4.04],
  ],
  belt: [
    'Courroie d’accessoires',
    'La courroie transmet le mouvement aux accessoires. Son tracé simplifié illustre le rapport des diamètres des poulies.',
    [6, 1, 0],
    [7.6, 2.36, 3.9],
  ],
  silencer: [
    'Silencieux et sortie centrale',
    'Quand les clapets ferment les conduits latéraux, les gaz rejoignent le silencieux puis le tube central. Le modèle illustre la voie directe ouverte.',
    [-4, 4, 0],
    [-10.49, 5.28, 0],
  ],
}
for (const key of ['inlet', 'inletB']) {
  parts[key] = [...commonParts[key]]
  parts[key][1] =
    'Cette soupape laisse entrer l’air seul dans le cylindre. L’injecteur ajoute l’essence directement dans la chambre.'
}
for (const [suffix, bank, s] of [
  ['', 'A', 1],
  ['B', 'B', -1],
]) {
  function add(key, title, description, offset, tip) {
    parts[key + suffix] = [title + ' · banc ' + bank, description, offset, tip]
  }
  add(
    'camL',
    'Arbre d’admission',
    'Les huit cames de cet arbre ouvrent les soupapes côté admission. Un déphaseur hydraulique permet de décaler leur ouverture sur le moteur réel.',
    [0, 3, -s],
    [1, 0, 0.18],
  )
  add(
    'camR',
    'Arbre d’échappement',
    'Cet arbre à calage variable tourne à mi-régime du vilebrequin. Il ouvre les deux soupapes d’échappement de chaque cylindre du banc.',
    [0, 3, 3 * s],
    [1, 0, 0.18],
  )
  parts[s < 0 ? 'upper' : 'chain'] = [
    'Chaîne de distribution · banc ' + bank,
    'La chaîne synchronise les deux arbres du banc avec le vilebrequin. La maquette simplifie les guides et le tendeur.',
    [4, 0, s],
    [s > 0 ? 6.62 : 6.16, 5.6, s * 5.61],
  ]
  add(
    'exhaust',
    'Collecteur quatre en un',
    'Les quatre tubes de ce banc se rejoignent avant le catalyseur. Les gaz y arrivent à intervalles de 180° de vilebrequin.',
    [0, -1, 4 * s],
    [1.51, 1.62, 7.95 * s],
  )
  add(
    'catalyst',
    'Catalyseur',
    'Un support recouvert de métaux précieux favorise la conversion des hydrocarbures, du monoxyde de carbone et des oxydes d’azote.',
    [-2, -2, 4 * s],
    [-7.78, 2.1, 7.63 * s],
  )
  add(
    'pipe',
    'Conduit latéral à clapet',
    'À forte charge, les gaz peuvent rejoindre cette sortie extérieure par le trajet court. Le clapet reste ouvert dans la simulation.',
    [-5, 0, 2 * s],
    [-11.98, 4.52, 1.57 * s],
  )
}
Object.assign(parts, transmission)
export const catalog = { ...spec, ...cycle, transmission, parts, order: Object.keys(parts) }
