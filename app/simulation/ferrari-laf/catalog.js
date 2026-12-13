import { transmissionParts } from '../core/transmissions.js'
import { commonParts, createCycle } from '../core/cycle.js'

// Core piston diameter is 2.375 scene units. Pitch, stagger and rod length are illustrative.
export const mm = 2.375 / 94
export const bore = 94 * mm
export const stroke = 75.2 * mm
export const compression = 13.5
export const halfAngle = 32.5
export const sign = (n) => (n <= 6 ? 1 : -1)
export const bankAngle = (n) => (sign(n) * halfAngle * Math.PI) / 180
export const stagger = 12 * mm

const spec = {
  id: 'ferrari-laf',
  name: 'Ferrari LaFerrari',
  code: 'F140 FE',
  volume: '6,3 L',
  series: 'LaFerrari · 800 ch · V12 à 65°',
  firingOrder: [1, 7, 5, 11, 3, 9, 6, 12, 2, 8, 4, 10],
  pitch: 106 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 148 * mm,
  banks: [
    ['exhaust', 'cat', 'pipe'],
    ['exhaustB', 'catB', 'pipeB'],
  ],
  drivePart: 'pulley',
  intakeTags: ['intake', 'cover', 'throttle', 'lid'],
  driveTags: ['timingCover', 'water', 'pulley', 'oilPump'],
  flyTags: ['fly', 'catB', 'pipe', 'intake'],
  outTags: ['exhaust', 'cat', 'pipe', 'sensor'],
  note: 'Le V12 atmosphérique de la LaFerrari délivre 800 ch à 9 000 tr/min. Le moteur électrique de traction ajoute 163 ch pour une puissance combinée de 963 ch. La maquette montre le moteur thermique seul. Le calage illustré suppose six manetons communs et alterne des intervalles de 65° et 55°.',
}
export const journalX = (n) => (2.5 - ((n - 1) % 6)) * spec.pitch
export const centerX = (n) => journalX(n) + sign(n) * stagger

// Within each bank events are 120° apart. Two rods share each unsplit journal.
function phaseOffset(n) {
  const pos = spec.firingOrder.indexOf(n)
  return Math.floor(pos / 2) * 120 + (pos % 2) * 2 * halfAngle
}
const localAngle = (global, n) => (((global - phaseOffset(n)) % 720) + 720) % 720
export const cycle = { ...createCycle(spec), centerX, phaseOffset, localAngle }
export function world(n, x, y, z) {
  const a = bankAngle(n)
  return [x, y * Math.cos(a) - z * Math.sin(a), z * Math.cos(a) + y * Math.sin(a)]
}

