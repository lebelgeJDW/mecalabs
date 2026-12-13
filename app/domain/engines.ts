import { catalog as mercedesGTS } from '../simulation/mercedes-gts/catalog.js'
import { catalog as mercedesC63 } from '../simulation/mercedes-c63/catalog.js'
import { catalog as mercedes190 } from '../simulation/mercedes-190/catalog.js'
import { catalog as mercedesE55 } from '../simulation/mercedes-e55/catalog.js'
import { catalog as mercedes600 } from '../simulation/mercedes-600/catalog.js'
import { catalog as mercedes300SL } from '../simulation/mercedes-300sl/catalog.js'
import { catalog as audiR8 } from '../simulation/audi-r8/catalog.js'
import { catalog as audiRS4 } from '../simulation/audi-rs4/catalog.js'
import { catalog as audiRS2 } from '../simulation/audi-rs2/catalog.js'
import { catalog as audiQUATTRO } from '../simulation/audi-quattro/catalog.js'
import { catalog as audiRS6 } from '../simulation/audi-rs6/catalog.js'
import { catalog as audiTT } from '../simulation/audi-tt/catalog.js'
import { catalog as ferrariLAF } from '../simulation/ferrari-laf/catalog.js'
import { catalog as ferrari458 } from '../simulation/ferrari-458/catalog.js'
import { catalog as ferrari365 } from '../simulation/ferrari-365/catalog.js'
import { catalog as ferrariF40 } from '../simulation/ferrari-f40/catalog.js'
import { catalog as ferrariTR } from '../simulation/ferrari-tr/catalog.js'
import { catalog as ferrari250 } from '../simulation/ferrari-250/catalog.js'
import { catalog as porscheRs } from '../simulation/porsche-rs/catalog.js'
import { catalog as porsche356 } from '../simulation/porsche-356/catalog.js'
import { catalog as porsche917 } from '../simulation/porsche-917/catalog.js'
import { catalog as porsche930 } from '../simulation/porsche-930/catalog.js'
import { catalog as porscheGt } from '../simulation/porsche-gt/catalog.js'
import { catalog as porscheGt3 } from '../simulation/porsche-gt3/catalog.js'
import { catalog as dacia } from '../simulation/dacia/catalog.js'
import { catalog as m4 } from '../simulation/m4/catalog.js'
import { catalog as bmw } from '../simulation/bmw/catalog.js'
import { catalog as toyota } from '../simulation/toyota/catalog.js'
import { catalog as renault } from '../simulation/renault/catalog.js'
import { catalog as lamborghini } from '../simulation/lamborghini/catalog.js'
import { repeated, phases, enclosed } from '../simulation/core/cycle.js'

