import type { PartId } from './catalog'
const common: PartId[] = ['battery', 'ground']
const fused: PartId[] = [...common, 'supply', 'fuseBox']
const relay: PartId[] = [...fused, 'relays']
type Branch = { name: string; action: string; series: PartId[]; paths: PartId[][] }
export const circuits = {
  lights: {
    name: 'Éclairage',
    action: 'Phares',
    series: fused,
    paths: [
      ['headLoom', 'lightL'],
      ['headLoom', 'lightR'],
      ['tailLoom', 'tailL'],
      ['tailLoom', 'tailR'],
      ['headLoom', 'fogLoom', 'fogL'],
      ['headLoom', 'fogLoom', 'fogR'],
    ],
  },
  start: {
    name: 'Démarrage',
    action: 'Lancer',
    series: [...fused, 'keySwitch', 'startWire'],
    paths: [['starter']],
  },
  charge: {
    name: 'Charge',
    action: 'Entraîner',
    series: [...common, 'auxBelt', 'alternator'],
    paths: [['chargeWire']],
  },
  engine: {
    name: 'Injection et allumage',
    action: 'Contact',
    series: [...relay, 'engineLoom', 'ecu', 'pmh'],
    paths: [
      ['fuelPump'],
      ['injector0'],
      ['injector1'],
      ['injector2'],
      ['injector3'],
      ['coil', 'distributor', 'ignition', 'plug0'],
      ['coil', 'distributor', 'ignition', 'plug1'],
      ['coil', 'distributor', 'ignition', 'plug2'],
      ['coil', 'distributor', 'ignition', 'plug3'],
    ],
  },
  cooling: {
    name: 'Refroidissement',
    action: 'Chauffer',
    series: [...relay, 'thermo', 'fanWire'],
    paths: [['fan']],
  },
} satisfies Record<string, Branch>
export type Circuit = keyof typeof circuits
export function evaluateCircuit(branch: Circuit, on: boolean, removed: ReadonlySet<PartId>) {
  const b: Branch = circuits[branch]
  const route = [...new Set([...b.series, ...b.paths.flat()])]
  const missing = route.filter((k) => removed.has(k))
  const paths = b.paths.filter((path) => ![...b.series, ...path].some((k) => removed.has(k)))
  const live: PartId[] = on && paths.length ? [...new Set([...b.series, ...paths.flat()])] : []
  return { route, missing, live, total: b.paths.length, active: on ? paths.length : 0 }
}
export const silhouette: PartId[] = [
  'roof',
  'hood',
  'sillL',
  'sillR',
  'doorL',
  'doorR',
  'wingL',
  'wingR',
  'quarterL',
  'quarterR',
  'bumper',
  'rearBumper',
  'hatch',
  'wheelFL',
  'wheelFR',
  'wheelBL',
  'wheelBR',
  'floor',
  'block',
  'radiator',
]