const transmission = transmissionParts(spec.id)
const parts = {
  intake: [
    'Plénum en carbone',
    'Deux entrées alimentent ce volume commun au sommet du V. Sa forme permet de loger les trompettes de l’admission à géométrie variable.',
    [0, 7, 0],
    [3.86, 10.98, -1.62],
  ],
  cover: [
    'Bande centrale',
    'Cette bande rouge rappelle la décoration du plénum en carbone. La maquette la sépare du plénum pour en faciliter la lecture.',
    [-3, 8.5, 0],
    [-0.65, 11.15, 0],
  ],
  throttle: [
    'Boîtiers papillon',
    'Une vanne motorisée dans chaque boîtier dose le débit d’air. Le V12 aspire cet air sans compresseur ni turbo.',
    [0, 4, 4],
    [0.88, 10, -7.76],
  ],
  runners: [
    'Trompettes d’admission',
    'Sur la voiture, la longueur du trajet de l’air varie avec le régime pour améliorer le remplissage. Les douze trompettes restent fixes ici.',
    [0, 4, -2],
    [1.68, 8.94, -2.16],
  ],
  rail: [
    'Rampes haute pression',
    'Les rampes alimentent les douze injecteurs d’essence en longeant la face intérieure des culasses.',
    [0, 3.8, -2],
    [3.7, 6.69, -1.48],
  ],
  coil: [
    'Bobine individuelle',
    'Au sommet du puits de bougie, chaque bobine crée la haute tension qui produit l’étincelle dans son cylindre.',
    [0, 4, 0],
    [0, 8.44, 0],
  ],
  harness: [
    'Faisceaux d’allumage',
    'Les faisceaux relient les douze bobines au calculateur qui synchronise l’allumage avec la course des pistons.',
    [0, 3, -4],
    [0, 6.38, -5.43],
  ],
  lid: [
    'Couvre-culasses rouges',
    'Les deux couvercles laissent passer les bobines et ferment les logements des quatre arbres à cames.',
    [0, 4, 0],
    [2.14, 6.43, 5.46],
  ],
  ...commonParts,
  injector: [
    'Injecteur direct',
    'La buse débouche dans la chambre, côté admission. Elle pulvérise l’essence directement au-dessus du piston.',
    [0, 3, -3],
    [0, 1.3, 0],
  ],
  head: [
    'Culasses',
    'Chaque culasse accueille six chambres de combustion et vingt-quatre soupapes. Une bougie occupe le centre de chaque chambre.',
    [0, 2.4, 0],
    [1.56, 4.35, 4.97],
  ],
  seal: [
    'Joints de culasse',
    'Les deux joints isolent les chambres de combustion et les passages d’huile et de liquide de refroidissement.',
    [0, 1.4, 0],
    [1.86, 3.94, 4.12],
  ],
  barrel: [
    'Bloc en V à 65°',
    'Les deux rangées de six cylindres s’inclinent de 32,5° de chaque côté de la verticale. Chaque cylindre balaie environ 522 cm³.',
    [0, -0.8, 0],
    [2.45, 2.34, 3.81],
  ],
  liner: [
    'Paroi de cylindre',
    'Le piston coulisse dans un alésage de 94 mm. En coupe, une demi-paroi disparaît pour révéler le piston et ses segments.',
    [0, 1.8, 0],
    [0, 4, 1.18],
  ],
  piston: [
    'Piston',
    'Entre les deux points morts, le piston parcourt 75,2 mm. À 9 000 tr/min, sa vitesse moyenne atteint 22,56 m/s.',
    [0, 3, 0],
    [0, 0.32, 1.13],
  ],
  pin: [
    'Axe de piston',
    'Cet axe articule le pied de la bielle avec le piston. Les deux pièces restent solidaires tout au long du cycle.',
    [1.2, 2, 0],
    [0.93, 0, 0],
  ],
  rings: [
    'Segments',
    'Ces anneaux suivent le piston. Ils assurent l’étanchéité des gaz et contrôlent le film d’huile sur le cylindre.',
    [0, 3.9, 0],
    [0, 0.43, 1.17],
  ],
  rod: [
    'Bielle',
    'La bielle relie le piston à son maneton. Deux bielles se partagent ici chaque maneton, une par banc.',
    [0, 1, 0],
    [0, 1.45, 0.18],
  ],
  crank: [
    'Vilebrequin à six manetons',
    'Chaque maneton est décentré de 37,6 mm. Les douze pistons effectuent chacun deux allers-retours par cycle de 720°.',
    [0, -2.1, 0],
    [2.73, 0, 0.4],
  ],
  fly: [
    'Volant moteur',
    'Le volant transmet la rotation du V12 à la boîte à double embrayage. Sur la voiture, le moteur électrique de traction est couplé à la boîte.',
    [-5, 0, 0],
    [0, 1, 2.5],
  ],
  pulley: [
    'Poulie de vilebrequin',
    'Le nez du vilebrequin porte la poulie et les deux pignons qui entraînent la distribution représentée ici.',
    [5, 0, 0],
    [0, 0, 0.3],
  ],
  timingCover: [
    'Carter de distribution',
    'Cette façade ferme les chaînes de distribution. La coupe côté distribution révèle les quatre pignons d’arbres à cames.',
    [5.6, 0, 0],
    [9.7, 5.77, 3.44],
  ],
  casing: [
    'Carter inférieur',
    'Les sept paliers du carter inférieur soutiennent le vilebrequin de chaque côté des six manetons.',
    [0, -3.3, 0],
    [3, -0.93, 2.82],
  ],
  sump: [
    'Carter sec',
    'Les pompes récupèrent l’huile dans ce fond peu profond et la renvoient à un réservoir séparé, hors du modèle.',
    [0, -5, 0],
    [-2, -2.31, 2],
  ],
  oilPump: [
    'Pompe à huile',
    'Le débit de la pompe s’adapte aux besoins du V12. La maquette regroupe les étages de pression et de récupération.',
    [3, -4, 2],
    [7.2, -1.62, 3.1],
  ],
  oilFilter: [
    'Filtre à huile',
    'L’huile traverse cette cartouche qui retient les particules avant le retour vers les surfaces à lubrifier.',
    [0, -2, -4],
    [3.5, -0.51, -3.67],
  ],
  water: [
    'Pompe à eau',
    'La pompe fait circuler le liquide de refroidissement à travers le bloc et les culasses du moteur thermique.',
    [4, 0, -3],
    [9.62, 2.48, -2.68],
  ],
  coolant: [
    'Durites de refroidissement',
    'Les conduites représentent les départs du circuit thermique. Les radiateurs de la voiture restent hors du modèle.',
    [1, -1, -5],
    [2, 1, -4.45],
  ],
}
for (const key of ['inlet', 'inletB'])
  parts[key] = [
    commonParts[key][0],
    'En descendant, le piston aspire l’air à travers cette soupape. L’injecteur ajoute l’essence directement dans la chambre.',
    ...commonParts[key].slice(2),
  ]
