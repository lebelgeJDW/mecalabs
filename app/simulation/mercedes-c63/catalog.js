import { commonParts, createCycle } from '../core/cycle.js'
import { transmissionParts } from '../core/transmissions.js'

export const mm = 2.375 / 102.2
export const bore = 102.2 * mm
export const stroke = 94.6 * mm
export const compression = 11.3
export const bankSize = 4
// Deck spacing, bank stagger, rod length and lifts are illustrative.
export const stagger = 11.5 * mm
export const sign = (n) => (n <= bankSize ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 4
const spec = {
  id: 'mercedes-c63',
  name: 'Mercedes C 63 AMG',
  code: 'M 156.985',
  volume: '6,2 L',
  series: 'W 204 · 2008 · 457 ch',
  note: 'La C 63 AMG de 2008 délivre 457 ch à 6 800 tr/min et 600 Nm à 5 000 tr/min. Ce V8 atmosphérique de 6 208 cm³ porte la désignation commerciale « 6.3 ». Retirez le collecteur en magnésium pour voir ses deux papillons et ses volets de commutation.',
  firingOrder: [1, 5, 4, 2, 6, 3, 7, 8],
  rotation: -1,
  pitch: 109 * mm,
  radius: stroke / 2,
  length: 155 * mm,
  maxLift: [11 * mm, 11 * mm],
  banks: [
    ['exhaust', 'cat', 'pipe'],
    ['exhaustB', 'catB', 'pipeB'],
  ],
  drivePart: 'pulley',
  driveTags: ['water', 'belt', 'pulley', 'alternator'],
  flyTags: ['fly', 'catB', 'throttle', 'airDuct'],
  outTags: ['exhaust', 'cat', 'pipe', 'lid'],
  intakeTags: ['intake', 'cover', 'airDuct', 'runners'],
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
    'Collecteur en magnésium',
    'Le collecteur à longueur variable occupe le creux du V. Sa grande chambre répartit l’air entre les huit conduits. Déposez le collecteur pour examiner les volets internes.',
    [0, 6.85, 0],
    [0, 9.98, 0],
  ],
  cover: [
    'Boîtes à air AMG',
    'Les boîtiers noirs de chaque côté du collecteur abritent les filtres à air. Deux entrées distinctes alimentent le moteur atmosphérique.',
    [0, 9.73, 0],
    [1.3, 9.25, -5.43],
  ],
  airDuct: [
    'Manchons d’air',
    'Ces raccords flexibles relient les deux boîtes à air aux entrées du collecteur. Leurs plis absorbent une partie des mouvements du moteur.',
    [-3.6, 8.15, 0],
    [-5.46, 8.52, -3.18],
  ],
  throttle: [
    'Double papillon',
    'Deux papillons commandés électriquement modulent le débit d’air à l’entrée du collecteur. Leur ouverture est fixe sur la maquette.',
    [-5, 3, -3],
    [-4.52, 8.32, -1.13],
  ],
  flaps: [
    'Volets de commutation',
    'Les volets internes sélectionnent un trajet d’air long ou court. La longueur des conduits modifie le régime auquel les pulsations de pression favorisent le remplissage.',
    [2, 5, 1.3],
    [0, 8.1, -1.08],
  ],
  runners: [
    'Conduits d’admission',
    'Chacun des huit conduits descend du collecteur vers la face interne de sa culasse. L’air rejoint l’essence en amont des deux soupapes d’admission.',
    [0, 3, -4],
    [2.5, 7.36, -2.62],
  ],
  rail: [
    'Rampes d’essence',
    'Ces deux tubes répartissent l’essence entre les huit injecteurs. Les injecteurs pulvérisent le carburant dans les conduits d’admission.',
    [1, 2, -3],
    [1.38, 7.18, -2.87],
  ],
  coil: [
    'Bobine individuelle',
    'La bobine fournit la haute tension à la bougie placée entre les quatre soupapes.',
    [0, 4, 0],
    [0, 8.3, 0],
  ],
  lid: [
    'Couvre-culasses',
    'Les deux couvercles contiennent les projections d’huile des quatre arbres à cames et laissent passer les puits de bougies.',
    [0, 3, 3],
    [1.31, 6.14, 6.16],
  ],
  ...commonParts,
  injector: [
    'Injecteur indirect multipoint',
    'Un injecteur par cylindre pulvérise l’essence dans le flux d’air du conduit d’admission. Le mélange entre quand les deux soupapes s’ouvrent.',
    [0, 3, -2],
    [0, 0.66, 0],
  ],
  head: [
    'Culasses à 16 soupapes',
    'Chaque culasse porte deux arbres à cames. Chaque came commande une soupape à travers un poussoir à godet.',
    [0, 2, 3],
    [2.48, 4.35, 5.81],
  ],
  seal: ['Joints de culasse', commonParts.seal[1], [0, 2, 3], [3.95, 3.98, 5.18]],
  barrel: [
    'Bloc V8 à 90°',
    'Le bloc en alliage d’aluminium reçoit huit pistons de grand diamètre. Avec 102,2 mm d’alésage et 94,6 mm de course, chaque cylindre balaie environ 776 cm³.',
    [0, -1, -3],
    [0, 1.94, -4.39],
  ],
  liner: [
    'Revêtement des cylindres',
    'Une projection de métal par arc électrique forme la surface de glissement des segments. La maquette épaissit cette couche pour permettre de l’isoler.',
    [0, 3, 0],
    [0, 4, 1.2],
  ],
  piston: [
    'Piston',
    'Entre les deux points morts, le piston parcourt 94,6 mm. À 6 800 tr/min, il se déplace à une vitesse moyenne de 21,4 m/s.',
    [0, 4, 0],
    [0, 0.27, 1.13],
  ],
  rings: [
    'Segments',
    'Ils limitent les fuites de gaz vers le carter et règlent le film d’huile sur la paroi du cylindre.',
    [0, 4.7, 0],
    [0, 0.56, 1.18],
  ],
  pin: [
    'Axe de piston',
    'L’axe creux relie le piston à sa bielle en laissant celle-ci pivoter pendant la rotation du vilebrequin.',
    [1.9, 1, 0],
    [1.1, 0, 0],
  ],
  rod: [
    'Bielle forgée',
    'La bielle transmet l’effort du piston au vilebrequin. Les deux bielles d’un même maneton se placent côte à côte.',
    [0, 1, 2.1],
    [0, 1.75, 0.18],
  ],
  crank: [
    'Vilebrequin en croix',
    'Ses quatre manetons occupent deux plans perpendiculaires. Une combustion commence tous les 90° de rotation.',
    [0, -3, 0],
    [1.39, 0.33, 0.18],
  ],
  fly: [
    'Plateau d’entraînement',
    'Le plateau relie le vilebrequin au convertisseur de couple de la boîte automatique à sept rapports de cette version de 2008.',
    [-5, 0, 0],
    [0, 2.1, 0.6],
  ],
  sump: [
    'Carter humide',
    'L’huile redescend dans cette réserve située sous le vilebrequin. La pompe y aspire l’huile avant de l’envoyer dans le circuit sous pression.',
    [0, -5, 0],
    [2, -3.22, -1.53],
  ],
  timingCover: [
    'Carter de distribution',
    'Il enferme la chaîne et les deux renvois qui entraînent les quatre arbres à cames. Les quatre bossages correspondent aux déphaseurs des arbres.',
    [5.26, 2.45, 0],
    [6.79, 4.26, 3.62],
  ],
  chain: [
    'Chaîne de distribution duplex',
    'Les deux rangées de maillons relient le pignon du vilebrequin aux roues intermédiaires des deux bancs. Passez en vue Distribution pour suivre leur mouvement.',
    [7.65, 3.18, 0],
    [5.87, 5.71, 0],
  ],
  intermediate: [
    'Pignons intermédiaires',
    'Le renvoi de chaque banc entraîne les deux arbres à cames par engrenages. Les arbres tournent en sens inverse du renvoi et font un tour pour deux tours de vilebrequin.',
    [3.34, 4.65, 0],
    [6.45, 4.46, -4.46],
  ],
  pulley: [
    'Poulie amortisseuse',
    'Fixée au nez du vilebrequin, elle entraîne la courroie des accessoires et limite les vibrations de torsion.',
    [5, 0, 0],
    [0.38, 0.6, 0.39],
  ],
  belt: [
    'Courroie des accessoires',
    'Les nervures transmettent la rotation de la poulie du vilebrequin par adhérence. La maquette retient la pompe à eau et l’alternateur.',
    [5, 2, 0],
    [7.43, 2, -2.2],
  ],
  alternator: [
    'Alternateur',
    'Entraîné par la courroie, il transforme une partie de la puissance mécanique en énergie électrique.',
    [4, 0, -3],
    [7.43, 1.25, -3.93],
  ],
  tension: [
    'Galet tendeur',
    'Le galet maintient la tension de la courroie malgré les variations de régime.',
    [4, 3, 1],
    [7.43, 1.5, 3.5],
  ],
  water: [
    'Pompe à eau',
    'La pompe fait circuler le liquide de refroidissement dans le bloc, les culasses et le circuit du radiateur.',
    [4, 2, 2],
    [7.43, 3.24, 0],
  ],
}
for (const s of [1, -1]) {
  const add = (id, title, description, offset, tip) => {
    parts[id + (s < 0 ? 'B' : '')] = [title + ' · banc ' + (s > 0 ? 'A' : 'B'), description, offset, tip]
  }
  add(
    'camL',
    'Arbre d’admission',
    'Les huit cames intérieures de ce banc ouvrent les soupapes d’admission par paires. Le déphaseur adapte leur calage sur le moteur réel.',
    [0, 4, -3 * s],
    [1, 0.2, 0],
  )
  add(
    'camR',
    'Arbre d’échappement',
    'L’arbre extérieur ouvre les soupapes qui évacuent les gaz vers le collecteur. Le calage du déphaseur reste fixe ici.',
    [0, 6, 2 * s],
    [1, 0.2, 0],
  )
  add(
    'exhaust',
    'Collecteur d’échappement',
    'Il rassemble les gaz évacués par les quatre cylindres du banc et les dirige vers le catalyseur.',
    [1, 2, 3 * s],
    [1.32, 2.45, 7.32 * s],
  )
  add(
    'cat',
    'Catalyseur trois voies',
    'Le substrat favorise l’oxydation du monoxyde de carbone et des hydrocarbures et la réduction des oxydes d’azote.',
    [-4, 2, 4 * s],
    [-8.23, 1.37, 7.58 * s],
  )
  add(
    'pipe',
    'Double sortie d’échappement',
    'Chaque ligne se termine par deux sorties. Les tubes sont raccourcis et les silencieux sont omis pour dégager la vue.',
    [-6, 0, 3 * s],
    [-11.3, 0.52, 6.18 * s],
  )
}
Object.assign(parts, transmission)
export const catalog = { ...spec, ...cycle, transmission, parts, order: Object.keys(parts) }
