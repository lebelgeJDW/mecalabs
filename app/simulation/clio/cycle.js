// Crank angle zero is firing TDC on cylinder 1. Valve events use ideal strokes.
export const firingOrder = [1, 3, 4, 2]
export const period = 4 * Math.PI
export const phases = ['Détente', 'Échappement', 'Admission', 'Compression']
export function phaseAt(angle, i) {
  return (((angle - firingOrder.indexOf(i + 1) * Math.PI) % period) + period) % period
}
export function liftAt(phase, intake) {
  const u = phase - (intake ? 2 : 1) * Math.PI
  return u > 0 && u < Math.PI ? 9 * Math.sin(u) ** 2 : 0
}
export const axis = -1237,
  yCrank = 366,
  offset = -102
export const cylinderZ = (i) => offset + (1.5 - i) * 95
