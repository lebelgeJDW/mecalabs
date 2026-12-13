import { commonParts, createCycle } from '../core/cycle.js'
import { catalog as colombo } from '../ferrari-250/catalog.js'
import { transmissionParts } from '../core/transmissions.js'

export const mm = 1 / 34
export const bore = 81 * mm
export const stroke = 71 * mm
export const compression = 8.8
export const stagger = 10.2 * mm
export const sign = (n) => (n <= 6 ? 1 : -1)
export const bankAngle = (n) => (sign(n) * Math.PI) / 6
const spec = {
  id: 'ferrari-365',
  name: 'Ferrari 365 GTB/4 Daytona',
  code: 'Tipo 251',
  volume: '4,4 L',
  series: '1968 · 352 ch · V12 à 60°',
  note: 'Le V12 de 4 390 cm³ de la Daytona entraîne les roues arrière par une boîte à cinq rapports montée sur le pont. Retirez le boîtier de filtre noir pour découvrir les six Weber. En coupe, suivez la chaîne qui relie les quatre arbres à cames.',
  firingOrder: [1, 7, 5, 11, 3, 9, 6, 12, 2, 8, 4, 10],
  // Keep the same scene spacing as the shared Colombo castings and carburettor bank.
  pitch: 85 / 31,
  maxLift: [8.8 * mm, 8.1 * mm],
  rotation: -1,
  radius: stroke / 2,
  length: 124 * mm,
  banks: [
    ['exhaust', 'pipe'],
    ['exhaustB', 'pipeB'],
  ],
  drivePart: 'pulley',
  driveTags: ['water', 'timingCover', 'pulley', 'generator', 'oilFilters'],
  intakeTags: ['intake', 'filters', 'carburetors', 'lid', 'rail'],
  flyTags: ['fly', 'distributor', 'pipe', 'intake'],
  outTags: ['exhaust', 'harness', 'pipe', 'oilPump'],
}
export const journalX = (n) => (2.5 - ((n - 1) % 6)) * spec.pitch
export const centerX = (n) => journalX(n) + sign(n) * stagger
export const cycle = { ...createCycle(spec), centerX }
export const top = cycle.length + cycle.radius + 30.8 * mm + stroke / (compression - 1)
export function world(n, x, y, z) {
  const a = bankAngle(n)
  return [x, y * Math.cos(a) - z * Math.sin(a), z * Math.cos(a) + y * Math.sin(a)]
}

