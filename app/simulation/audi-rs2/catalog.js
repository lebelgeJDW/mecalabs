import { commonParts, createCycle } from '../core/cycle.js'
import { transmissionParts } from '../core/transmissions.js'
import { catalog as wr } from '../audi-quattro/catalog.js'

export const mm = 1 / 33.6,
  bore = 81 * mm,
  stroke = 86.4 * mm,
  compression = 9.3
const spec = {
  id: 'audi-rs2',
  name: 'Audi RS 2 Avant',
  code: 'ADU',
  volume: '2,2 L Turbo',
  series: 'B4 · 315 ch · 5 cylindres en ligne',
  firingOrder: [1, 2, 4, 5, 3],
  pitch: 88 * mm,
  rotation: -1,
  radius: stroke / 2,
  length: 144 * mm,
  maxLift: [8.3 * mm, 9.5 * mm],
  banks: [['exhaust', 'turbo', 'pipe', 'cat']],
  drivePart: 'belt',
  intakeTags: ['cover', 'intake', 'throttle', 'cooler'],
  outTags: ['airDuct', 'turbo', 'wastegate', 'pipe'],
  driveTags: ['timingCover', 'belt', 'alternator', 'pulley'],
  flyTags: ['fly', 'upper', 'cat', 'intake'],
  note: 'Audi et Porsche ont développé la RS 2 à partir du cinq-cylindres de la S2. Le moteur ADU atteint 315 ch à 6 500 tr/min et 410 Nm à 3 000 tr/min. Repérez la courroie à l’avant du moteur puis tournez la coupe pour suivre la courte chaîne qui relie les deux arbres à cames.',
}
export const cycle = createCycle(spec)
export const { centerX } = cycle
const transmission = transmissionParts(spec.id)
const { rings, pin, rod, crank, liner, sump, oilFilter, fly, pulley, belt, alternator, water, wastegate } =
  wr.parts
