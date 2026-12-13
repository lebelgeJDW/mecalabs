import { commonParts, createCycle } from '../core/cycle.js'
import { transmissionParts } from '../core/transmissions.js'

export const mm = 1 / 31
export const bore = 73 * mm
export const stroke = 58.8 * mm
export const compression = 9.8
export const stagger = 9.3 * mm
export const sign = (n) => (n <= 6 ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 6
const spec = {
  id: 'ferrari-250',
  name: 'Ferrari 250 GTO',
  code: '168 Comp/62',
  volume: '3,0 L',
  series: '1962 · 300 ch · V12 à 60°',
  note: 'Le V12 Colombo de 2 953 cm³ développe 300 ch à 7 400 tr/min. Ses six carburateurs Weber alimentent chacun deux cylindres. Retirez les douze cornets pour voir les corps des carburateurs, puis passez en coupe pour suivre les deux bielles d’un même maneton.',
  firingOrder: [1, 7, 5, 11, 3, 9, 6, 12, 2, 8, 4, 10],
  pitch: 85 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 115 * mm,
  banks: [
    ['exhaust', 'pipe'],
    ['exhaustB', 'pipeB'],
  ],
  drivePart: 'pulley',
  driveTags: ['water', 'timingCover', 'pulley', 'generator'],
  intakeTags: ['intake', 'carburetors', 'lid', 'rail'],
  flyTags: ['fly', 'distributor', 'pipe', 'intake'],
  outTags: ['exhaust', 'harness', 'pipe', 'oilPump'],
}
export const journalX = (n) => (2.5 - ((n - 1) % 6)) * spec.pitch
export const centerX = (n) => journalX(n) + sign(n) * stagger
export const cycle = { ...createCycle(spec), centerX }
export const top = cycle.length + cycle.radius + 23 * mm + stroke / (compression - 1)
export function world(n, x, y, z) {
  const a = bankAngle(n)
  return [x, y * Math.cos(a) - z * Math.sin(a), z * Math.cos(a) + y * Math.sin(a)]
}

const transmission = transmissionParts(spec.id)
const parts = {
  intake: [
    'Douze cornets d’admission',
    'Les lèvres arrondies guident l’air dans les douze conduits verticaux. Chaque cornet correspond à un cylindre.',
    [0, 6.4, 0],
    [4.12, 10.94, -1.23],
  ],
  carburetors: [
    'Six Weber 38 DCN',
    'Chaque carburateur double corps occupe une rangée transversale au milieu du V. La dépression au col du venturi aspire l’essence dosée par les gicleurs.',
    [0, 4.1, 0],
    [1.37, 9.28, -1.71],
  ],
  throttle: [
    'Papillons et tringlerie',
    'Une tringlerie commune ouvre les papillons des six carburateurs pour régler ensemble le débit des douze conduits.',
    [4, 3.8, 2],
    [5.41, 8.51, 0],
  ],
  rail: [
    'Conduite d’essence',
    'Les raccords en laiton amènent l’essence aux cuves. Un flotteur et un pointeau règlent le niveau dans chacune d’elles.',
    [-3.4, 3.1, -3],
    [2.2, 9.07, -2.085],
  ],
  runners: [
    'Pipes d’admission',
    'Les douze passages incurvés rejoignent les faces intérieures des deux culasses. Chaque cylindre reçoit son mélange d’un seul corps de Weber.',
    [0, 2.4, 2],
    [4.32, 7.65, -1.36],
  ],
  lid: [
    'Couvre-arbres à cames',
    'Les deux longs couvercles noirs protègent les arbres à cames en tête et leurs culbuteurs. Les nervures suivent les six cylindres de chaque rangée.',
    [0, 4, 2],
    [2.1, 7.59, -4.47],
  ],
  oilCap: [
    'Bouchon de remplissage',
    'Le bouchon ferme l’orifice ménagé dans le couvercle. Les conduites de récupération du carter sec rejoignent un réservoir extérieur.',
    [1, 6, -3],
    [6.47, 7.95, -4.9],
  ],
  distributor: [
    'Deux allumeurs',
    'À l’arrière des culasses, deux allumeurs distribuent la haute tension aux six bougies de chaque rangée. Ils tournent à la vitesse des arbres à cames.',
    [-4, 3, 1],
    [-9.2, 6.73, -4.19],
  ],
  coils: [
    'Bobines d’allumage',
    'Chacune des deux bobines élève la tension pour l’allumeur d’un banc. Les supports de la maquette regroupent les bobines à proximité des allumeurs.',
    [-5, 4, -3],
    [-9.08, 6.24, -1.92],
  ],
  harness: [
    'Faisceaux haute tension',
    'Suivez les câbles rouges des deux allumeurs vers les capuchons placés à l’extérieur du V. Leur longueur varie avec la position du cylindre.',
    [0, 4, -4],
    [2.8, 5.75, -6.41],
  ],
  coil: [
    'Capuchon de bougie',
    'Le raccord isolé coiffe l’extrémité de la bougie. Il relie le fil venant de l’allumeur à la borne de la bougie.',
    [0, 2.8, 2],
    [0.715, top + 2.06, 2.16],
  ],
  plug: [
    'Bougie latérale',
    'Chaque chambre possède une bougie inclinée accessible par l’extérieur du V. L’étincelle déclenche la combustion du mélange.',
    [0.4, 2.6, 1.8],
    [0.715, 6.64, 1.32],
  ],
  head: [
    'Culasses en aluminium',
    'Chaque culasse reçoit six chambres, six soupapes d’admission et six d’échappement. Un arbre central commande les deux files de soupapes.',
    [0, 2.4, -2],
    [2.8, 5.22, -4.58],
  ],
  seal: [
    'Joints de culasse',
    'Les portées annulaires entourent chaque alésage pour isoler les chambres des passages d’eau et d’huile.',
    [0, 1.3, 2],
    [2.9, 4.45, 3.78],
  ],
  barrel: [
    'Bloc en V à 60°',
    'Le bloc en alliage léger porte deux rangées de six cylindres. Des passages autour des chemises laissent circuler le liquide de refroidissement.',
    [0, -1.8, 2],
    [1.67, 2.65, -3.69],
  ],
  liner: [
    'Chemise de cylindre',
    'Le piston coulisse dans un alésage de 73 mm. La maquette rend chaque paroi amovible pour dégager le piston et les segments.',
    [0, 2.2, 0],
    [0, 4, 1.15],
  ],
  piston: [
    'Piston',
    'Entre ses deux points morts, chaque piston parcourt 58,8 mm et balaie un volume de 246,1 cm³.',
    [0, 3.1, 0],
    [0, 0.34, 1.08],
  ],
  pin: [
    'Axe de piston',
    'L’axe permet au pied de la bielle de pivoter sous le piston. Il reste parallèle au vilebrequin.',
    [1.4, 2, 0],
    [0.94, 0, 0],
  ],
  rings: [
    'Segments',
    'Les segments limitent le passage des gaz vers le carter et règlent le film d’huile sur la chemise.',
    [0, 4, 0],
    [0, 0.49, 1.16],
  ],
  rod: [
    'Bielle',
    'Les deux bielles d’une paire prennent appui côte à côte sur le même maneton. Sélectionnez les cylindres 1 puis 7 pour voir ce décalage.',
    [0, 1.1, 0],
    [0, 1.72, 0.25],
  ],
  crank: [
    'Vilebrequin à sept paliers',
    'Six manetons portent douze bielles. Avec un allumage tous les 60°, les douze combustions se répartissent sur deux tours.',
    [0, -3.2, 0],
    [1.37, 0.6, 0.28],
  ],
  casing: [
    'Carter moteur',
    'Les sept paliers du carter maintiennent le vilebrequin dans son axe tandis que les bielles sollicitent les six manetons.',
    [0, -3.6, -2],
    [4.6, -0.83, 2.54],
  ],
  sump: [
    'Fond de carter sec',
    'Un fond peu profond recueille l’huile qui ruisselle des paliers. Une pompe la renvoie au réservoir séparé, hors du modèle.',
    [0, -5, 0],
    [0, -2.21, 1.92],
  ],
  oilPump: [
    'Pompes à huile',
    'Le graissage par carter sec associe une pompe de récupération et une alimentation sous pression. Leurs corps sont regroupés ici.',
    [3, -3, 3],
    [5.47, -0.61, 3.55],
  ],
  fly: [
    'Volant moteur',
    'Sa masse régularise la rotation entre les combustions. L’embrayage monodisque transmet ensuite le couple à la boîte à cinq rapports.',
    [-5, 0, 0],
    [0, 1.61, 2.2],
  ],
  pulley: [
    'Poulie de vilebrequin',
    'La poulie tourne au régime du vilebrequin et entraîne les accessoires. Son pignon intérieur attaque la chaîne de distribution.',
    [5, 0, 0],
    [0.39, 0.6, 0.3],
  ],
  rockers: [
    'Culbuteurs à galet',
    'Ces leviers oscillent sous l’effet des cames. Leur extrémité appuie sur la queue de soupape et comprime le ressort.',
    [0, 4.3, 1],
    [1.69, 6.41, 4.24],
  ],
  chain: [
    'Chaîne de distribution',
    'La chaîne synchronise les deux arbres à cames avec le vilebrequin. Les roues du haut portent deux fois plus de dents que le pignon du bas.',
    [4.4, 0, 0],
    [9.24, 6.43, 4.65],
  ],
  timingCover: [
    'Carter de distribution',
    'Le couvercle ferme la face avant du V et protège la chaîne. En coupe, choisissez Distribution pour dégager les deux pignons supérieurs.',
    [5.8, 0, 0],
    [9.74, 5.95, 3.98],
  ],
  water: [
    'Pompe à eau',
    'La pompe entretient la circulation du liquide entre les chemises, les culasses et le radiateur situé hors du cadre.',
    [4.2, 2, 1.1],
    [10.61, 3.05, 0],
  ],
  generator: [
    'Dynamo',
    'La dynamo entraînée par courroie fournit le courant de charge de la batterie. La maquette montre sa poulie et les ouvertures de ventilation.',
    [3.6, 2.4, -4],
    [9.41, 2.8, -5.17],
  ],
  belt: [
    'Courroie d’accessoires',
    'La courroie trapézoïdale transmet le mouvement de la poulie basse à la pompe à eau et à la dynamo.',
    [5.6, 1, 1],
    [10.41, 2.45, -2.31],
  ],
  coolant: [
    'Tuyaux de refroidissement',
    'Les deux sorties de culasse se rejoignent près du nez du moteur. La liaison avec le radiateur est raccourcie.',
    [2.2, 3.9, -4],
    [8.95, 6.88, 0],
  ],
}
for (const id of ['inlet', 'outlet', 'springL', 'springR']) {
  const [title, description, offset, tip] = commonParts[id]
  parts[id] = [title.replace(/ A$/, ''), description, [0, ...offset.slice(1)], tip]
}
for (const [suffix, side, bank] of [
  ['', 1, 'A'],
  ['B', -1, 'B'],
]) {
  parts['camL' + suffix] = [
    'Arbre à cames · banc ' + bank,
    'Les douze cames commandent les soupapes d’admission et d’échappement de ce banc par des culbuteurs. Un tour d’arbre correspond à deux tours du vilebrequin.',
    [0, 3, 2.4 * side],
    [2.72, 0, 0.17],
  ]
  parts['exhaust' + suffix] = [
    'Collecteurs · banc ' + bank,
    'Les six tubes quittent la culasse vers l’extérieur du V. Deux groupes de trois conduits canalisent les gaz chauds vers l’arrière.',
    [0, 0, 4 * side],
    [3.32, 3.66, 6.51 * side],
  ]
  parts['pipe' + suffix] = [
    'Sortie d’échappement · banc ' + bank,
    'Le tube de sortie matérialise la poursuite du trajet des gaz. Le modèle regroupe les deux branches de ce banc et s’arrête en amont des silencieux.',
    [-4.5, 0, 3.6 * side],
    [-9.39, 1.86, 7.23 * side],
  ]
}
Object.assign(parts, transmission)
export const catalog = { ...spec, ...cycle, transmission, parts, order: Object.keys(parts) }
