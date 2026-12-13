import type { Mode } from '../../domain/engines'
export interface Point {
  x: number
  y: number
}
export function labelLayout<PartId extends string>(
  parts: Record<PartId, { mark: string; title: string }>,
  priorities: Record<Mode, PartId[]>,
) {
  return function labels(
    points: Partial<Record<PartId, Point>>,
    w: number,
    h: number,
    mode: Mode,
    selected: PartId,
    group: boolean,
  ) {
    const narrow = w < 730
    const gap = narrow ? 32 : 38
    const limit = Math.max(2, Math.min(narrow ? 4 : 6, Math.floor((h - 62) / gap)))
    const keys = new Set([selected, ...(group ? (Object.keys(points) as PartId[]) : priorities[mode])])
    const entries = Array.from(keys).flatMap((key) => {
      const p = points[key]
      if (!p || p.x < 0 || p.y < 0 || p.x > w || p.y > h) return []
      return [{ ...p, key, active: key === selected, label: parts[key].title, mark: parts[key].mark }]
    })
    return [false, true].flatMap((right) => {
      const side = entries
        .filter((p) => right === p.x > w * (mode === 'exploded' && !group ? 0.46 : 0.5))
        .slice(0, limit)
        .sort((a, b) => a.y - b.y)
      let last = -gap
      return side.map((p, i) => {
        const y = Math.min(h - 22 - gap * (side.length - i - 1), Math.max(20, p.y, last + gap))
        last = y
        const inset = narrow ? 16 : 21
        const edge = right ? w - inset : inset
        const compact = narrow || Math.abs(p.x - edge) < (p.mark.length === 1 ? 135 : 175)
        const end = edge + (right ? -1 : 1) * (compact ? 26 : Math.min(168, 42 + p.label.length * 6.2))
        const elbow = end + (p.x - end) * 0.39
        return {
          ...p,
          top: y,
          edge,
          right,
          compact,
          path: 'M' + p.x + ',' + p.y + ' L' + elbow + ',' + y + ' H' + edge,
        }
      })
    })
  }
}
