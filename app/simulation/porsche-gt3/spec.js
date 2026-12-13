// European launch model. Dimensions in millimetres. See docs/porsche-gt3 for the estimated rod length.
const parts = {
  intake: [
    'Collecteur d’admission variable',
    'Deux chambres en matière plastique alimentent les six cylindres. Les ondes de pression dans les conduits aident au remplissage à certains régimes.',
    [0, 6.1, 0],
    [1.32, 6.54, -3.87],
  ],
  cover: [
    'Plaque 4.0',
    'La plaque repère la cylindrée du six à plat. Retirez-la pour découvrir les conduits de résonance qui relient les deux chambres.',
    [-2, 7.8, 0],
    [0, 6.51, 0],
  ],
  resonance: [
    'Volets de résonance',
    'Les deux volets modifient les communications entre les volumes d’admission selon le régime. Leur position est fixe dans la maquette.',
    [-3, 4.2, 0],
    [-1.6, 5.75, -1.05],
  ],
  airDuct: [
    'Manchons d’air',
    'Ces deux conduits amènent l’air filtré au collecteur. L’aspiration vient du mouvement des pistons et des ondes de pression dans les conduits.',
    [-5, 4, 0],
    [-5.62, 5.33, -3.68],
  ],
  runners: [
    'Tubulures d’admission',
    'Chaque tube incurvé relie le collecteur à un papillon individuel. Retirez les tubulures pour observer les disques dorés dans leurs corps métalliques.',
    [0, 3.7, 2],
    [0.64, 5.32, 5.78],
  ],
  throttle: [
    'Six papillons individuels',
    'Au voisinage des culasses, un papillon par cylindre dose le débit d’air. Le petit volume entre chaque disque et les soupapes favorise une réponse rapide.',
    [1, 2.55, -3],
    [-0.64, 3.45, -6.23],
  ],
  rail: [
    'Rampes haute pression',
    'Une rampe par banc distribue le carburant aux injecteurs. Ceux-ci pulvérisent l’essence dans les chambres de combustion.',
    [-2, 2.4, 4],
    [1.3, 2.27, 7.12],
  ],
  water: [
    'Pompe à eau et thermostat',
    'La pompe fait circuler le liquide dans les blocs et les culasses. Un thermostat mécanique contrôle le passage vers le grand radiateur central avant.',
    [4, 2.5, 2],
    [6.18, 2.95, 2.72],
  ],
  coolant: [
    'Durites de refroidissement',
    'Les durites conduisent la chaleur des deux rangées de cylindres vers le circuit de refroidissement. Les conduites longues et le radiateur avant sont hors champ.',
    [-3, 2, -4],
    [-2.7, 2.25, -3.72],
  ],
  alternator: [
    'Alternateur',
    'Entraîné par la courroie, il transforme une partie de l’énergie mécanique du vilebrequin en électricité pour le réseau de bord.',
    [5, 3.2, -2],
    [5.82, 3.64, -1.92],
  ],
  belt: [
    'Courroie d’accessoires',
    'La courroie à nervures entraîne les accessoires depuis la poulie du vilebrequin. Les chaînes de distribution ont une fonction distincte.',
    [6.5, 2, 0],
    [5.86, 1.2, -2.36],
  ],
  oilTank: [
    'Réservoir d’huile séparé',
    'Les sept étages de récupération du carter sec renvoient le lubrifiant vers une réserve séparée. Le circuit alimente ainsi le moteur même en virage rapide.',
    [-3, 2.1, 3.5],
    [-3.92, 3.51, 2.38],
  ],
}
for (const [suffix, bank, s] of [
  ['', 'A', 1],
  ['B', 'B', -1],
]) {
  parts['exhaust' + suffix] = [
    'Collecteur inox · banc ' + bank,
    'Les trois tuyaux de ce banc se rejoignent sous le bloc. En coupe, les impulsions suivent les courbes des tuyaux jusqu’à leur jonction.',
    [0, -4, 4 * s],
    [1.7, -3.68, 5.99 * s],
  ]
  parts['gpf' + suffix] = [
    'Filtre à particules · banc ' + bank,
    'Le filtre retient les particules des gaz d’échappement. La maquette réunit la catalyse et la filtration de ce côté dans une enveloppe commune.',
    [3.2, -3, 4 * s],
    [5.49, -3.55, 5.93 * s],
  ]
  parts['pipe' + suffix] = [
    'Sortie centrale · banc ' + bank,
    'Ce tube dirige les gaz vers une des deux sorties centrales. Le tracé est raccourci et le silencieux arrière est omis pour suivre le trajet des gaz.',
    [5, -2, 1.8 * s],
    [8.52, -3.11, 0.73 * s],
  ]
}
export const spec = {
  id: 'porsche-gt3',
  name: 'Porsche 911 GT3 RS',
  code: 'DVYA',
  volume: '4,0 L',
  series: 'Type 992 · 2022 · 525 ch · Atmosphérique',
  note: 'Le boxer atmosphérique de 3 996 cm³ délivre 525 ch à 8 500 tr/min. Il atteint son couple maximal de 465 Nm à 6 300 tr/min et peut tourner jusqu’à 9 000 tr/min. Retirez les tubulures d’admission pour examiner les six papillons individuels, puis passez en coupe pour suivre les pistons opposés.',
  bore: 102,
  stroke: 81.5,
  length: 135,
  compression: 13.3,
  firingOrder: [1, 6, 2, 4, 3, 5],
  banks: [
    ['exhaust', 'gpf', 'pipe'],
    ['exhaustB', 'gpfB', 'pipeB'],
  ],
  outTags: ['exhaust', 'gpf', 'pipe', 'pipeB'],
  intakeTags: ['throttle', 'intake', 'cover', 'alternator'],
  parts,
}