const transmission = transmissionParts(spec.id)
const parts = {
  intake: [
    'Boîtier du filtre à air',
    'Le boîtier noir coiffe les six carburateurs. Les deux prises frontales amènent l’air aux éléments filtrants. Retirez le boîtier pour les voir.',
    [0, 7.1, 0],
    [2.4, 11.46, -2.37],
  ],
  filters: [
    'Éléments filtrants',
    'Le papier plissé retient les poussières. Les plis augmentent la surface de passage pour alimenter les douze corps dans un volume réduit.',
    [0, 5.2, 0],
    [4.1, 10.37, -2.41],
  ],
  carburetors: [
    'Six Weber 40 DCN',
    'Les deux corps de chaque Weber alimentent deux cylindres opposés. Dans chaque passage, le venturi accélère l’air et crée la dépression qui aspire l’essence.',
    [0, 3.8, 0],
    [1.37, 9.28, -1.71],
  ],
  throttle: colombo.parts.throttle,
  rail: colombo.parts.rail,
  runners: colombo.parts.runners,
  lid: [
    'Couvre-arbres à cames',
    'Chaque culasse porte deux arbres à cames. Les fils des bougies passent entre les deux bossages nervurés de chaque couvercle noir.',
    [0, 3.7, 3.2],
    [2.1, 7.01, -5.37],
  ],
  distributor: colombo.parts.distributor,
  coils: colombo.parts.coils,
  harness: [
    'Faisceaux haute tension',
    'Les fils rouges suivent l’axe des culasses entre les deux arbres. Chaque allumeur répartit les impulsions de sa bobine vers six bougies.',
    [0, 5, -4],
    [2.8, 7.86, -4.62],
  ],
  coil: [
    'Capuchon de bougie',
    'Le capuchon isolant assure la liaison entre le faisceau et la borne de la bougie, au fond de son puits.',
    [0, 3, 0],
    [0, top + 3.24, 0],
  ],
  plug: [
    'Bougie centrale',
    'La bougie se visse entre les deux arbres à cames. Ses électrodes débouchent au milieu de la chambre de combustion.',
    [0.6, 2.7, 0.3],
    [0, 6.65, 0],
  ],
  head: [
    'Culasses en alliage léger',
    'Chaque culasse porte six bougies et douze soupapes. Les deux arbres à cames agissent directement sur les poussoirs à godet.',
    [0, 2.4, -2],
    [2.8, 5.22, -4.58],
  ],
  seal: colombo.parts.seal,
  barrel: colombo.parts.barrel,
  liner: [
    'Chemise en fonte',
    'La chemise forme la surface de glissement du piston de 81 mm. Le liquide de refroidissement circule dans les passages du bloc.',
    [0, 2.2, 0],
    [0, 4, 1.18],
  ],
  piston: [
    'Piston en alliage léger',
    'Avec 81 mm d’alésage et 71 mm de course, chaque piston balaie près de 366 cm³. La désignation 365 rappelle cette cylindrée unitaire.',
    [0, 3.1, 0],
    [0, 0.34, 1.11],
  ],
  pin: colombo.parts.pin,
  rings: colombo.parts.rings,
  rod: colombo.parts.rod,
  crank: colombo.parts.crank,
  casing: colombo.parts.casing,
  sump: colombo.parts.sump,
  oilPump: colombo.parts.oilPump,
  oilFilters: [
    'Filtres à huile',
    'Les deux cartouches retiennent les particules qui pourraient rayer les paliers. Elles sont montées côte à côte sur le support avant.',
    [4.5, 3.3, 0],
    [10.26, 6.03, -1.15],
  ],
  fly: [
    'Volant moteur',
    'Le volant régularise la rotation du V12. L’embrayage transmet le couple à un arbre qui rejoint la boîte accolée au pont arrière.',
    [-5, 0, 0],
    [0, 1.61, 2.2],
  ],
  pulley: [
    'Poulie de vilebrequin',
    'Le vilebrequin entraîne la courroie et le premier pignon de distribution. Un renvoi inverse le sens de rotation transmis à la chaîne.',
    [5, 0, 0],
    [0.39, 0.6, 0.3],
  ],
  chain: [
    'Chaîne de distribution',
    'Un renvoi à deux roues entraîne la chaîne commune aux quatre arbres à cames. Deux tours de vilebrequin donnent un tour de chaque arbre.',
    [4.4, 0, 0],
    [9.24, 6.43, 4.65],
  ],
  timingCover: [
    'Carter de distribution',
    'Les quatre bossages couvrent les roues de distribution. Passez en coupe et choisissez la vue Distribution pour suivre la chaîne.',
    [5.8, 0, 0],
    [9.74, 5.95, 4.98],
  ],
  coolant: colombo.parts.coolant,
  water: [
    'Pompe à eau',
    'Le liquide circule entre les chemises et dans les culasses avant de céder sa chaleur au radiateur, hors du modèle.',
    [4.2, 2, 1.1],
    [10.61, 3.05, 0],
  ],
  generator: [
    'Alternateur',
    'La courroie entraîne le rotor. L’alternateur alimente les équipements électriques et recharge la batterie de 12 volts.',
    [3.6, 2.4, -4],
    [9.41, 2.8, -5.17],
  ],
  belt: [
    'Courroie d’accessoires',
    'Cette courroie transmet le mouvement du vilebrequin à l’alternateur. Le trajet des accessoires est simplifié dans la maquette.',
    [5.6, 1, 1],
    [10.41, 2.45, -2.31],
  ],
}
for (const [id, name, lift] of [
  ['inlet', 'admission', '8,8'],
  ['outlet', 'échappement', '8,1'],
]) {
  const [, , offset, tip] = commonParts[id]
  parts[id] = [
    'Soupape d’' + name,
    'La came appuie sur la pastille du poussoir à godet et ouvre la soupape d’' +
      name +
      '. Sa levée maximale atteint ' +
      lift +
      ' mm.',
    [0, ...offset.slice(1)],
    tip,
  ]
}
for (const id of ['springL', 'springR']) {
  const [title, , offset, tip] = commonParts[id]
  parts[id] = [
    title.replace('Ressort', 'Doubles ressorts').replace(/ A$/, ''),
    'Les deux ressorts concentriques se compriment à l’ouverture. Ils maintiennent le poussoir contre la came et referment la soupape sur son siège.',
    [0, ...offset.slice(1)],
    tip,
  ]
}
for (const [suffix, side, bank] of [
  ['', 1, 'A'],
  ['B', -1, 'B'],
]) {
  for (const [id, type, dir] of [
    ['camL', 'admission', -1],
    ['camR', 'échappement', 1],
  ]) {
    parts[id + suffix] = [
      'Arbre d’' + type + ' · banc ' + bank,
      'Chacune des six cames commande une soupape d’' +
        type +
        ' de cette rangée. Le poussoir porte une pastille calibrée pour régler le jeu.',
      [0, 3, side * (2.7 + dir * 1.6)],
      [2.72, 0, 0.17],
    ]
  }
  parts['exhaust' + suffix] = colombo.parts['exhaust' + suffix]
  parts['pipe' + suffix] = colombo.parts['pipe' + suffix]
}
Object.assign(parts, transmission)
export const catalog = {
  ...spec,
  ...cycle,
  transmission,
  parts,
  order: Object.keys(parts),
  bore: bore / mm,
  stroke: stroke / mm,
  compression,
}
