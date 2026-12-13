import { viewport } from '../app/simulation/clio/viewport.js'
import { evaluateCircuit, silhouette } from '../app/simulation/clio/circuits.ts'
import { motorCut, partIds } from '../app/simulation/clio/catalog.ts'

const limit = (x) => Math.max(0, Math.min(1, x))
const smooth = (x) => 0.5 - 0.5 * Math.cos(Math.PI * limit(x))
function sequence(t) {
  const u = (a, b) => smooth((t - a) / (b - a))
  const roll = Math.min(t, 6) * 1.13
  const shot = (direction, distance, target = [0, 572, 0]) => ({ direction, distance, target })
  const base = { hood: 0, hatch: 0, doors: 0, gap: 0, angle: t * 2 * Math.PI, roll, mode: 'full' }
  if (t < 7) {
    const a = -1.05 + 1.98 * u(-1, 7.8)
    return {
      ...base,
      chapter: 0,
      shot: shot(
        [Math.sin(a), 0.22 + 0.12 * Math.cos(1.7 * a), Math.cos(a)],
        6460 + 410 * Math.sin(a * 2) ** 2,
      ),
    }
  }
  if (t < 11) {
    const a = 0.91 - 0.43 * u(7, 11)
    return {
      ...base,
      chapter: 1,
      doors: u(7.5, 9.3),
      hatch: u(7.2, 8.9),
      hood: u(8.05, 9.7),
      shot: shot([Math.sin(a), 0.33, Math.cos(a)], 6800 + 970 * u(7, 9.5), [0, 592 + 166 * u(7, 9.5), 0]),
    }
  }
  if (t < 14.5) {
    const a = u(10.2, 15.2)
    return {
      ...base,
      chapter: 2,
      doors: 1,
      steer: 0.13 * Math.sin((t - 11) * 1.5),
      shot: shot([0.28 + 0.28 * a, 0.3, 1], 3080 - 345 * a, [-241, 763, 236]),
    }
  }
  if (t < 18) {
    const a = u(13.6, 18.9)
    return {
      ...base,
      chapter: 3,
      hood: 1,
      shot: shot([-1, 1.05 + 0.28 * a, 0.35 - 0.6 * a], 2510 - 266 * a, [-1223, 536, -72]),
    }
  }
  if (t < 22) {
    const a = u(17, 22.5)
    return {
      ...base,
      chapter: 4,
      mode: 'cut',
      assembly: 'motor',
      visible: motorCut,
      shot: shot([-1, 0.18, 0.45 - 1.12 * a], 1910 - 92 * a, [-1237, 437, -105]),
    }
  }
  if (t < 25) {
    const b = evaluateCircuit('lights', t > 22.35, new Set())
    const a = u(21.3, 25.7)
    return {
      ...base,
      chapter: 5,
      assembly: 'electric',
      context: silhouette,
      power: b.live,
      visible: b.route,
      shot: shot([-0.63 + 0.61 * a, 1.05 - 0.35 * a, 1], 7550, [0, 436, 0]),
    }
  }
  const gap = u(25, 26.8) * (1 - u(27.5, 29.52))
  const a = -0.28 - 0.53 * u(22, 30)
  return {
    ...base,
    chapter: 6,
    mode: gap ? 'exploded' : 'full',
    gap,
    shot: shot([Math.sin(a), 0.28 + 0.22 * gap, Math.cos(a)], 6950 + 6120 * gap, [0, 587 + 165 * gap, 0]),
  }
}
const chapters = [
  ['Renault Clio Williams', 'Bleu Sport 449    /    Speedline 15 pouces'],
  ['La trois-portes', 'Capot, portes et hayon articulés'],
  ['Le poste de conduite', 'Cadrans bleus et sièges semi-baquets'],
  ['Le deux litres F7R', '1 998 cm³    /    16 soupapes    /    150 ch'],
  ['Le cycle à quatre temps', 'Deux arbres à cames    /    Ordre d’allumage 1 – 3 – 4 – 2'],
  ['Le circuit 12 V', 'Éclairage    /    Batterie, fusibles et faisceaux'],
  ['La vue éclatée', partIds.length + ' éléments démontables'],
]
export function init() {
  const view = viewport(document.querySelector('main'), () => {}, true)
  const film = document.createElement('canvas')
  const w = (film.width = 1600),
    h = (film.height = 900)
  const ctx = film.getContext('2d')
  const shade = ctx.createRadialGradient(787, 406, 42, 798, 439, 911)
  shade.addColorStop(0, '#39434f')
  shade.addColorStop(0.64, '#18202b')
  shade.addColorStop(1, '#0c1018')
  const gradient = ctx.createLinearGradient(0, 640, 0, h)
  gradient.addColorStop(0, '#070d1600')
  gradient.addColorStop(1, '#070d16fe')
  const header = ctx.createLinearGradient(0, 0, 0, 144)
  header.addColorStop(0, '#070d16e0')
  header.addColorStop(1, '#070d1600')
  window.draw = (t) => {
    const f = sequence(t)
    view.show({
      ...f,
      view: 'front',
      visible: f.visible ?? view.keys,
    })
    const [title, detail] = chapters[f.chapter]
    ctx.fillStyle = shade
    ctx.fillRect(0, 0, w, h)
    ctx.drawImage(view.el, 0, 0, w, h)
    ctx.fillStyle = header
    ctx.fillRect(0, 0, w, 144)
    ctx.fillStyle = gradient
    ctx.fillRect(0, 640, w, 260)
    ctx.shadowColor = '#080c11'
    ctx.shadowBlur = 15
    ctx.fillStyle = '#ff883e'
    ctx.font = '750 26px Inter'
    ctx.fillText('MécaLab', 59, 62)
    ctx.fillStyle = '#e7eaf0'
    ctx.font = '550 19px Inter'
    ctx.fillText('RENAULT    /    CLIO WILLIAMS    /    1993', 202, 61)
    ctx.textAlign = 'right'
    ctx.fillText('0' + (f.chapter + 1) + '   /   07', 1541, 61)
    ctx.textAlign = 'left'
    ctx.fillStyle = '#ffffff'
    ctx.font = '680 45px Inter'
    ctx.fillText(title, 59, 798)
    ctx.fillStyle = '#cbd3df'
    ctx.font = '460 25px Inter'
    ctx.fillText(detail, 60, 845)
    ctx.shadowBlur = 0
    ctx.fillStyle = '#ff883e'
    ctx.fillRect(0, 895, (w * t) / 30, 5)
    return film.toDataURL('image/jpeg', 0.965).split(',')[1]
  }
}
