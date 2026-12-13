// @vitest-environment happy-dom
import { it, expect, afterEach } from 'vitest'
import { mount, enableAutoUnmount } from '@vue/test-utils'
import EngineSwitcher from '../app/components/EngineSwitcher.vue'
import { engines, type EngineId } from '../app/domain/engines'
enableAutoUnmount(afterEach)

async function open(current?: EngineId) {
  const menu = mount(EngineSwitcher, { props: { current }, attachTo: document.body })
  await menu.get('.switch-trigger').trigger('click')
  return menu
}
it('propose chaque moteur une fois, marque le moteur en cours et envoie seulement les changements', async () => {
  const menu = await open('toyota')
  const entries = menu.findAll('.engine-item')
  expect(entries).toHaveLength(30)
  expect(entries.map((entry) => entry.get('strong').text()).sort()).toEqual(
    Object.values(engines)
      .map((model) => model.name)
      .sort(),
  )
  expect(entries[0]!.text()).toContain('1ZZ-FE')
  expect(entries[0]!.attributes('aria-pressed')).toBe('true')
  await entries[0]!.trigger('click')
  expect(menu.emitted('select')).toBeUndefined()
  await menu.get('.switch-trigger').trigger('click')
  await menu.get('input').setValue('M54B30')
  await menu.get('.engine-item').trigger('click')
  expect(menu.emitted('select')).toEqual([['bmw']])
  expect(menu.get('.switch-trigger').attributes('aria-expanded')).toBe('false')
})
it('synchronise les filtres ordinateur et téléphone, Mercedes-AMG comprise', async () => {
  const menu = await open()
  expect(menu.find('.engine-item[aria-pressed=true]').exists()).toBe(false)
  const buttons = menu.findAll('.brand-filters button')
  expect(buttons.map((b) => b.text().replace(/\d+$/, '').trim())).toEqual([
    'Toutes les marques',
    'Audi',
    'BMW',
    'Dacia',
    'Ferrari',
    'Lamborghini',
    'Mercedes',
    'Porsche',
    'Renault',
    'Toyota',
  ])
  await buttons.find((b) => b.text().includes('Mercedes'))!.trigger('click')
  expect(menu.get('select').element.value).toBe('Mercedes')
  expect(menu.findAll('.engine-item')).toHaveLength(6)
  await menu.get('input').setValue('V8')
  expect(menu.findAll('.engine-item')).toHaveLength(3)
  expect(menu.get('.engine-results').text()).toContain('Mercedes-AMG GT S')
  await menu.get('select').setValue('Porsche')
  expect(menu.get('.brand-filters [aria-pressed=true]').text()).toContain('Porsche')
  expect(menu.find('.engine-item').exists()).toBe(false)
  await menu.get('.empty-results button').trigger('click')
  expect(menu.get('input').element.value).toBe('')
  expect(menu.findAll('.engine-item')).toHaveLength(30)
})
it.each([
  ['megane', 'renault'],
  ['1zz fe', 'toyota'],
  ['TT RS', 'audi-tt'],
  ['Mercedes-Benz c63', 'mercedes-c63'],
  ['m113', 'mercedes-e55'],
  ['911 930', 'porsche-930'],
] as const)('retrouve %s sans tenir compte des accents, de la casse et des espaces', async (query, key) => {
  const menu = await open()
  const input = menu.get('input')
  await input.setValue(query)
  expect(menu.findAll('.engine-item')).toHaveLength(1)
  await input.trigger('keydown', { key: 'Enter' })
  expect(menu.emitted('select')).toEqual([[key]])
})
it('rejoint la grille au clavier et rend le focus à la fermeture', async () => {
  const menu = await open('bmw')
  const input = menu.get('input')
  expect(document.activeElement).toBe(input.element)
  await input.trigger('keydown', { key: 'ArrowDown' })
  const entries = menu.findAll('.engine-item')
  expect(document.activeElement).toBe(entries[0]!.element)
  await entries[0]!.trigger('keydown', { key: 'ArrowRight' })
  expect(document.activeElement).toBe(entries[1]!.element)
  await menu.get('#engine-list').trigger('cancel')
  expect(document.activeElement).toBe(menu.get('.switch-trigger').element)
  expect(menu.find('#engine-list').exists()).toBe(false)
})