for (const [suffix, side, bank, numbers] of [
  ['', 1, 'A', '1 à 6'],
  ['B', -1, 'B', '7 à 12'],
]) {
  parts['camL' + suffix] = [
    'Arbre d’admission · banc ' + bank,
    'Les douze cames côté vallée ouvrent les soupapes d’admission des cylindres ' +
      numbers +
      '. L’arbre fait un tour par cycle.',
    [0, 3.2, -2 * side],
    [1, 0, 0],
  ]
  parts['camR' + suffix] = [
    'Arbre d’échappement · banc ' + bank,
    'Cet arbre entraîne les douze soupapes côté collecteur des cylindres ' +
      numbers +
      ' à la fin de la détente.',
    [0, 3.2, 3 * side],
    [1, 0, 0],
  ]
  parts[suffix ? 'upper' : 'chain'] = [
    'Chaîne · banc ' + bank,
    'Cette boucle synchronise les deux arbres des cylindres ' +
      numbers +
      ' avec le vilebrequin. Les trajets et dentures sont simplifiés.',
    [side > 0 ? 4.4 : 3.4, 0, side],
    [side > 0 ? 9.27 : 8.8, 5.42, 4.64 * side],
  ]
  parts['exhaust' + suffix] = [
    'Collecteur · banc ' + bank,
    'Les gaz d’échappement des cylindres ' +
      numbers +
      ' se rejoignent par groupes de trois. Les courbes des tubes sont reconstituées.',
    [0, 0, side * 4],
    [1, 2.55, side * 7.7],
  ]
  parts['cat' + suffix] = [
    'Catalyseurs · banc ' + bank,
    'Les catalyseurs traitent les gaz chauds issus du collecteur. Le dessin simplifie leurs enveloppes et les jonctions.',
    [-2, 1, side * 5],
    [-5, 3.12, side * 7.93],
  ]
  parts['sensor' + suffix] = [
    'Sondes lambda · banc ' + bank,
    'Les sondes mesurent l’oxygène résiduel dans les gaz pour permettre au calculateur de corriger la richesse.',
    [-2, 3, side * 4],
    [-5.48, 4.31, side * 8.33],
  ]
  parts['pipe' + suffix] = [
    'Sortie d’échappement · banc ' + bank,
    'Les deux branches se réunissent en direction du silencieux arrière, hors du cadre. Le panache indique le sens des gaz.',
    [-5, 0, side * 3],
    [-9.87, 3.31, side * 7.17],
  ]
}
Object.assign(parts, transmission)
export const catalog = { transmission, ...spec, ...cycle, parts, order: Object.keys(parts) }