const aliases: Record<string, string> = {
  fan: 'ventilateur turbine refroidissement',
  generator: 'dynamo alternateur',
  carburetors: 'carburateur carburateurs',
  mpi: 'injection indirecte basse pression essence MPI',
  intermediate: 'distribution chaîne',
  ancillary: 'distribution chaîne auxiliaires',
  shroud: 'coiffe turbine refroidissement',
  pushrods: 'distribution poussoirs tiges',
  distributor: 'allumage distributeur allumeur',
  gpf: 'fap filtre particules essence échappement',
  barrel: 'bloc moteur bloc cylindres bloc cylindre carter cylindres',
  casing: 'carter moteur bas moteur paliers vilebrequin',
  fly: 'volant moteur embrayage',
  clutch: 'embrayage disque transmission',
  gearbox: 'boîte de vitesse carter transmission boîte de vitesses',
  primary: 'boîte pignons engrenages transmission',
  secondary: 'boîte pignons engrenages transmission',
  selector: 'boîte fourchettes baladeurs synchros synchroniseurs',
  output: 'transmission sortie pont',
  converter: 'embrayage boîte automatique couple',
  upper: 'distribution',
  chain: 'distribution',
  cover: 'cache bobines',
  intake: 'air',
  disa: 'admission',
  vanos: 'distribution',
  oilCap: 'huile',
  lid: 'cache culbuteurs',
  coolant: 'refroidissement eau',
  reservoir: 'direction assistée',
  turbo: 'turbocompresseur turbo',
  cooler: 'intercooler air eau suralimentation',
  pumps: 'essence injection directe carburant',
  valvetronic: 'levée variable admission',
  compressor: 'turbo air suralimentation',
  screws: 'rotors suralimentation compresseur mécanique',
  superClutch: 'embrayage compresseur',
  superBelt: 'courroie compresseur',
  rotor: 'turbo turbine roue arbre',
  wastegate: 'turbo soupape décharge',
  bypass: 'turbo dump valve diverter bypass décharge',
  charge: 'turbo échangeur intercooler suralimentation',
  phaser: 'distribution poulie VVT',
  guides: 'galet tendeur distribution',
  runners: 'tubulures admission',
  crank: 'maneton',
  oilPump: 'graissage lubrification carter sec',
}
const h5hAliases: Record<string, string> = {
  ...aliases,
  oilPump: 'graissage lubrification',
  liner: 'Bore Spray Coating BSC chemise',
  injector: 'injection directe essence 250 bar',
  camL: 'déphaseur distribution variable',
  camR: 'déphaseur distribution variable',
  guides: 'patin tendeur distribution',
}
const s58Aliases: Record<string, string> = {
  ...aliases,
  fly: 'plateau volant moteur convertisseur',
  oilPump: 'graissage lubrification',
  liner: 'chemise cylindre',
  camL: 'VANOS admission',
  camR: 'VANOS échappement',
  injector: 'injection directe essence 350 bar',
}
const bankLayouts: Record<string, string> = {
  lamborghini: 'V12 à 60°',
  'mercedes-600': 'V12 à 60°',
  'mercedes-e55': 'V8 à 90°',
  'mercedes-c63': 'V8 à 90°',
  'mercedes-gts': 'V8 à 90°',
  'audi-rs4': 'V8 à 90°',
  'audi-r8': 'V10 à 90°',
  'audi-rs6': 'V8 à 90°',
  'porsche-356': 'Boxer 4 cylindres',
  'porsche-917': 'V12 à 180°',
  'porsche-rs': 'Boxer 6 cylindres',
  'porsche-930': 'Boxer 6 cylindres',
  'porsche-gt': 'V10 à 68°',
  'porsche-gt3': 'Boxer 6 cylindres',
  'ferrari-250': 'V12 à 60°',
  'ferrari-365': 'V12 à 60°',
  'ferrari-tr': 'V12 à 180°',
  'ferrari-f40': 'V8 à 90°',
  'ferrari-458': 'V8 à 90°',
  'ferrari-laf': 'V12 à 65°',
}
export const engines = {
  bmw: defineEngine(
    bmw,
    () => import('../simulation/bmw/model.js'),
    () => import('../simulation/bmw/references.json'),
  ),
  toyota: defineEngine(
    toyota,
    () => import('../simulation/toyota/model.js'),
    () => import('../simulation/toyota/references.json'),
  ),
  renault: defineEngine(
    renault,
    () => import('../simulation/renault/model.js'),
    () => import('../simulation/renault/references.json'),
  ),
  lamborghini: defineEngine(
    lamborghini,
    () => import('../simulation/lamborghini/model.js'),
    () => import('../simulation/lamborghini/references.json'),
  ),
  m4: defineEngine(
    m4,
    () => import('../simulation/m4/model.js'),
    () => import('../simulation/m4/references.json'),
  ),
  dacia: defineEngine(
    dacia,
    () => import('../simulation/dacia/model.js'),
    () => import('../simulation/dacia/references.json'),
  ),
  'porsche-356': defineEngine(
    porsche356,
    () => import('../simulation/porsche-356/model.js'),
    () => import('../simulation/porsche-356/references.json'),
  ),
  'porsche-917': defineEngine(
    porsche917,
    () => import('../simulation/porsche-917/model.js'),
    () => import('../simulation/porsche-917/references.json'),
  ),
  'porsche-rs': defineEngine(
    porscheRs,
    () => import('../simulation/porsche-rs/model.js'),
    () => import('../simulation/porsche-rs/references.json'),
  ),
  'porsche-930': defineEngine(
    porsche930,
    () => import('../simulation/porsche-930/model.js'),
    () => import('../simulation/porsche-930/references.json'),
  ),
  'porsche-gt': defineEngine(
    porscheGt,
    () => import('../simulation/porsche-gt/model.js'),
    () => import('../simulation/porsche-gt/references.json'),
  ),
  'porsche-gt3': defineEngine(
    porscheGt3,
    () => import('../simulation/porsche-gt3/model.js'),
    () => import('../simulation/porsche-gt3/references.json'),
  ),
  'ferrari-250': defineEngine(
    ferrari250,
    () => import('../simulation/ferrari-250/model.js'),
    () => import('../simulation/ferrari-250/references.json'),
  ),
  'ferrari-365': defineEngine(
    ferrari365,
    () => import('../simulation/ferrari-365/model.js'),
    () => import('../simulation/ferrari-365/references.json'),
  ),
  'ferrari-tr': defineEngine(
    ferrariTR,
    () => import('../simulation/ferrari-tr/model.js'),
    () => import('../simulation/ferrari-tr/references.json'),
  ),
  'ferrari-f40': defineEngine(
    ferrariF40,
    () => import('../simulation/ferrari-f40/model.js'),
    () => import('../simulation/ferrari-f40/references.json'),
  ),
  'ferrari-458': defineEngine(
    ferrari458,
    () => import('../simulation/ferrari-458/model.js'),
    () => import('../simulation/ferrari-458/references.json'),
  ),
  'ferrari-laf': defineEngine(
    ferrariLAF,
    () => import('../simulation/ferrari-laf/model.js'),
    () => import('../simulation/ferrari-laf/references.json'),
  ),
  'audi-quattro': defineEngine(
    audiQUATTRO,
    () => import('../simulation/audi-quattro/model.js'),
    () => import('../simulation/audi-quattro/references.json'),
  ),
  'audi-rs2': defineEngine(
    audiRS2,
    () => import('../simulation/audi-rs2/model.js'),
    () => import('../simulation/audi-rs2/references.json'),
  ),
  'audi-rs4': defineEngine(
    audiRS4,
    () => import('../simulation/audi-rs4/model.js'),
    () => import('../simulation/audi-rs4/references.json'),
  ),
  'audi-r8': defineEngine(
    audiR8,
    () => import('../simulation/audi-r8/model.js'),
    () => import('../simulation/audi-r8/references.json'),
  ),
  'audi-tt': defineEngine(
    audiTT,
    () => import('../simulation/audi-tt/model.js'),
    () => import('../simulation/audi-tt/references.json'),
  ),
  'audi-rs6': defineEngine(
    audiRS6,
    () => import('../simulation/audi-rs6/model.js'),
    () => import('../simulation/audi-rs6/references.json'),
  ),
  'mercedes-300sl': defineEngine(
    mercedes300SL,
    () => import('../simulation/mercedes-300sl/model.js'),
    () => import('../simulation/mercedes-300sl/references.json'),
  ),
  'mercedes-190': defineEngine(
    mercedes190,
    () => import('../simulation/mercedes-190/model.js'),
    () => import('../simulation/mercedes-190/references.json'),
  ),
  'mercedes-600': defineEngine(
    mercedes600,
    () => import('../simulation/mercedes-600/model.js'),
    () => import('../simulation/mercedes-600/references.json'),
  ),
  'mercedes-e55': defineEngine(
    mercedesE55,
    () => import('../simulation/mercedes-e55/model.js'),
    () => import('../simulation/mercedes-e55/references.json'),
  ),
  'mercedes-c63': defineEngine(
    mercedesC63,
    () => import('../simulation/mercedes-c63/model.js'),
    () => import('../simulation/mercedes-c63/references.json'),
  ),
  'mercedes-gts': defineEngine(
    mercedesGTS,
    () => import('../simulation/mercedes-gts/model.js'),
    () => import('../simulation/mercedes-gts/references.json'),
  ),
}
export type EngineId = keyof typeof engines
export type Engine = (typeof engines)[EngineId]
export type Mode = 'full' | 'cut' | 'exploded'
export type Face = 'intake' | 'out' | 'drive' | 'fly' | 'chains'
export type Panel = 'videos' | 'sources' | 'help'
interface SourceLink {
  caption: string
  href: string
  kind: string
}
export interface Reference {
  title: string
  intro: string
  sections: { plate: number; title: string; description: string; caption: string; links: SourceLink[] }[]
  notes: string[]
  links: SourceLink[]
}
export interface Part {
  id: string
  title: string
  description: string
  individual: boolean
  thumbnail: string
  search: string
}
interface Catalog {
  id: string
  name: string
  code: string
  volume: string
  series: string
  note: string
  firingOrder: number[]
  count: number
  phaseOffset: (n: number) => number
  localAngle: (angle: number, n: number) => number
  banks: string[][]
  drivePart: string
  driveTags: string[]
  flyTags: string[]
  outTags: string[]
  intakeTags?: string[]
  transmission: Record<string, unknown>
  order: string[]
  parts: Record<string, unknown[]>
}
type Model =
  | (typeof import('../simulation/mercedes-gts/model.js'))['default']
  | (typeof import('../simulation/mercedes-c63/model.js'))['default']
  | (typeof import('../simulation/mercedes-190/model.js'))['default']
  | (typeof import('../simulation/mercedes-e55/model.js'))['default']
  | (typeof import('../simulation/mercedes-600/model.js'))['default']
  | (typeof import('../simulation/mercedes-300sl/model.js'))['default']
  | (typeof import('../simulation/audi-r8/model.js'))['default']
  | (typeof import('../simulation/audi-rs4/model.js'))['default']
  | (typeof import('../simulation/audi-rs2/model.js'))['default']
  | (typeof import('../simulation/audi-quattro/model.js'))['default']
  | (typeof import('../simulation/audi-rs6/model.js'))['default']
  | (typeof import('../simulation/audi-tt/model.js'))['default']
  | (typeof import('../simulation/ferrari-laf/model.js'))['default']
  | (typeof import('../simulation/ferrari-458/model.js'))['default']
  | (typeof import('../simulation/ferrari-365/model.js'))['default']
  | (typeof import('../simulation/ferrari-f40/model.js'))['default']
  | (typeof import('../simulation/ferrari-tr/model.js'))['default']
  | (typeof import('../simulation/ferrari-250/model.js'))['default']
  | (typeof import('../simulation/porsche-356/model.js'))['default']
  | (typeof import('../simulation/porsche-917/model.js'))['default']
  | (typeof import('../simulation/porsche-gt/model.js'))['default']
  | (typeof import('../simulation/dacia/model.js'))['default']
  | (typeof import('../simulation/m4/model.js'))['default']
  | (typeof import('../simulation/bmw/model.js'))['default']
  | (typeof import('../simulation/toyota/model.js'))['default']
  | (typeof import('../simulation/renault/model.js'))['default']
  | (typeof import('../simulation/lamborghini/model.js'))['default']
