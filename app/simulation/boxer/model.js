import { boxerMotion } from './moving.js'
import { boxerBlock, airCooling } from './fixed.js'

export function boxerModel(catalog, accessories) {
  const { top, sign, centerX, span, pushrod, flyX, pulleyX } = catalog
  const { moving, dimensions } = boxerMotion(catalog)
  Object.assign(dimensions, accessories.dimensions, {
    cutParts: ['sump', ...(pushrod ? ['pushrods'] : []), ...(accessories.dimensions?.cutParts ?? [])],
  })
  const block = boxerBlock(catalog, moving, dimensions)
  const cooling = catalog.fan ? airCooling(catalog) : {}
  const exterior = {
    wheels: {},
    coil: block.coil,
    ...cooling,
    ...accessories.exterior,
    rotors: { ...cooling.rotors, ...accessories.exterior.rotors },
  }
  const { exhaustPoints, branch } = accessories.routing
  const routing = {
    exhaustPoints,
    branch(b) {
      return {
        passage(n, side) {
          const x = centerX(n),
            s = sign(n)
          return [
            [x + side * 0.496, -moving.seatZ, s * moving.seatY],
            [x + side * 0.42, -0.94, s * (top + 0.46)],
            [x + side * 0.22, -1.32, s * (top + 0.76)],
            exhaustPoints(n)[0],
          ]
        },
        ...branch(b),
      }
    },
  }
  const hullZ = top + 3.42
  const right = span + 2.3
  const cameraProfile = {
    directions: {
      intake: [1.28, 0.82, -0.71],
      out: [0.99, -0.64, 0.81],
      drive: [1, 0.19, -0.17],
      fly: [-1, 0.16, 0.18],
      cut: [0.18, 1, 0.31],
      cutB: [0.18, 1, -0.31],
      chains: [1, 0.092, 0.037],
      exploded: [0.91, 0.74, -0.7],
    },
    centers: {
      intake: [0.5, 1.58, 0],
      out: [0.95, 0.59, 0],
      fly: [-1.6, 1.47, 0],
      drive: [1.19, 1.42, 0],
      cut: [0, 0, 0],
      chains: [1.3, 0, 0],
      exploded: [0.3, 0.2, 0],
    },
    hull: [
      [flyX, pulleyX, -3.3, 3.3, -1.22, 1.22],
      [-right, right, -1.7, 1.7, -hullZ, hullZ],
    ],
    full: [-1, 1].flatMap((s) => [
      [right, 6.12, 2.4 * s],
      [-right, 6.63, 5.6 * s],
      [3.3, 7.63, 5.8 * s],
      [pulleyX + 1.6, -4.41, 6.2 * s],
    ]),
    tail: catalog.banks.map((_, b) => routing.branch(b).tail.toArray()),
    fit: [pushrod ? 15 : 16.5, 17.4, 19, 21.5, 16],
  }
  return { catalog, dimensions, moving, fixed: block, exterior, routing, cameraProfile }
}
