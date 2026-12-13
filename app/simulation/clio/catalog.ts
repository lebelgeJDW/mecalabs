export const carId = 'clio-williams'
export const carName = 'Renault Clio Williams'
export const groups = {
  body: 'Carrosserie',
  lights: 'Boucliers et éclairage',
  cabin: 'Habitacle',
  engine: 'Moteur F7R',
  electric: 'Circuit électrique',
  drive: 'Transmission',
  running: 'Trains roulants',
  base: 'Soubassement',
}
export type Assembly = keyof typeof groups
function piece(group: Assembly, title: string, code: string, description: string) {
  return { group, title, code, description, mark: '' }
}
function wheel(label: string) {
  return piece(
    'running',
    'Roue ' + label,
    'Speedline · 15 pouces',
    'Huit branches dorées, un bord poli et quatre fixations. Le pneu 185/55 R15 a un diamètre théorique de 584,5 mm.',
  )
}
function frontBrake(label: string) {
  return piece(
    'running',
    'Frein avant ' + label,
    'Disque ventilé · 259 mm',
    'Le disque tourne avec la roue. L’étrier suit le braquage et reste fixe par rapport au porte-fusée.',
  )
}
function backBrake(label: string) {
  return piece(
    'running',
    'Frein arrière ' + label,
    'Disque plein · 238 mm',
    'Les plaquettes serrent les deux faces du disque pour ralentir la roue arrière.',
  )
}
function strut(label: string) {
  return piece(
    'running',
    'Suspension AV ' + label,
    'Jambe McPherson',
    'Le ressort hélicoïdal entoure l’amortisseur. Le triangle inférieur guide le pied de la jambe de force.',
  )
}
function arm(label: string) {
  return piece(
    'running',
    'Bras arrière ' + label,
    'Bras tiré',
    'Articulé devant la roue, le bras guide le moyeu arrière en débattement. L’amortisseur freine ses oscillations.',
  )
}
function piston(n: number) {
  return piece(
    'engine',
    'Piston ' + n,
    'Alésage 82,7 mm · course 93 mm',
    'Le piston coulisse dans le cylindre. Il se déplace en même temps que le piston ' +
      (5 - n) +
      ', à un tour de vilebrequin d’écart dans le cycle.',
  )
}
function rod(n: number) {
  return piece(
    'engine',
    'Bielle ' + n,
    'Attelage mobile',
    'Son pied pivote autour de l’axe du piston ' +
      n +
      '. Sa tête suit la rotation du maneton et transmet l’effort au vilebrequin.',
  )
}
function seat(name: string) {
  return piece(
    'cabin',
    'Siège ' + name,
    'Semi-baquet',
    'Les bourrelets maintiennent le bassin et le dos en virage. La broderie Williams distingue les sièges avant.',
  )
}

function pair<const K extends string>(
  base: K,
  title: string,
  code: string,
  description: string,
  group: Assembly = 'body',
) {
  return {
    [base + 'L']: piece(group, title + ' · G', code, description),
    [base + 'R']: piece(group, title + ' · D', code, description),
  } as Record<`${K}${'L' | 'R'}`, ReturnType<typeof piece>>
}
function cylinders<const K extends string>(base: K, title: string, code: string, description: string) {
  return Object.fromEntries(
    [0, 1, 2, 3].map((i) => [base + i, piece('engine', title + ' ' + (i + 1), code, description)]),
  ) as Record<`${K}${0 | 1 | 2 | 3}`, ReturnType<typeof piece>>
}
function valves<const K extends 'In' | 'Out'>(type: K) {
  const intake = type === 'In'
  const entries = [0, 1, 2, 3].flatMap((i) =>
    ['A', 'B'].map((k) => [
      'valve' + type + i + k,
      piece(
        'engine',
        'Soupape ' + (intake ? 'd’admission' : 'd’échappement') + ' ' + (i + 1) + k,
        'Cylindre ' + (i + 1) + ' · poussoir et ressort',
        intake
          ? 'La came pousse le godet et ouvre le passage vers le cylindre. Le ressort rappelle la soupape sur son siège.'
          : 'La paire de soupapes s’ouvre pendant la remontée du piston pour laisser sortir les gaz brûlés.',
      ),
    ]),
  )
  return Object.fromEntries(entries) as Record<
    `valve${K}${0 | 1 | 2 | 3}${'A' | 'B'}`,
    ReturnType<typeof piece>
  >
}
const motor = (name: string, code: string, description: string) => piece('engine', name, code, description)
const electric = (name: string, code: string, description: string) =>
  piece('electric', name, code, description)
