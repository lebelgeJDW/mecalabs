import { transmissionParts } from '../core/transmissions.js'
import { commonParts, createCycle } from '../core/cycle.js'

export const mm = 1 / 36
export const bore = 85 * mm
export const stroke = 66 * mm
export const compression = 10.5
export const sign = (n) => (n <= 6 ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 2
export const stagger = 11 * mm
export const gearGap = 20 * mm
const spec = {
  id: 'porsche-917',
  name: 'Porsche 917 K',
  code: 'Type 912/00',
  volume: '4,5 L',
  series: 'Le Mans 1970 · V12 à 180°',
  // Illustrative order. Each opposing pair fires 180° apart modulo one revolution.
  firingOrder: [1, 9, 5, 7, 3, 11, 6, 10, 2, 12, 4, 8],
  pitch: 105 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 132 * mm,
  banks: [
    ['exhaust', 'pipe'],
    ['exhaustB', 'pipeB'],
  ],
  drivePart: 'pulley',
  intakeTags: ['fan','intake','pumps','cover'],
  driveTags: ['casing', 'fan', 'oilPump', 'pulley'],
  flyTags: ['fly', 'pipeB', 'pipe', 'pumps'],
  outTags: ['exhaust', 'sump', 'pipe', 'exhaustB'],
  note: 'La 917 K n° 23 a offert à Porsche sa première victoire au classement général des 24 Heures du Mans en 1970. Ses douze cylindres à plat partagent six manetons. En coupe, comparez les cylindres 1 et 7. Quand le premier est au point mort haut, le second est au point mort bas. La séquence d’allumage est illustrative.',
}

// Leave clearance between the two groups of three throws for the central gear train.
export function journalX(n) {
  const position = 2.5 - ((n - 1) % 6)
  return position * spec.pitch + Math.sign(position) * gearGap
}
export const centerX = (n) => journalX(n) + sign(n) * stagger
export const cycle = { ...createCycle(spec), centerX }
const transmission = transmissionParts(spec.id)
const parts = {
  intake: [
    'Cornets d’admission',
    'Les douze pavillons évasés guident l’air vers les conduits individuels. La longueur de ces conduits influence le remplissage à haut régime.',
    [0, 6.5, 0],
    [4.67, 6.33, 6.36],
  ],
  fan: [
    'Turbine de refroidissement',
    'La turbine horizontale aspire l’air au-dessus du moteur et le souffle sur les ailettes. Un arbre vertical reçoit son mouvement de la distribution centrale.',
    [0, 5, 1],
    [0, 5.41, 0],
  ],
  cover: [
    'Capot de refroidissement',
    'Le capot canalise le souffle de la turbine vers les deux rangées de cylindres et leurs culasses. Retirez-le pour retrouver les ailettes.',
    [0, 3.2, -2.2],
    [2.4, 3.44, 3.32],
  ],
  throttle: [
    'Commande des gaz',
    'La tringlerie relie les six conduits de chaque rangée pour synchroniser le débit d’air quand le pilote accélère.',
    [0, 2.5, 3],
    [4.67, 2.83, 7.08],
  ],
  pumps: [
    'Pompe d’injection Bosch',
    'La pompe mécanique dose l’essence grâce à douze éléments de pompage répartis sur deux rangées. Une conduite relie chaque élément à son injecteur.',
    [-4, 4, 0],
    [-6.4, 4.12, 0],
  ],
  rail: [
    'Tuyaux d’injection',
    'Les douze tuyaux acheminent séparément les doses de carburant depuis la pompe Bosch. Suivez leur courbe jusqu’aux pieds des cornets.',
    [0, 4, 2],
    [-3.6, 4.4, 3.4],
  ],
  injector: [
    'Injecteur mécanique',
    'L’injecteur pulvérise l’essence dans le conduit d’admission en amont de la soupape. La pompe commande la quantité injectée.',
    [0, 3, 0],
    [0, 0.63, 0],
  ],
  distributors: [
    'Deux distributeurs d’allumage',
    'Chaque distributeur alimente une bougie par cylindre. Les deux circuits desservent ainsi les vingt-quatre bougies du moteur.',
    [4, 4, 0],
    [6.9, 4.46, 1.65],
  ],
  harness: [
    'Faisceaux haute tension',
    'Les câbles isolés portent la haute tension des distributeurs aux deux bougies de chaque chambre.',
    [2, 2.5, -4],
    [4.5, 3.23, -8.11],
  ],
  coil: [
    'Capuchons des bougies',
    'Les deux embouts isolent les connexions haute tension du métal de la culasse. Ils se retirent ensemble sur chaque cylindre.',
    [0, 2.6, 2.7],
    [0.59, 8.44, 0],
  ],
  lid: [
    'Couvre-arbres à cames',
    'Deux couvercles par banc ferment les logements des arbres à cames. Les connexions des bougies passent entre ces couvercles.',
    [0, 2.7, 4],
    [5.1, 1.14, 8.1],
  ],
  head: [
    'Culasses individuelles',
    'Chacune des douze culasses porte une soupape d’admission, une soupape d’échappement et deux bougies. Les ailettes évacuent la chaleur vers l’air.',
    [0, 1.5, -3.2],
    [-5.1, 1.84, -6.65],
  ],
  seal: [
    'Plans de joint des culasses',
    'Les anneaux matérialisent la portée étanche entre chaque cylindre et sa culasse. Leur épaisseur est accentuée dans la maquette.',
    [0, 1, 2.5],
    [2.31, 1.22, 5.49],
  ],
  barrel: [
    'Cylindres à ailettes',
    'Les ailettes augmentent la surface en contact avec l’air de refroidissement. Les douze cylindres sont regroupés pour le démontage.',
    [0, -2.4, 2],
    [2.32, 1.33, 4.65],
  ],
  liner: [
    'Paroi du cylindre',
    'Le piston coulisse dans un alésage de 85 mm. La surface de guidage est amovible ici pour faciliter la lecture de la coupe.',
    [0, -1.6, 0],
    [0, 4.37, 1.18],
  ],
  plug: [
    'Double allumage',
    'Deux bougies allument le mélange en deux points de la chambre. Les deux fronts de flamme parcourent ainsi une distance plus courte.',
    [0, 3.6, 2.45],
    [0.59, 7.82, 0],
  ],
  inlet: ['Soupape d’admission', ...commonParts.inlet.slice(1)],
  outlet: ['Soupape d’échappement', ...commonParts.outlet.slice(1)],
  springL: ['Ressort d’admission', ...commonParts.springL.slice(1)],
  springR: ['Ressort d’échappement', ...commonParts.springR.slice(1)],
  piston: [
    'Piston',
    'Sa course de 66 mm est inférieure à l’alésage. À chaque tour de vilebrequin, le piston parcourt 132 mm entre les deux points morts et le retour.',
    [0, 2.4, 0],
    [0, 0.46, 1.12],
  ],
  pin: [
    'Axe de piston',
    'Cet axe parallèle au vilebrequin articule le pied de la bielle à l’intérieur du piston.',
    [1.32, 1.3, 0],
    [0.94, 0, 0],
  ],
  rings: [
    'Segments',
    'Les segments limitent les fuites de gaz le long du piston et répartissent l’huile sur la paroi du cylindre.',
    [0, 3.7, 0],
    [0, 0.43, 1.17],
  ],
  rod: [
    'Bielle en titane',
    'Chaque bielle relie un piston à un maneton partagé avec la bielle du cylindre opposé. Le titane réduit la masse en mouvement.',
    [0, 1, 0],
    [0, 1.45, 0.18],
  ],
  crank: [
    'Vilebrequin à six manetons',
    'Les douze bielles s’articulent par paires sur six manetons. Huit paliers guident la rotation, dont deux de part et d’autre de la prise de mouvement centrale.',
    [0, -3.35, 0],
    [2.04, 0, 0.82],
  ],
  fly: [
    'Volant moteur',
    'La 917 prélève le couple au centre du vilebrequin par un arbre intermédiaire. Le volant et la boîte sont représentés dans l’axe du vilebrequin pour simplifier la transmission.',
    [-5, 0, 0],
    [0, 1.35, 2.3],
  ],
  pulley: [
    'Nez du vilebrequin',
    'Ce bout d’arbre tourne au régime moteur. La prise de mouvement de la distribution se trouve au milieu du carter, entre les deux groupes de trois manetons.',
    [4, 0, 0],
    [0.36, 0.18, 0],
  ],
  chain: [
    'Cascade de pignons',
    'Un pignon au centre du vilebrequin entraîne les quatre arbres à cames par engrenages. Les roues intermédiaires transmettent le mouvement aux deux bancs.',
    [3.7, -1, 0],
    [0.12, 0, 3.71],
  ],
  timingCover: [
    'Carter de distribution',
    'Les pignons tournent dans le carter central. La commande Distribution dégage le premier groupe de six cylindres pour les rendre visibles.',
    [3.3, 2, 0],
    [0, 1.45, 6.33],
  ],
  casing: [
    'Carter en magnésium',
    'Le carter en alliage de magnésium porte les paliers du vilebrequin et reçoit les deux rangées de six cylindres opposés.',
    [1, -3.8, -3.6],
    [8.98, 1.12, 1.48],
  ],
  sump: [
    'Fond de carter sec',
    'Des pompes récupèrent l’huile et la renvoient vers un réservoir séparé. Cette disposition évite de stocker une grande quantité d’huile sous le vilebrequin.',
    [0, -6, 0],
    [0, -2.52, 1.41],
  ],
  oilPump: [
    'Pompes à huile',
    'Une pompe met l’huile sous pression pour lubrifier les paliers. Les étages de récupération sont ici regroupés sur une seule pièce démontable.',
    [4, -4, 2],
    [9.47, -1.23, 1.58],
  ],
}
for (const [suffix, bank, s, cylinders] of [
  ['', 'A', 1, '1 à 6'],
  ['B', 'B', -1, '7 à 12'],
]) {
  parts['camL' + suffix] = [
    'Arbre d’admission · banc ' + bank,
    'Ses six cames ouvrent les soupapes d’admission des cylindres ' +
      cylinders +
      '. Il tourne à la moitié du régime du vilebrequin.',
    [0, 3.25, 2.3 * s],
    [1, 0, 0],
  ]
  parts['camR' + suffix] = [
    'Arbre d’échappement · banc ' + bank,
    'Il commande les soupapes d’échappement des cylindres ' +
      cylinders +
      '. Le pignon central reçoit le mouvement de la distribution.',
    [0, -2.85, 2.3 * s],
    [-1, 0, 0],
  ]
  parts['exhaust' + suffix] = [
    'Collecteur · banc ' + bank,
    'Les six conduits du banc ' +
      bank +
      ' descendent sous les culasses puis convergent en direction de la boîte de vitesses.',
    [0, -3, 3.55 * s],
    [-1.4, -3.21, 6.48 * s],
  ]
  parts['pipe' + suffix] = [
    'Sortie libre · banc ' + bank,
    'Les gaz des six cylindres débouchent dans un tube commun. Le panache indique le sens de leur déplacement vers l’arrière.',
    [-4, -2, 2.7 * s],
    [-11.6, -2.68, 5.65 * s],
  ]
}
Object.assign(parts, transmission)
export const catalog = { transmission, ...spec, ...cycle, parts, order: Object.keys(parts) }
