import { driveParts, keyFor, type Face } from './engines'
import type { Workbench } from '../composables/useWorkbench'
type Viewer = ReturnType<typeof import('../simulation/core/viewport.js').viewport>
const short: Record<string, string> = {
  intake: 'Admission',
  fan: 'Turbine',
  cooler: 'Échangeur',
  oilTank: 'Réservoir d’huile',
  carburetors: 'Carburateurs',
  generator: 'Dynamo',
  shroud: 'Coiffe',
  pumps: 'Pompe',
  runners: 'Conduits',
  throttle: 'Papillons',
  gearbox: 'Boîte de vitesses',
  bell: 'Cloche',
  clutch: 'Embrayage',
  primary: 'Pignons',
  secondary: 'Sortie',
  evenClutch: 'Rapports pairs',
  pressure: 'Diaphragme',
  cover: 'Cache moteur',
  airDuct: 'Conduit d’air',
  fly: 'Volant moteur',
  pipe: 'Échappement',
  chain: 'Distribution',
  plug: 'Bougie',
  water: 'Pompe à eau',
  timingCover: 'Carter de distribution',
  turbo: 'Turbo',
  compressor: 'Compresseur',
  bypass: 'Recirculation',
  phaser: 'Déphaseur',
  catB: 'Catalyseur 2',
  shield: 'Écran thermique',
  camL: 'Arbre à cames',
  intermediate: 'Arbre intermédiaire',
  ancillary: 'Chaîne auxiliaire',
  mpi: 'Injection MPI',
}
const m113Labels: Record<string, string> = {
  intake: 'Compresseur',
  screws: 'Vis du compresseur',
  throttle: 'Papillon',
  superClutch: 'Embrayage du compresseur',
  superBelt: 'Courroie du compresseur',
  plug: 'Bougie A',
}
const s58Labels: Record<string, string> = {
  turbo: 'Turbo avant',
  turboB: 'Turbo arrière',
  fly: 'Plateau',
  upper: 'Chaîne de pompe',
  guides: 'Patins',
  catB: 'Catalyseur arrière',
}
const dokkerLabels: Record<string, string> = {
  oilCap: 'Huile',
  upper: 'Chaîne de pompe',
  guides: 'Patins',
  charge: 'Suralimentation',
  wastegate: 'Wastegate',
  pumps: 'Pompe HP',
}
const intakeParts = new Set([
  'intake',
  'airDuct',
  'throttle',
  'dipstick',
  'alternator',
  'rail',
  'oilFilter',
  'harness',
  'disa',
])
export function markers({ state, engine, gearbox }: Workbench) {
  const s = state.value,
    m = engine.value
  if (!s.marks || s.isolated || s.mode === 'exploded') return []
  const cut = s.mode === 'cut'
  const dokker = m.id === 'dacia'
  const s58 = m.id === 'm4'
  const labels = dokker ? dokkerLabels : s58 ? s58Labels : m.id === 'mercedes-e55' ? m113Labels : undefined
  const secondBank = s.cyl > m.bankSize
  const circuit = m.banks[Math.floor(((s.cyl - 1) * m.banks.length) / m.count)]
  const pipe = circuit?.find((key) => key.startsWith('pipe')) ?? 'pipe'
  const views: Record<Face, string[]> = {
    drive: [...m.driveTags],
    out: [...m.outTags],
    fly: [...m.flyTags],
    intake: m.intakeTags
      ? [...m.intakeTags]
      : dokker
        ? ['oilCap', 'intake', 'alternator', 'charge']
        : s58
          ? ['cover', 'intake', 'alternator', 'cooler']
          : m.id === 'lamborghini'
            ? ['throttle', 'intake', 'oilFilter', 'cover']
            : ['cover', 'intake', 'alternator', 'airDuct'],
    chains:
      dokker || s58
        ? ['camL', 'chain', 'upper', 'guides']
        : [
            m.parts.upper ? 'upper' : m.parts.camR ? 'camR' : 'crank',
            'chain',
            m.parts.intermediate
              ? 'intermediate'
              : m.parts.ancillary
                ? 'ancillary'
                : m.id === 'mercedes-gts'
                  ? 'crank'
                  : 'pulley',
            m.parts.phaser ? 'phaser' : 'camL',
          ],
  }
  const ids =
    cut && s.face !== 'chains'
      ? [
          'plug',
          s.selected,
          s.showExhaust && !s.removed.has(pipe) ? pipe : 'crank',
          secondBank && m.parts.upper ? 'upper' : 'chain',
        ]
      : views[s.face]
  if (s.transmission) {
    const focus = Object.hasOwn(m.transmission, s.selected) ? s.selected : cut ? 'clutch' : 'gearbox'
    const motor =
      focus === s.selected ? (cut ? 'piston' : s.face === 'out' ? 'pipe' : 'intake') : s.selected
    if (cut) ids.splice(0, ids.length, focus, 'secondary', 'crank', motor)
    else if (s.face === 'out') ids.splice(0, ids.length, motor, focus, 'bell', 'cover')
    else ids.splice(0, ids.length, motor, focus, 'cover', 'bell')
  }
  const visible =
    cut ||
    {
      drive: driveParts.has(s.selected),
      fly: false,
      chains: true,
      intake: !m.hotSide.has(s.selected),
      out: !intakeParts.has(s.selected),
    }[s.face]
  if (!s.transmission && visible && !ids.includes(s.selected)) ids[1] = s.selected
  return ids
    .map((id, i) => ({
      i,
      id,
      key: keyFor(id, s.cyl),
      active: id === s.selected,
      followAnchor: !!m.intakeTags && s.face === 'intake' && !cut && !s.transmission,
      text:
        (s.transmission && id === 'clutch'
          ? m.parts.converter
            ? 'noLockup' in gearbox.value
              ? 'Disques'
              : 'Pontage'
            : m.parts.evenClutch
              ? 'Impairs'
              : 'Embrayage'
          : undefined) ??
        (s.transmission && id === 'primary' && m.parts.converter ? 'Trains' : undefined) ??
        labels?.[id] ??
        (id === 'cover' && m.intakeTags ? m.parts[id]?.title : undefined) ??
        (m.id === 'lamborghini' && id === 'cover' ? 'Plaque V12' : short[id]) ??
        m.parts[id]?.title ??
        id,
    }))
    .filter(({ i, key, id }) => ids.indexOf(id) === i && !s.removed.has(key) && m.parts[id])
    .sort((a, b) => Number(b.active) - Number(a.active))
}
export type Marker = ReturnType<typeof markers>[number]
export function placeMarkers(view: Viewer, tags: Marker[], host: HTMLElement, face: Face, cut: boolean) {
  const stage = host.parentElement!,
    w = stage.clientWidth,
    h = stage.clientHeight
  const used: { y: number; right: boolean }[] = []
  return tags.flatMap((tag) => {
    const { i, active, id } = tag
    const body = view.engine.bodies.get(tag.key)
    if (!body?.base.visible || !body.pivot.visible || (!active && w < 740)) return []
    const p = view.project(view.engine.anchor(body))
    const x = Math.round(p.x + host.offsetLeft),
      y = Math.round(p.y + host.offsetTop)
    if (p.z > 1 || x < 6 || x > w - 6 || y < 7 || y > h - 9) return []
    const right = tag.followAnchor
      ? x > w / 2
      : cut
        ? i === 3 || (i === 1 && x > w * 0.535)
        : face === 'fly'
          ? i >= 2
          : face === 'out'
            ? i === 0 || i === 3
            : i === 1 || i === 3
    const width = Math.ceil(tag.text.length * 6.6 + 27)
    if (w < 600 && width > 110) return []
    const left = Math.round(right ? w - Math.max(17, w * 0.04) - width : Math.max(17, w * 0.05))
    const end = right ? left : left + width,
      dir = right ? 1 : -1,
      length = (end - x) * dir
    let cy = active
      ? Math.max(98, Math.min(0.72 * h, y + (y > h * 0.55 ? 18 : -16)))
      : h * ([0.235, 0.47, 0.742, 0.323][i] ?? 0.56)
    if (!cut && face === 'drive') cy = h * ([0.293, 0.471, 0.703, 0.369][i] ?? 0.52)
    if (!cut && face === 'out' && !active) cy = h * ([0.187, 0.482, 0.68, 0.336][i] ?? 0.52)
    if (cut && face === 'chains') cy = h * ([0.225, 0.464, 0.757, 0.358][i] ?? 0.52)
    if (id === 'pipe') cy = h * (cut ? 0.565 : 0.682)
    if (length < 23) return []
    const free = (row: number) => !used.some((t) => t.right === right && Math.abs(t.y - row) < 43)
    if (tag.followAnchor) {
      // Place labels next to the projected parts, reserving space for the title and camera buttons.
      const start = Math.round(Math.max(114, Math.min(y, 0.72 * h)))
      const row = [0, -1, 1, -2, 2, -3, 3, -4, 4]
        .map((step) => start + step * 44)
        .find((pos) => pos >= 108 && pos < h * 0.75 && free(pos))
      if (row === undefined) return []
      cy = row
    } else {
      cy = Math.round(cy)
      if (!free(cy)) return []
    }
    used.push({ y: cy, right })
    const elbow = end - dir * Math.min(0.55 * length, Math.max(34, length * 0.35))
    return [
      {
        ...tag,
        x,
        y,
        d: 'M' + x + ' ' + y + ' L' + Math.round(elbow) + ' ' + cy + ' H' + end,
        style: { left: left + 'px', top: cy - 15 + 'px', width: width + 'px' },
      },
    ]
  })
}
export function cameraAxes(view: Viewer) {
  const matrix = view.camera.matrixWorldInverse.elements
  return ['X', 'Y', 'Z']
    .map((name, i) => ({
      name,
      color: ['#ed785e', '#87d887', '#64b9ff'][i],
      x: matrix[i * 4]!,
      y: -matrix[i * 4 + 1]!,
      z: matrix[i * 4 + 2]!,
    }))
    .sort((a, b) => a.z - b.z)
}