export const parts = {
  hood: piece(
    'body',
    'Capot moteur',
    'Bleu Sport 449',
    'Le bossage dégage de la place au-dessus du deux litres. La grille près du pare-brise évacue l’air chaud. Ouvrez le capot pour voir le F7R.',
  ),
  doorL: piece(
    'body',
    'Porte conducteur',
    'Côté gauche',
    'La porte longue donne accès aux deux rangées de sièges. Le rétroviseur et la vitre suivent le mouvement de ses charnières.',
  ),
  doorR: piece(
    'body',
    'Porte passager',
    'Côté droit',
    'La vitre, la poignée, la garniture et le rétroviseur suivent les charnières et peuvent être déposés séparément.',
  ),
  hatch: piece(
    'body',
    'Hayon',
    'Troisième porte',
    'La lunette chauffante, l’essuie-glace arrière et le becquet pivotent ensemble au bord du pavillon.',
  ),
  roof: piece(
    'body',
    'Pavillon',
    'Toit et montants avant',
    'Les montants relient le toit à la baie de pare-brise. La longue antenne s’incline vers l’arrière.',
  ),
  windshield: piece(
    'body',
    'Pare-brise',
    'Vitrage avant',
    'Les deux essuie-glaces reposent au pied du vitrage. Retirez-le pour voir la planche de bord.',
  ),
  wingL: piece(
    'body',
    'Aile avant gauche',
    'Passage de roue',
    'Le galbe de l’aile couvre le train avant élargi. Le petit répétiteur orange signale les changements de direction.',
  ),
  wingR: piece(
    'body',
    'Aile avant droite',
    'Passage de roue',
    'Le bord recourbé suit la roue et rejoint le bouclier. Retirez la roue pour examiner la suspension.',
  ),
  quarterL: piece(
    'body',
    'Aile arrière gauche',
    'Panneau de custode',
    'Le vitrage de custode prolonge la fenêtre de porte. La signature Williams se trouve au-dessus de la baguette latérale.',
  ),
  quarterR: piece(
    'body',
    'Aile arrière droite',
    'Panneau de custode',
    'La trappe de remplissage se trouve derrière la roue droite. Le vitrage se retire séparément.',
  ),
  sillL: piece(
    'body',
    'Bas de caisse gauche',
    'Seuil conducteur',
    'Le seuil relie les deux passages de roue sous la porte conducteur.',
  ),
  sillR: piece(
    'body',
    'Bas de caisse droit',
    'Seuil passager',
    'L’habillage du seuil longe le plancher entre les deux ailes droites.',
  ),

  ...pair(
    'pane',
    'Vitre de porte',
    'Vitrage latéral',
    'La vitre et son joint suivent l’ouverture de la porte avant.',
  ),
  ...pair(
    'quartz',
    'Vitre de custode',
    'Vitrage arrière',
    'Le profil arrondi suit le montant arrière de la trois-portes.',
  ),
  ...pair(
    'mirror',
    'Rétroviseur',
    'Coque et miroir',
    'La coque peinte prolonge le support triangulaire à l’avant de la porte.',
  ),
  ...pair(
    'handle',
    'Poignée de porte',
    'Serrure extérieure',
    'La palette extérieure commande la serrure au bord arrière de la porte.',
  ),
  ...pair(
    'rub',
    'Baguette de porte',
    'Protection latérale',
    'La baguette noire suit le galbe de la tôle sous la poignée.',
  ),
  ...pair(
    'strip',
    'Baguette arrière',
    'Protection latérale',
    'La protection se termine sous le marquage Williams.',
  ),
  ...pair(
    'linerF',
    'Pare-boue avant',
    'Passage de roue',
    'Le pare-boue garnit la face intérieure de l’aile avant.',
  ),
  ...pair(
    'linerB',
    'Pare-boue arrière',
    'Passage de roue',
    'La doublure suit le bord du passage de roue arrière.',
  ),
  crossbar: piece(
    'body',
    'Traverse supérieure',
    'Face avant',
    'Elle relie les joues d’aile et porte le verrou de capot.',
  ),
  scuttle: piece(
    'body',
    'Baie de pare-brise',
    'Prise d’air',
    'La grille au pied du vitrage protège l’entrée d’air de ventilation.',
  ),
  scoop: piece(
    'body',
    'Grille de capot',
    'Bossage central',
    'La grille se trouve en haut du bossage et suit la rotation du capot.',
  ),
  spoiler: piece(
    'body',
    'Becquet',
    'Bord du hayon',
    'Le becquet prolonge le pavillon au-dessus de la lunette.',
  ),
  backGlass: piece(
    'body',
    'Lunette arrière',
    'Dégivrage',
    'Des pistes résistives parcourent le vitrage du hayon.',
  ),
  rearWiper: piece(
    'body',
    'Essuie-glace arrière',
    'Balai de lunette',
    'Le bras pivote au bas du vitrage arrière.',
  ),
  aerial: piece(
    'body',
    'Antenne de toit',
    'Radio',
    'Le brin incliné rejoint le pied fixé au-dessus du pare-brise.',
  ),
  wipers: piece(
    'body',
    'Essuie-glaces',
    'Balais avant',
    'Les deux bras prennent appui sur la baie de pare-brise.',
  ),
  washer: piece(
    'body',
    'Réservoir de lave-glace',
    'Lavage du pare-brise',
    'Le bouchon bleu ferme le réservoir près du projecteur droit.',
  ),
  ...pair(
    'signal',
    'Répétiteur',
    'Clignotant latéral',
    'Le petit répétiteur orange est monté sur l’aile avant.',
    'lights',
  ),
  ...pair(
    'fog',
    'Antibrouillard',
    'Optique jaune',
    'Le projecteur rectangulaire est logé au bas du bouclier.',
    'lights',
  ),
  plateF: piece(
    'lights',
    'Plaque avant',
    'Plaque de présentation',
    'Le support surmonte la grille d’entrée d’air.',
  ),
  plateB: piece(
    'lights',
    'Plaque arrière',
    'Plaque de présentation',
    'La plaque jaune se trouve au milieu du bouclier.',
  ),
  lowerGrille: piece(
    'lights',
    'Grille inférieure',
    'Arrivée d’air',
    'Les barrettes protègent le faisceau du radiateur.',
  ),
  bumper: piece(
    'lights',
    'Bouclier avant',
    'Antibrouillards jaunes',
    'L’entrée basse canalise l’air vers le radiateur. Les deux antibrouillards rectangulaires encadrent la grille.',
  ),
  grille: piece(
    'lights',
    'Calandre',
    'Phase 1',
    'Le losange chromé se détache sur la bande peinte entre les deux blocs optiques.',
  ),
  lightL: piece(
    'lights',
    'Phare gauche',
    'Optique avant',
    'Le verre strié diffuse la lumière du projecteur. Le clignotant occupe l’extrémité de l’optique.',
  ),
  lightR: piece(
    'lights',
    'Phare droit',
    'Optique avant',
    'Le projecteur rectangulaire suit la pente du capot. Le clignotant se prolonge vers l’aile.',
  ),
  rearBumper: piece(
    'lights',
    'Bouclier arrière',
    'Protection et plaque',
    'Le bandeau noir prolonge les protections latérales. La plaque se loge sous le hayon.',
  ),
  tailL: piece(
    'lights',
    'Feu arrière gauche',
    'Signalisation',
    'Le bloc à bandes horizontales regroupe les fonctions de signalisation du côté gauche.',
  ),
  tailR: piece(
    'lights',
    'Feu arrière droit',
    'Signalisation',
    'Le bloc vitré enveloppe l’angle de la caisse pour rester visible de côté.',
  ),
  ...pair(
    'card',
    'Garniture de porte',
    'Accoudoir et haut-parleur',
    'Le médaillon en tissu surmonte la poignée intérieure.',
    'cabin',
  ),
  dash: piece(
    'cabin',
    'Planche de bord',
    'Cadrans bleus',
    'Les instruments de conduite sont face au volant. Trois cadrans auxiliaires occupent la partie centrale. Le numéro de plaque est illustratif.',
  ),
  steering: piece(
    'cabin',
    'Volant',
    'Direction à crémaillère',
    'Les trois branches relient la jante au moyeu. Modifiez le braquage et observez la roue intérieure tourner davantage.',
  ),
  console: piece(
    'cabin',
    'Commandes de conduite',
    'Levier, pédales et frein à main',
    'Le pommeau bleu commande la boîte manuelle à cinq rapports. Le pédalier réunit embrayage, frein et accélérateur.',
  ),
  seatL: seat('conducteur'),
  seatR: seat('passager'),
  beltL: piece(
    'cabin',
    'Ceinture gauche',
    'Sangle bleue',
    'La sangle passe par le montant derrière le siège conducteur et rejoint le plancher.',
  ),
  beltR: piece(
    'cabin',
    'Ceinture droite',
    'Sangle bleue',
    'La sangle passager reprend la couleur de la moquette et des instruments.',
  ),
  bench: piece(
    'cabin',
    'Banquette arrière',
    'Deuxième rangée',
    'Le dossier sépare les passagers du coffre à bagages.',
  ),
  parcel: piece(
    'cabin',
    'Tablette arrière',
    'Cache-bagages',
    'La plage arrière masque le contenu du coffre sous la lunette.',
  ),
  block: piece(
    'engine',
    'Bloc F7R',
    '1 998 cm³ · 150 ch',
    'Quatre cylindres en ligne, placés transversalement à l’avant. La coupe dégage le vilebrequin, les bielles et les pistons.',
  ),
  head: piece(
    'engine',
    'Culasse',
    '16 soupapes',
    'La culasse abrite deux arbres à cames et quatre soupapes par cylindre. Retirez le couvre-culasse pour voir les cames.',
  ),
  intake: piece(
    'engine',
    'Collecteur d’admission',
    'Moteur atmosphérique',
    'Les quatre conduits distribuent l’air de la boîte à air aux cylindres.',
  ),
  manifold: piece(
    'engine',
    'Collecteur d’échappement',
    'Quatre conduits',
    'Les conduits réunissent les gaz brûlés à la sortie de la culasse, côté tablier.',
  ),
  ignition: piece(
    'electric',
    'Faisceau d’allumage',
    'Haute tension',
    'Quatre fils conduisent la haute tension aux bougies entre les deux arbres à cames.',
  ),
  timing: piece(
    'engine',
    'Courroie de distribution',
    'Entraînement cranté',
    'La courroie synchronise les deux arbres à cames avec le vilebrequin. Les poulies tournent deux fois moins vite que le vilebrequin.',
  ),
  crank: piece(
    'engine',
    'Vilebrequin',
    'Rayon de manivelle 46,5 mm',
    'Les manetons des cylindres 1 et 4 sont alignés. Ceux des cylindres 2 et 3 sont décalés d’un demi-tour.',
  ),
  piston0: piston(1),
  piston1: piston(2),
  piston2: piston(3),
  piston3: piston(4),
  rods0: rod(1),
  rods1: rod(2),
  rods2: rod(3),
  rods3: rod(4),
  sump: piece(
    'engine',
    'Carter d’huile',
    'Lubrification',
    'La réserve d’huile se trouve au point bas du moteur, sous le vilebrequin.',
  ),
  radiator: piece(
    'engine',
    'Radiateur',
    'Refroidissement',
    'L’air qui traverse la face avant emporte la chaleur du liquide de refroidissement.',
  ),
  coolant: piece(
    'engine',
    'Vase d’expansion',
    'Refroidissement',
    'Le réservoir absorbe la variation de volume du liquide quand le moteur chauffe.',
  ),
  airbox: piece(
    'engine',
    'Boîte à air',
    'Filtration',
    'Le boîtier abrite le filtre à air en amont du collecteur d’admission.',
  ),
  cover: motor(
    'Couvre-culasse',
    'Double arbre à cames',
    'Les bossages recouvrent les cames et laissent les bougies accessibles au centre.',
  ),
  gasket: motor(
    'Joint de culasse',
    'Plan de joint',
    'Ses quatre ouvertures correspondent aux alésages du bloc.',
  ),
  mains: motor(
    'Paliers de vilebrequin',
    'Cinq appuis',
    'Les tourillons tournent dans les coussinets des paliers.',
  ),
  oilPump: motor(
    'Pompe à huile',
    'Crépine et aspiration',
    'La crépine retient les débris dans le carter avant l’aspiration de l’huile.',
  ),
  oilFilter: motor(
    'Filtre à huile',
    'Cartouche',
    'Le filtre retient les impuretés du circuit de graissage.',
  ),
  oilCap: motor('Bouchon d’huile', 'Remplissage', 'Le bouchon ferme l’orifice du couvre-culasse.'),
  mounts: motor(
    'Supports moteur',
    'Silentblocs',
    'Les supports élastiques limitent les vibrations transmises à la caisse.',
  ),
  camIn: motor(
    'Arbre à cames d’admission',
    'Huit cames',
    'Il ouvre les deux soupapes d’admission de chaque cylindre pendant la descente du piston.',
  ),
  camOut: motor(
    'Arbre à cames d’échappement',
    'Huit cames',
    'Il commande l’expulsion des gaz pendant la remontée du piston.',
  ),
  bearings: motor(
    'Chapeaux d’arbres à cames',
    'Guidage en rotation',
    'Les deux rangées de paliers maintiennent les arbres au-dessus des poussoirs.',
  ),
  ...valves('In'),
  ...valves('Out'),
  idlers: motor(
    'Galets de distribution',
    'Guidage et tension',
    'Les galets orientent les brins de la courroie entre le bas et le haut moteur.',
  ),
  pinion: motor(
    'Pignon de vilebrequin',
    'Distribution',
    'Le pignon entraîne la courroie au rythme du vilebrequin.',
  ),
  pulleyIn: motor(
    'Poulie d’admission',
    'Demi-vitesse',
    'Solidaire de l’arbre à cames d’admission, elle effectue un tour par cycle.',
  ),
  pulleyOut: motor(
    'Poulie d’échappement',
    'Demi-vitesse',
    'La poulie cale la rotation des cames d’échappement sur les pistons.',
  ),
  ...cylinders(
    'plug',
    'Bougie',
    'Allumage commandé',
    'En fin de compression, l’étincelle entre les électrodes enflamme le mélange.',
  ),
  ...cylinders(
    'injector',
    'Injecteur',
    'Injection multipoint',
    'L’injecteur dose le carburant envoyé dans le conduit d’admission.',
  ),
  rail: motor(
    'Rampe d’injection',
    'Alimentation essence',
    'Elle distribue le carburant sous pression aux quatre injecteurs.',
  ),
  throttle: motor(
    'Boîtier papillon',
    'Admission',
    'Le papillon dose le débit d’air à l’entrée du collecteur.',
  ),
  waterPump: motor(
    'Pompe à eau',
    'Refroidissement',
    'La pompe fait circuler le liquide entre le bloc, la culasse et le radiateur.',
  ),
  hoses: motor(
    'Durites de refroidissement',
    'Retour du radiateur',
    'La durite basse rejoint la pompe et la dérivation remonte au vase d’expansion.',
  ),
  auxBelt: motor(
    'Courroie d’accessoires',
    'Entraînement annexe',
    'La poulie de vilebrequin transmet la rotation aux accessoires. Le tracé est simplifié.',
  ),
  starter: electric(
    'Démarreur',
    'Solénoïde et moteur',
    'La commande de démarrage ferme le contact de puissance. Le démarreur entraîne la couronne du volant.',
  ),
  alternator: electric(
    'Alternateur',
    'Charge',
    'Entraîné par le moteur, il alimente le réseau et recharge la batterie.',
  ),
  fan: electric(
    'Motoventilateur',
    'Refroidissement',
    'Le ventilateur force l’air à travers le radiateur quand le circuit de refroidissement le demande.',
  ),
  fuseBox: electric(
    'Boîtier de fusibles',
    'Protection',
    'Les fusibles protègent les branches du réseau. Sa dépose ouvre les branches protégées de la simulation.',
  ),
  relays: electric(
    'Relais',
    'Commande de puissance',
    'Un signal de faible intensité commande un contact de puissance. Les relais sont regroupés ici.',
  ),
  keySwitch: electric(
    'Contacteur à clé',
    'Commande de démarrage',
    'La clé commande le solénoïde du démarreur.',
  ),
  coil: electric(
    'Bobine d’allumage',
    'Haute tension',
    'La variation du champ magnétique dans la bobine produit une haute tension au secondaire.',
  ),
  distributor: electric(
    'Distributeur',
    'Tête d’allumeur',
    'Le distributeur oriente la haute tension vers les bougies dans l’ordre 1, 3, 4, 2.',
  ),
  ecu: electric(
    'Calculateur moteur',
    'Injection et allumage',
    'Le calculateur exploite le signal du capteur de vilebrequin pour synchroniser injection et étincelles.',
  ),
  pmh: electric('Capteur PMH', 'Régime et position', 'Il lit le passage des dents sur le volant moteur.'),
  thermo: electric(
    'Thermocontact',
    'Température du radiateur',
    'Il commande le ventilateur lorsque la température du liquide le demande.',
  ),
  fuelPump: electric(
    'Pompe à essence',
    'Pompe électrique',
    'Montée dans le réservoir, elle alimente la rampe des injecteurs.',
  ),
  ground: electric(
    'Tresse de masse',
    'Retour au négatif',
    'Elle relie la borne négative de la batterie à la caisse et à la mécanique.',
  ),
  supply: electric(
    'Alimentation principale',
    'Positif batterie',
    'La liaison rouge distribue le courant vers les fusibles et les relais.',
  ),
  startWire: electric(
    'Câbles de démarrage',
    'Commande et puissance',
    'Le gros câble fournit le courant au démarreur. Le second trajet passe par le contacteur à clé.',
  ),
  chargeWire: electric(
    'Câble de charge',
    'Alternateur vers batterie',
    'La liaison de puissance ramène le courant de l’alternateur à la batterie.',
  ),
  engineLoom: electric(
    'Faisceau moteur',
    'Injection et capteurs',
    'Il relie le calculateur aux injecteurs, à la bobine, au capteur de régime et à la pompe.',
  ),
  headLoom: electric(
    'Faisceau avant',
    'Éclairage',
    'Le câble suit la traverse et se divise vers les projecteurs avant.',
  ),
  fogLoom: electric(
    'Faisceau antibrouillards',
    'Éclairage bas',
    'Deux dérivations descendent dans le bouclier vers les optiques jaunes.',
  ),
  tailLoom: electric(
    'Faisceau arrière',
    'Feux de position',
    'Le faisceau longe le seuil et rejoint les deux blocs arrière.',
  ),
  fanWire: electric(
    'Faisceau ventilateur',
    'Refroidissement',
    'Il relie les relais, le thermocontact et le moteur du ventilateur.',
  ),
  battery: piece(
    'electric',
    'Batterie',
    'Circuit 12 V',
    'Elle fournit l’énergie électrique au démarreur et aux équipements quand le moteur est arrêté.',
  ),
  flywheel: piece(
    'drive',
    'Volant moteur',
    'Couronne dentée',
    'Le volant atténue les irrégularités du couple et porte la couronne de démarrage.',
  ),
  clutch: piece(
    'drive',
    'Embrayage',
    'Disque et diaphragme',
    'Le mécanisme plaque le disque sur le volant pour transmettre le couple à la boîte.',
  ),
  gearbox: piece(
    'drive',
    'Boîte de vitesses',
    '5 rapports · traction',
    'La boîte accole ses pignons et son différentiel au moteur transversal. Changez de rapport pour comparer la rotation des roues à régime moteur égal.',
  ),
  shafts: piece(
    'drive',
    'Cardans',
    'Demi-arbres avant',
    'Ces deux arbres de longueurs différentes relient le différentiel aux roues motrices. Les soufflets protègent leurs articulations.',
  ),
  wheelFL: wheel('avant gauche'),
  wheelFR: wheel('avant droite'),
  wheelBL: wheel('arrière gauche'),
  wheelBR: wheel('arrière droite'),
  brakeFL: frontBrake('gauche'),
  brakeFR: frontBrake('droit'),
  brakeBL: backBrake('gauche'),
  brakeBR: backBrake('droit'),
  suspensionFL: strut('gauche'),
  suspensionFR: strut('droite'),
  suspensionBL: arm('gauche'),
  suspensionBR: arm('droit'),
  master: piece(
    'running',
    'Maître-cylindre',
    'Assistance de freinage',
    'Le servofrein assiste le conducteur et le maître-cylindre met le liquide sous pression.',
  ),
  beam: piece(
    'running',
    'Traverse arrière',
    'Barres de torsion',
    'Les bras arrière pivotent autour de la traverse. Des barres de torsion transversales assurent la fonction de ressort.',
  ),
  subframe: piece(
    'base',
    'Berceau avant',
    'Support de train avant',
    'Le cadre sous le moteur relie les ancrages des triangles inférieurs à la structure avant.',
  ),
  archL: piece(
    'base',
    'Passage de roue gauche',
    'Doublure avant',
    'La tôle intérieure sépare la roue du compartiment moteur. La vue en coupe masque cette doublure et le longeron gauche.',
  ),
  archR: piece(
    'base',
    'Passage de roue droit',
    'Doublure avant',
    'La doublure et le longeron droit bordent la distribution. Le pare-boue protège la mécanique des projections.',
  ),
  floor: piece(
    'base',
    'Plancher et tablier',
    'Structure de caisse',
    'Le plancher porte la moquette bleue et les sièges. Le tablier sépare le poste de conduite du compartiment moteur.',
  ),
  exhaust: piece(
    'base',
    'Ligne d’échappement',
    'Catalyseur et silencieux',
    'La ligne passe sous le plancher, contourne le réservoir puis rejoint le silencieux arrière et sa sortie ronde.',
  ),
  fuelLine: piece(
    'base',
    'Conduites d’essence',
    'Aller et retour',
    'Les conduites longent le plancher entre le réservoir et la rampe.',
  ),
  tank: piece(
    'base',
    'Réservoir d’essence',
    'Sous la banquette',
    'Le réservoir se loge sous le plancher, devant le train arrière.',
  ),
  spare: piece(
    'base',
    'Roue de secours',
    'Panier sous le coffre',
    'Le panier suspend la roue de secours sous le plancher du coffre, près du silencieux.',
  ),
}
export type PartId = keyof typeof parts
export const partIds = (Object.keys(parts) as PartId[]).sort(
  (a, b) => Object.keys(groups).indexOf(parts[a].group) - Object.keys(groups).indexOf(parts[b].group),
)
partIds.forEach((key, i) => (parts[key].mark = String(i + 1).padStart(2, '0')))
export const thumbnail = (key: PartId) => '/images/clio/' + key + '.webp'

