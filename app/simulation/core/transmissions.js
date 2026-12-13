// Forward ratios, upstream of the final drive. See docs/transmissions for variants and approximations.
export const transmissions = {
  'mercedes-300sl': {
    name: '300 SL',
    layout: 'longitudinal',
    ratios: [3.34, 1.97, 1.39, 1],
  },
  'mercedes-190': {
    name: 'Getrag',
    layout: 'longitudinal',
    ratios: [4.08, 2.52, 1.77, 1.26, 1],
  },
  'mercedes-600': {
    name: '722.3',
    layout: 'automatic',
    noLockup: true,
    ratios: [3.87, 2.25, 1.44, 1],
  },
  'mercedes-e55': {
    name: 'AMG Speedshift',
    layout: 'automatic',
    ratios: [3.59, 2.19, 1.41, 1, 0.83],
  },
  'mercedes-c63': {
    name: '7G-Tronic',
    layout: 'automatic',
    ratios: [4.38, 2.86, 1.92, 1.37, 1, 0.82, 0.73],
  },
  'mercedes-gts': {
    name: 'AMG DCT',
    layout: 'dual',
    inline: true,
    ratios: [3.4, 2.19, 1.63, 1.29, 1.03, 0.84, 0.63],
    final: 3.67,
  },
  'audi-quattro': {
    name: 'Audi 016',
    layout: 'transaxle',
    inline: true,
    ratios: [3.6, 2.13, 1.36, 0.97, 0.78],
    final: 3.89,
  },
  'audi-rs2': {
    name: 'Audi 01E',
    layout: 'transaxle',
    inline: true,
    ratios: [3.5, 1.889, 1.32, 1.034, 0.857, 0.711],
    final: 4.111,
  },
  'audi-rs4': {
    name: 'Audi RS 4',
    layout: 'transaxle',
    inline: true,
    ratios: [3.667, 2.211, 1.52, 1.133, 0.919, 0.778],
    final: 4.111,
  },
  'audi-r8': {
    name: 'Audi R8',
    layout: 'transaxle',
    inline: true,
    ratios: [4.373, 2.709, 1.925, 1.502, 1.239, 1.035],
    final: 3.077,
  },
  'audi-tt': {
    name: 'S tronic DQ500',
    layout: 'dual',
    // Both the engine and gearbox are transverse, with coaxial inputs.
    inline: true,
    transverseEngine: true,
    ratios: [3.563, 2.526, 1.679, 1.022, 0.788, 0.761, 0.635],
    finalByGear: [4.059, 3.45, 3.45, 4.059, 4.059, 3.45, 3.45],
  },
  'audi-rs6': {
    name: 'Audi tiptronic',
    layout: 'automatic',
    ratios: [4.714, 3.143, 2.106, 1.667, 1.285, 1, 0.839, 0.667],
  },
  'ferrari-250': {
    name: 'Ferrari 5 vitesses',
    layout: 'longitudinal',
    ratios: [2.22, 1.56, 1.25, 1.11, 1],
  },
  'ferrari-365': {
    name: 'Daytona',
    layout: 'transaxle',
    inline: true,
    ratios: [3.08, 2.12, 1.57, 1.25, 0.96],
    final: 3.3,
  },
  'ferrari-tr': {
    name: 'Testarossa',
    layout: 'transaxle',
    inline: true,
    ratios: [3.139, 2.014, 1.526, 1.167, 0.875],
    final: 45 / 14,
  },
  'ferrari-f40': {
    name: 'F40',
    layout: 'transaxle',
    inline: true,
    ratios: [36 / 13, 31 / 18, 27 / 22, 26 / 27, 23 / 30],
    final: 40 / 11,
  },
  'ferrari-458': {
    name: 'F1 DCT',
    layout: 'dual',
    inline: true,
    ratios: [3.077, 2.185, 1.626, 1.286, 1.028, 0.839, 0.693],
    final: 5.143,
  },
  'ferrari-laf': {
    name: 'F1 DCT',
    layout: 'dual',
    inline: true,
    ratios: [3.08, 2.19, 1.63, 1.29, 1.03, 0.84, 0.69],
    final: 4.71,
    illustrativeFinal: true,
  },
  'porsche-356': {
    name: 'Type 644',
    layout: 'transaxle',
    inline: true,
    ratios: [35 / 11, 30 / 17, 27 / 22, 21 / 26],
    final: 31 / 7,
  },
  'porsche-917': {
    name: '917 K',
    layout: 'transaxle',
    inline: true,
    ratios: [2.38, 1.58, 1.18, 0.92],
    final: 3.1,
    illustrative: true,
  },
  'porsche-rs': {
    name: '915/08',
    layout: 'transaxle',
    inline: true,
    ratios: [35 / 11, 33 / 18, 29 / 23, 25 / 27, 21 / 29],
    final: 31 / 7,
  },
  'porsche-930': {
    name: '930/34',
    layout: 'transaxle',
    inline: true,
    ratios: [36 / 16, 30 / 23, 25 / 28, 20 / 32],
    final: 38 / 9,
  },
  'porsche-gt': {
    name: 'G80',
    layout: 'transaxle',
    ratios: [3.2, 1.87, 1.36, 1.071, 0.9, 0.75],
    final: 4.44,
  },
  'porsche-gt3': {
    name: 'PDK',
    layout: 'dual',
    inline: true,
    ratios: [3.75, 2.38, 1.72, 1.34, 1.11, 0.96, 0.84],
    final: 4.27,
  },
  bmw: { name: 'ZF S5D 320Z', layout: 'longitudinal', ratios: [4.21, 2.49, 1.66, 1.24, 1] },
  toyota: { name: 'C59', layout: 'transaxle', ratios: [3.166, 1.904, 1.31, 0.885, 0.725], final: 3.941 },
  renault: {
    name: 'PK4 019',
    layout: 'transaxle',
    ratios: [40 / 13, 37 / 19, 43 / 31, 39 / 38, 31 / 38, 31 / 46],
    final: 67 / 17,
  },
  dacia: {
    name: 'TL4 366',
    layout: 'transaxle',
    ratios: [3.73, 2.05, 1.32, 0.97, 0.76, 0.63],
    final: 4,
    illustrative: true,
  },
  m4: { name: 'M Steptronic', layout: 'automatic', ratios: [5, 3.2, 2.143, 1.72, 1.313, 1, 0.823, 0.64] },
  lamborghini: {
    name: 'E-DCT',
    layout: 'dual',
    ratios: [3.8, 2.45, 1.8, 1.4, 1.13, 0.94, 0.8, 0.67],
    final: 3.6,
    illustrative: true,
  },
}
export const transmissionInternals = new Set([
  'clutch',
  'pressure',
  'release',
  'converter',
  'evenClutch',
  'primary',
  'secondary',
  'selector',
  'packs',
])

