import { commonParts, createCycle } from '../core/cycle.js'
import { transmissionParts } from '../core/transmissions.js'

export const mm = 2.375 / 83,
  bore = 83 * mm,
  stroke = 92 * mm,
  compression = 10.5
export const bankSize = 4,
  stagger = 11 * mm
export const sign = (n) => (n <= bankSize ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 4
const spec = {
  id: 'mercedes-gts',
  name: 'Mercedes-AMG GT S',
  code: 'M 178.980',
  volume: '4,0 L biturbo',
  series: 'C 190 · 522 ch · V8 à 90°',
  firingOrder: [1, 5, 4, 2, 6, 3, 7, 8],
  pitch: 91 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 143 * mm,
  maxLift: [9.3 * mm, 8.7 * mm],
  banks: [
    ['exhaust', 'turbo', 'cat', 'pipe'],
    ['exhaustB', 'turboB', 'catB', 'pipeB'],
  ],
  drivePart: 'pulley',
  driveTags: ['timingCover', 'belt', 'pulley', 'alternator'],
  flyTags: ['fly', 'catB', 'pipe', 'pumps'],
  outTags: ['turbo', 'charge', 'cat', 'pipe'],
  intakeTags: ['cover', 'airDuct', 'cooler', 'oilTank'],
  note: 'La GT S développe 522 ch et 670 Nm. Retirez le cache AMG pour découvrir les deux turbos au creux du V. L’air entre par les côtés des culasses et les gaz brûlés ressortent vers le centre. La lubrification à carter sec permet d’installer le moteur plus bas dans la voiture.',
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
    'Cache AMG',
    'Le cache masque les deux turbocompresseurs et leurs conduites. Déposez-le pour voir comment les compresseurs renvoient l’air vers les flancs du moteur.',
    [0, 8, 0],
    [1.5, 11.86, -1],
  ],
  airDuct: [
    'Boîtiers de filtre à air',
    'Les deux filtres arrêtent les poussières. Les conduits coudés amènent l’air filtré au centre des roues des compresseurs.',
    [4, 5, -2],
    [2.5, 10.19, -6.8],
  ],
  charge: [
    'Conduits de suralimentation',
    'Ces deux tubes relient les sorties des compresseurs aux échangeurs. La compression augmente la température de l’air.',
    [5, 3, 1],
    [4.05, 9.23, -4.56],
  ],
  cooler: [
    'Échangeurs air-eau',
    'Le liquide d’un circuit basse température absorbe la chaleur de l’air comprimé. L’air refroidi est plus dense et apporte davantage d’oxygène à chaque admission.',
    [2, 1, -5],
    [2, 5.63, -9],
  ],
  throttle: [
    'Papillons électroniques',
    'Un papillon par banc dose l’air qui rejoint le collecteur après le refroidissement. Les volets restent entrouverts sur la maquette.',
    [-2, 1, 6],
    [-1.46, 5.07, -8.16],
  ],
  intake: [
    'Répartiteurs d’admission',
    'Chaque répartiteur reçoit l’air de son papillon. Quatre conduits courts rejoignent la face extérieure de la culasse.',
    [0, 2, -6],
    [0, 3.54, -8.57],
  ],
  pumps: [
    'Pompes à essence haute pression',
    'Deux pompes alimentent les rampes. La pression d’injection peut atteindre 200 bar sur ce moteur.',
    [-3, 4, 4],
    [-4.83, 6.42, 7.53],
  ],
  rail: [
    'Rampes d’injection directe',
    'Chaque rampe dessert les quatre injecteurs de son banc et limite les variations de pression entre les injections.',
    [0, 4, -3],
    [2.11, 6.36, -7.12],
  ],
  coil: [
    'Bobine individuelle',
    'La bobine fournit la haute tension qui produit une étincelle entre les électrodes de la bougie.',
    [0, 4, 0],
    [0, 9.48, 0],
  ],
  lid: [
    'Couvre-culasses',
    'Les deux capots ferment les logements des arbres à cames. Ils laissent passer les bobines et les injecteurs.',
    [0, 4, 4],
    [1.93, 7.46, -5.45],
  ],
  ...commonParts,
  injector: [
    'Injecteur piézoélectrique',
    'L’injecteur pulvérise l’essence dans le cylindre. Son actionneur piézoélectrique permet de répartir la dose sur plusieurs injections par cycle.',
    [0, 3, 2],
    [0, 1.3, 0],
  ],
  head: [
    'Culasses à échappement intérieur',
    'Le côté chaud de chaque culasse donne sur le centre du V. Les gaz brûlés parcourent ainsi une courte distance pour entraîner les turbines.',
    [0, 3, 3],
    [2.31, 4.7, 6.12],
  ],
  barrel: [
    'Bloc aluminium à plan de joint fermé',
    'La matière qui entoure le haut des cylindres renforce le bloc en aluminium. Les huit cylindres de 83 mm d’alésage et 92 mm de course totalisent 3 982 cm³.',
    [0, -1, -3],
    [0, 1.94, -4.39],
  ],
  liner: [
    'Paroi de cylindre NANOSLIDE',
    'Une fine couche métallique recouvre l’alésage pour réduire les frottements. Son épaisseur est exagérée afin de rendre cette surface visible en coupe.',
    [0, 3, 0],
    [0, 4, 1.2],
  ],
  piston: [
    'Piston forgé',
    'La pression de combustion pousse la calotte du piston. Chaque descente balaie environ 498 cm³ dans le cylindre.',
    [0, 4, 0],
    [0, 0.27, 1.13],
  ],
  rings: [
    'Segments',
    'Les segments limitent le passage des gaz vers le carter et règlent le film d’huile sur la paroi du cylindre.',
    [0, 4.7, 0],
    [0, 0.56, 1.18],
  ],
  pin: [
    'Axe de piston',
    'Cet axe creux relie le piston à la bielle et permet à celle-ci de pivoter pendant la course.',
    [1.9, 1, 0],
    [1.1, 0, 0],
  ],
  rod: [
    'Bielle',
    'La bielle transmet l’effort au vilebrequin. Les deux bielles d’un même maneton sont décalées dans le sens de la longueur du moteur.',
    [0, 1, 2.1],
    [0, 1.75, 0.18],
  ],
  crank: [
    'Vilebrequin en croix',
    'Sur la GT S, les quatre manetons occupent deux plans perpendiculaires. Les cylindres 1 et 5 partagent le premier maneton et atteignent le point mort haut à 90° d’intervalle.',
    [0, -3, 0],
    [1.39, 0.33, 0.18],
  ],
  fly: [
    'Volant moteur',
    'Le volant régularise la rotation du moteur. Dans la GT S, un arbre en fibre de carbone transmet le couple à la boîte située à l’arrière de la voiture.',
    [-5, 0, 0],
    [0, 2.1, 0.6],
  ],
  pulley: [
    'Poulie amortisseuse',
    'Fixée au nez du vilebrequin, la poulie atténue les vibrations de torsion et entraîne la courroie des accessoires.',
    [5, 0, 0],
    [0.38, 0.6, 0.39],
  ],
  belt: [
    'Courroie d’accessoires',
    'La courroie transmet la rotation du vilebrequin à l’alternateur et au compresseur de climatisation.',
    [5, 2, 0],
    [7.49, 2.41, -3.3],
  ],
  alternator: [
    'Alternateur',
    'Par son rotor entraîné par la courroie, l’alternateur convertit une partie de la puissance mécanique en énergie électrique.',
    [4, 0, -3],
    [7.51, 1.46, -4.29],
  ],
  ac: [
    'Compresseur de climatisation',
    'Cette poulie entraîne le compresseur qui met sous pression le fluide frigorigène de la climatisation.',
    [4, 0, 3],
    [7.5, 1.61, 4.18],
  ],
  idler: [
    'Galet de courroie',
    'Ce galet guide le brin supérieur de la courroie près du couvercle de distribution.',
    [5, 2, 0],
    [7.5, 3.46, -1.23],
  ],
  water: [
    'Pompe de refroidissement',
    'La distribution entraîne la pompe qui fait circuler le liquide entre le bloc, les culasses et les radiateurs.',
    [5, 2, 2],
    [7.11, 3.23, 1.77],
  ],
  timingCover: [
    'Carter de distribution',
    'Ce couvercle avant retient l’huile qui lubrifie les chaînes. Choisissez la vue Distribution pour dégager les pignons et les déphaseurs.',
    [6, 1, 6],
    [6.94, 5.18, -5.39],
  ],
  chain: [
    'Chaîne primaire',
    'Le vilebrequin entraîne deux pignons intermédiaires à l’avant du bloc. Ils transmettent le mouvement aux chaînes des deux culasses.',
    [2, 1, 0],
    [5.87, 1.94, 1.58],
  ],
  upper: [
    'Chaînes secondaires',
    'Une chaîne par culasse entraîne les deux arbres à cames de son banc. Ils effectuent un tour pour deux tours de vilebrequin.',
    [4, 4, 0],
    [6.34, 4.42, -4.83],
  ],
  sump: [
    'Carter sec',
    'Le fond plat recueille l’huile qui s’écoule du moteur. Des pompes la récupèrent en continu, ce qui réduit la hauteur du carter sous le vilebrequin.',
    [0, -5, 0],
    [2, -2.62, -1.53],
  ],
  oilPump: [
    'Pompes de lubrification',
    'La pompe de récupération aspire l’huile du carter et la renvoie au réservoir. L’étage de pression alimente les paliers depuis le réservoir.',
    [3, -4, -1],
    [3.3, -1.38, -3.36],
  ],
  oilTank: [
    'Réservoir d’huile séparé',
    'Le réservoir conserve une réserve d’huile à l’écart du vilebrequin. Le moteur reste lubrifié même quand l’huile se déplace sous l’effet d’un virage appuyé.',
    [2, 3, -6],
    [6.76, 2.01, -8.61],
  ],
  wastegate: [
    'Soupapes de décharge',
    'En déviant une partie des gaz d’échappement autour des turbines, les clapets limitent la vitesse des turbos et la pression d’admission.',
    [-2, 4, 1],
    [-1.01, 9.61, 3.47],
  ],
}
for (const key of ['inlet', 'inletB']) {
  parts[key] = [
    commonParts[key][0],
    'Cette soupape extérieure laisse entrer l’air du répartiteur latéral dans la chambre. L’injecteur apporte le carburant directement dans le cylindre.',
    ...commonParts[key].slice(2),
  ]
}
for (const s of [1, -1]) {
  const add = (id, name, detail, offset, tip) => {
    parts[id + (s < 0 ? 'B' : '')] = [name + ' · banc ' + (s > 0 ? 'A' : 'B'), detail, offset, tip]
  }
  add(
    'camL',
    'Arbre d’admission',
    'Les cames extérieures actionnent les deux soupapes d’admission de chaque cylindre. Le déphaseur est représenté à calage fixe.',
    [0, 4, 4 * s],
    [1, 0.2, 0],
  )
  add(
    'camR',
    'Arbre d’échappement',
    'L’arbre du côté intérieur ouvre les deux soupapes d’échappement qui alimentent le collecteur central.',
    [0, 6, -2 * s],
    [1, 0.2, 0],
  )
  add(
    'exhaust',
    'Collecteur d’échappement',
    'Les quatre sorties intérieures de la culasse rejoignent une turbine au centre du V.',
    [1, 2, 2 * s],
    [1.6, 6.93, 2.63 * s],
  )
  add(
    'turbo',
    'Turbine du turbo',
    'Les gaz brûlés cèdent de l’énergie à la roue de turbine. Son arbre entraîne le compresseur à l’autre bout du turbo.',
    [-2, 4, 3 * s],
    [-1.32, 9.34, 2.22 * s],
  )
  add(
    'compressor',
    'Compresseur du turbo',
    'La roue centrifuge aspire l’air au centre et le repousse vers la volute, qui le dirige vers l’échangeur.',
    [3, 3, 2 * s],
    [1.48, 9.46, 2.53 * s],
  )
  add(
    'rotor',
    'Rotor du turbo',
    'L’arbre porte une roue de turbine et une roue de compresseur. La rotation est ralentie pour observer leurs aubes.',
    [1, 5, 3 * s],
    [0.2, 8.94, 1.87 * s],
  )
  add(
    'cat',
    'Catalyseur et sonde lambda',
    'Les gaz sortant de la turbine traversent un catalyseur. La sonde lambda mesure la teneur résiduelle en oxygène.',
    [-4, 2, 4 * s],
    [-5.79, 8.82, 2.14 * s],
  )
  add(
    'pipe',
    'Tube de sortie',
    'Les tubes conduisent les gaz traités vers l’arrière. La maquette montre un trajet abrégé et omet les silencieux.',
    [-6, 0, 3 * s],
    [-10.19, 3.68, 4.47 * s],
  )
}
Object.assign(parts, transmission)
export const catalog = { ...spec, ...cycle, transmission, parts, order: Object.keys(parts) }
