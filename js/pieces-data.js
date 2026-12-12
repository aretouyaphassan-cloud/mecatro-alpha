/* Catalogue des pièces — SANS PRIX (première version).
   ⚠ LISTE À VALIDER PAR LE GARAGE : les marques indiquées pour chaque pièce sont une proposition de départ,
   pas un état du stock. Corriger ici : ajouter / retirer des identifiants de marques (voir js/marques.js).
   brands: 'all' = pièce non liée à une marque (à confirmer selon le véhicule). */
window.MA_PARTS_CATEGORIES = [
  { id: 'moteur', fr: 'Moteur & filtration', en: 'Engine & filters' },
  { id: 'freinage', fr: 'Freinage', en: 'Brakes' },
  { id: 'suspension', fr: 'Suspension & direction', en: 'Suspension & steering' },
  { id: 'electricite', fr: 'Électricité & allumage', en: 'Electrics & ignition' },
  { id: 'transmission', fr: 'Transmission', en: 'Transmission' },
  { id: 'climatisation', fr: 'Climatisation & refroidissement', en: 'A/C & cooling' },
  { id: 'cles', fr: 'Clés & programmation', en: 'Keys & programming' }
];
(() => {
  const COURANTES = ['toyota', 'mercedes', 'hyundai', 'kia', 'mitsubishi', 'nissan', 'suzuki', 'jetour', 'peugeot', 'renault', 'volkswagen', 'lexus'];
  const DIESEL = ['toyota', 'mercedes', 'hyundai', 'kia', 'mitsubishi', 'nissan', 'isuzu', 'peugeot', 'renault', 'volkswagen'];
  const P = (id, cat, fr, en, dfr, den, brands) => ({ id, cat, fr, en, dfr, den, brands });
  window.MA_PARTS = [
    P('filtre-huile', 'moteur', 'Filtre à huile', 'Oil filter', 'Remplacé à chaque vidange pour protéger le moteur.', 'Replaced at every oil change to protect the engine.', COURANTES),
    P('filtre-air', 'moteur', 'Filtre à air moteur', 'Engine air filter', 'Air propre pour la combustion : puissance et consommation maîtrisées.', 'Clean intake air for steady power and fuel economy.', COURANTES),
    P('filtre-carburant', 'moteur', 'Filtre à carburant', 'Fuel filter', 'Essence ou gasoil : protège pompe et injecteurs des impuretés.', 'Petrol or diesel: shields the pump and injectors from impurities.', COURANTES),
    P('filtre-habitacle', 'moteur', "Filtre d'habitacle", 'Cabin filter', "Air filtré dans l'habitacle, climatisation plus efficace.", 'Filtered cabin air and more efficient A/C.', COURANTES),
    P('bougies', 'moteur', "Bougies d'allumage", 'Spark plugs', 'Moteurs essence : démarrage franc, ralenti stable.', 'Petrol engines: clean starts and a stable idle.', COURANTES),
    P('prechauffage', 'moteur', 'Bougies de préchauffage', 'Glow plugs', 'Moteurs diesel : démarrage à froid fiable.', 'Diesel engines: reliable cold starts.', DIESEL),
    P('distribution', 'moteur', 'Kit de distribution', 'Timing kit', 'Courroie ou chaîne, galets et tendeur : pièce critique à remplacer à temps.', 'Belt or chain, idlers and tensioner: critical, replace on time.', COURANTES),
    P('courroie-accessoires', 'moteur', "Courroie d'accessoires", 'Accessory belt', 'Entraîne alternateur, climatisation et direction assistée.', 'Drives the alternator, A/C and power steering.', COURANTES),
    P('plaquettes', 'freinage', 'Plaquettes de frein', 'Brake pads', 'Avant et arrière : freinage sûr et silencieux.', 'Front and rear: safe, quiet braking.', COURANTES),
    P('disques', 'freinage', 'Disques de frein', 'Brake discs', 'Remplacés par paire quand ils sont usés ou voilés.', 'Replaced in pairs when worn or warped.', COURANTES),
    P('amortisseurs', 'suspension', 'Amortisseurs', 'Shock absorbers', 'Tenue de route et confort, essentiels sur nos routes.', 'Road holding and comfort, essential on our roads.', COURANTES),
    P('rotules', 'suspension', 'Rotules, biellettes & silentblocs', 'Ball joints, links & bushings', 'Supprime jeux, claquements et usure anormale des pneus.', 'Removes play, knocks and uneven tyre wear.', COURANTES),
    P('roulements', 'suspension', 'Roulements de roue', 'Wheel bearings', 'Un ronflement qui augmente avec la vitesse ? Souvent eux.', 'A hum that rises with speed? Often the culprit.', COURANTES),
    P('batterie', 'electricite', 'Batterie', 'Battery', 'Contrôlée et remplacée selon la capacité exigée par le véhicule.', 'Tested and replaced to the capacity the vehicle requires.', 'all'),
    P('alternateur', 'electricite', 'Alternateur & démarreur', 'Alternator & starter', 'Charge de la batterie et démarrage du moteur.', 'Battery charging and engine cranking.', COURANTES),
    P('capteurs', 'electricite', 'Capteurs', 'Sensors', 'ABS, vilebrequin, arbre à cames, sonde lambda : identifiés au diagnostic.', 'ABS, crankshaft, camshaft, oxygen sensor: pinpointed by diagnostics.', COURANTES),
    P('bobines', 'electricite', "Bobines d'allumage", 'Ignition coils', 'Ratés moteur et voyant allumé : une cause fréquente.', 'Misfires and a warning light: a frequent cause.', COURANTES),
    P('embrayage', 'transmission', "Kit d'embrayage", 'Clutch kit', 'Disque, mécanisme et butée pour les boîtes manuelles.', 'Disc, pressure plate and bearing for manual gearboxes.', COURANTES),
    P('atf', 'transmission', 'Huile & filtre de boîte automatique', 'Automatic gearbox oil & filter', 'Vidange de boîte automatique avec le fluide adapté.', 'Automatic gearbox service with the correct fluid.', COURANTES),
    P('compresseur', 'climatisation', 'Compresseur de climatisation', 'A/C compressor', 'Cœur du circuit de climatisation, contrôlé avant remplacement.', 'Heart of the A/C system, tested before replacement.', COURANTES),
    P('pompe-eau', 'climatisation', 'Pompe à eau & thermostat', 'Water pump & thermostat', 'Évite la surchauffe moteur.', 'Prevents engine overheating.', COURANTES),
    P('radiateur', 'climatisation', 'Radiateur', 'Radiator', 'Refroidissement moteur fiable en climat chaud.', 'Reliable engine cooling in hot weather.', COURANTES),
    P('cles', 'cles', 'Clés & télécommandes', 'Keys & remotes', 'Clé, télécommande ou clé mains libres, programmée sur votre véhicule.', 'Key, remote or keyless fob, programmed to your vehicle.', 'all'),
    P('programmation', 'cles', 'Programmation de clés', 'Key programming', 'Double de clé, perte totale, synchronisation antidémarrage. Selon le modèle : demandez-nous.', 'Spare key, all keys lost, immobiliser pairing. Depends on the model: ask us.', 'all')
  ];
})();