export const cutAway = new Set<PartId>([
  'mounts',
  'washer',
  'alternator',
  'supply',
  'ground',
  'startWire',
  'fuseBox',
  'relays',
  'tailLoom',
  'thermo',
  'master',
  'paneL',
  'mirrorL',
  'cardL',
  'handleL',
  'quartzL',
  'signalL',
  'stripL',
  'rubL',
  'linerFL',
  'linerBL',
  'wipers',
  'scoop',
  'aerial',
  'plateF',
  'fogL',
  'fogR',
  'lowerGrille',
  'scuttle',
  'crossbar',
  'head',
  'cover',
  'gasket',
  'bearings',
  'oilCap',
  'oilFilter',
  'rail',
  'hoses',
  'fan',
  'throttle',
  'headLoom',
  'fogLoom',
  'chargeWire',
  'fanWire',
  'engineLoom',
  'fuelLine',
  'injector0',
  'injector1',
  'injector2',
  'injector3',
  'hood',
  'roof',
  'windshield',
  'doorL',
  'quarterL',
  'wingL',
  'sillL',
  'archL',
  'lightL',
  'tailL',
  'bumper',
  'grille',
  'wheelFL',
  'brakeFL',
  'suspensionFL',
  'block',
  'gearbox',
  'airbox',
  'battery',
  'intake',
  'radiator',
])

export const motorParts = partIds.filter(
  (k) =>
    (parts[k].group === 'engine' && !['mounts', 'radiator', 'coolant', 'airbox', 'hoses'].includes(k)) ||
    ['flywheel', 'clutch', 'coil', 'distributor', 'ignition', 'alternator', 'starter', 'pmh'].includes(k),
)
export const motorCut = motorParts.filter(
  (k) =>
    !cutAway.has(k) &&
    ![
      'manifold',
      'coil',
      'distributor',
      'ignition',
      'starter',
      'pmh',
      'alternator',
      'auxBelt',
      'waterPump',
    ].includes(k),
)