const parts = {
  intake: [
    'Plénum en aluminium',
    'L’air comprimé et refroidi remplit ce volume commun avant de se répartir entre les cinq conduits. Le marquage rappelle le travail de Porsche sur le moteur de la RS 2.',
    [1, 6, -5],
    [1.3, 10.05, -4.14],
  ],
  cover: [
    'Plaque 20V turbo',
    'En retirant cette plaque supérieure, vous découvrez les cinq bobines. Les vingt soupapes se répartissent à raison de quatre par cylindre.',
    [0, 9, 0],
    [-0.44, 10.3, 0],
  ],
  runners: [
    'Cinq conduits d’admission',
    'Les cinq conduits courbes relient le plénum aux orifices de la culasse. Au bout de chaque conduit, les deux soupapes d’admission ouvrent le passage vers la chambre.',
    [0, 1, -6],
    [2.65, 7.49, -4.43],
  ],
  throttle: [
    'Boîtier papillon',
    'Le câble de l’accélérateur fait pivoter le volet pour doser le débit d’air à l’entrée du collecteur.',
    [4, 3, -4],
    [6, 9.12, -4.06],
  ],
  airDuct: [
    'Filtre à air et débitmètre',
    'Le filtre retient les poussières. Le débitmètre renseigne le calculateur sur la masse d’air aspirée par le compresseur.',
    [1, 4, 6],
    [4.62, 6.52, 6.54],
  ],
  cooler: [
    'Échangeur frontal élargi',
    'Le faisceau de la RS 2 présente une surface accrue par rapport à celui de la S2. L’air extérieur refroidit la charge comprimée avant son passage dans le papillon.',
    [7, -3, 0],
    [10.61, 1.56, -2.61],
  ],
  charge: [
    'Durites de suralimentation',
    'La première durite conduit l’air chaud du turbo à l’échangeur. La seconde remonte vers le papillon une fois l’air refroidi.',
    [4, 5, -4],
    [9.46, 7.81, -4.68],
  ],
  rail: [
    'Rampe d’essence',
    'La rampe alimente les cinq injecteurs en parallèle. Le régulateur maintient la différence de pression entre le carburant et l’air d’admission.',
    [0, 5, -3],
    [2.6, 8.52, -2.59],
  ],
  ...commonParts,
  injector: [
    'Injecteur multipoint',
    'La commande électrique ouvre cet injecteur dans le conduit d’admission. L’essence se mélange à l’air en amont des deux soupapes.',
    [0, 3, -4],
    [0, 0.51, 0],
  ],
  coil: [
    'Bobine individuelle',
    'Chaque cylindre possède sa propre bobine. L’impulsion haute tension rejoint directement la bougie dans son puits.',
    [0, 4, 0.2],
    [0, 9.61, 0.14],
  ],
  harness: [
    'Faisceau des bobines',
    'Le calculateur commande les cinq bobines dans l’ordre 1, 2, 4, 5, 3. La haute tension se forme à proximité des bougies.',
    [-2, 5, 2],
    [-1.3, 9.8, 0.74],
  ],
  lid: [
    'Couvre-culasse',
    'Ce couvercle ferme le logement des deux arbres à cames. Les ailettes et les nervures de fonderie rigidifient sa paroi.',
    [0, 6, 0],
    [-2.65, 9.85, 1.28],
  ],
  oilCap: [
    'Bouchon de remplissage',
    'L’huile versée sous le bouchon redescend de la culasse vers le carter inférieur.',
    [2, 7, 0],
    [5.65, 10.38, 0.22],
  ],
  camL: [
    'Arbre à cames d’admission',
    'La courte chaîne entraîne cet arbre à la même vitesse que l’arbre d’échappement. Chaque paire de cames ouvre les deux soupapes d’admission de son cylindre.',
    [0, 3, -4],
    [2.61, 0, -0.17],
  ],
  camR: [
    'Arbre à cames d’échappement',
    'La grande poulie crantée reçoit le mouvement du vilebrequin. L’arbre tourne à demi-vitesse et commande dix soupapes d’échappement.',
    [0, 3, 4],
    [2.61, 0, 0.17],
  ],
  barrel: [
    'Bloc en fonte',
    'Les cinq alésages de 81 mm sont usinés dans la fonte. Les nervures latérales renforcent les parois autour des passages de liquide.',
    [0, 0.4, -4],
    [-1.2, 4.6, -1.97],
  ],
  liner,
  piston: [
    'Piston',
    'Sa course de 86,4 mm déplace environ 445 cm³. Le vilebrequin réunit les efforts des cinq pistons à chaque combustion.',
    [0, 0.8, 4],
    [0, 0.36, 1.16],
  ],
  rings,
  pin,
  rod,
  crank,
  sump,
  oilFilter,
  fly,
  timingCover: [
    'Carter de distribution',
    'Retirez le carter pour observer le trajet de la courroie entre la poulie basse, la pompe à eau et l’arbre à cames d’échappement.',
    [6, 1, 1],
    [7.88, 8.93, 1.2],
  ],
  chain: [
    'Courroie crantée',
    'La courroie relie le vilebrequin, la pompe à eau et l’arbre à cames d’échappement. Deux tours de vilebrequin donnent un tour d’arbre à cames.',
    [4, 1, 1],
    [7.51, 8.59, 2.77],
  ],
  upper: [
    'Chaîne entre les arbres à cames',
    'À l’autre extrémité de la culasse, deux pignons identiques synchronisent les deux arbres à cames. Sélectionnez cette chaîne dans la liste pour orienter la coupe côté volant.',
    [-6, 4, 1],
    [-6.97, 9.48, -1.01],
  ],
  water,
  pulley,
  belt,
  alternator,
  exhaust: [
    'Collecteur d’échappement',
    'Les deux soupapes d’échappement de chaque cylindre alimentent un conduit commun. Les cinq branches convergent vers la volute chaude du turbo.',
    [0, 1, 5],
    [2.63, 6.38, 3.54],
  ],
  turbo: [
    'Turbine KKK K24-7200',
    'Sur la RS 2, la turbine du K24 modifié reçoit les gaz du collecteur et entraîne le compresseur par un arbre commun.',
    [0, -1, 6],
    [-1.38, 4.42, 6.45],
  ],
  rotor: [
    'Arbre et roues du K24',
    'Les deux roues tournent ensemble. La maquette ralentit le rotor et lie sa rotation à celle du vilebrequin pour rendre les aubes visibles.',
    [1, 0, 6],
    [0, 0, 0.22],
  ],
  compressor: [
    'Compresseur du K24',
    'La roue centrifuge aspire l’air au centre. Les aubes le dirigent vers la volute en périphérie puis vers l’échangeur frontal.',
    [3, 0, 6],
    [1.45, 4.13, 6.75],
  ],
  wastegate,
  pipe: [
    'Descente d’échappement',
    'Après la turbine, la descente guide les gaz vers les deux catalyseurs. Les gaz déviés par la wastegate rejoignent aussi cette conduite.',
    [-5, -2, 4],
    [-6.46, 2.33, 5.38],
  ],
  cat: [
    'Deux catalyseurs',
    'Le flux se partage entre les deux catalyseurs qui traitent les gaz polluants. La maquette les rapproche de la descente et regroupe les sorties.',
    [-6, -4, 4],
    [-10.19, -1.53, 4.44],
  ],
  ...transmission,
}
export const catalog = { ...spec, ...cycle, transmission, parts, order: Object.keys(parts) }
