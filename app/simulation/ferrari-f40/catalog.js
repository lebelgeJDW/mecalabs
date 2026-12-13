import { commonParts, createCycle } from '../core/cycle.js'
import { transmissionParts } from '../core/transmissions.js'

export const mm = 1 / 34.55,
  bore = 82 * mm,
  stroke = 69.5 * mm,
  compression = 7.7,
  bankSize = 4,
  stagger = 10.4 * mm
export const sign = (n) => (n <= bankSize ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 4
const spec = {
  id: 'ferrari-f40',
  name: 'Ferrari F40',
  code: 'F120 A',
  volume: '2,9 L',
  series: '1987 · 478 ch · V8 biturbo à 90°',
  firingOrder: [1, 5, 3, 7, 4, 8, 2, 6],
  pitch: 96 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 137 * mm,
  maxLift: [8.78 * mm, 7.81 * mm],
  banks: [
    ['exhaust', 'turbo', 'pipe'],
    ['exhaustB', 'turboB', 'pipeB'],
  ],
  drivePart: 'pulley',
  driveTags: ['timingCover', 'belt', 'water', 'alternator'],
  flyTags: ['fly', 'wastegate', 'pipe', 'intake'],
  outTags: ['exhaust', 'turbo', 'pipe', 'wastegate'],
  intakeTags: ['coolerB', 'intake', 'charge', 'lid'],
  note: 'Le F120 A européen développe 478 ch à 7 000 tr/min et 577 Nm à 4 000 tr/min. Chaque rangée de quatre cylindres alimente un turbo IHI. Suivez les conduits qui remontent des compresseurs vers les deux échangeurs, puis rejoignent les chambres d’admission. L’ordre d’allumage alterne entre les deux bancs.',
}
export const journalX = (n) => (1.5 - ((n - 1) % bankSize)) * spec.pitch
export const centerX = (n) => journalX(n) + sign(n) * stagger
export const cycle = { ...createCycle(spec), centerX }
export function world(n, x, y, z) {
  const a = bankAngle(n)
  return [x, y * Math.cos(a) - z * Math.sin(a), z * Math.cos(a) + y * Math.sin(a)]
}
const transmission = transmissionParts(spec.id)
transmission.clutch = [
  'Embrayage bidisque',
  'La F40 emploie deux disques commandés hydrauliquement. La maquette réunit leurs surfaces de friction en un disque équivalent.',
  ...transmission.clutch.slice(2),
]
const parts = {
  intake: [
    'Plénums d’admission',
    'Une chambre par banc répartit l’air refroidi vers les quatre conduits inférieurs. Retirez les plénums pour repérer les papillons.',
    [0, 6, 0],
    [1, 10.22, -1.47],
  ],
  cover: [
    'Plaque Ferrari',
    'La plaque centrale identifie le V8. La maquette la sépare des chambres de répartition de l’air.',
    [2, 7, 0],
    [0, 10.46, 0],
  ],
  runners: [
    'Conduits d’admission',
    'Après le papillon, chaque conduit dirige l’air vers les deux soupapes d’admission de son cylindre.',
    [0, 4, -2],
    [2, 7.27, -2.62],
  ],
  throttle: [
    'Huit papillons',
    'Les papillons synchronisés modulent la section offerte à l’air dans les huit conduits individuels.',
    [1, 5, 2],
    [4.32, 8.36, 2.4],
  ],
  rail: [
    'Rampes d’essence',
    'Les raccords répartissent le carburant entre les deux injecteurs de chaque cylindre. Le calculateur tient compte de la pression d’admission.',
    [-2, 4, 2],
    [1, 7.51, 3.7],
  ],
  coil: [
    'Capuchon de bougie',
    'Le raccord isolé coiffe la bougie. Chaque fil la relie à une des quatre bobines du système d’allumage.',
    [0, 3, 0],
    [0, 9.25, 0],
  ],
  harness: [
    'Bobines et fils haute tension',
    'Quatre bobines fournissent le courant haute tension aux huit bougies. Le faisceau relie chaque sortie à un capuchon.',
    [-2, 4, 2],
    [-5.38, 6.53, 5.57],
  ],
  lid: [
    'Couvre-culasses rouges',
    'Les deux couvercles nervurés ferment les logements des quatre arbres à cames et laissent les bougies accessibles.',
    [0, 3, 4],
    [1, 6.05, 6.77],
  ],
  ...commonParts,
  injector: [
    'Paire d’injecteurs',
    'L’injection électronique Weber associe deux injecteurs à chaque cylindre. Les deux buses pulvérisent le carburant dans le conduit d’admission et se retirent ensemble.',
    [0, 3, -4],
    [0.236, 0.54, 0],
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
    'Chemise humide',
    'Le liquide de refroidissement baigne la paroi extérieure de cette chemise de 82 mm d’alésage.',
    [0, 2, 0],
    [0, 4, 1.14],
  ],
  piston: [
    'Piston',
    'Entre les points morts, chaque piston parcourt 69,5 mm. La cylindrée unitaire approche 367 cm³.',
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
    'Ces anneaux limitent le passage des gaz vers le carter et régulent le film d’huile sur la chemise humide.',
    [0, 4, 0],
    [0, 0.45, 1.18],
  ],
  rod: [
    'Bielle en acier',
    'La distance entre les deux axes est de 137 mm. La tête démontable entoure un maneton commun aux deux bancs.',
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
    'Le volant en fonte régularise les impulsions du vilebrequin et présente la surface d’appui de l’embrayage bidisque.',
    [-4, 0, 0],
    [0, 1, 2.5],
  ],
  pulley: [
    'Poulie de vilebrequin',
    'La poulie sur le nez du vilebrequin entraîne la courroie des accessoires. Les roues dentées arrière entraînent la distribution simplifiée.',
    [4, 0, 0],
    [0.35, 0, 0.75],
  ],
  timingCover: [
    'Carter de distribution',
    'Les protections avant isolent les deux courroies crantées. Passez en coupe et choisissez Distribution pour les examiner.',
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
    'Une pompe met le circuit sous pression. Deux pompes de récupération ramènent l’huile du carter vers le réservoir séparé.',
    [1, -3, 3],
    [0, -1.1, 3.72],
  ],
  water: [
    'Pompe à eau',
    'La pompe fait circuler le liquide de refroidissement autour des chemises humides puis dans les culasses.',
    [4, 0, -1],
    [7.62, 3.91, 0],
  ],
  coolant: [
    'Durites de refroidissement',
    'Ces durites relient la pompe au moteur. La maquette s’arrête avant les longues canalisations qui mènent au radiateur avant.',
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
  wastegate: [
    'Wastegate et sortie centrale',
    'Cette soupape commune dérive une partie des gaz avant les turbines pour limiter la pression. Sa conduite rejoint la sortie centrale. Le clapet reste fixe ici.',
    [-3, 4, 1],
    [-8.37, 6.93, 0],
  ],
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
    'Huit cames ouvrent les huit soupapes d’admission du banc. La levée maximale sans jeu est de 8,78 mm.',
    [0, 3, -s],
    [1, 0, 0.18],
  )
  add(
    'camR',
    'Arbre d’échappement',
    'Cet arbre tourne à mi-régime du vilebrequin. Il ouvre les deux soupapes d’échappement de chaque cylindre du banc.',
    [0, 3, 3 * s],
    [1, 0, 0.18],
  )
  parts[s < 0 ? 'upper' : 'chain'] = [
    'Courroie crantée · banc ' + bank,
    'Les dents de la courroie synchronisent les deux arbres du banc avec le vilebrequin. Le trajet des renvois est simplifié.',
    [4, 0, s],
    [s > 0 ? 6.55 : 6.11, 5.6, s * 5.61],
  ]
  add(
    'cooler',
    'Échangeur air-air',
    'Le faisceau métallique évacue vers l’air extérieur une partie de la chaleur produite par la compression. L’air refroidi est plus dense.',
    [0, 6, 4 * s],
    [1.6, 9.16, 7.92 * s],
  )
  add(
    'charge',
    'Conduits de suralimentation',
    'Ces tubes relient la sortie du compresseur à l’échangeur, puis l’échangeur à la chambre d’admission de ce banc.',
    [1, 4, 3 * s],
    [-4.67, 7.17, 8.56 * s],
  )
  add(
    'airDuct',
    'Entrée du compresseur',
    'Le conduit apporte l’air filtré au centre de la roue du compresseur. La prise d’air de la carrosserie reste hors du modèle.',
    [2, 1, 5 * s],
    [-1.88, 3.05, 9.7 * s],
  )
  add(
    'exhaust',
    'Collecteur quatre en un',
    'Les quatre conduits en acier réunissent les gaz de ce banc avant la turbine. Sélectionnez Échappement en coupe pour suivre les impulsions.',
    [0, -1, 4 * s],
    [1.51, 1.57, 7.85 * s],
  )
  add(
    'turbo',
    'Turbine IHI',
    'La volute guide les gaz chauds vers la roue de la turbine. Elle entraîne le compresseur par un arbre commun.',
    [-3, -1, 4 * s],
    [-6.94, 3.5, 9.41 * s],
  )
  add(
    'compressor',
    'Compresseur IHI',
    'La roue centrifuge accélère l’air aspiré. La volute collecte le flux comprimé en direction de l’échangeur.',
    [3, 1, 4 * s],
    [-4.63, 3.74, 9.21 * s],
  )
  add(
    'rotor',
    'Rotor du turbo',
    'Les deux roues solidaires tournent autour du même axe. Isolez cet ensemble pour distinguer les aubages. La vitesse est illustrative.',
    [1, 2, 5 * s],
    [-5.75, 3.16, 8.52 * s],
  )
  add(
    'pipe',
    'Tube de sortie',
    'Après détente dans la turbine, les gaz rejoignent la sortie latérale correspondante. Le silencieux et la longueur des conduits sont simplifiés.',
    [-6, 0, 2 * s],
    [-11.26, 4.42, 2.35 * s],
  )
}
Object.assign(parts, transmission)
export const catalog = { ...spec, ...cycle, transmission, parts, order: Object.keys(parts) }
