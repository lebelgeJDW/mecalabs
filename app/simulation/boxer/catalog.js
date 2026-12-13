import { commonParts, createCycle } from '../core/cycle.js'
import { transmissionParts } from '../core/transmissions.js'

// Millimetre dimensions control the stroke, bore, rod and clearance volume.
// The lateral spacing and the bank stagger reserve room for individual throws.
export const mm = 1 / 40
export function boxerCatalog(spec) {
  const count = spec.firingOrder.length
  const pushrod = count === 4
  const modern = spec.id === 'porsche-gt3'
  const fan = !pushrod && !modern
  const pitch = 3.05
  const stagger = 0.64
  const span = ((count / 2 - 1) * pitch) / 2
  const sign = (n) => (n <= count / 2 ? 1 : -1)
  const centerX = (n) => span - ((n - 1) % (count / 2)) * pitch + sign(n) * stagger
  const radius = (spec.stroke * mm) / 2
  const length = spec.length * mm
  const cycle = createCycle({ firingOrder: spec.firingOrder, pitch, radius, length, rotation: -1 })
  const crown = 0.72
  const top = length + radius + crown + (2 * radius) / (spec.compression - 1)
  const flyX = -span - 2.4
  const pulleyX = span + 2.81
  const transmission = transmissionParts(spec.id)
  const decimal = (value) => String(value).replace('.', ',')
  const parts = {
    ...spec.parts,
    ...(fan && {
      fan: [
        'Turbine de refroidissement',
        'La courroie entraîne cette roue axiale qui pulse l’air vers les ailettes des six cylindres.',
        [6, 2, 0],
        [4.92, 4.92, 0],
      ],
      shroud: [
        'Coiffe de ventilation',
        'La coiffe canalise le souffle de la turbine sur les deux rangées de cylindres et leurs culasses.',
        [0, 6, 0],
        [1, 5, 0],
      ],
      alternator: [
        'Alternateur',
        'Il partage son axe avec la turbine. Le vilebrequin fournit ainsi l’énergie de la charge électrique et du refroidissement.',
        [3, 4, 0],
        [4, 3.8, 0],
      ],
      belt: [
        'Courroie de turbine',
        'La courroie trapézoïdale relie la poulie basse à celle de la turbine et de l’alternateur.',
        [6, 0, 0],
        [pulleyX, 2, 0.96],
      ],
    }),
    ...commonParts,
    ...(pushrod
      ? {}
      : {
          injector: [
            'Injecteur d’essence',
            modern
              ? 'L’injecteur pulvérise l’essence directement dans la chambre, séparément de l’air admis par les soupapes.'
              : 'La buse reçoit le carburant dosé mécaniquement et le pulvérise dans le conduit d’admission.',
            [0, 2, -3],
            [0, 0.4, 0],
          ],
        }),
    coil: [
      modern ? 'Bobine individuelle' : 'Capuchon de bougie',
      modern
        ? 'Une bobine par cylindre crée la haute tension qui produit l’étincelle à la bougie.'
        : 'Ce raccord isolant relie la bougie à son fil haute tension, alimenté par l’allumeur.',
      [0, 4, 0],
      [0, top + 2.9, 0],
    ],
    ...(!modern && {
      distributor: [
        'Allumeur et faisceau',
        'Le rotor de l’allumeur distribue successivement la haute tension aux fils de bougies dans l’ordre d’allumage.',
        [0, 4, 3],
        [span + 1.23, 2.2, 2.4],
      ],
    }),
    lid: [
      'Couvre-culasses',
      modern
        ? 'Chaque couvercle protège les deux arbres à cames et ménage les passages des bobines.'
        : 'Les couvercles latéraux retiennent l’huile sur les culbuteurs qui commandent les soupapes.',
      [0, 5, 1],
      [0, 1.3, top + 2.49],
    ],
    head: [
      'Culasses',
      'Les chambres sont fermées par les culasses. Chaque cylindre reçoit ' +
        (modern ? 'quatre' : 'deux') +
        ' soupapes et une bougie.',
      [0, 3, -2],
      [0, 1.4, top + 1],
    ],
    seal: [
      'Portées d’étanchéité',
      'Cette interface sépare les chambres des plans de joint. Les surfaces de contact sont figurées par des anneaux démontables.',
      [0, 3, 1],
      [0, 1, top],
    ],
    barrel: [
      modern ? 'Blocs cylindres' : 'Cylindres à ailettes',
      modern
        ? 'Les alésages sont groupés de part et d’autre du carter central. Le liquide évacue la chaleur des parois.'
        : 'Les ailettes augmentent la surface d’échange. L’air qui les traverse emporte la chaleur dégagée par la combustion.',
      [0, -3, 1],
      [0, 1.38, 3.6],
    ],
    liner: [
      'Paroi du cylindre',
      'Le piston coulisse dans un alésage de ' +
        decimal(spec.bore) +
        ' mm. La maquette sépare la paroi pour rendre le jeu des segments visible.',
      [0, 1.9, 0],
      [0, 3.3, 1.1],
    ],
    piston: [
      'Piston',
      'Entre ses deux points morts, le piston parcourt ' +
        decimal(spec.stroke) +
        ' mm. Les pistons qui se font face s’écartent et se rapprochent ensemble.',
      [0, 3, 0],
      [0, 0.36, 1.08],
    ],
    pin: [
      'Axe de piston',
      'Parallèle au vilebrequin, cet axe articulé relie le pied de bielle au piston.',
      [1.6, 2, 0],
      [1, 0, 0],
    ],
    rings: [
      'Segments',
      'Les anneaux limitent le passage des gaz vers le carter et répartissent le film d’huile sur la paroi.',
      [0, 4, 0],
      [0, 0.43, 1.14],
    ],
    rod: [
      'Bielle',
      'Chaque bielle possède son propre maneton. Les deux rangées sont décalées dans la longueur du vilebrequin.',
      [0, 1, 0],
      [0, 1.35, 0.18],
    ],
    crank: [
      'Vilebrequin boxer',
      'Les manetons de deux cylindres opposés sont décalés de 180°. Le vilebrequin fait deux tours par cycle de combustion.',
      [0, -4, 0],
      [0.68, 0, 0.5],
    ],
    casing: [
      'Carter moteur',
      'Les deux demi-carters entourent les paliers du vilebrequin. Ils réunissent les bancs de cylindres horizontaux.',
      [0, -2, -1],
      [1.2, 1.9, 1.42],
    ],
    sump: [
      pushrod ? 'Carter d’huile' : 'Carter sec',
      pushrod
        ? 'La réserve d’huile se trouve au fond du moteur, sous le vilebrequin et l’arbre à cames.'
        : 'Les pompes de récupération renvoient le lubrifiant vers un réservoir séparé. Le fond du moteur reste peu profond.',
      [0, -5, 0],
      [0, -2.14, 1.63],
    ],
    fly: [
      'Volant moteur',
      'Sa masse en rotation régularise les impulsions du moteur. Il transmet le couple à l’embrayage.',
      [-5, 0, 0],
      [0, 1, 2.6],
    ],
    pulley: [
      'Poulie de vilebrequin',
      'La poulie tourne au régime du moteur et transmet le mouvement aux accessoires par la courroie.',
      [5, 0, 0],
      [0.32, 0, 0.76],
    ],
    timingCover: [
      'Carter de distribution',
      'Ce couvercle protège la commande de distribution. Passez en coupe et choisissez Distribution pour observer son entraînement.',
      [5, -1, 0],
      [pulleyX - 0.7, 0.6, 1],
    ],
    ...transmission,
  }
  if (fan) {
    parts.plug = [...parts.plug.slice(0, 3), [0.65, 7.53, -0.83]]
    parts.coil[3] = [0.65, top + 2.84, -1.03]
  }
  if (!modern) {
    for (const key of ['inlet', 'outlet', 'springL', 'springR']) {
      delete parts[key + 'B']
      const [title, desc, offset, tip] = parts[key]
      parts[key] = [title.replace(/ A$/, ''), desc, [0, ...offset.slice(1)], tip]
    }
  }
  if (pushrod) {
    delete parts.injector
    parts.camL = [
      'Arbre à cames central',
      'L’arbre installé sous le vilebrequin commande les soupapes des deux bancs par poussoirs, tiges et culbuteurs.',
      [0, -4, 1],
      [0, 0, 0.18],
    ]
    parts.chain = [
      'Pignons de distribution',
      'Le petit pignon du vilebrequin entraîne la grande roue de l’arbre à cames en sens inverse, à demi-vitesse.',
      [4, 0, 0],
      [pulleyX - 0.85, -1.82, 0.68],
    ]
    parts.pushrods = [
      'Tiges de culbuteurs',
      'Les tiges transmettent le mouvement de l’arbre central aux culbuteurs. Leur trajet est schématisé.',
      [0, -3, 3],
      [0, -1.65, 4.3],
    ]
  } else {
    for (const [suffix, bank, s] of [
      ['', 'A', 1],
      ['B', 'B', -1],
    ]) {
      parts['camL' + suffix] = [
        modern ? 'Arbre d’admission · banc ' + bank : 'Arbre à cames · banc ' + bank,
        modern
          ? 'Les cames ouvrent les soupapes d’admission de ce banc à chaque tour de l’arbre.'
          : 'Cet arbre unique commande l’admission et l’échappement par des culbuteurs sur ce banc.',
        [0, 3, 3 * s],
        [0, 0, 0.18],
      ]
      if (modern)
        parts['camR' + suffix] = [
          'Arbre d’échappement · banc ' + bank,
          'Les cames commandent les soupapes d’échappement du banc et chassent les gaz après la détente.',
          [0, -3, 3 * s],
          [0, 0, 0.18],
        ]
      parts[suffix ? 'upper' : 'chain'] = [
        'Chaîne · banc ' + bank,
        'La chaîne synchronise la distribution de ce banc avec le vilebrequin. Le trajet et le nombre de maillons sont simplifiés.',
        [4, 0, 2 * s],
        [pulleyX - (s > 0 ? 0.57 : 1.04), 0.84, s * (top + 1.7)],
      ]
    }
  }
  return {
    ...spec,
    ...cycle,
    centerX,
    sign,
    top,
    crown,
    span,
    stagger,
    pushrod,
    modern,
    fan,
    flyX,
    pulleyX,
    parts,
    transmission,
    drivePart: fan ? 'fan' : 'pulley',
    driveTags: fan ? ['fan', 'belt', 'timingCover', 'pulley'] : ['timingCover', 'pulley', 'lid', 'intake'],
    flyTags: ['fly', 'barrel', 'lid', 'intake'],
    order: Object.keys(parts),
  }
}
