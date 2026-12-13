import { it, expect } from 'vitest'
import { createCarburetor } from '../app/composables/useCarburetor'
import { parts, partIds } from '../app/simulation/sha/catalog'
import { labels } from '../app/simulation/sha/labels'

it('retrouve tous les composants par leur repère et chaque kit par son numéro', () => {
  const desk = createCarburetor()
  expect(partIds).toHaveLength(38)
  for (const key of partIds) {
    desk.state.query = parts[key].mark
    expect(desk.results.value).toEqual([key])
  }
  for (const [term, expected] of [
    ['44', ['bowlScrewA', 'bowlScrewB']],
    ['1486.68', ['jet']],
    ['guillotine', ['slide']],
    ['vis de ralenti', ['idle']],
    ['53045', ['chokeSpring', 'chokePivot']],
    ['3,5 g', ['float']],
  ] as const) {
    desk.state.query = term
    expect(desk.results.value).toEqual(expected)
  }
})
it('préserve les déposes et permet le retour au montage après un isolement', () => {
  const lab = createCarburetor()
  lab.setGroup('bowl')
  expect(lab.visible.value).toHaveLength(8)
  lab.inspect('bowlScrewA')
  lab.isolate()
  expect(lab.visible.value).toEqual(['bowlScrewA'])
  lab.toggle('bowlScrewA')
  expect(lab.state.isolated).toBeNull()
  expect(lab.visible.value).toContain('bowlScrewB')
  lab.setMode('full')
  expect(lab.visible.value).toHaveLength(37)
  lab.inspect('needle')
  expect(lab.state.mode).toBe('exploded')
  lab.change(-200)
  expect(lab.state.gap).toBe(0)
  lab.reset()
  expect(lab.state.gap).toBe(100)
  expect(lab.visible.value).toHaveLength(38)
})
it('garde le repère actif dans le cadre et espace les étiquettes sur mobile', () => {
  const points = Object.fromEntries(partIds.map((key) => [key, { x: 48, y: 210 }]))
  const tags = labels(points, 320, 240, 'exploded', 'clip', false)
  expect(tags.some((t) => t.active)).toBe(true)
  tags.forEach((tag, i) => {
    expect(tag.top).toBeGreaterThan(14)
    expect(tag.top).toBeLessThan(226)
    if (i) expect(tag.top - tags[i - 1]!.top).toBeGreaterThanOrEqual(30)
  })
})
