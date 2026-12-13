import { describe, it, expect } from 'vitest'
import { createWorkbench } from '../app/composables/useWorkbench'
import { engines, isEngineId, normalize, strokes } from '../app/domain/engines'
import { markers } from '../app/domain/annotations'

describe('Chargement et changement de moteur', () => {
  it('accepte uniquement les clés enregistrées', () => {
    expect(isEngineId('bmw')).toBe(true)
    expect(isEngineId('toyota')).toBe(true)
    expect(isEngineId('lamborghini')).toBe(true)
    expect(isEngineId('m4')).toBe(true)
    expect(isEngineId('dacia')).toBe(true)
    expect(isEngineId('renault')).toBe(true)
    for (const id of ['toString', '__proto__', null, [], ['toyota'], '']) expect(isEngineId(id)).toBe(false)
  })
  it('retrouve chaque sélection, sans mélanger les pièces ni poursuivre la lecture', () => {
    const desk = createWorkbench()
    const { id, state, selected, mountedCount, angle } = desk
    expect(id.value).toBe('bmw')
    desk.changeCylinder(6)
    desk.select('piston6')
    desk.seek(244)
    state.value.speed = 2
    desk.togglePart('piston')
    desk.play()
    expect(mountedCount.value).toBe(154)
    desk.switchEngine('toyota')
    expect(mountedCount.value).toBe(108)
    expect(state.value.cyl).toBe(1)
    expect(state.value.mode).toBe('full')
    expect(selected.value.id).toBe('intake')
    expect(state.value.speed).toBe(1)
    desk.changeCylinder(6)
    expect(state.value.cyl).toBe(1)
    desk.changeCylinder(4)
    desk.bulk(true, true)
    expect(mountedCount.value).toBe(92)
    expect(state.value.removed.has('piston4')).toBe(true)
    expect(state.value.removed.has('piston1')).toBe(false)
    desk.switchEngine('bmw')
    expect(state.value.cyl).toBe(6)
    expect(state.value.playing).toBe(false)
    expect(state.value.mode).toBe('cut')
    expect(angle.value).toBe(244)
    expect(desk.gone.value).toBe(true)
    expect(state.value.speed).toBe(2)
    desk.reset()
    expect(mountedCount.value).toBe(155)
    desk.switchEngine('toyota')
    expect(mountedCount.value).toBe(92)
    expect(state.value.cyl).toBe(4)
  })
  it('distingue la soupape de recirculation de la wastegate de la Mégane', () => {
    const lab = createWorkbench()
    lab.switchEngine('renault')
    const { parts } = engines.renault
    expect(parts.bypass!.search).toContain(normalize('dump valve'))
    expect(parts.wastegate!.search).not.toContain(normalize('dump valve'))
    lab.select('bypass')
    lab.togglePart('bypass')
    expect(lab.gone.value).toBe(true)
    lab.select('wastegate')
    expect(lab.gone.value).toBe(false)
    expect(lab.mountedCount.value).toBe(118)
  })
  it('ne partage aucun état entre deux visites', () => {
    const first = createWorkbench(),
      second = createWorkbench()
    first.bulk(true)
    first.switchEngine('toyota')
    expect(second.id.value).toBe('bmw')
    expect(second.mountedCount.value).toBe(155)
  })
})
const counts = {
  bmw: 155,
  toyota: 108,
  renault: 119,
  lamborghini: 234,
  m4: 152,
  dacia: 120,
  'porsche-356': 80,
  'porsche-917': 181,
  'porsche-rs': 113,
  'porsche-930': 117,
  'porsche-gt': 209,
  'porsche-gt3': 138,
  'ferrari-250': 173,
  'ferrari-365': 175,
  'ferrari-tr': 238,
  'ferrari-f40': 181,
  'ferrari-458': 171,
  'ferrari-laf': 234,
  'audi-quattro': 101,
  'audi-rs2': 124,
  'audi-rs4': 171,
  'audi-r8': 207,
  'audi-tt': 130,
  'audi-rs6': 177,
  'mercedes-300sl': 108,
  'mercedes-190': 103,
  'mercedes-600': 238,
  'mercedes-e55': 162,
  'mercedes-c63': 170,
  'mercedes-gts': 180,
}
it('sépare le compresseur mécanique du M 113 et la boîte automatique', () => {
  const lab = createWorkbench()
  lab.switchEngine('mercedes-e55')
  expect(lab.engine.value.parts.screws!.search).not.toContain('turbo')
  lab.select('superClutch')
  expect(lab.state.value.face).toBe('drive')
  expect(lab.state.value.transmission).toBe(false)
  lab.select('screws')
  expect(lab.state.value.mode).toBe('cut')
  expect(markers(lab).find((m) => m.active)?.text).toBe('Vis du compresseur')
  lab.select('plugB8')
  expect(lab.currentKey.value).toBe('plugB8')
  lab.select('clutch')
  expect(lab.state.value.transmission).toBe(true)
})
it('retrouve les deux systèmes d’injection et la distribution arrière de la TT RS', () => {
  const lab = createWorkbench()
  lab.switchEngine('audi-tt')
  expect(lab.engine.value.parts.mpi!.search).toContain(normalize('injection indirecte'))
  expect(lab.engine.value.parts.injector!.title).toContain('FSI')
  lab.select('timingCover')
  expect(lab.state.value.face).toBe('fly')
  lab.select('intermediate')
  expect(lab.state.value.face).toBe('chains')
  expect(lab.state.value.mode).toBe('cut')
  expect(markers(lab).some((m) => m.active && m.id === 'intermediate')).toBe(true)
})