export function transmissionParts(id) {
  const { name, layout, ratios, inline, noLockup } = transmissions[id]
  const dual = layout === 'dual',
    auto = layout === 'automatic',
    transaxle = layout === 'transaxle'
  const drive = dual ? 'double embrayage humide' : auto ? 'convertisseur' : 'mécanisme d’embrayage'
  const type = dual
    ? inline && !transmissions[id].transverseEngine
      ? 'à double embrayage longitudinale'
      : 'à double embrayage transversale'
    : auto
      ? 'automatique longitudinale'
      : transaxle && !inline
        ? 'manuelle transversale'
        : 'manuelle longitudinale'
  // Tip coordinates use the frame of the corresponding pivot (flywheel origin).
  return {
    bell: [
      auto ? 'Cloche de convertisseur' : 'Cloche d’embrayage',
      'La cloche centre la transmission sur le bloc et protège le ' +
        drive +
        '. Les nervures raidissent la liaison avec le moteur.',
      [-3, 8, -3],
      [-1.4, 2.4, 1.3],
    ],
    ...(auto
      ? {
          converter: [
            'Convertisseur de couple',
            'Le plateau entraîne la pompe. L’huile entraîne à son tour la turbine reliée à l’entrée de boîte. Le stator réoriente le flux au démarrage.',
            [-9, 3, 6],
            [-2, 2, 0],
          ],
          clutch: noLockup
            ? [
                'Embrayage multidisque d’entrée',
                'Cet embrayage hydraulique relie la turbine aux trains de la boîte. Le convertisseur de cette version de 1991 reste hydraulique, sans embrayage de pontage.',
                [-7, 6, 2],
                [-3.9, 1.9, 0],
              ]
            : [
                'Embrayage de pontage',
                'Le pontage solidarise le carter du convertisseur et la turbine. Ouvrez-le pour visualiser le glissement hydraulique, ici volontairement accentué.',
                [-7, 6, 2],
                [-0.7, 1.9, 0],
              ],
          packs: [
            'Embrayages multidisques',
            'La pression hydraulique serre les disques alternés. Embrayages et freins relient ou immobilisent les éléments des trains pour obtenir les ' +
              ratios.length +
              ' rapports avant.',
            [-12, 6, 3],
            [-6, 1.7, 0],
          ],
          atfPan: [
            'Carter d’huile de boîte',
            'La cuve nervurée et son filtre alimentent le circuit hydraulique de la boîte automatique. Cette huile est séparée de celle du moteur.',
            [-10, -6, 0],
            [-8, -2.8, 0],
          ],
        }
      : dual
        ? {
            clutch: [
              'Double embrayage · impairs',
              'Le premier paquet de disques baigne dans l’huile. Il transmet le couple à l’arbre des rapports 1, 3, 5 et 7. Le second paquet peut alors rester ouvert.',
              [-8, 5, 4],
              [-1.2, 1.8, 0],
            ],
            evenClutch: [
              'Double embrayage · pairs',
              'Le deuxième embrayage humide dessert les rapports pairs. Le relais entre les deux paquets réduit l’interruption de couple.',
              [-11, 2, 4],
              [-2.35, 1.5, 0],
            ],
          }
        : {
            clutch: [
              'Disque d’embrayage',
              'Les deux garnitures du disque sont serrées entre le volant et le plateau de pression. Le moyeu cannelé entraîne l’arbre primaire, même au point mort.',
              [-6, 0, 4],
              [-0.75, 1.95, 0],
            ],
            pressure: [
              'Mécanisme d’embrayage',
              'Le couvercle tourne avec le volant. Le ressort à diaphragme pousse le plateau contre le disque. En débrayant, la butée libère cette pression.',
              [-8, -3, 3],
              [-1.3, 1.7, 0],
            ],
            release: [
              'Butée d’embrayage',
              'Guidée autour de l’arbre primaire, la butée avance vers le moteur pour appuyer sur les doigts du diaphragme et libérer le disque.',
              [-10, -5, 2],
              [-2.1, 0.5, 0],
            ],
          }),
    gearbox: [
      'Boîte de vitesses · ' + name,
      'Le carter de la boîte ' +
        type +
        ' ' +
        name +
        ' maintient les roulements et contient le lubrifiant. Passez en coupe pour observer les ' +
        ratios.length +
        ' rapports avant.',
      [-11, 7, -5],
      dual ? [-6, 1.5, 2] : [-6, 1.6, 0.9],
    ],
    primary: auto
      ? [
          'Trains épicycloïdaux',
          'Les satellites roulent entre un pignon solaire et une couronne intérieure. La combinaison des trains fait varier la réduction. Leur disposition est simplifiée.',
          [-12, 1, 1],
          [-8, 1, 0],
        ]
      : [
          dual ? 'Arbres des rapports pairs et impairs' : 'Arbre primaire et pignons',
          dual
            ? inline
              ? 'Deux arbres coaxiaux portent les pignons des rapports pairs et impairs. Chacun reçoit le couple par son propre embrayage.'
              : 'Un renvoi transmet la rotation du V12 longitudinal aux deux voies de la boîte transversale. Chaque embrayage commande sa série de pignons.'
            : transaxle
              ? 'Le disque entraîne cet arbre. Ses pignons engrènent avec ceux de l’arbre secondaire. Le diamètre relatif des roues détermine la réduction.'
              : 'L’arbre d’entrée entraîne le train intermédiaire. Sur le dernier rapport, la prise directe relie l’entrée à la sortie dans le même axe.',
          [-11, 2, 5],
          dual ? [-6, 1, 3] : [-5, 0, 0],
        ],
    secondary: [
      auto ? 'Arbre de sortie' : 'Arbre secondaire',
      auto
        ? 'Il récupère la rotation à la sortie des trains. En prise directe, au rapport ' +
          (ratios.indexOf(1) + 1) +
          ', il tourne à la même vitesse que la turbine.'
        : transmissions[id].finalByGear
          ? 'La DQ500 possède deux arbres secondaires. Le premier dessert les rapports 1, 4 et 5 avec un pont de 4,059. Le second dessert 2, 3, 6 et 7 avec un pont de 3,450. La maquette réunit les deux arbres et conserve les deux réductions.'
          : 'Le rapport engagé relie un pignon à cet arbre. Au point mort, aucun pignon ne transmet le mouvement à la sortie. Les roues libres peuvent toujours tourner.',
      [-12, -4, 4],
      dual ? [-8, -1, 2] : [-7, transaxle ? -2 : 0, 0],
    ],
    ...(!auto && {
      selector: [
        'Sélection des rapports',
        'Les fourchettes déplacent les baladeurs sur les moyeux. La bague de synchronisation égalise les vitesses avant le verrouillage du rapport choisi.',
        [-9, 5, 6],
        dual ? [-7, 1, 1] : [-6, 1.1, 0.65],
      ],
    }),
    output:
      transaxle || dual
        ? [
            'Différentiel',
            'La couronne du pont reçoit le couple de la boîte et entraîne le boîtier du différentiel. Les deux sorties peuvent tourner à des vitesses différentes en virage.',
            [-6, -7, -3],
            dual ? [-9, -1, 3] : [-4, -2, -2],
          ]
        : [
            'Bride de transmission',
            id === 'audi-rs6'
              ? 'La bride représente la sortie des trains épicycloïdaux de la tiptronic. Le différentiel central quattro et la répartition entre les deux essieux restent hors de la maquette.'
              : 'La bride de sortie entraîne l’arbre de transmission longitudinal. Sur cette propulsion, le différentiel se trouve plus loin, sur le pont arrière.',
            [-17, -1, 1],
            [-14, 0, 0],
          ],
  }
}
