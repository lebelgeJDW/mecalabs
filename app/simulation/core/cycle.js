// All positions are in the native scale of the chosen model.
export const commonParts = {
  plug: [
    'Bougie d’allumage',
    'Entre ses électrodes, une étincelle enflamme le mélange d’air et d’essence en fin de compression. La combustion fait monter la pression dans le cylindre.',
    [0, 4.2, 0],
    [0, 7.67, 0.17],
  ],
  inlet: [
    'Soupape d’admission A',
    'Elle s’ouvre pendant la descente du piston pour laisser entrer le mélange d’air et d’essence. Elle se referme pour permettre la compression.',
    [-0.375, 2.4, -3],
    [0, 0.4, 0.06],
  ],
  outlet: [
    'Soupape d’échappement A',
    'Elle s’ouvre à la fin de la détente. En remontant, le piston chasse les gaz brûlés vers le collecteur d’échappement.',
    [-0.375, 2.4, 3],
    [0, 0.4, 0.06],
  ],
  seal: [
    'Joint de culasse',
    'Serré entre le bloc et la culasse, il empêche les gaz sous pression de s’échapper par le plan de joint.',
    [0, 1.5, -3.2],
    [1.36, 5.25, 0.04],
  ],
  head: [
    'Culasse',
    'Elle ferme les cylindres et forme le toit de chaque chambre de combustion. Elle accueille les bougies, les soupapes et les conduits de gaz.',
    [0, 2.3, -3.2],
    [1.4, 5.72, 0.05],
  ],
  injector: [
    'Injecteur d’essence',
    'Il dose et pulvérise l’essence dans l’air du conduit d’admission. Ce moteur utilise une injection indirecte et un allumage par bougie.',
    [0, 3, -4.2],
    [0, 0.45, 0.17],
  ],
  springL: [
    'Ressort d’admission A',
    'Quand la came cesse d’appuyer sur la soupape d’admission, ce ressort la ramène sur son siège et maintient le conduit fermé.',
    [-0.375, 3.5, -3.5],
    [0, 0.34, 0.2],
  ],
  springR: [
    'Ressort d’échappement A',
    'Ce ressort se comprime à l’ouverture de la soupape d’échappement. Il la referme à la fin de l’évacuation des gaz.',
    [-0.375, 3.5, 3.5],
    [0, 0.34, 0.2],
  ],
  casing: [
    'Carter moteur',
    'Il entoure le vilebrequin et supporte ses paliers. Il ferme le bas du bloc au-dessus du réservoir d’huile.',
    [0, -4.35, -1.6],
    [1.4, -1.8, 1.8],
  ],
  inletB: [
    'Soupape d’admission B',
    'Elle s’ouvre pendant la descente du piston pour laisser entrer le mélange d’air et d’essence. Elle se referme pour permettre la compression.',
    [0.375, 2.4, -3],
    [0, 0.4, 0.06],
  ],
  outletB: [
    'Soupape d’échappement B',
    'Elle s’ouvre à la fin de la détente. En remontant, le piston chasse les gaz brûlés vers le collecteur d’échappement.',
    [0.375, 2.4, 3],
    [0, 0.4, 0.06],
  ],
  springLB: [
    'Ressort d’admission B',
    'Quand la came cesse d’appuyer sur la soupape d’admission, ce ressort la ramène sur son siège et maintient le conduit fermé.',
    [0.375, 3.5, -3.5],
    [0, 0.34, 0.2],
  ],
  springRB: [
    'Ressort d’échappement B',
    'Ce ressort se comprime à l’ouverture de la soupape d’échappement. Il la referme à la fin de l’évacuation des gaz.',
    [0.375, 3.5, 3.5],
    [0, 0.34, 0.2],
  ],
}
export const phases = [
  ['Admission', 'En descendant, le piston aspire le mélange par les deux soupapes d’admission.', 102],
  ['Compression', 'Le piston remonte et comprime le mélange, les quatre soupapes fermées.', 296],
  ['Combustion', 'La bougie enflamme le mélange. Les gaz se détendent et repoussent le piston.', 428],
  ['Échappement', 'Le piston expulse les gaz brûlés par les deux soupapes d’échappement.', 627],
]
export const repeated = new Set(
  'plug plugB inlet outlet piston rings pin rod liner injector springL springR inletB outletB springLB springRB coil'.split(
    ' ',
  ),
)

export function createCycle({
  firingOrder,
  pitch,
  rotation,
  radius,
  length,
  maxLift = [0.235, 0.235],
  fromFlywheel = false,
}) {
  const count = firingOrder.length
  const phaseOffset = (n) => firingOrder.indexOf(n) * (720 / count)
  const localAngle = (global, n) => (((global - phaseOffset(n)) % 720) + 720) % 720
  const centerX = (n) => ((count + 1) / 2 - n) * pitch * (fromFlywheel ? -1 : 1)
  function mechanism(angle) {
    const rad = (angle * Math.PI) / 180

    const x = rotation * radius * Math.sin(rad),
      y = radius * Math.cos(rad)
    return {
      x,
      y,
      pinY: y + Math.sqrt(length ** 2 - x ** 2),
      rodAngle: Math.asin(x / length),
      rad,
      lifts: [0, 540].map((a, i) =>
        angle > a && angle < a + 180 ? maxLift[i] * Math.sin(((angle - a) * Math.PI) / 180) ** 2 : 0,
      ),
    }
  }

  return {
    count,
    rotation,
    pitch,
    radius,
    length,
    firingOrder,
    centerX,
    localAngle,
    maxLift,
    phaseOffset,
    mechanism,
  }
}

// Hidden by a closed block. Timing chains are behind a separate cover.
export const enclosed = new Set(
  'piston pin rings liner rod crank camL camR camLB camRB plug plugB inlet inletB outlet outletB springL springLB springR springRB'.split(
    ' ',
  ),
)