for (const id of Object.keys(engines) as (keyof typeof engines)[]) {
  const model = engines[id]
  function setup() {
    const lab = createWorkbench()
    lab.switchEngine(id)
    return lab
  }
  describe(model.code, () => {
    it('conserve les correspondances entre les pièces, les repères et les vues', () => {
      const lab = setup()
      expect(new Set(model.keys).size).toBe(model.keys.length)
      expect(model.keys).toHaveLength(counts[id])
      for (const face of ['intake', 'fly', 'out', 'drive'] as const) {
        lab.preset(face)
        expect(markers(lab).every((m) => model.keys.includes(m.key))).toBe(true)
        expect(lab.selected.value).toBeTruthy()
      }
      expect(model.parts.pipe!.search).toContain(normalize('échappement'))
      expect(model.parts.barrel!.search).toContain(normalize('bloc moteur'))
      expect(model.parts.casing!.search).toContain(normalize('carter moteur'))
      lab.select('piston2', 'scene')
      expect(lab.state.value.cyl).toBe(2)
      lab.select('chain')
      expect(lab.state.value.mode).toBe('cut')
      expect(lab.state.value.face).toBe('chains')
      lab.select('pipe')
      lab.turn()
      expect(lab.state.value.showExhaust).toBe(false)
      expect(lab.selected.value.id).toBe('piston')
      expect(lab.state.value.removed.size).toBe(0)
    })
    it('monte la boîte depuis la liste et conserve le rapport pendant le démontage', () => {
      const lab = setup()
      lab.select('gearbox')
      expect(lab.state.value.transmission).toBe(true)
      expect(lab.state.value.mode).toBe('full')
      expect(model.parts.gearbox!.search).toContain('boitedevitesse')
      lab.select('clutch')
      expect(lab.state.value.mode).toBe('cut')
      const top = lab.gearbox.value.ratios.length
      lab.shift(top)
      lab.shift(top + 1)
      expect(lab.state.value.gear).toBe(top)
      lab.togglePart('clutch')
      expect(lab.gone.value).toBe(true)
      lab.setTransmission(false)
      expect(lab.state.value.removed.has('clutch')).toBe(true)
      lab.togglePart('clutch')
      expect(lab.state.value.transmission).toBe(true)
      expect(lab.state.value.gear).toBe(top)
      lab.isolate()
      expect(lab.state.value.isolated).toBe('clutch')
      lab.reset()
      expect(lab.state.value.transmission).toBe(false)
      expect(lab.state.value.gear).toBe(1)
    })
    it('suit le cylindre étudié sur 720° et interrompt le défilement dans la bibliothèque', () => {
      const lab = setup()
      for (let n = 1; n <= model.count; n++) {
        lab.changeCylinder(n)
        for (const [phase, stroke] of strokes.entries()) {
          lab.seek(stroke.angle)
          expect(lab.phase.value).toBe(phase)
          expect(lab.angle.value).toBe(stroke.angle)
        }
        lab.seek(720)
        expect(lab.phase.value).toBe(3)
        expect(lab.angle.value).toBe(720)
        lab.step(1)
        expect(lab.phase.value).toBe(0)
        lab.seek(0)
        lab.play()
        lab.advance(0.1)
        expect(lab.angle.value).toBe(9)
        lab.panel.value = 'videos'
        lab.advance(0.1)
        expect(lab.angle.value).toBe(9)
        lab.panel.value = null
      }
    })
    it('isole uniquement une pièce montée et conserve la recherche au démontage', () => {
      const lab = setup()
      lab.state.value.query = 'piston'
      lab.select('piston1')
      lab.isolate()
      expect(lab.state.value.isolated).toBe('piston1')
      lab.changeCylinder(2)
      expect(lab.state.value.isolated).toBe('piston2')
      lab.togglePart('piston')
      lab.isolate()
      expect(lab.state.value.isolated).toBeNull()
      expect(lab.state.value.query).toBe('piston')
      lab.select('rod2', 'scene')
      expect(lab.state.value.query).toBe('')
      lab.bulk(true)
      expect(lab.mountedCount.value).toBe(0)
      lab.bulk(false)
      expect(lab.mountedCount.value).toBe(model.keys.length)
    })
  })
}
