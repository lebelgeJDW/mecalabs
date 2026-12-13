import { evaluateCircuit, circuits, type Circuit } from '../app/simulation/clio/circuits'
import { phaseAt, liftAt, period } from '../app/simulation/clio/cycle.js'
import { it, expect } from 'vitest'
import { createCar } from '../app/composables/useCar'
import { partIds, parts, groups } from '../app/simulation/clio/catalog'
import { makeClio } from '../app/simulation/clio/model.js'
import { roadSpeeds } from '../app/simulation/clio/gears.js'
import { Vector3, Group, Box3 } from 'three'
import { existsSync } from 'node:fs'

it('associe chaque élément de la voiture à un solide, une fiche, un repère unique et une miniature', () => {
  const desk = createCar()
  const { pieces } = makeClio()
  expect(partIds).toHaveLength(172)
  expect(Object.keys(pieces).sort()).toEqual([...partIds].sort())
  for (const key of partIds) {
    const g = (pieces as Record<string, Group>)[key]!
    expect(new Box3().setFromObject(g).isEmpty(), key).toBe(false)
    expect(existsSync('public/images/clio/' + key + '.webp'), key).toBe(true)
    desk.state.query = parts[key].mark
    expect(desk.results.value).toEqual([key])
  }
  desk.state.query = 'speedline'
  expect(desk.results.value).toEqual(['wheelFL', 'wheelFR', 'wheelBL', 'wheelBR'])
  desk.state.query = 'boite de vitesses'
  expect(desk.results.value).toEqual(['gearbox'])
})
it('préserve les déposes pendant les changements de vue et permet de retrouver les pistons', () => {
  const d = createCar()
  d.toggle('seatR')
  d.state.query = 'piston'
  d.inspect('piston2')
  expect(d.results.value).toHaveLength(4)
  expect(d.state.mode).toBe('cut')
  expect(d.state.view).toBe('engine')
  expect(d.visible.value).not.toContain('archL')
  expect(d.visible.value).toContain('crank')
  d.isolate()
  expect(d.visible.value).toEqual(['piston2'])
  d.setMode('exploded')
  for (const group of Object.keys(groups) as (keyof typeof groups)[]) {
    d.setGroup(group)
    expect(d.visible.value).toEqual(partIds.filter((k) => parts[k].group === group && k !== 'seatR'))
  }
  d.setMode('full')
  expect(d.visible.value).toHaveLength(171)
  d.reset()
  expect(d.visible.value).toHaveLength(172)
})
it('conserve le contact bielle-piston sur deux tours, la course et les axes des ouvrants', () => {
  const model = makeClio()
  const p = model.pieces as Record<string, Group>
  const centers = (key: string) => p[key]!.position.clone()
  const joints = ['doorL', 'doorR', 'hood', 'hatch'].map(centers)
  const heights = []
  for (let n = 0; n <= 48; n++) {
    model.position({ angle: (n * Math.PI) / 12, hood: n / 48, doors: n / 48, hatch: n / 48 })
    for (let i = 0; i < 4; i++) {
      const rod = p['rods' + i]!.children[0]!
      const foot = rod.localToWorld(new Vector3(0, 145, 0))
      expect(foot.distanceTo(centers('piston' + i))).toBeLessThan(1e-6)
      const pin = p.crank!.localToWorld(new Vector3(0, i === 0 || i === 3 ? 46.5 : -46.5, (1.5 - i) * 95))
      expect(pin.distanceTo(rod.getWorldPosition(new Vector3()))).toBeLessThan(1e-6)
    }
    heights.push(centers('piston0').y)
  }
  expect(Math.max(...heights) - Math.min(...heights)).toBeCloseTo(93)
  expect(['doorL', 'doorR', 'hood', 'hatch'].map(centers)).toEqual(joints)
  expect(p.doorL!.rotation.y).toBeCloseTo(-p.doorR!.rotation.y)
  model.position({ gap: 1 })
  expect(centers('wheelFL').z).toBeGreaterThan(centers('brakeFL').z)
  model.position()
  expect(centers('wheelFL')).toEqual(new Vector3(-1170, 292.25, 705))
  expect(centers('wheelBL').x - centers('wheelFL').x).toBe(2472)
})
it('synchronise les rapports et garde les étriers solidaires du braquage', () => {
  const d = createCar()
  for (const [gear, speed] of roadSpeeds.entries()) {
    d.reset()
    d.state.gear = gear
    d.advance(0.25)
    expect(d.state.angle).toBeCloseTo(Math.PI / 2)
    expect(d.state.roll).toBeCloseTo((0.25 * speed) / (60 * 0.29225))
  }
  const car = makeClio()
  car.position({ steer: 0.3, roll: 0.5 })
  const p = car.pieces as Record<string, Group>
  expect(p.wheelFL!.rotation.y).toBeGreaterThan(p.wheelFR!.rotation.y)
  expect(p.steering!.children[1]!.rotation.x).toBeGreaterThan(0)
  expect(p.wheelFL!.rotation.y).toBe(p.brakeFL!.rotation.y)
  expect(p.wheelBL!.rotation.y).toBe(0)
  expect(p.wheelFL!.children[0]!.rotation.z).toBe(0.5)
  expect(p.brakeFL!.rotation.z).toBe(0)
})