export function normalize(value: string) {
  return value
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}
function defineEngine(
  spec: Catalog,
  load: () => Promise<{ default: Model }>,
  references: () => Promise<{ default: Reference }>,
) {
  const lines = new Set(spec.banks.flat())
  const hotSide = new Set([
    ...lines,
    'shield',
    'sensor',
    'sensorB',
    'post',
    'postB',
    'compressor',
    'compressorB',
    'rotorB',
    'turboB',
    'wastegateB',
    'bypass',
    'wastegate',
    'rotor',
    'turboOil',
    'filterHose',
  ])
  const parts: Record<string, Part> = {}
  const keys: string[] = []
  const raw: Record<string, unknown[]> = spec.parts
  for (const id of spec.order) {
    const [title, description] = raw[id] ?? []
    if (typeof title !== 'string' || typeof description !== 'string')
      throw new Error('Fiche manquante ' + id)
    const individual = repeated.has(id)
    const exhaust =
      lines.has(id) ||
      ['shield', 'sensor', 'sensorB', 'post', 'postB', 'wastegate', 'wastegateB'].includes(id)
    const searchAlias =
      spec.id === 'm4'
        ? s58Aliases[id.replace(/B$/, '')]
        : spec.id === 'dacia'
          ? h5hAliases[id]
          : (aliases[id] ?? aliases[id.replace(/B$/, '')])
    const words = [
      title,
      searchAlias,
      Object.hasOwn(spec.transmission, id) ? 'transmission' : '',
      spec.id === 'renault' && id === 'turbo' ? 'twin scroll MHI' : '',
      exhaust ? 'échappement gaz' : '',
    ].join(' ')
    parts[id] = {
      id,
      title,
      description,
      individual,
      thumbnail: '/images/' + spec.id + '/' + id + '.webp',
      search: normalize(words),
    }
    if (individual) for (let n = 1; n <= spec.count; n++) keys.push(id + n)
    else keys.push(id)
  }
  const layout = bankLayouts[spec.id]
  return {
    ...spec,
    parts,
    keys,
    hotSide,
    lines,
    load,
    references,
    layout: layout ?? spec.count + ' cylindres en ligne',
    bankSize: layout ? spec.count / 2 : spec.count,
  }
}
export const defaultEngine: EngineId = 'bmw'
export function isEngineId(id: unknown): id is EngineId {
  return typeof id === 'string' && Object.hasOwn(engines, id)
}
export const strokes = phases.map(([name, description, angle], i) => ({
  name: String(name),
  description: String(description),
  angle: Number(angle),
  color: ['#5fb9ff', '#a699f5', '#ff8545', '#aeb7c6'][i],
}))
export function keyFor(id: string, cylinder: number) {
  return repeated.has(id) ? id + cylinder : id
}
export function splitKey(key: string) {
  return { id: key.replace(/\d+$/, ''), cylinder: Number(key.match(/\d+$/)?.[0] ?? 0) }
}
export const timingParts = new Set(['chain', 'upper', 'phaser', 'guides', 'intermediate', 'ancillary'])
export const internal = new Set([...enclosed, ...timingParts, 'rockers', 'pushrods', 'screws'])
export const driveParts = new Set(
  'vanos generator fan alternator water belt acBelt superBelt superClutch idler acTension power ac tension pulley timingCover'.split(
    ' ',
  ),
)
