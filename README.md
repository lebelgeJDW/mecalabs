# MécaLab

Application Nuxt 4 en français pour démonter et animer 30 moteurs essence en 3D avec Three.js. Le bouton **Moteurs**, près du logo, change la scène sans recharger la page.

[Démarrage](#démarrage) · [Vérification](#vérification) · [Déploiement sur Vercel](#déploiement-sur-vercel)

| Modèle | Lien direct | Cylindres | Éléments démontables |
| --- | --- | --- | --- |
| BMW 330i E46 · M54B30 · 3,0 L | `/?moteur=bmw` | 6 | 155 |
| Toyota Corolla · 1ZZ-FE · 1,8 L | `/?moteur=toyota` | 4 | 108 |
| Renault Mégane III R.S. 250 · F4R 874 · 2,0 L Turbo | `/?moteur=renault` | 4 | 119 |
| Lamborghini Revuelto · L545 · 6,5 L | `/?moteur=lamborghini` | 12 | 234 |
| BMW M4 Competition G82 · S58B30T0 · 3,0 L biturbo | `/?moteur=m4` | 6 | 152 |
| Dacia Dokker TCe 130 FAP · H5H 470 · 1,3 L | `/?moteur=dacia` | 4 | 120 |

## Porsche

| Modèle et dossier | Lien direct | Architecture | Éléments démontables |
| --- | --- | --- | --- |
| [356 A Speedster 1600 Super · 616/2](docs/porsche-356/README.md) | `/?moteur=porsche-356` | Boxer 4 · 1,6 L | 80 |
| [917 K · Type 912/00](docs/porsche-917/README.md) | `/?moteur=porsche-917` | V12 à 180° · 4,5 L | 181 |
| [911 Carrera RS · 911/83](docs/porsche-rs/README.md) | `/?moteur=porsche-rs` | Boxer 6 · 2,7 L | 113 |
| [911 Turbo · 930/60](docs/porsche-930/README.md) | `/?moteur=porsche-930` | Boxer 6 · 3,3 L | 117 |
| [Carrera GT · M80.01](docs/porsche-gt/README.md) | `/?moteur=porsche-gt` | V10 à 68° · 5,7 L | 209 |
| [911 GT3 RS · DVYA](docs/porsche-gt3/README.md) | `/?moteur=porsche-gt3` | Boxer 6 · 4,0 L | 138 |

En coupe, comparez les cylindres 1 et 4 d’une 911 puis les cylindres 1 et 7 de la 917. Les pistons opposés du boxer s’approchent ensemble du vilebrequin. Ceux de la 917 partagent un maneton et se déplacent dans le même sens. Son ordre d’allumage est illustratif.

## Ferrari

| Modèle et dossier | Lien direct | Architecture | Éléments démontables |
| --- | --- | --- | --- |
| [250 GTO · 168 Comp/62](docs/ferrari-250/README.md) | `/?moteur=ferrari-250` | V12 à 60° · 3,0 L | 173 |
| [365 GTB/4 Daytona · Tipo 251](docs/ferrari-365/README.md) | `/?moteur=ferrari-365` | V12 à 60° · 4,4 L | 175 |
| [Testarossa · F113 A](docs/ferrari-tr/README.md) | `/?moteur=ferrari-tr` | V12 à 180° · 4,9 L | 238 |
| [F40 · F120 A](docs/ferrari-f40/README.md) | `/?moteur=ferrari-f40` | V8 à 90° · 2,9 L biturbo | 181 |
| [458 Italia · F136 FB](docs/ferrari-458/README.md) | `/?moteur=ferrari-458` | V8 à 90° · 4,5 L | 171 |
| [LaFerrari · F140 FE](docs/ferrari-laf/README.md) | `/?moteur=ferrari-laf` | V12 à 65° · 6,3 L | 234 |

En coupe, ouvrez la vue de la distribution sur la 250 GTO puis sur la Daytona pour comparer les deux et quatre arbres à cames. Sur la F40, suivez le circuit de chaque turbo jusqu’à son échangeur. La maquette de la LaFerrari montre le V12 thermique seul. Son dossier décrit l’apport du système hybride.

## Audi

| Modèle et dossier | Lien direct | Architecture | Éléments démontables |
| --- | --- | --- | --- |
| [quattro · WR](docs/audi-quattro/README.md) | `/?moteur=audi-quattro` | 5 en ligne · 2,1 L Turbo | 101 |
| [RS 2 Avant · ADU](docs/audi-rs2/README.md) | `/?moteur=audi-rs2` | 5 en ligne · 2,2 L Turbo | 124 |
| [RS 4 B7 · BNS](docs/audi-rs4/README.md) | `/?moteur=audi-rs4` | V8 à 90° · 4,2 L FSI | 171 |
| [R8 V10 · BUJ](docs/audi-r8/README.md) | `/?moteur=audi-r8` | V10 à 90° · 5,2 L FSI | 207 |
| [TT RS 8S · DAZA](docs/audi-tt/README.md) | `/?moteur=audi-tt` | 5 en ligne · 2,5 L TFSI | 130 |
| [RS 6 Avant C8 · DJPB](docs/audi-rs6/README.md) | `/?moteur=audi-rs6` | V8 à 90° · 4,0 L biturbo | 177 |

Les trois cinq-cylindres suivent le même ordre d’allumage, 1 → 2 → 4 → 5 → 3. En coupe, comparez les dix soupapes de la quattro aux vingt de la RS 2. Sur la TT RS, retirez le cache RS puis recherchez **MPI** et **FSI** pour isoler successivement les injecteurs du collecteur et ceux des cylindres. Activez **Transmission** et passez de la cinquième à la sixième pour voir changer l’embrayage actif et la réduction finale.

Sur la RS 6, retirez le cache pour voir les deux turbos logés entre les culasses. Comparez la position des échappements avec celle du V8 atmosphérique de la RS 4.

## Mercedes

| Modèle et dossier | Lien direct | Architecture | Éléments démontables |
| --- | --- | --- | --- |
| [300 SL · M 198 I](docs/mercedes-300sl/README.md) | `/?moteur=mercedes-300sl` | 6 en ligne · 3,0 L | 108 |
| [190 E 2.5-16 Evo II · M 102.992](docs/mercedes-190/README.md) | `/?moteur=mercedes-190` | 4 en ligne · 2,5 L | 103 |
| [600 SEL · M 120.980](docs/mercedes-600/README.md) | `/?moteur=mercedes-600` | V12 à 60° · 6,0 L | 238 |
| [E 55 AMG · M 113.990](docs/mercedes-e55/README.md) | `/?moteur=mercedes-e55` | V8 à 90° · 5,4 L à compresseur | 162 |
| [C 63 AMG · M 156.985](docs/mercedes-c63/README.md) | `/?moteur=mercedes-c63` | V8 à 90° · 6,2 L atmosphérique | 170 |
| [AMG GT S · M 178.980](docs/mercedes-gts/README.md) | `/?moteur=mercedes-gts` | V8 à 90° · 4,0 L biturbo | 180 |

Sur la 300 SL, suivez les conduites entre la pompe Bosch et les six cylindres inclinés. Sur la 190 E, isolez le vilebrequin pour compter ses quatre contrepoids. La 600 SEL permet de passer d’un banc de six cylindres à l’autre en coupe.

Pour comparer les V8, recherchez **Mercedes V8** dans le menu. Sur l’E 55, choisissez les **vis du compresseur** et lancez la lecture pour les observer en rotation. Repérez aussi les deux bougies et les trois soupapes de chaque cylindre. Sur la C 63, examinez le collecteur entre les culasses. Sur la GT S, retirez le cache AMG pour découvrir les turbos à cet emplacement.

Les dossiers précisent les dimensions, les calages et les [rapports de boîte](docs/transmissions/README.md) retenus à titre pédagogique.

## Navigation

Ouvrez **Moteurs** pour parcourir les 30 maquettes. La coche indique le modèle actif. Choisissez une marque à gauche sur ordinateur ou dans la liste au-dessus des résultats sur mobile. La recherche combine le modèle, le code moteur, la cylindrée et l’architecture. Essayez **M113**, **911** ou **Audi V8**. Les espaces, les accents et les tirets restent facultatifs.

Depuis la recherche, **Entrée** ouvre le premier résultat et **↓** rejoint les vignettes. Déplacez-vous avec les flèches et validez avec **Entrée**. **Échap** ferme la fenêtre.

La BMW 330i s’ouvre par défaut. L’historique du navigateur fonctionne aussi pour changer de moteur. Chaque maquette garde sa sélection, ses pièces retirées, sa recherche, sa vue, son cylindre, son angle de cycle et sa vitesse pendant la visite. La lecture se met en pause au changement de moteur. La caméra repart de la face choisie. Un rechargement complet rétablit les pièces de tous les modèles. Le bouton de réinitialisation agit sur le moteur affiché.

## Voitures

La [Renault Clio Williams de 1993](docs/clio/README.md) reste accessible par lien direct à `/?voiture=clio-williams`. La phase 1 comprend 172 éléments démontables, huit ensembles et huit angles de vue. Le capot, les portes et le hayon sont articulés. La lecture anime le vilebrequin, les quatre bielles, les pistons et les roues selon le rapport choisi. La commande de braquage agit sur le volant et les roues avant. **Moteur F7R** permet de parcourir les quatre temps sur 720° et d’observer les seize soupapes. **Circuit 12 V** propose cinq essais de continuité avec dépose des composants.

Choisir **Vue en coupe** puis **Compartiment moteur** pour examiner le F7R en mouvement. En **Vue éclatée**, choisir un ensemble et régler l’écartement. Le [film de présentation](public/media/clio-williams.mp4) dure 30 secondes.

## Carburateurs

Le **Dell’Orto SHA 15/15 C** pour Peugeot 103 SPX reste accessible par lien direct à `/?carburateur=sha-15-15`. La vue éclatée propose 38 éléments, un curseur d’écartement et six ensembles. La recherche accepte le nom, le repère ou la référence Dell’Orto. La coupe permet de manipuler le boisseau et le volet de starter. **Moteurs** ramène aux moteurs sans perdre les pièces retirées.

Le [dossier du SHA](docs/sha/README.md) réunit les références, les cotes, les hypothèses et la [planche A3 de l’éclaté](public/images/sha/eclate-02045.pdf). Les illustrations et le modèle 3D sont servis localement.

## Démarrage

Utiliser Node.js 24.20.0 comme dans `.nvmrc`, npm et un navigateur compatible WebGL 2. Les autres versions de Node acceptées figurent dans `package.json`. Exécuter les commandes depuis la racine du dépôt.

```sh
npm ci
npm run dev
```

Ouvrir l’URL locale indiquée par Nuxt. Sur une installation déjà préparée, seule la commande `npm run dev` est nécessaire.

## Explorer

- Activer **Transmission**, puis choisir un rapport pour examiner l’embrayage et la boîte en coupe. **N** correspond au point mort. Le [dossier des transmissions](docs/transmissions/README.md) réunit les références et les hypothèses pour les différentes voitures. Ouvrir directement l’ensemble avec `/?moteur=bmw&transmission=1`.

- Faire glisser pour tourner, utiliser la molette ou pincer pour zoomer et glisser avec deux doigts pour déplacer. Le bouton de recentrage reprend le cadrage initial.
- Cliquer sur une pièce, un repère ou une ligne de la liste. La fiche décrit son rôle. L’œil retire ou replace la pièce. **Isoler** permet de l’observer seule.
- Choisir le cylindre avant de retirer une pièce répétée. Le menu à trois points agit sur le cylindre ou le moteur entier.
- En **Vue en coupe**, choisir un temps ou faire glisser le curseur. L’angle affiché correspond au cylindre sélectionné. Les traits sous les numéros montrent la phase de chaque cylindre.
- Le bouton de l’échappement montre la face correspondante en vue complète. En coupe, il masque ou affiche le circuit sans démonter les éléments. **Distribution** montre les chaînes des BMW, de la Toyota et de la Lamborghini ou la courroie crantée de la Renault. Sur la M4, la Mégane et la Revuelto, la coupe masque d’abord l’échappement pour dégager la vue des pistons.
- Avec le focus sur la scène, la barre d’espace commande la lecture. Les flèches gauche et droite déplacent le cycle de 5°.
- Les icônes de la barre supérieure ouvrent les films, le dossier illustré et l’aide. Chaque moteur dispose d’un film et d’une démonstration de 30 secondes.
- Le [comparatif des blocs et des carters](docs/blocs/README.md) présente les cinq premières maquettes, les pièces de référence et les limites de la reconstitution.
- Le [dossier du Dokker](docs/dacia/README.md) réunit les références du H5H 470, les photos du bloc et les hypothèses pour les deux chaînes. En coupe, choisir **Distribution** pour dégager la chaîne de pompe à huile.
- Le [dossier du F4R 874](docs/renault/README.md) réunit les sources, les PDF, les calculs et les limites de la reconstitution de la Mégane.
- Le [dossier du V12 L545](docs/lamborghini/README.md) détaille les cotes, les deux bancs et l’ordre d’allumage. La coupe change de côté en passant du banc A au banc B.
- Le [dossier du S58B30T0](docs/m4/README.md) réunit les références du coupé de 510 ch. La vue Distribution dégage les chaînes côté boîte et le filtre « rotor » distingue les deux turbos.

## Vérification

| Commande | Fonction |
| --- | --- |
| `npm run typecheck` | Contrôle TypeScript des composants et de l’application Nuxt |
| `npm test` | Vitest, Vue Test Utils et tests Node sur les scènes Three.js |
| `npm run build` | Prérendu Nuxt et génération des fichiers statiques de production dans `dist/` |
| `npm run check` | Typage, tests puis génération |
| `npm run preview` | Aperçu local du dernier build sur le port 4173 par défaut |
| `npm run test:e2e` | Tests Chromium sur le dernier build avec un serveur local temporaire |
| `npm run format` | Formatage des sources et des tests avec Prettier |

Pour les tests navigateur, installer Chromium une fois via `npx playwright install chromium` ou définir `CHROMIUM_PATH` vers un exécutable Chromium existant. Lancer `npm run check` avant `npm run test:e2e`. Les scénarios vérifient les changements de modèle, l’historique, le démontage, la sélection 3D, la lecture, les médias et la disposition des commandes à dix largeurs.

Les tests mécaniques contrôlent notamment la continuité des parois des blocs et des chemises en vue complète, l’ordre d’allumage sur 720°, les jonctions entre bielles, axes et manetons, les soupapes, l’alignement des conduits, les panaches et le dégagement du volume balayé par le volant.

## Déploiement sur Vercel

1. Envoyer la branche `main` sur GitHub en incluant `package-lock.json` et les médias de `public/`.
2. Dans [Vercel](https://vercel.com/new), connecter GitHub, autoriser l’accès au dépôt et choisir **Import**.
3. Garder la racine du dépôt (`./`), où se trouve `package.json`. Le fichier [vercel.json](vercel.json) sélectionne **Other** pour servir le site statique, installe les dépendances avec `npm ci`, lance `npm run build` et publie `dist/`. Aucune variable d’environnement n’est nécessaire.
4. Cliquer sur **Deploy**. Vérifier la scène 3D et la lecture d’un film, puis tester `/?moteur=toyota`. Les prochains envois sur la branche de production `main` déclenchent un nouveau déploiement.

Les 61 vidéos de `public/media/` occupent environ 871 Mo. Privilégier [l’intégration Git](https://vercel.com/docs/git) pour éviter la [limite d’envoi de la CLI](https://vercel.com/docs/limits#static-file-uploads) sur l’offre Hobby. Le dossier `dist/` est régénéré à chaque build et reste hors de Git.

Les copies de travail des PDF des constructeurs dans `docs/*/originaux/` restent locales. Les dossiers de documentation fournissent les liens vers les publications et les empreintes des fichiers consultés.

## Déploiement Linux

Servir directement le contenu de **dist/** à la racine du site sur un serveur HTTP statique. Le build contient du HTML, du CSS, du JavaScript, des polices et des médias utilisables sur Linux x86-64 ou ARM64. Node.js sert à construire le site. Les dépendances natives de développement restent hors de `dist/`.

Conserver les répertoires `_nuxt/`, `images/`, `models/` et `media/`. Servir les MP4 avec le type `video/mp4` et la prise en charge des requêtes HTTP par plages pour permettre le déplacement dans les vidéos. Un double-clic sur `index.html` via `file://` ne charge pas correctement les modules Nuxt. L’application utilise des médias locaux. Seule la consultation des liens externes du dossier nécessite un accès aux sites cités.

## Organisation

- `app/pages/index.vue` relie le paramètre d’URL au modèle et gère les raccourcis.
- `app/domain/engines.ts` enregistre les catalogues, les alias de recherche et les imports dynamiques. `annotations.ts` place les repères.
- `app/composables/useWorkbench.ts` gère les actions et l’état indépendant de chaque modèle. `useEngineScene.ts` pilote le chargement, l’animation et la libération de la scène WebGL.
- `app/components/` contient l’interface commune aux moteurs, le lecteur du cycle, les fiches et les ressources.
- `app/simulation/core/` rassemble la cinématique, les géométries partagées, les matériaux, le flux des gaz, les effets de fumée et le rendu. Les modules JavaScript de mécanique s’exécutent aussi dans les tests sans navigateur.
- Chaque dossier de moteur dans `app/simulation/` contient les dimensions, les pièces spécifiques, les circuits, les angles de caméra et les références. Les identifiants des collections commencent par `porsche-`, `ferrari-`, `audi-` ou `mercedes-`. Les moteurs boxer partagent le module `boxer/`. Les géométries détaillées sont chargées à la demande. Une seule scène est montée à la fois.
- `public/images/` contient les miniatures et les planches. `public/media/` contient les vidéos. Les licences des dépendances distribuées figurent dans `public/licences.txt`.

Pour ajouter un moteur, créer son dossier de simulation, réutiliser les fonctions de `core/`, enregistrer son catalogue et ses imports dans `engines.ts`, puis fournir ses médias. Les identifiants de familles de pièces ne se terminent pas par un chiffre. Le suffixe numérique distingue les exemplaires par cylindre. Ajouter les valeurs attendues et les contrôles spécifiques du nouveau modèle dans les tests.

## Génération des médias

Pour les collections Porsche, Ferrari, Audi et Mercedes, `tools/engine-media.mjs` produit les illustrations et les MP4 depuis les modèles 3D. Exécuter depuis `app/` avec Chromium Playwright et FFmpeg doté de libx264. Les variables `CHROMIUM_PATH` et `FFMPEG` permettent de choisir les exécutables. La démonstration filme le dernier build. Après la génération des vidéos, relancer le build pour les inclure dans `dist/`.

```sh
node tools/engine-media.mjs plates porsche-356 porsche-gt3
node tools/engine-media.mjs film porsche-356 porsche-gt3
npm run build
node tools/engine-media.mjs demo porsche-356 porsche-gt3
npm run build
```

## Portée de la simulation

Les coupures, les temps de soupape et les gaz sont pédagogiques. Le cycle à vitesse 1× dure huit secondes. Les pièces peuvent être retirées pendant l’animation sans simulation des pannes qui en résulteraient. Le dossier illustré précise les approximations propres à chaque moteur et donne accès aux documents et photographies de référence.