it('synchronise les seize soupapes, les poulies et les temps du cycle sur 720°', () => {
  const model = makeClio(),
    p = model.pieces as Record<string, Group>
  expect(Object.keys(p).filter((k) => k.startsWith('valve'))).toHaveLength(16)
  const order = [1, 3, 4, 2]
  for (let step = 0; step < 4; step++) {
    const angle = (step + 0.5) * Math.PI
    model.position({ angle, mode: 'cut' })
    expect(p.camIn!.rotation.z).toBeCloseTo(-angle / 2)
    expect(p.camOut!.rotation.z).toBeCloseTo(p.pulleyOut!.rotation.z)
    expect(p.pinion!.rotation.z).toBeCloseTo(-angle)
    for (let i = 0; i < 4; i++) {
      const phase = phaseAt(angle, i)
      expect(phase).toBeCloseTo(phaseAt(angle + period, i))
      expect(phase < Math.PI).toBe(i === order[step]! - 1)
      for (const side of ['In', 'Out']) {
        const lift = liftAt(phase, side === 'In')
        expect(lift).toBeCloseTo(Math.floor(phase / Math.PI) === (side === 'In' ? 2 : 1) ? 9 : 0)
        for (const k of ['A', 'B'])
          expect(p['valve' + side + i + k]!.children[0]!.position.y).toBeCloseTo(-lift)
      }
    }
  }
})
it('articule les garnitures même après une dépose et un éclaté', () => {
  const model = makeClio(),
    p = model.pieces as Record<string, Group>
  model.position({ hood: 1, hatch: 0.5, doors: 0.8 })
  for (const [a, b] of [
    ['doorL', 'mirrorL'],
    ['doorR', 'paneR'],
    ['hood', 'scoop'],
    ['hatch', 'backGlass'],
  ] as const) {
    expect(p[a]!.quaternion.angleTo(p[b]!.quaternion)).toBeCloseTo(0)
    expect(p[a]!.position.distanceTo(p[b]!.position)).toBe(0)
  }
})
it('interrompt les sorties dépendantes et préserve les dérivations intactes', () => {
  for (const branch of Object.keys(circuits) as Circuit[]) {
    const normal = evaluateCircuit(branch, true, new Set())
    expect(normal.active).toBe(normal.total)
    for (const key of normal.route) expect(parts[key]).toBeDefined()
    for (const key of ['battery', 'ground'] as const)
      expect(evaluateCircuit(branch, true, new Set([key])).live).toEqual([])
    expect(evaluateCircuit(branch, false, new Set()).active).toBe(0)
  }
  const d = createCar()
  d.setLab('electric')
  d.testCircuit()
  expect(d.power.value).toContain('lightL')
  d.toggle('headLoom')
  expect(d.power.value).toContain('tailL')
  expect(d.power.value).not.toContain('lightL')
  expect(d.diagnostic.value.active).toBe(2)
  d.toggle('fuseBox')
  expect(d.power.value).toHaveLength(0)
  d.setBranch('charge')
  d.testCircuit()
  expect(d.power.value).toContain('chargeWire')
  d.setLab('car')
  expect(d.visible.value).not.toContain('fuseBox')
  d.restore()
  expect(d.power.value).toContain('lightL')
  d.setLab('motor')
  expect(d.visible.value).toContain('camIn')
  expect(d.visible.value).not.toContain('cover')
  d.inspect('valveIn2B')
  expect(d.state.cylinder).toBe(2)
  d.advance(1.5)
  expect(d.state.angle).toBeCloseTo(3 * Math.PI)
  d.inspect('cover')
  expect(d.visible.value).toContain('cover')
  d.reset()
  expect(d.state.tests.lights).toBe(false)
})
