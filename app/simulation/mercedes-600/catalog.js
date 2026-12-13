import { transmissionParts } from '../core/transmissions.js'
import { commonParts, createCycle } from '../core/cycle.js'

export const mm = 2.375 / 89
export const bore = 89 * mm
export const stroke = 80.2 * mm
export const compression = 10
export const halfAngle = 30
export const sign = (n) => (n <= 6 ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 6
// Connecting rod length, bank offset and bore spacing are illustrative.
export const stagger = 11 * mm
const spec = {
  id: 'mercedes-600',
  name: 'Mercedes 600 SEL',
  code: 'M 120.980',
  volume: '6,0 L',
  series: 'V 140 · 408 ch · V12 à 60°',
  firingOrder: [1, 12, 5, 8, 3, 10, 6, 7, 2, 11, 4, 9],
  pitch: 100 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 149 * mm,
  banks: [
    ['exhaust', 'cat', 'pipe'],
    ['exhaustB', 'catB', 'pipeB'],
  ],
  drivePart: 'pulley',
  intakeTags: ['intake', 'cover', 'airDuct', 'lid'],
  driveTags: ['distributor', 'water', 'pulley', 'alternator'],
  flyTags: ['fly', 'catB', 'pipe', 'intake'],
  outTags: ['exhaust', 'cat', 'pipe', 'sensor'],
  note: 'En 1991, le V12 atmosphérique de la 600 SEL développe 408 ch à 5 200 tr/min et 580 N·m à 3 800 tr/min. Les deux bancs de six cylindres alternent les combustions tous les 60° de vilebrequin. La maquette conserve un calage fixe des arbres d’admission.',
}
export const journalX = (n) => (2.5 - ((n - 1) % 6)) * spec.pitch
export const centerX = (n) => journalX(n) + sign(n) * stagger
export const cycle = { ...createCycle(spec), centerX }
export function world(n, x, y, z) {
  const a = bankAngle(n)
  return [x, y * Math.cos(a) - z * Math.sin(a), z * Math.cos(a) + y * Math.sin(a)]
}

const transmission = transmissionParts(spec.id)
const parts = {
  intake: [
    'Collecteurs d’admission',
    'Deux chambres longitudinales répartissent l’air dosé par les papillons entre les douze conduits d’admission.',
    [0, 5, 0],
    [1.2, 8.48, -2.83],
  ],
  cover: [
    'Cache central V12',
    'La plaque ornée de l’étoile couvre le sommet du V. Sa dépose découvre les conduits croisés qui alimentent les deux rangées de cylindres.',
    [0, 8, 0],
    [4.1, 10.38, 0],
  ],
  runners: [
    'Conduits croisés',
    'Ces douze conduits passent au-dessus du V pour rejoindre la face interne des culasses. Leur longueur influe sur le remplissage des cylindres.',
    [0, 4.1, -2],
    [1.58, 9.76, -2.54],
  ],
  airDuct: [
    'Débitmètres à fil chaud',
    'Le courant nécessaire pour maintenir chaque fil chaud renseigne le calculateur sur la masse d’air aspirée par le banc correspondant.',
    [-2, 3, -4],
    [-1.4, 8, -6.61],
  ],
  throttle: [
    'Papillons motorisés',
    'Une vanne par banc module le débit d’air. Le calculateur coordonne les deux ouvertures pour régler le couple du moteur.',
    [-3, 2, 2],
    [-5.62, 8.2, 4.2],
  ],
  rail: [
    'Rampes d’essence',
    'Chaque rampe distribue l’essence à six injecteurs. La pulvérisation se fait dans les conduits, en amont des soupapes.',
    [0, 3, -1.7],
    [3.7, 7.44, -1.1],
  ],
  distributor: [
    'Distributeurs d’allumage',
    'Les deux têtes rondes, à l’avant des culasses, répartissent la haute tension entre les bougies de chacun des deux bancs.',
    [5, 1.3, 1.5],
    [10.79, 5.88, 4.51],
  ],
  harness: [
    'Faisceaux haute tension',
    'Six câbles isolés quittent chaque tête de distributeur pour relier les douze bougies placées entre les arbres à cames.',
    [1, 3, -4],
    [3, 7.49, -4.41],
  ],
  coil: [
    'Embout de bougie',
    'Le capuchon isolant raccorde le câble haute tension à la bougie au fond de son puits.',
    [0, 4, 0],
    [0, 8.51, 0],
  ],
  lid: [
    'Couvre-culasses',
    'Les couvercles nervurés retiennent l’huile qui lubrifie les arbres à cames. Un bouchon donne accès au remplissage.',
    [0, 4, 0],
    [2, 6.58, 5.42],
  ],
  ...commonParts,
  injector: [
    'Injecteur LH-Jetronic',
    'L’injection électronique multipoint adapte la durée d’ouverture de cet injecteur à la quantité d’air admise.',
    [0, 3, -3],
    [0, 0.8, 0],
  ],
  head: [
    'Culasses à 24 soupapes',
    'Deux arbres à cames commandent les vingt-quatre soupapes de chaque culasse. Une bougie occupe le centre de chacune des six chambres.',
    [0, 2.4, 0],
    [1.56, 4.68, 4.97],
  ],
  seal: [
    'Joints de culasse',
    'Les deux joints isolent les chambres de combustion et les passages d’huile et de liquide de refroidissement.',
    [0, 1.4, 0],
    [1.86, 4.1, 4.12],
  ],
  barrel: [
    'Bloc en aluminium à 60°',
    'Les deux rangées de six cylindres s’inclinent de 30° de chaque côté de la verticale. La cylindrée totale atteint 5 987 cm³.',
    [0, -0.8, 0],
    [2.45, 2.34, 3.81],
  ],
  liner: [
    'Paroi de cylindre',
    'Chaque alésage de 89 mm guide le piston. La coupe retire une demi-paroi pour montrer les segments.',
    [0, 1.8, 0],
    [0, 4, 1.18],
  ],
  piston: [
    'Piston',
    'Chaque piston parcourt 80,2 mm entre ses deux points morts et déplace environ 499 cm³ à chaque course.',
    [0, 3, 0],
    [0, 0.32, 1.13],
  ],
  pin: [
    'Axe de piston',
    'L’axe permet à la bielle de pivoter sous le piston qui coulisse dans l’alésage.',
    [1.2, 2, 0],
    [0.93, 0, 0],
  ],
  rings: [
    'Segments',
    'Les segments limitent le passage des gaz vers le carter et règlent l’épaisseur du film d’huile sur la paroi.',
    [0, 3.9, 0],
    [0, 0.43, 1.17],
  ],
  rod: [
    'Bielle',
    'Chaque maneton porte côte à côte deux bielles, une par banc. Les cylindres homologues sont donc légèrement décalés.',
    [0, 1, 0],
    [0, 1.45, 0.18],
  ],
  crank: [
    'Vilebrequin à six manetons',
    'Les sept paliers soutiennent le vilebrequin. Le rayon de manivelle de 40,1 mm correspond à la moitié de la course.',
    [0, -2.1, 0],
    [2.73, 0, 0.4],
  ],
  fly: [
    'Plateau d’entraînement',
    'Vissé au vilebrequin, le plateau entraîne le convertisseur de couple de la boîte automatique à quatre rapports.',
    [-5, 0, 0],
    [0, 1, 2.5],
  ],
  pulley: [
    'Poulie de vilebrequin',
    'Cette poulie entraîne la courroie des accessoires. Un pignon derrière elle entraîne la chaîne de distribution.',
    [5, 0, 0],
    [0, 0, 0.3],
  ],
  chain: [
    'Chaîne double de distribution',
    'Deux rangées de rouleaux transmettent le mouvement aux quatre arbres à cames. Chaque arbre tourne deux fois moins vite que le vilebrequin.',
    [4.1, 0, 0],
    [9, 5.35, 5.18],
  ],
  timingCover: [
    'Carter de distribution',
    'La façade en alliage protège la chaîne et ses pignons. La coupe côté distribution révèle le chemin simplifié des deux rangées de maillons.',
    [5.6, 0, 0],
    [9.64, 4, 2],
  ],
  casing: [
    'Carter inférieur',
    'Les sept paliers maintiennent le vilebrequin dans l’axe du bloc de douze cylindres.',
    [0, -3.3, 0],
    [3, -0.93, 2.82],
  ],
  sump: [
    'Carter d’huile',
    'L’huile redescend par gravité vers le réservoir sous le vilebrequin où la pompe la reprend.',
    [0, -5, 0],
    [4, -3.4, 1.7],
  ],
  oilFilter: [
    'Filtre à huile',
    'La cartouche retient les particules avant que l’huile sous pression gagne les paliers et la distribution.',
    [0, -2, -4],
    [3.5, -0.51, -4.55],
  ],
  belt: [
    'Courroie d’accessoires',
    'La courroie multigorge transmet la rotation du vilebrequin à la pompe à eau et à l’alternateur. Son parcours est simplifié.',
    [5, 0, -1],
    [10.23, 1.77, 3.49],
  ],
  alternator: [
    'Alternateur',
    'La courroie entraîne le rotor. L’alternateur recharge la batterie et alimente les consommateurs électriques.',
    [3, 0, 4],
    [9.33, 1.36, 4.67],
  ],
  water: [
    'Pompe à eau',
    'Sa turbine met le liquide de refroidissement en circulation dans le bloc et les culasses.',
    [4, 0, 0],
    [10.23, 3.43, 0],
  ],
  tension: [
    'Galet tendeur',
    'Le galet maintient la courroie en tension pour éviter le glissement sur les poulies.',
    [4, 0, -3],
    [10.26, 1.66, -3.44],
  ],
  coolant: [
    'Durites de refroidissement',
    'Les durites relient la pompe au circuit de refroidissement des deux bancs. Le radiateur reste hors de la maquette.',
    [1, -1, -5],
    [2, 1, -4.45],
  ],
}
for (const [suffix, side, bank, numbers] of [
  ['', 1, 'A', '1 à 6'],
  ['B', -1, 'B', '7 à 12'],
]) {
  parts['camL' + suffix] = [
    'Arbre d’admission · banc ' + bank,
    'Les douze cames côté vallée ouvrent les soupapes d’admission des cylindres ' +
      numbers +
      '. Sur le M120, le calage de cet arbre peut varier.',
    [0, 3.2, -2 * side],
    [1, 0, 0],
  ]
  parts['camR' + suffix] = [
    'Arbre d’échappement · banc ' + bank,
    'Cet arbre commande les douze soupapes d’échappement des cylindres ' +
      numbers +
      ' à la fin de la détente.',
    [0, 3.2, 3 * side],
    [1, 0, 0],
  ]
  parts['exhaust' + suffix] = [
    'Collecteurs · banc ' + bank,
    'Les gaz des cylindres ' +
      numbers +
      ' se rejoignent par groupes de trois. Les deux branches convergent sous le moteur.',
    [0, 0, side * 4],
    [1, 2.55, side * 6.37],
  ]
  parts['sensor' + suffix] = [
    'Sonde lambda · banc ' + bank,
    'La sonde mesure l’oxygène résiduel dans les gaz. Le calculateur ajuste la quantité d’essence injectée sur ce banc.',
    [-2, 3, side * 4],
    [-5.65, 0.78, side * 6.49],
  ]
  parts['cat' + suffix] = [
    'Catalyseur · banc ' + bank,
    'Le traitement trois voies réduit les émissions de monoxyde de carbone, d’hydrocarbures imbrûlés et d’oxydes d’azote.',
    [-2, 1, side * 5],
    [-7.95, -0.2, side * 6.08],
  ]
  parts['pipe' + suffix] = [
    'Sortie d’échappement · banc ' + bank,
    'La ligne conduit les gaz vers les silencieux, hors du modèle. En coupe, les impulsions suivent l’ordre d’allumage.',
    [-5, 0, side * 3],
    [-10.4, -0.2, side * 5.7],
  ]
}
Object.assign(parts, transmission)
export const catalog = { transmission, ...spec, ...cycle, parts, order: Object.keys(parts) }
