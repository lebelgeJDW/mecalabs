import { transmissionParts } from '../core/transmissions.js'
import { commonParts, createCycle } from '../core/cycle.js'

export const mm = 1 / 34.5
export const bore = 82 * mm
export const stroke = 78 * mm
export const compression = 9.2
export const sign = (n) => (n <= 6 ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 2
export const stagger = 10.5 * mm
// Each three-cylinder group feeds its own header. Keep both outer pipes
// selectable independently from the inner ones on the same side.
export const outlets = ['', 'Inner', 'B', 'InnerB']
const spec = {
  id: 'ferrari-tr',
  name: 'Ferrari Testarossa',
  code: 'F113 A',
  volume: '4,9 L',
  series: '1984 · 390 ch · V12 à 180°',
  firingOrder: [1, 9, 5, 12, 3, 8, 6, 10, 2, 7, 4, 11],
  pitch: 96 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 136 * mm,
  banks: outlets.map((suffix) => ['exhaust' + suffix, 'pipe' + suffix]),
  drivePart: 'pulley',
  intakeTags: ['lid', 'intake', 'cover', 'metering'],
  driveTags: ['alternator', 'belt', 'timingCover', 'pulley'],
  flyTags: ['fly', 'distributors', 'pipe', 'intake'],
  outTags: ['exhaust', 'sump', 'pipe', 'pipeInner'],
  note: 'La Testarossa européenne présentée en 1984 développe 390 ch à 6 300 tr/min. Les deux rangées de six cylindres se font face. Les bielles des cylindres 1 et 7 tournent sur le même maneton. En coupe, le premier piston atteint son point mort haut lorsque le septième atteint son point mort bas. Les quatre arbres à cames commandent 48 soupapes.',
}
export const journalX = (n) => (2.5 - ((n - 1) % 6)) * spec.pitch
export const centerX = (n) => journalX(n) + sign(n) * stagger
export const cycle = { ...createCycle(spec), centerX }
const transmission = transmissionParts(spec.id)
transmission.clutch[0] = 'Embrayage bidisque à sec'
transmission.clutch[1] =
  'Deux disques transmettent le couple. Le premier est rigide, le second a un moyeu à ressorts. La coupe les regroupe en un disque pédagogique.'
transmission.gearbox[1] =
  'La boîte à cinq rapports se trouve sous le moteur de série. Pour suivre l’arbre primaire, la maquette la déploie derrière le volant. Les rapports comprennent le renvoi de 27 à 29 dents.'
const parts = {
  intake: [
    'Plénums d’admission',
    'Deux chambres nervurées alimentent chacune six conduits. Leur volume atténue les variations de pression provoquées par les aspirations successives.',
    [0, 6.4, 0],
    [1.68, 6.63, -3.36],
  ],
  cover: [
    'Boîtier du filtre à air',
    'L’air traverse un filtre commun avant de se répartir entre les deux dispositifs de dosage Bosch. Retirez le couvercle noir pour repérer les conduites.',
    [-4, 6, 0],
    [-7.87, 7.23, 0],
  ],
  airDuct: [
    'Manchons d’air',
    'Ces coudes souples relient les doseurs aux papillons et absorbent les vibrations du moteur.',
    [-3, 5, -3],
    [-5.46, 5.25, -3.58],
  ],
  throttle: [
    'Boîtiers papillon',
    'Un papillon par rangée de cylindres règle la quantité d’air admise. Une commande commune synchronise leur ouverture.',
    [-2, 4, 2],
    [-3.79, 5.56, -3.43],
  ],
  runners: [
    'Douze conduits d’admission',
    'Chaque conduit part du plénum et rejoint les deux soupapes d’admission d’un cylindre sur le dessus de la culasse.',
    [0, 4.2, -2.5],
    [1.83, 3.8, -5.7],
  ],
  metering: [
    'Doseurs Bosch K-Jetronic',
    'Chaque banc possède son propre doseur-distributeur. Le déplacement du plateau de mesure d’air règle le débit continu d’essence vers six injecteurs.',
    [-3.8, 3.5, 0],
    [-6.94, 4.2, -4.58],
  ],
  rail: [
    'Tuyaux d’injection',
    'Les deux doseurs répartissent l’essence entre douze tuyaux individuels. Suivez chaque ligne jusqu’à l’injecteur du cylindre correspondant.',
    [0, 4, 3.6],
    [2.43, 3.66, -6.47],
  ],
  distributors: [
    'Distributeurs d’allumage',
    'Un rotor au bout de chaque arbre à cames d’admission distribue la haute tension aux six bougies du banc.',
    [-4, 2, 1.3],
    [-9.25, 1.14, 7.9],
  ],
  harness: [
    'Faisceaux haute tension',
    'Les fils isolés longent les couvercles rouges et relient les distributeurs aux douze capuchons de bougie.',
    [-1, 3, -4],
    [2.6, 0.44, -9.6],
  ],
  coil: [
    'Capuchon de bougie',
    'L’embout assure le contact entre le conducteur du faisceau et la borne de la bougie, en l’isolant de la culasse.',
    [0, 4, 0],
    [0, 9.17, 0],
  ],
  lid: [
    'Couvre-arbres rouges',
    'La Testarossa doit son nom à ces couvercles rouges. Ils protègent les organes de distribution et retiennent l’huile dans chaque culasse.',
    [0, 3.2, 3.5],
    [-2, 1.31, -8.71],
  ],
  ...commonParts,
  injector: [
    'Injecteur mécanique',
    'L’essence arrive en continu dans le conduit d’admission. L’injecteur mécanique s’ouvre sous la pression du carburant.',
    [0, 3, -3],
    [0, 0.65, 0],
  ],
  head: [
    'Culasses à 24 soupapes',
    'Chaque culasse reçoit deux arbres à cames et quatre soupapes par cylindre. Les deux rangées de soupapes forment un angle de 41°.',
    [0, 2.1, -3],
    [1.15, 1.93, -6.26],
  ],
  seal: [
    'Joints de culasse',
    'Les plans de joint séparent les chambres des passages d’huile et de liquide de refroidissement.',
    [0, 1.4, 3],
    [2.1, 1.24, 6.1],
  ],
  barrel: [
    'Bloc à douze cylindres',
    'Les six alésages de chaque rangée s’ouvrent de part et d’autre du vilebrequin. Le liquide de refroidissement circule autour des chemises.',
    [0, -2.5, 2],
    [1.67, 1.66, 4.28],
  ],
  liner: [
    'Chemise de cylindre',
    'Le piston coulisse dans un alésage de 82 mm. La coupe retire la demi-paroi supérieure pour révéler les segments.',
    [0, 1.6, 0],
    [0, 4.17, 1.18],
  ],
  piston: [
    'Piston',
    'Entre les deux points morts, le piston parcourt 78 mm. À 6 300 tr/min sa vitesse moyenne atteint environ 16,4 m/s.',
    [0, 2.7, 0],
    [0, 0.41, 1.17],
  ],
  pin: [
    'Axe de piston',
    'Cet axe parallèle au vilebrequin laisse pivoter le pied de bielle dans le piston.',
    [1.32, 2, 0],
    [0.93, 0, 0],
  ],
  rings: [
    'Segments',
    'Ces anneaux assurent l’étanchéité de la chambre et régulent le film d’huile sur la chemise.',
    [0, 3.6, 0],
    [0, 0.43, 1.17],
  ],
  rod: [
    'Bielle',
    'Deux bielles se partagent chaque maneton. Leur montage côte à côte explique le décalage entre les deux rangées de cylindres.',
    [0, 1, 0],
    [0, 1.47, 0.21],
  ],
  crank: [
    'Vilebrequin à six manetons',
    'Chaque maneton reçoit les bielles de deux cylindres opposés. Les douze combustions se succèdent tous les 60° sur un cycle de deux tours.',
    [0, -3.24, 0],
    [1.39, 0.37, 0.76],
  ],
  casing: [
    'Carter moteur',
    'Le carter central relie les rangées horizontales. Ses paliers guident la rotation du vilebrequin.',
    [0, -4, -1],
    [2.77, -1.69, 1.88],
  ],
  sump: [
    'Fond du carter sec',
    'Les pompes récupèrent le lubrifiant et le renvoient vers un réservoir séparé. La maquette montre seulement le fond du carter.',
    [0, -5, 0],
    [0, -2.39, 1.6],
  ],
  fly: [
    'Volant moteur',
    'Le volant régularise la rotation entre deux combustions et porte le mécanisme de l’embrayage bidisque.',
    [-5, 0, 0],
    [0, 1.4, 2.4],
  ],
  pulley: [
    'Poulie du vilebrequin',
    'La poulie en façade entraîne les accessoires. La vue Distribution dégage les poulies crantées des deux courroies.',
    [5, 0, 0],
    [0.36, 0, 0.41],
  ],
  timingCover: [
    'Carter de distribution',
    'Les deux capots protègent les courroies crantées. En coupe, la vue Distribution révèle les galets et les poulies.',
    [4.4, 0, 1.8],
    [9.96, 1.57, -7.93],
  ],
  alternator: [
    'Alternateur',
    'Entraîné par la courroie extérieure, l’alternateur convertit la rotation du moteur en énergie électrique.',
    [3.5, 4, 2],
    [10.49, 3.5, 2.45],
  ],
  belt: [
    'Courroie d’accessoires',
    'La courroie extérieure transmet le mouvement à l’alternateur. Les deux courroies crantées restent distinctes.',
    [5.6, 1.3, 0],
    [10.47, 2.2, 0.48],
  ],
  water: [
    'Pompe à eau',
    'La pompe fait circuler le liquide entre le bloc, les deux culasses et les radiateurs latéraux de la voiture.',
    [3.6, 2, -2],
    [9.92, 2.95, -1.3],
  ],
  coolant: [
    'Durites de refroidissement',
    'Le liquide traverse les culasses puis emporte la chaleur vers les radiateurs. La représentation s’arrête aux raccords.',
    [1.2, 2.2, 4.1],
    [6.68, 2.76, -4.59],
  ],
}
for (const [suffix, bank, s] of [
  ['', 'A', 1],
  ['B', 'B', -1],
]) {
  parts['camL' + suffix] = [
    'Arbre d’admission · banc ' + bank,
    'Les douze cames de cet arbre ouvrent les soupapes d’admission du banc ' +
      bank +
      '. Il tourne à la moitié du régime moteur.',
    [0, 3, 2.4 * s],
    [1, 0, 0],
  ]
  parts['camR' + suffix] = [
    'Arbre d’échappement · banc ' + bank,
    'Les douze cames de cet arbre ouvrent les soupapes d’échappement du banc ' +
      bank +
      ' pour évacuer les gaz brûlés.',
    [0, -3, 2.4 * s],
    [1, 0, 0],
  ]
  parts[s > 0 ? 'chain' : 'upper'] = [
    'Courroie crantée · banc ' + bank,
    'Cette courroie synchronise les deux arbres à cames du banc ' +
      bank +
      ' avec le vilebrequin. Son galet maintient la tension du brin de retour.',
    [3.5, 0, s * 2],
    [s > 0 ? 9.61 : 9.02, 1.76, s * 7.69],
  ]
}
for (const [i, suffix] of outlets.entries()) {
  const s = i < 2 ? 1 : -1,
    first = 3 * i + 1
  const label = ' · cyl. ' + first + ' à ' + (first + 2)
  parts['exhaust' + suffix] = [
    'Collecteur' + label,
    'Trois tubes recueillent les gaz sous la culasse. La jonction les dirige vers le silencieux de ce groupe de cylindres.',
    [0, -3.36, s * (i % 2 ? 2 : 4.7)],
    [centerX(first + 1), -2.85, s * 6.66],
  ]
  parts['pipe' + suffix] = [
    'Ligne de sortie' + label,
    'Les ondes traversent la partie du silencieux desservant cette sortie. La maquette sépare les quatre circuits pour suivre les impulsions.',
    [-4, -2, s * (i % 2 ? 2 : 4.7)],
    [-12.5, -2.26, s * (i % 2 ? 5.36 : 7)],
  ]
}
Object.assign(parts, transmission)
export const catalog = { transmission, ...spec, ...cycle, parts, order: Object.keys(parts) }
