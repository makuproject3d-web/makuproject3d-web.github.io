// Avis du paddock : toutes les données de l'outil. Pour ajouter un test, copiez une ligne.
// Un avis écrit : [source, n, résumé]   n : 1 = recommandé, 0.5 = partagé, 0 = déconseillé
// Une vidéo :     [identifiant YouTube, chaîne, titre court, langue, secondes de départ (facultatif)]
// Règle : on ne résume que ce qui a été lu. Une vidéo non regardée est citée par son titre, sans avis attribué.

const SOURCES = {
  gag: { nom: 'Gaga Racing', url: 'https://gagaracing.com/articles/simagic-green-flag-bundle-test-alpha-evo-sport-gt-neo-p700', date: 'août 2026' },
  isr: { nom: 'Inside Sim Racing', url: 'https://isrtv.com/simnet-shb-100-review-hydro-link-pro-kit-tested/', date: 'août 2026', en: 1 },
  btl: { nom: 'BoxThisLap', url: 'https://boxthislap.org/asetek-racing-shifter-handbrake-review/', date: 'déc. 2026', en: 1 },
  sc:  { nom: 'SuperChicane', abo: 'https://www.youtube.com/@superchicane', b: 'https://superchicane.fr/meilleur-volant-direct-drive/', p: 'https://superchicane.fr/meilleur-pedalier-simracing/', date: 'nov. 2026' },
  lmv: { nom: 'Sam et Flo', abo: 'https://www.youtube.com/@SametFlo', date: '2026' },
  pil: { nom: 'La Piloterie', abo: 'https://www.youtube.com/@LaPiloterie', url: 'https://lapiloterie.com/test-logitech-rs50/', date: 'nov. 2026' },
  hr:  { nom: 'HomeRacing', date: 'juil. 2025' },
  bm:  { nom: 'Boosted Media', abo: 'https://www.youtube.com/@boostedmedia', url: 'https://boostedmedia.net/sim-racing/hardware-reviews/the-essential-direct-drive-sim-racing-buyers-guide/', date: 'déc. 2026', en: 1 },
  src: { nom: 'SimRacingCockpit', url: 'https://simracingcockpit.gg/direct-drive-wheels/', date: 'déc. 2026', en: 1 },
  srf: { nom: 'Sim-racing.fr', abo: 'https://sim-racing.fr/', url: 'https://sim-racing.fr/bundle-asetek-forte/', date: '2024' },
  srs: { nom: 'SimRacingSetup', url: 'https://simracingsetup.com/product-guides/best-sim-racing-pedals/', date: 'janv. 2026', en: 1 },
};

// vis : [fixation, lien vers la notice du fabricant]
// m : machines (pc, ps, xb)   nm : couple annoncé   prix : repère en euros, base seule sauf pack
const BASES = [
  { id: 't598', nom: 'Thrustmaster T598', marque: 'Thrustmaster', m: ['pc', 'ps'], nm: 5, prix: 430, pack: 1, note: 'Pack complet, vu à 430 € en promotion, 500 € d\'habitude. La version Xbox est un modèle séparé.', avis: [
      ['sc', 1, 'Bon rapport qualité-prix pour débuter sur PlayStation, moteur qui ne chauffe pas. Le suivi en jeu varie selon les titres PS5.'],
      ['lmv', 0.5, 'Très bon moteur, à conseiller sur PlayStation mais pas pour un joueur uniquement PC. Pédales de base à faire évoluer.', 'https://lesmeilleursvolants.fr/thrustmaster-t598/', 'fév. 2026']],
    videos: [['psYVkCwSbTw', 'SuperChicane', 'Le T598 : le passage sur la base', 'fr', 301], ['m60GAx7yClk', 'L1ftandCoast', 'T598 évalué sur PS5 et PC', 'fr']] },
  { id: 'r5pro', nom: 'Moza R5 Pro', marque: 'Moza', m: ['pc'], nm: 6, prix: 400, pack: 1, note: 'Vendue en pack, avec volant et pédales.', avis: [
      ['sc', 1, 'Un bon premier direct drive sur PC. Le frein du pack est le point à améliorer en premier.'],
      ['bm', 1, 'La R5 d\'origine est leur choix pour entrer dans le direct drive à petit budget.']],
    videos: [['iUEgqk70YyI', 'SuperChicane', 'Test Moza R5 Pro : base, volant et pédalier', 'fr'], ['bmcydIeYzpI', 'Danny Lee', 'CSL DD 5 Nm ou Moza R5 pour débuter (R5 d\'origine)', 'en']] },
  { id: 'csldd', vis: ["4 vis M6, longueur = 10 mm + l'épaisseur du support. Écrous coulissants fournis, vis non fournies. Les trous de face ne servent pas à la fixer.", "https://assets.fanatec.com/fanatec-pwa/image/upload/downloads-prod/pdfs/P1904A-CSL-DD-Manual-EN_03.pdf"], nom: 'Fanatec CSL DD 8 Nm', marque: 'Fanatec', m: ['pc', 'xb'], nm: 8, prix: 430, note: 'Xbox avec une roue sous licence. Existe aussi en 5 Nm.', avis: [
      ['lmv', 1, 'Toujours une référence de prix après des années d\'usage, à condition de viser la version 8 Nm.', 'https://lesmeilleursvolants.fr/fanatec-csl-dd/', 'mai 2026'],
      ['src', 1, 'Son choix à petit budget : douce et détaillée pour son couple.'],
      ['hr', 0.5, 'Valeur sûre, mais la concurrence a réduit son avantage de prix.', 'https://homeracing.fr/tests/volants/fanatec-csl-dd/'],
      ['bm', 0.5, 'Plus la meilleure affaire. La 8 Nm se défend encore, surtout pour Xbox ou si l\'on a déjà du Fanatec.'],
      ['sc', 0.5, 'Préfère la Simagic EVO Sport, sauf pour jouer sur Xbox.']],
    videos: [['oeW9kYUrLRY', 'L1ftandCoast', 'Faut-il acheter la CSL DD ? Test du GT DD Pro', 'fr'], ['sJDetfW3nGE', 'Gaga Racing', 'Pourquoi je ne conseille plus ce bundle à 480 €', 'fr']] },
  { id: 'gtdd', vis: ["4 vis M6, longueur = 10 mm + l'épaisseur du support. Écrous coulissants fournis, vis non fournies.", "https://assets.fanatec.com/fanatec-pwa/image/upload/downloads-prod/pdfs/GT-DD-PRO-Manual-EN_01.pdf"], nom: 'Fanatec GT DD Pro', marque: 'Fanatec', m: ['pc', 'ps', 'xb'], nm: 8, prix: 430, note: 'Xbox avec une roue sous licence.', avis: [
      ['sc', 1, 'Le choix sans surprise sur PlayStation, utilisable sur un bureau avec une bonne pince.'],
      ['bm', 0.5, 'Bonne base PlayStation, mais la RS50 rend le même couple pour moins cher.']],
    videos: [['oeW9kYUrLRY', 'L1ftandCoast', 'Test du Fanatec GT DD Pro', 'fr']] },
  { id: 'rs50', vis: ["Vis M6 avec rondelles et écrous coulissants. Deux écrous suffisent si votre châssis n'a pas les quatre trous.", "https://www.logitech.com/content/dam/support/simulation/rs50/rs50-ps-and-pc-setup-guide-ap.pdf"], nom: 'Logitech G RS50', marque: 'Logitech', m: ['pc', 'ps', 'xb'], nm: 8, prix: 400, note: 'Deux versions : la PlayStation/PC marche aussi sur Xbox avec le moyeu RS Xbox. L\'autre ne marchera jamais sur PlayStation.', avis: [
      ['sc', 1, 'Parmi les 8 Nm les plus réussies, excellente sur Gran Turismo 7. Logiciel limité.'],
      ['lmv', 0.5, 'Convaincante sur PS5, moins détaillée que ses rivales sur PC.', 'https://lesmeilleursvolants.fr/logitech-g-rs50/', 'janv. 2026'],
      ['pil', 1, 'Recommandée pour sa simplicité : elle marche bien partout sans longs réglages. Moins fine que Moza et Simagic.'],
      ['bm', 1, 'Meilleur achat que la GT DD Pro pour un nouveau venu qui veut du simple.']],
    videos: [['Uf9VZkfsRXM', 'La Piloterie', 'RS50 : le meilleur direct drive pour débuter ?', 'fr'], ['uzP-z8rf2cI', 'L1ftandCoast', 'Test complet, deux mois après la sortie', 'fr']] },
  { id: 'r9', vis: ["4 vis M6 par-dessous, entraxe 78,4 × 66 mm.", "https://cdn.shopify.com/s/files/1/0937/0802/6176/files/MOZA_R9_V3_User_Manual.pdf"], nom: 'Moza R9 V3', marque: 'Moza', m: ['pc', 'xb'], nm: 9, prix: 270, note: 'Xbox avec la roue Moza ESX. Prix relevé chez Moza, il peut remonter.', avis: [
      ['sc', 1, 'Rapport qualité-prix presque imbattable. Petits effets un peu flous, retour au centre plus lent en rallye.'],
      ['pil', 1, 'La R9 donne plus d\'informations que la RS50, mais demande de passer du temps dans le logiciel.']],
    videos: [['MrwiY3P1iT0', 'MakaRSR', 'R9 V3 : le meilleur rapport qualité-prix ?', 'fr'], ['1a_A73-0w9c', 'SuperChicane', 'Test Moza R9 V3', 'fr']] },
  { id: 'evos', vis: ["Par-dessous : vis M6 × 10. Équerres latérales en option : M6 × 12 côté base, M8 × 14 côté châssis.", "https://cdn.shopify.com/s/files/1/0764/6756/8943/files/Alpha_EVO-User_Guide-EN-2026.4.14.pdf?v=1776160385"], nom: 'Simagic Alpha EVO Sport', marque: 'Simagic', m: ['pc'], nm: 9, prix: 395, note: 'Plutôt pour des roues de 30 cm maximum.', avis: [
      ['sc', 1, 'La meilleure sous 10 Nm selon leur test : dynamique, logiciel solide, écosystème ouvert.'],
      ['pil', 1, 'Devant la RS50 et la Moza R9 sur les sensations fines.'],
      ['bm', 1, 'Gamme EVO : le meilleur rapport qualité-prix pour la plupart des joueurs PC.']],
    videos: [['qobjCBzwjYw', 'Gaga Racing', 'Alpha EVO Sport : moins puissante, et moins fun ?', 'fr'], ['CX6znybPh3M', 'SuperChicane', 'EVO Sport : la meilleure à moins de 500 € ?', 'fr']] },
  { id: 'r12', vis: ["4 vis M6 par-dessous, entraxe 78,4 × 66 mm. Trous à l'avant en plus sur la V2.", "https://support.mozaracing.com/en/support/solutions/articles/70000668789-moza-r12-wheel-base-support"], nom: 'Moza R12 V2', marque: 'Moza', m: ['pc', 'xb'], nm: 12, prix: 360, note: 'Xbox avec la roue Moza ESX.', avis: [
      ['sc', 1, 'Leur meilleur compromis sur PC : 12 Nm à prix contenu, fixation rigide. Gros effets parfois confus.'],
      ['hr', 1, 'Test de la première R12 : très douce, bien construite, mais elle peut perdre du couple sur de longues sessions.', 'https://homeracing.fr/tests/volants/moza-r12/']],
    videos: [['BS8NpVE-uKA', 'SuperChicane', 'Test Moza R12 V2', 'fr']] },
  { id: 'evo12', vis: ["Par-dessous : vis M6 × 10. Équerres latérales en option : M6 × 12 côté base, M8 × 14 côté châssis.", "https://cdn.shopify.com/s/files/1/0764/6756/8943/files/Alpha_EVO-User_Guide-EN-2026.4.14.pdf?v=1776160385"], nom: 'Simagic Alpha EVO 12 Nm', marque: 'Simagic', m: ['pc'], nm: 12, prix: 550, avis: [
      ['sc', 1, 'Sans rivale à 12 Nm dans leurs tests, à l\'aise avec une roue de 33 cm.'],
      ['bm', 1, 'Gamme EVO très recommandée sur PC. Aucun support console, quelques bizarreries de logiciel.']],
    videos: [['xV4BPeRfGz4', 'SuperChicane', 'Test Simagic EVO 12 Nm', 'fr']] },
  { id: 'r16', nom: 'Moza R16 Ultra', marque: 'Moza', m: ['pc', 'xb'], nm: 16, prix: 550, note: 'Xbox avec la roue Moza ESX.', avis: [
      ['sc', 1, 'Impressionnante pour son prix, bons réglages d\'usine sur circuit. Réglage long en rallye.']],
    videos: [['mHi1o2aylPE', 'SuperChicane', 'R16 Ultra : 16 Nm pour moins de 550 € ?', 'fr']] },
  { id: 'dd+', vis: ["4 vis M6, longueur = 10 mm + l'épaisseur du support, par-dessous ou par les côtés. Écrous fournis, vis non fournies. Jamais par les trous de face.", "https://www.fanatec.com/us/en/explorer/products/racing-wheels-wheel-bases/cs-dd-plus/"], nom: 'Fanatec ClubSport DD+', marque: 'Fanatec', m: ['pc', 'ps', 'xb'], nm: 18, prix: 650, note: 'PC et PlayStation directement. Xbox avec une roue sous licence. Prix en promotion fin 2026, 800 € d\'habitude.', avis: [
      ['sc', 1, 'Rien d\'équivalent sur PlayStation parmi leurs tests. Pince de bureau chère, pas de fixation avant.'],
      ['bm', 0.5, 'Son intérêt, c\'est la PS5. Les autres n\'en ont en général pas besoin.']],
    videos: [] },
  { id: 'laprima', nom: 'Asetek La Prima', marque: 'Asetek', m: ['pc'], nm: 12, prix: 760, note: 'Souvent en promotion, jusqu\'à moitié prix en pack. Trous de fixation propres à la marque : vérifiez votre support.', avis: [
      ['srf', 1, 'Sensations excellentes et base très réactive, comme une Forte moins puissante. Sature un peu dans certaines situations.', 'https://sim-racing.fr/asetek-la-prima-test-avis/', 'juin 2024'],
      ['bm', 0.5, 'Pour un joueur PC qui veut du matériel bien fait, sans être dans leurs premiers choix. Le support peut demander des trous en plus.']],
    videos: [['s09SdTrMEZo', 'Serial Driver', 'Test de la base La Prima avec le volant Forte', 'fr'], ['ydoZ3f1KjyA', 'La Piloterie', 'La Prima, le volant qui veut trop bien faire', 'fr'], ['DgHOc9jpYjk', 'Sam et Flo', 'La Prima, Forte ou Invicta : les différences', 'fr']] },
  { id: 'forteb', nom: 'Asetek Forte', marque: 'Asetek', m: ['pc'], nm: 18, prix: 960, note: 'Trous de fixation propres à la marque : vérifiez votre cockpit.', avis: [
      ['sc', 0.5, 'Retour de force exceptionnel et sécurité soignée. Mais pas de réglage au volant, et plutôt 14 à 15 Nm ressentis après plus de 100 heures.'],
      ['srf', 1, 'Très bien noté en ensemble complet. Aucun réglage de la base depuis le volant.', 'https://sim-racing.fr/bundle-asetek-forte/', 'mai 2024'],
      ['bm', 0.5, 'Qualité du retour de force au plus haut niveau, mais choix de volants plus limité que chez Fanatec.']],
    videos: [['mU-RRNaGdXA', 'AD SimRacing', 'Base et volant Forte, avis', 'fr'], ['DgHOc9jpYjk', 'Sam et Flo', 'La Prima, Forte ou Invicta : les différences', 'fr']] },
  { id: 'evop', vis: ["Par-dessous : vis M6 × 10. Équerres latérales ou avant en option : M6 × 12 côté base, M8 × 14 côté châssis.", "https://cdn.shopify.com/s/files/1/0764/6756/8943/files/Alpha_EVO-User_Guide-EN-2026.4.14.pdf?v=1776160385"], nom: 'Simagic Alpha EVO Pro', marque: 'Simagic', m: ['pc'], nm: 18, prix: 755, avis: [
      ['sc', 1, 'Leur référence sur PC, très vive en rallye. Exige un cockpit rigide.'],
      ['bm', 1, 'Même gamme EVO très recommandée, avec plus de réserve de couple.']],
    videos: [['EDOHn94-Hbo', 'Gaga Racing', 'Test complet de l\'Alpha EVO Pro 18 Nm', 'fr']] },
  { id: 'sc3s', vis: ["Par-dessous : 4 écrous en T M6 dans des rails écartés de 78,4 mm. Par l'avant : 4 vis M8, entraxe d'environ 135 mm. Visserie fournie.", "https://lesmeilleursvolants.fr/simucube-3-sport-pro-test/"], nom: 'Simucube 3 Sport', marque: 'Simucube', m: ['pc'], nm: 15, prix: 1250, note: 'Ajoutez l\'attache et le Link Hub, vendus à part. Garantie 3 ans.', avis: [
      ['lmv', 1, 'La meilleure base de 15 Nm qu\'ils aient testée, après six mois et 140 heures. Son défaut : la Pro coûte à peine plus.', 'https://lesmeilleursvolants.fr/simucube-3-sport-pro-test/', 'nov. 2026'],
      ['bm', 1, 'Leur référence pour le retour de force. Prix élevé et peu de volants : regardez ailleurs si le budget compte.']],
    videos: [] },
  { id: 'sc3p', vis: ["Par-dessous : 4 écrous en T M6 dans des rails écartés de 78,4 mm. Par l'avant : 4 vis M8, entraxe d'environ 135 mm. Visserie fournie.", "https://lesmeilleursvolants.fr/simucube-3-sport-pro-test/"], nom: 'Simucube 3 Pro', marque: 'Simucube', m: ['pc'], nm: 25, prix: 1490, note: 'Ajoutez l\'attache et le Link Hub, vendus à part. Cockpit très rigide. Garantie 3 ans.', avis: [
      ['lmv', 1, 'Leur préférée des deux : plus de réserve et des suspensions plus lisibles. L\'attache est peu pratique.', 'https://lesmeilleursvolants.fr/simucube-3-sport-pro-test/', 'nov. 2026'],
      ['bm', 1, 'Leur référence pour le retour de force. Prix élevé et peu de volants : regardez ailleurs si le budget compte.']],
    videos: [] },
  { id: 'apex8', nom: 'Conspit Ares Apex', marque: 'Conspit', m: ['pc'], nm: 8, prix: 370, note: 'Pince de bureau en option, environ 40 €. En pack avec volant et pédalier : environ 740 €.', avis: [
      ['lmv', 1, 'Très bon niveau de détail et excellent rapport qualité-prix. Les butées restent un peu sèches sur les rebonds.', 'https://lesmeilleursvolants.fr/conspit-ares-apex-bundle/', 'août 2026'],
      ['srf', 1, 'Belle base, bien fabriquée, conseillée surtout en pack pour débuter.', 'https://sim-racing.fr/conspit-ares-test-avis/', 'avril 2026']],
    videos: [] },
  { id: 'ares12', nom: 'Conspit Ares 12', marque: 'Conspit', m: ['pc'], nm: 12, prix: 590, note: 'Souvent en promotion, vers 520 €.', avis: [
      ['lmv', 1, 'Matériel salué dès le départ, retour de force décevant au début. Une mise à jour gratuite a changé la donne et ajouté 2 Nm.', 'https://lesmeilleursvolants.fr/conspit-ares-direct-drive-test/', '2025'],
      ['srf', 1, 'Logiciel bien amélioré avec le temps.', 'https://sim-racing.fr/conspit-ares-test-avis/', 'avril 2026']],
    videos: [] },
  { id: 'ares20', nom: 'Conspit Ares Platinum', marque: 'Conspit', m: ['pc'], nm: 20, prix: 830, note: 'Cockpit rigide obligatoire. Vue à 700 € pendant le Black Friday 2026.', avis: [
      ['lmv', 1, 'Beaucoup de force pour ce prix, et une mise à jour qui a nettement amélioré les sensations.', 'https://lesmeilleursvolants.fr/conspit-ares-direct-drive-test/', '2025']],
    videos: [] },
];

// via : marques de base auxquelles le pédalier se branche sur console ; lie : cette base est aussi demandée sur PC, par prudence
// cockpit : 1 = le pédalier exige un cockpit
const PEDALES = [
  { id: 'srp2', nom: 'Moza SRP2', marque: 'Moza', m: ['pc', 'xb'], via: ['Moza'], prix: 160, frein: 'Capteur de pression, 100 kg', note: '2 pédales. Embrayage en option.', avis: [
      ['src', 1, 'Le pédalier à acheter à ce prix : frein très réglable, se branche en USB sur un PC avec n\'importe quelle base.', 'https://simracingcockpit.gg/moza-srp2-pedals-review/', 'nov. 2026'],
      ['sc', 0.5, 'Valeur sûre à petit prix, mais le frein paraît mou.']],
    videos: [['g_Y9sSw1jDc', 'SuperChicane', 'SRP2 : pas cher, mais pour quel résultat ?', 'fr']] },
  { id: 'rsp', nom: 'Logitech G RS Pedals', marque: 'Logitech', m: ['pc', 'ps', 'xb'], via: ['Logitech'], prix: 150, frein: 'Capteur de pression, 75 kg', note: '2 pédales. Embrayage en option.', avis: [
      ['lmv', 1, 'Agréable et précis, avec trois duretés de frein bien différentes.', 'https://lesmeilleursvolants.fr/logitech-g-rs50/', 'janv. 2026'],
      ['pil', 1, 'Frein apprécié pour sa finesse. Les patins glissent quand on appuie fort.'],
      ['sc', 0.5, 'Fait le travail, avec une capacité inférieure à ses rivaux.']],
    videos: [['Uf9VZkfsRXM', 'La Piloterie', 'RS50 et ses pédales', 'fr']] },
  { id: 'csllc', vis: ["Vis M6, longueur = 22 mm + l'épaisseur du support, avec les entretoises fournies.", "https://www.fanatec.com/us/en/explorer/products/pedals/bolts-to-mount-csl-dd-gt-dd-pro-csl-pedals/"], nom: 'Fanatec CSL Pedals LC', marque: 'Fanatec', m: ['pc', 'ps', 'xb'], via: ['Fanatec'], prix: 180, frein: 'Capteur de pression', note: '3 pédales.', avis: [
      ['sc', 0.5, 'Le plus simple pour passer au capteur de pression chez Fanatec. Course courte et dure, verdict partagé.'],
      ['src', 1, 'A changé d\'avis en bien une fois le kit capteur de pression monté.', 'https://simracingcockpit.gg/fanatec-csl-dd/', 'nov. 2026']],
    videos: [['i2Bo_ArXMY0', 'SuperChicane', 'Le kit Load Cell est-il indispensable ?', 'fr']] },
  { id: 'rl3', nom: 'Thrustmaster Raceline III LC', marque: 'Thrustmaster', m: ['pc', 'ps', 'xb'], via: ['Thrustmaster'], lie: 1, prix: 220, frein: 'Capteur de pression, 100 kg', note: '3 pédales.', avis: [
      ['sc', 1, 'Leur choix chez Thrustmaster : frein solide, réglable sans outil. Angle des pédales peu réglable.']],
    videos: [['FgdLvjBjyu0', 'SuperChicane', 'Raceline LC : enfin un capteur de pression', 'fr']] },
  { id: 'p700', nom: 'Simagic P700', marque: 'Simagic', m: ['pc'], prix: 225, frein: 'Capteur de pression 150 kg + magnétique', avis: [
      ['sc', 1, 'Recommandé sans réserve à petit budget : tout métal, double capteur, gommes faciles à changer.'],
      ['lmv', 0.5, 'Frein stable et précis, bien pour un premier achat. Peu d\'intérêt si vous avez déjà un modèle équivalent.', 'https://lesmeilleursvolants.fr/simagic-p700-test/', 'mai 2026']],
    videos: [['cWB6gyxinJI', 'Gaga Racing', 'Tout pour 600 € : EVO Sport, GT Neo et P700', 'fr'], ['DTjtPLMYZPQ', 'Jason Storm', 'P700, deux pédales', 'en']] },
  { id: 'v3', nom: 'Fanatec ClubSport V3', marque: 'Fanatec', m: ['pc', 'ps', 'xb'], via: ['Fanatec'], prix: 330, frein: 'Capteur de pression 90 kg + vibreurs', note: '3 pédales. Un successeur est attendu en 2027.', avis: [
      ['sc', 0.5, 'Ancienne référence, souvent battue par des modèles plus récents.'],
      ['srs', 1, 'Les vibreurs aident à sentir l\'ABS et la perte d\'adhérence. Vibrations simples, pas un vrai retour de force.']],
    videos: [] },
  { id: 'simnet', nom: 'SimNet SP Evo', marque: 'SimNet', m: ['pc', 'ps', 'xb'], via: ['Fanatec', 'Thrustmaster'], prix: 380, frein: 'Capteur de pression, 100 kg', note: '3 pédales. Câble console vendu à part.', avis: [
      ['sc', 1, 'Meilleur que le ClubSport V3 dans leur test. Petite zone morte à l\'accélérateur.']],
    videos: [['kLbsrzCqYI8', 'SuperChicane', 'Test du SimNet SP Evo', 'fr']] },
  { id: 'crp2', nom: 'Moza CRP2', marque: 'Moza', m: ['pc', 'xb'], via: ['Moza'], prix: 400, frein: 'Capteur de pression, 200 kg', note: '2 pédales. Embrayage en option.', avis: [
      ['sc', 1, 'Fortement conseillé à qui arrive chez Moza. Il faut des outils pour l\'angle et la hauteur.'],
      ['src', 1, 'Choix simple et évident chez Moza : très réglable, solide. Changer les gommes est pénible.', 'https://simracingcockpit.gg/moza-crp2-pedals-reviewing-v2-of-mozas-flaghip-pedal-set/'],
      ['srs', 1, 'Adopté pendant plusieurs mois, bons amortisseurs et ressorts à personnaliser.']],
    videos: [['ufZINFO5Vl0', 'MakaRSR', 'Le CRP2 en avant-première', 'fr'], ['aoHHXMBXCfo', 'Serial Driver', 'CRP2 : un retour gagnant ?', 'fr'], ['dtCA-iUKFb0', 'SuperChicane', 'Test du CRP2 pour PC et Xbox', 'fr'], ['gACGZZTpfzM', 'Boosted Media', 'Test détaillé du CRP2', 'en']] },
  { id: 'p1000', nom: 'Simagic P1000', marque: 'Simagic', m: ['pc'], prix: 380, frein: 'Capteur de pression, évolutif en hydraulique', note: 'Prix pour 2 pédales.', avis: [
      ['sc', 0.5, 'Très bon et évolutif, sans être la référence annoncée. Essayé avec le kit hydraulique.']],
    videos: [['94lJeSEUZ1c', 'Gaga Racing', 'Mon épopée : P1000, P2000 et pédale active', 'fr'], ['LPU7DHrU6eA', 'The Sim Nest', 'P1000 après plus d\'un an', 'en'], ['5hdYenW9kvc', 'Boosted Media', 'P1000 : presque parfait', 'en']] },
  { id: 'xp1', nom: 'Sim-Lab XP1', marque: 'Sim-Lab', m: ['pc'], prix: 500, frein: 'Capteur de pression', avis: [
      ['sc', 1, 'Le meilleur sans hydraulique dans leur vidéo de début 2025, très réglable.'],
      ['srs', 1, 'Peut-être son préféré dans cette gamme de prix.']],
    videos: [['elYIEogkL44', 'L1ftandCoast', 'XP1 : le meilleur rapport qualité-prix ?', 'fr']] },
  { id: 'sprint', vis: ["Vis M5 × 12 ou M5 × 20 et écrous fournis. Avec la platine : M6 × 12 et écrous en T sur profilé, M6 × 25 sur une plaque.", "https://cdn.heusinkveld.com/wp-content/uploads/2025/06/Sprint_PEDALS_manual_v1.6_13APR2023-D.pdf"], nom: 'Heusinkveld Sprint', marque: 'Heusinkveld', m: ['pc'], prix: 550, cockpit: 1, frein: 'Capteur de pression, 65 kg au pied', note: 'Prix pour 2 pédales, sans platine. Cockpit obligatoire.', avis: [
      ['src', 1, 'Utilisé environ deux ans : frein et accélérateur précis, compact, très réglable.', 'https://simracingcockpit.gg/heusinkveld-sim-pedals/']],
    videos: [['DADhcGifygA', 'SimRacing604', 'Mes nouvelles Sprint (vidéo de 2020)', 'en']] },
  { id: 'fortep', nom: 'Asetek Forte Pedals', marque: 'Asetek', m: ['pc'], prix: 490, cockpit: 1, frein: 'Capteur de pression, 180 kg', note: 'Prix pour 2 pédales. Cockpit rigide obligatoire. Visserie fournie, mais il faut parfois percer le support.', avis: [
      ['lmv', 1, 'Coup de cœur : précis, très bien fini, évolutif. Frein dur, quelques jours pour s\'y faire.', 'https://lesmeilleursvolants.fr/test-asetek-forte-pedalier/', 'sept. 2023'],
      ['srs', 1, 'Parmi les meilleurs pédaliers à capteur de pression.'],
      ['sc', 0.5, 'Freine mieux que les Fanatec du même niveau, mais la pédale de frein se règle peu. Classé derrière le Simagic P1000.']],
    videos: [['DgHOc9jpYjk', 'Sam et Flo', 'La Prima, Forte ou Invicta : les différences', 'fr']] },
  { id: 'invictap', nom: 'Asetek Invicta THORP II', marque: 'Asetek', m: ['pc'], prix: 860, cockpit: 1, frein: 'Hydraulique, jusqu\'à 100 bars', note: 'Prix pour 2 pédales. Cockpit très rigide obligatoire.', avis: [
      ['sc', 1, 'Une réussite : finition, réglages sans outils. Pour ceux qui aiment un frein vraiment dur.', 'https://superchicane.fr/quel-volant-asetek-choisir/', 'nov. 2026'],
      ['srs', 1, 'Un vrai amortisseur hydraulique au frein, pour un réalisme rare.']],
    videos: [['DgHOc9jpYjk', 'Sam et Flo', 'La Prima, Forte ou Invicta : les différences', 'fr']] },
  { id: 'podium', nom: 'Fanatec Podium Pedals Formula', marque: 'Fanatec', m: ['pc', 'ps', 'xb'], via: ['Fanatec'], lie: 1, prix: 700, frein: 'Capteur de pression, 150 kg', cockpit: 1, note: 'Cockpit obligatoire. Vérifiez le stock : problème de vis reconnu par Fanatec sur certaines unités.', avis: [
      ['sc', 1, 'Le meilleur essayé sur console : freinage très répétable, réglages gardés dans le pédalier.']],
    videos: [['CoHDUFtr8y0', 'L1ftandCoast', 'Podium Pedals après deux mois d\'usage', 'fr'], ['4dw8o4QYlOM', 'Phildecaracing', 'Podium Formula : vraiment à la hauteur ?', 'fr']] },
  { id: 'cppapex', nom: 'Conspit CPP Apex', marque: 'Conspit', m: ['pc'], prix: 330, frein: 'Hydraulique', note: 'Prix pour 2 pédales.', avis: [
      ['lmv', 0.5, 'Une bonne entrée dans l\'hydraulique, surtout en pack. Mais pédales très basses, et frein moins précis sur les gros freinages.', 'https://lesmeilleursvolants.fr/conspit-ares-apex-bundle/', 'août 2026']],
    videos: [] },
  { id: 'cpplite', nom: 'Conspit CPP Lite', marque: 'Conspit', m: ['pc'], prix: 600, cockpit: 1, frein: 'Hydraulique, avec vibrations', note: 'Prix pour 2 pédales. Vibreurs déjà compris. Vu à 450 € en promotion.', avis: [
      ['sc', 1, 'Présenté comme un coup d\'éclat : frein hydraulique et vibrations à prix serré, finition soignée.', 'https://superchicane.fr/test-du-volant-conspit-hao-un-produit-premium-multifonction/', 'nov. 2026']],
    videos: [] },
];

const COMPRENDRE = [
  ['DB9u_74WdPQ', 'Naga Racing', 'L\'importance d\'un bon pédalier', 'fr'],
  ['gGjAHfaHWc8', 'L1ftandCoast', 'Les meilleurs pédaliers à tous les prix', 'fr'],
  ['xNMXxkxygzE', 'L1ftandCoast', 'Choisir son volant en 2026', 'fr'],
  ['R9Ihh_t3eLE', 'La Piloterie', 'Plus cher, plus rapide ? Avec un pilote e-sport', 'fr'],
  ['NVN2gdnGkC4', 'Serial Driver', 'Bases direct drive testées à l\'aveugle', 'fr'],
  ['9eDdIuuispc', 'Depielo', 'Les volants pour le simracing (vidéo de 2020)', 'fr'],
];

const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
// [nom, lien, ce qu'on y trouve, à découvrir]
const CREATEURS = {
  'Acheter ou améliorer son matériel': [
    ['La Piloterie', 'https://www.youtube.com/@LaPiloterie', 'Tests de volants, pédaliers et cockpits', 1],
    ['MakaRSR', 'https://www.youtube.com/@MakaRSR', 'Une liste entière d\'avis sur le matériel', 1],
    ['Gaga Racing', 'https://gagaracing.com/videos', 'Tests, bons plans et retours après plusieurs mois', 1],
    ['AD SimRacing', 'https://www.youtube.com/@ADSimRacing', 'Blog et vidéos suisses, triple écran et setups', 1],
    ['Phildecaracing', 'https://phildecaracing.com/fr/tests/', 'Tests et tutos, communauté francophone', 1],
    ['Serial Driver', 'https://www.youtube.com/@SerialDriver', 'Tests longs, dont des essais à l\'aveugle', 1],
    ['Sam et Flo', 'https://www.youtube.com/@SametFlo', 'Tests écrits détaillés, avec mesures, et vidéos'],
    ['SuperChicane', 'https://www.youtube.com/@superchicane', 'Tests et guides d\'achat complets'],
    ['L1ftandCoast', 'https://www.youtube.com/@l1ftandcoast', 'Matériel jugé par un pilote et coach'],
    ['Boosted Media', 'https://www.youtube.com/@boostedmedia', 'Tests détaillés, en anglais'],
    ['Sim Racing Garage', yt('Sim Racing Garage'), 'Démontage et mécanique, en anglais'],
    ['Dan Suzuki', yt('Dan Suzuki sim racing'), 'Avis et guides, en anglais'],
  ],
  'Progresser et suivre des courses': [
    ['Naga Racing', 'https://www.youtube.com/@NagaRacing', 'Visites de setups et pilotage'],
    ['Depielo', 'https://www.youtube.com/@DepieloF1', 'Sport auto et simracing pour tous'],
    ['L1ftandCoast', 'https://www.youtube.com/@l1ftandcoast', 'Conseils de pilotage et coaching'],
    ['Jimmy Broadbent', yt('Jimmy Broadbent'), 'Courses et défis, en anglais'],
    ['Dave Cam', yt('Dave Cam sim racing'), 'Pilotage et courses, en anglais'],
  ],
};

// Écrans : l = largeur de la dalle en cm, r = rayon de courbure en cm (0 = plat), n = nombre de dalles, px = image à calculer
const ECRANS = {
  '27': { nom: 'Un 27 pouces', l: 59.8, r: 0, n: 1, px: [2560, 1440], di: [50, 60] },
  '32': { nom: 'Un 32 pouces', l: 70.8, r: 0, n: 1, px: [2560, 1440], di: [60, 70] },
  '34': { nom: 'Ultra large 34', l: 80, r: 150, n: 1, px: [3440, 1440], di: [50, 70] },
  '49': { nom: 'Ultra large 49', l: 119.7, r: 100, n: 1, px: [5120, 1440], di: [55, 80] },
  t27: { nom: '3 × 27 pouces', l: 59.8, r: 0, n: 3, px: [7680, 1440], di: [55, 70] },
  t32: { nom: '3 × 32 pouces', l: 70.8, r: 0, n: 3, px: [7680, 1440], di: [65, 90] },
  tv48: { nom: 'Télé 48 pouces', l: 106.3, r: 0, n: 1, px: [3840, 2160], di: [70, 100] },
  tv55: { nom: 'Télé 55 pouces', l: 121.8, r: 0, n: 1, px: [3840, 2160], di: [95, 130] },
};
const SRC_DIST = [['Simgasm, à quelle distance placer l\'écran (en anglais)', 'https://simgasm.com/blogs/articles/how-far-should-your-sim-racing-monitor-sit-from-you'], ['SimSightline, taille et distance (en anglais)', 'https://simsightline.com/best-monitor-size-for-sim-racing/'], ['Gonky Racing, tableau des distances (en anglais)', 'https://gonkyracing.com/en/monitor-size'], ['SimRacingCockpit, trois 32 pouces à 90 cm (en anglais)', 'https://simracingcockpit.gg/triple-monitors-1080p-vs-1440p/'], ['Calculateur de champ de vision, gratuit (en anglais)', 'https://dinex86.github.io/FOV-Calculator/']];
const POURCONTRE = [
  ['Un seul écran', ['Le moins cher, le plus simple à poser et à faire tourner.', 'Marche sur toutes les consoles.', 'Vous pourrez en ajouter deux plus tard.'], ['Vous ne voyez pas la voiture à côté de vous. Il faut une touche pour regarder, ou un radar à l\'écran.', 'Trop loin, il devient une petite fenêtre.']],
  ['Un ultra large', ['Une seule dalle, un seul câble, aucune coupure.', 'Il montre souvent les rétroviseurs.', 'Agréable aussi pour travailler ou regarder un film.'], ['La vue s\'arrête plus tôt sur les côtés que trois écrans.', 'Sur console, des bandes noires le plus souvent.', 'S\'il tombe en panne, vous n\'avez plus rien.']],
  ['Trois écrans', ['La vue la plus large : vous voyez la voiture à votre hauteur et la corde des virages serrés.', 'Selon AD SimRacing, trois 27 pouces coûtent parfois moins cher qu\'un grand ultra large.', 'Les bordures s\'oublient vite en course, selon lui aussi.'], ['De 1,40 m à 2 m de large.', 'Il faut une carte graphique solide, trois sorties vidéo et un pied rigide.', 'L\'alignement demande de la patience. Pas pour les consoles.']],
  ['Une télévision', ['La bonne solution sur console, derrière un cockpit.', 'Grande image, même un peu plus loin.'], ['À 2 ou 3 mètres, dans un salon, la vue juste devient minuscule.', 'Sans le mode Jeu, l\'image arrive en retard sur votre volant.']],
];
const BESOINS = {
  voir: ['Voir les voitures à côté', 't27', 'Trois écrans. Vous gardez dans le coin de l\'œil les voitures à votre hauteur et le point de corde des virages serrés.'],
  simple: ['Du simple à installer', '49', 'Un ultra large 49 pouces. Une seule dalle, aucune bordure au milieu, peu de réglages.'],
  mixte: ['Jouer et travailler', '34', 'Un ultra large 34 pouces. Il tient sur un bureau et reste agréable pour le reste.'],
  petit: ['Commencer à petit prix', '27', 'Un seul écran, placé le plus près possible derrière la base. C\'est la distance qui change le plus la vue.'],
};
const AVIS_ECRAN = [
  ['AD SimRacing', 'https://adsimracing.ch/triple-ecran-en-simracing-le-meilleur-choix-pour-limmersion/', 'sept. 2026', 'Roule sur trois 27 pouces depuis des années. Il y gagne les voitures d\'à côté, la corde et la sensation de vitesse. Son pied est séparé du cockpit pour que le volant ne fasse pas trembler l\'image. Il conseille l\'ultra large à qui manque de place.'],
  ['HomeRacing', 'https://homeracing.fr/ecran-de-simracing-que-choisir/', 'août 2025', 'Pour un triple, préfère le 27 au 34 pouces : 1,80 m de large au lieu de 2,40 m, et presque deux fois moins de pixels à calculer. Un seul écran reste un bon départ.'],
  ['SimRacingCockpit', 'https://simracingcockpit.gg/triple-monitors-1080p-vs-1440p/', 'oct. 2026, en anglais', 'A quitté le triple pour un 49 pouces, lassé des câbles et des réglages, puis y est revenu trois ans après pour l\'immersion. Conseille pourtant un seul ultra large à la plupart des gens.'],
  ['SimRacingSetup', 'https://simracingsetup.com/product-guides/best-monitors-for-sim-racing/', 'janv. 2026, en anglais', 'Préfère l\'ultra large, et roule avec : vue élargie, rétroviseurs compris, pour moins cher qu\'un triple. Pour un seul écran, il conseille 32 pouces au moins.'],
];
const VIDEOS_ECRAN = [
  ['RSnVrAjPd6M', 'AD SimRacing', 'Triple écran : je regrette ? Bilan après 4 ans', 'fr'],
  ['8p0W0hxsPpI', 'AD SimRacing', 'Ultra large, casque VR ou triple écran ?', 'fr'],
  ['e0hKwkhpzos', 'L1ftandCoast', 'Un écran c\'est bien, trois c\'est mieux ?', 'fr'],
  ['KV8HcrCjfAQ', 'L1ftandCoast', 'Écran ou réalité virtuelle ? (2023)', 'fr'],
  ['2AQGnuAJ9jg', 'adam NAHASH64', '49 pouces, triple écran ou VR (vidéo de 2019)', 'fr'],
  ['j5GRgre0swc', 'OverTake', 'Toutes les tailles d\'écran essayées, pour débuter', 'en'],
  ['pp7njDB5YtU', 'Dan Suzuki', 'La vue comparée : un écran, ultra large, triple', 'en'],
  ['h6vQD9q0btk', 'PitLanePete', 'De la télé au 49 pouces : ce qui compte', 'en'],
  ['mXsicXZechg', 'KD_316', 'Un seul écran : mieux que vous ne croyez', 'en'],
  ['umZyXmMlaAc', 'Adam Scottsy', 'Trois ans de triple écran, il essaie la VR', 'en'],
];
const VIDEOS_FOV = [
  ['UXIyX61T9QQ', 'AD SimRacing', 'Régler son champ de vision, en une minute', 'fr'],
  ['KfUFglbIgH8', 'Gaga Racing', 'Triple écran et champ de vision sur iRacing', 'fr'],
  ['CmqzZXvJ50g', 'Realistic Simcockpit', 'Triple écran, jeu par jeu : iRacing, ACC, Assetto Corsa, rFactor 2, F1', 'fr'],
  ['kz8IVcnJPwQ', 'Tiogui', 'Trois écrans différents, sans Nvidia Surround', 'fr'],
];

// Neuf et occasion. neuf : repère en euros ; occ : [bas, haut] des prix demandés vus sur leboncoin en décembre 2026
// vrai : ce qu'on en retient ; verif : points à contrôler ; src : [nom, lien]
const OCCASION = [
  { nom: 'Logitech G29', neuf: 230, occ: [90, 220], vrai: 'La porte d\'entrée la moins chère.', verif: 'Capteurs de pédales qui s\'usent : l\'accélérateur ou le frein saute, ou n\'atteint plus 100 %. Le bruit d\'engrenages est normal, les à-coups ne le sont pas.', src: [['Testeur de volant en ligne', 'https://controllertest.io/steering-wheel-tester/']] },
  { nom: 'Thrustmaster T300 RS GT, avec pédales', neuf: 380, occ: [230, 250], vrai: 'Correct pour débuter sur PlayStation.', verif: 'La base chauffe et réduit sa force après 20 à 30 minutes. Faites-la tourner assez longtemps avant de payer. Demandez si l\'alimentation a déjà été changée.', src: [['Racing Rig Guide, guide d’achat sans essai (en anglais)', 'https://racingrigguide.com/blog/thrustmaster-t300-rs-review']] },
  { nom: 'Fanatec Podium DD1, base seule', neuf: null, fin: 'modèle remplacé', occ: [400, 750], vrai: 'Toujours une très bonne base : jusqu\'à 20 Nm. Il lui manque le FullForce des bases récentes. À plus de 600 €, comparez avec une ClubSport DD+ neuve.', verif: 'Attache QR1 ou QR2. Sur PlayStation, seule la version F1 fonctionne, vérifiez le modèle exact. Demandez l\'alimentation et la clé de couple d\'origine.', src: [['DD1 ou ClubSport DD+, par Fanatec', 'https://www.fanatec.com/eu/fr/explorer/products/racing-wheels-wheel-bases/podium-dd1-vs-clubsport-dd/']] },
  { nom: 'Fanatec CSL DD 8 Nm', neuf: 430, occ: [350, 550], pack: 1, vrai: 'Les annonces incluent souvent la roue et les pédales, pour le prix de la base neuve seule.', verif: 'Attache QR1 ou QR2 : elles ne vont pas ensemble, et convertir une ancienne roue coûte environ 100 €. Vérifiez que le bloc 8 Nm est fourni et d\'origine. La garantie est au nom de l\'acheteur : faites-la transférer.', src: [['Sam et Flo, guide de l\'occasion', 'https://lesmeilleursvolants.fr/fanatec-occasion/']] },
  { nom: 'Moza R9 V1 ou V2', neuf: null, occ: [180, 200], vrai: 'Beaucoup de couple pour le prix.', verif: 'Tremblements en ligne droite : c\'est souvent un réglage trop fort. Craquements : cherchez du jeu dans l\'attache rapide.', src: [['MySimRig', 'https://mysimrig.nl/en/blog/simracing/moza-wheel-issues-troubleshooting-guide/']] },
  { nom: 'Moza R9 V3', neuf: 270, occ: [200, 300], vrai: 'Peu d\'intérêt au-dessus de 220 € : le neuf en promotion est presque au même prix.', verif: 'Faites confirmer la version exacte par la facture.', src: [] },
  { nom: 'Fanatec CSL Pedals, 2 pédales', neuf: 100, occ: [50, 90], vrai: 'Bonne base à faire évoluer.', verif: 'Sans le kit, le frein n\'a pas de capteur de pression. Sur PC sans base Fanatec, il faut l\'adaptateur USB ou le kit.', src: [] },
  { nom: 'Fanatec ClubSport V3', neuf: 330, occ: [199, 325], vrai: 'Courant dans les lots complets.', verif: 'Grincements par manque de graisse. Des propriétaires rapportent des capteurs de frein morts : appuyez à fond et vérifiez que le frein monte à 100 % sans sauter.', src: [['Sam et Flo', 'https://lesmeilleursvolants.fr/fanatec-occasion/'], ['Témoignages sur Overtake', 'https://www.overtake.gg/news/fanatec-csl-dd-now-comes-with-qr2-new-products-software-in-the-works.2308/?page=2']] },
  { nom: 'Heusinkveld Sprint', neuf: 550, occ: [350, 475], vrai: 'Le meilleur moyen d\'avoir un frein haut de gamme moins cher.', verif: 'Comptez les pédales et demandez si la platine est comprise. Aucune panne qui revient souvent n\'a été trouvée.', src: [] },
];
const CONTROLES = [
  'Demandez une vidéo où tout fonctionne : force dans le volant, chaque bouton, chaque pédale à fond.',
  'Regardez les photos de l\'attache rapide : broches droites, pas d\'oxydation, aucun jeu.',
  'Vérifiez la version console. Une base PC ne deviendra pas compatible PlayStation.',
  'Exigez le bloc d\'alimentation d\'origine et la facture.',
  'Essayez sur place au moins 30 minutes, ou payez par un service qui protège l\'acheteur.',
  'Méfiez-vous des sites de « reconditionné » à moitié prix : certains disparaissent avec l\'argent.',
];

// Setups extrêmes. v : vidéo (même format que plus haut)
const EXTREMES = [
  { nom: 'Le setup à 20\u00a0000\u00a0€ de Naga Racing', t: 'Base Simucube 2 Pro, châssis Oplite sur vérins, réplique de volant de F1, pédalier Heusinkveld. À Monza, il a gagné 1,1 seconde au tour sur un volant d\'occasion à 160 €.', lien: ['Le détail des prix', 'https://www.auto-pedia.fr/test-de-3-setup-de-simulation-de-course-budget-vs-performance/'], v: ['AzSJfMDl9qo', 'Naga Racing', 'Visite d\'un abonné, avec une surprise', 'fr'] },
  { nom: 'L\'intérieur de Porsche Cup', t: 'Un cockpit fait sur mesure qui reprend l\'habitacle de la 992 GT3 Cup, amélioré vidéo après vidéo.', v: ['r8Od7HbL9ic', 'Third Wheel Exclusive', 'La construction du cockpit 992 Cup', 'en'] },
  { nom: 'La copie d\'une vraie voiture de course', t: 'Arceau complet et baquet, construits comme leur voiture de piste numéro 28.', v: ['-GXZuCq9byE', 'JRD Motorsports', 'Un cockpit de course pour iRacing', 'en'] },
  { nom: 'Le châssis qui bouge', t: 'Des vérins sous le cockpit reproduisent freinages, appuis et vibreurs. Un kit à monter soi-même coûte environ 1 200 € pour deux vérins et 2 700 € pour six.', lien: ['Exemple de kit français', 'https://vtrax.by-latelier.com/'], v: ['go8mUhJk-G4', 'Serial Driver', 'Test de vérins, face au Simrig SR3', 'fr'] },
  { nom: 'Voiture et avion dans le même cockpit', t: 'Cinq ans de travail pour un simulateur sur vérins qui passe de la course au vol en quelques minutes. Titre de sa vidéo en français : « Mon incroyable installation de course et de vol, visite du cockpit sur vérins ».', lien: ['La chaîne YouTube de SimEvolved', 'https://www.youtube.com/@SimEvolved'], v: ['9-arZK3-RqI', 'SimEvolved', 'My Insane Sim Racing & Flight Setup | Motion Rig Tour', 'en'] },
  { nom: 'Une vraie Honda dans le garage', t: 'Une Orthia de 1996 devenue manette de jeu géante : ses propres pédales et capteurs sont reliés au PC par une petite carte électronique.', lien: ['L\'histoire en détail, en anglais', 'https://autos.yahoo.com/people-and-culture/articles/youtuber-turns-rare-1996-honda-130000065.html'] },
];

// Paliers de budget : [titre, neuf (base et pédalier seuls), lot d'occasion complet vu en annonce]
const PALIERS = [
  ['Découvrir', '400 €', 'Pack Moza R5 Pro avec volant et pédales', '400 €', 'T300 RS GT, pédales et cockpit Oplite'],
  ['Rouler souvent', '670 €', 'Moza R9 V3 et pédalier CRP2, roue et châssis en plus', '600 €', 'Moza R9 V3, volant ESX, pédalier SRP2, châssis bois et baquet'],
  ['Se faire plaisir', '1 030 €', 'Fanatec DD+ et pédalier SimNet, roue et châssis en plus', '1 830 €', 'Simulateur Fanatec DD+ complet, avec cockpit Oplite'],
];

// Jeux et VR. g : genre (c circuit, r rallye, d drift et libre)   q : 3 excellent, 2 bon, 1 à éviter ou en chantier, 0 pas de VR
const JEUX = [
  ['iRacing', 'c', 3, 'Site iRacing', 'Abonnement, voitures et circuits en plus. Une des VR les plus abouties.'],
  ['Automobilista 2', 'c', 3, 'Steam', 'Très fluide et facile à lancer. Peu de monde en ligne.'],
  ['Assetto Corsa', 'c d', 3, 'Steam', 'Peu cher et très beau avec Content Manager et Custom Shaders Patch, sur PC seulement.'],
  ['Le Mans Ultimate', 'c', 3, 'Steam', 'VR native depuis juillet 2026. Demande un gros PC.'],
  ['DiRT Rally 2.0', 'r', 3, 'Steam', 'Le meilleur choix rallye en VR, même avec un PC modeste. Évitez l\'ancienne version du magasin Oculus, plus chère et sans mode écran.'],
  ['Assetto Corsa Competizione', 'c', 2, 'Steam', 'Belles courses GT, mais image qui scintille au loin. Pas de VR sur console.'],
  ['Assetto Corsa EVO', 'c', 2, 'Steam', 'Accès anticipé. Bonne VR, très gourmande.'],
  ['RaceRoom', 'c', 2, 'Steam', 'Gratuit au départ : parfait pour essayer la VR sans rien dépenser.'],
  ['Gran Turismo 7', 'c', 3, 'PlayStation, sur PS5', 'Il faut le casque PS VR2. Le plus simple : on branche et on roule. Pas de version PC.'],
  ['Richard Burns Rally', 'r', 2, 'Gratuit, RallySimFans', 'VR ajoutée par la communauté. Pour ceux qui aiment bricoler.'],
  ['EA Sports WRC', 'r', 1, 'Steam', 'VR restée en bêta, sur PC seulement (aussi Epic et EA App). Mieux sur écran.'],
  ['F1 25', 'c', 1, 'Steam', 'Image floue et défauts connus. À prendre pour l\'écran.'],
  ['rFactor 2', 'c', 1, 'Steam', 'Saccades, et le jeu n\'évolue plus.'],
  ['BeamNG.drive', 'd', 1, 'Steam', 'VR expérimentale.'],
  ['CarX Drift Racing Online 2', 'd', 1, 'Steam', 'Première version de la VR en branche de test depuis octobre 2026.'],
  ['Project Motor Racing', 'c', 1, 'Steam', 'VR en version alpha, à activer dans un fichier. Attendez.'],
  ['Assetto Corsa Rally', 'r', 0, 'Steam', 'Pas encore de VR : la version 0.7 de novembre 2026 ne l\'apporte pas, alors qu\'elle était espérée avant fin 2026. Sur Steam, l\'étiquette VR peut prêter à confusion.'],
  ['Forza Horizon et Forza Motorsport', 'd c', 0, '', 'Aucun mode VR, ni sur PC ni sur Xbox.'],
  ['The Crew Motorfest', 'd', 0, '', 'Aucun mode VR.'],
  ['Rennsport', 'c', 0, '', 'La VR a été retirée.'],
];
const SRC_VR = [['OverTake, pas de VR dans Assetto Corsa Rally 0.7 (en anglais)', 'https://www.overtake.gg/news/assetto-corsa-rally-v0-7-changelog-revised-physics-for-all-cars-surfaces-new-multiplayer-mode.5055/'], ['SimRacingCockpit, les jeux en VR', 'https://simracingcockpit.gg/vr-sim-racing-games/'], ['Owl3D, liste relevée sur Steam', 'https://www.owl3d.com/guides/psvr2-sim-racing-pc'], ['The XR School, DiRT Rally 2.0', 'https://thexrschool.com/dirt-rally-2-0/']];

// Frein à main selon la discipline. a : angle du levier dessiné (90 = vertical), x : décalage avant, y : hauteur
const DISCIPLINES = {
  rallye: { nom: 'Rallye', besoin: 'Presque indispensable', lev: 'Vertical', a: 86, x: 62, y: 34, course: 'Courte et franche', place: 'Haut et près du volant. La poignée arrive vers le bas de la jante.', geste: 'On tire fort et on relâche vite pour faire pivoter la voiture en épingle.', jeux: 'EA Sports WRC, DiRT Rally 2.0, Richard Burns Rally, Assetto Corsa Rally',
    bv: 'seq', boite: 'Séquentielle', bpq: 'On braque beaucoup : le levier reste toujours au même endroit, alors que les palettes tournent avec le volant.', px: 302, py: 158 },
  drift: { nom: 'Drift', besoin: 'Presque indispensable', lev: 'Vertical, ou horizontal si vous préférez', a: 74, x: 88, y: 50, course: 'Longue, facile à doser', place: 'Entre le volant et le levier de vitesses, au plus près de la jante, pour l\'attraper pendant le contre-braquage.', pos: 'En drift, le frein à main passe devant : volant, frein à main, puis vitesses. Reculez le levier de vitesses vers la hanche et vérifiez que la main passe entre les deux.', geste: 'On dose en continu pour garder l\'angle. Un capteur de pression aide davantage ici.', jeux: 'Assetto Corsa, CarX Drift Racing Online, BeamNG.drive',
    bv: 'h', boite: 'En H, ou séquentielle', bpq: 'Les avis divergent. SuperChicane préfère la boîte en H pour l\'immersion ; Moza conseille la séquentielle. Suivez la voiture que vous conduisez.', px: 306, py: 146 },
  route: { nom: 'Route et anciennes', besoin: 'En option', lev: 'Horizontal', a: 20, x: -40, y: 40, course: 'Au choix', place: 'Bas, à côté du siège, comme dans une voiture de série.', geste: 'Pour le réalisme et les démarrages en côte.', jeux: 'BeamNG.drive, Assetto Corsa, Forza Horizon',
    bv: 'h', boite: 'En H', bpq: 'Avec une pédale d\'embrayage. C\'est la boîte des voitures de série, des anciennes et des camions.', px: 318, py: 190 },
  circuit: { nom: 'Circuit', besoin: 'Inutile', lev: 'Aucun', a: null, course: 'Aucune', place: 'Gardez la place et le budget pour le pédalier.', geste: 'En GT, en F1 et en endurance, on ne s\'en sert pas. Un bouton du volant suffit au besoin.', jeux: 'iRacing, Assetto Corsa Competizione, Le Mans Ultimate, F1 25',
    bv: 'pal', boite: 'Les palettes du volant', bpq: 'Elles suffisent en GT et en monoplace modernes. Séquentielle pour certaines voitures de tourisme, en H pour les courses historiques.', px: 302, py: 164 },
};
// Place du frein à main selon le levier, vue de dessus. Repères de montage, à ajuster assis dans le siège
const LEVIERS_POS = {
  seq: { nom: 'Séquentiel', t: 'Les deux leviers côte à côte, à quelques centimètres. La main droite passe de l\'un à l\'autre sans chercher.' },
  h: { nom: 'En H', t: 'Écartez davantage : la main va aussi de gauche à droite. Placez le frein à main à droite ou juste derrière, et vérifiez en 5e et en marche arrière que vous ne le touchez pas.' },
  pal: { nom: 'Palettes seules', t: 'Le frein à main prend la place du levier, au plus près de la main droite.' },
};
const REPERES = ['Épaule contre le siège, la main atteint les deux leviers. S\'il faut se pencher, c\'est trop loin.', 'Orientez le frein à main vers votre épaule, comme sur le dessin : en rallye et en drift, le bras tire droit, sans tordre le poignet. C\'est notre repère, essayez avant de percer.', 'Tirez fort et vite plusieurs fois : la main ne doit jamais heurter le levier de vitesses.', 'Le frein à main tire de travers sur sa platine. Deux vis minimum : un collier en plastique finit par bouger.', 'Gaucher ou volant à droite : inversez tout, le jeu ne fait pas la différence.'];
const BOITES = [
  { nom: 'Thrustmaster TH8S', prix: 65, type: 'En H', m: 'PC en USB. PlayStation et Xbox avec une base Thrustmaster', t: 'Le petit budget qui tient la route selon SuperChicane. Finition plastique et câbles courts pour un cockpit.', v: [['F4ZYvqOWf1M', 'SuperChicane', 'Test du Thrustmaster TH8S', 'fr']] },
  { nom: 'Moza SGP', prix: 139, type: 'Séquentielle', m: 'PC. Sur PS5, seulement Gran Turismo 7 avec une base Moza PlayStation', t: 'Le séquentiel abordable. Bien fabriqué, avec une résistance jugée légère.', vis: ['Trous taraudés M6 et passages M8. Vis M6 et rondelles fournies.', 'https://support.mozaracing.com/en/support/solutions/articles/70000684330'], v: [['mXk4daON63Q', 'SuperChicane', 'Test du Moza SGP', 'fr']] },
  { nom: 'Moza HGP', prix: 159, type: 'En H', m: 'PC. Sur PS5, seulement Gran Turismo 7 avec une base Moza PlayStation', t: 'Tout en métal, engagement franc. SuperChicane, qui l\'a seulement comparé, trouve la grille moins lisible.', vis: ['Trous taraudés M6, vis fournies.', 'https://support.mozaracing.com/en/support/solutions/articles/70000684329'], v: [] },
  { nom: 'Logitech G RS H-Shifter', prix: 160, type: 'En H', m: 'PC. Consoles avec une base Logitech', t: 'Bonne structure et 7e verrouillée, mais sensations légères et pince de bureau trop faible.', v: [] },
  { nom: 'Fanatec ClubSport Shifter SQ V1.5', prix: 205, type: 'Les deux : en H et séquentielle', m: 'PC. Consoles avec une base Fanatec', t: 'On change de mode avec un curseur, sans outil. Le choix si vous jouez à tout. Prix relevé en octobre 2026, il a aussi été vendu 260 €. Ses rails latéraux peuvent porter le frein à main ClubSport V2.', vis: ['Par-dessous : 4 vis M6, 15 mm de filetage maximum. Par les côtés : vis M5 et écrous en T fournis, 8 mm maximum.', 'https://www.fanatec.com/eu/en/explorer/products/shifters/clubsport-shifter-sq-v15/'], v: [['kPWL0G3bp9I', 'Sim-racing.fr', 'Test du ClubSport Shifter SQ V1.5', 'fr']] },
  { nom: 'Heusinkveld MagShift', prix: 399, type: 'Séquentielle', m: 'PC', t: 'Les meilleures sensations parmi les séquentiels testés par SuperChicane. Dur, bruyant et fait surtout pour le rallye.', v: [['NA3tAfP1jHw', 'SuperChicane', 'Test du Heusinkveld MagShift', 'fr']] },
  { nom: 'Asetek Dual Mode Shifter', prix: 221, type: 'Les deux : en H, sept rapports, et séquentielle', m: 'PC', t: 'Sortie en octobre 2026. Un bouton change de mode. Un des tests publiés la dit solide et polyvalente, avec un temps d\'adaptation. Garantie 5 ans.', l: [['Sim-racing.fr, la présentation', 'https://sim-racing.fr/asetek-dual-mode-shifter-et-load-cell-handbrake-sortie-le-6-octobre/'], ['BoxThisLap, le test (en anglais)', 'https://boxthislap.org/asetek-racing-shifter-handbrake-review/']], v: [] },
  { nom: 'Simagic DS-8X', prix: 325, type: 'Les deux : en H et séquentielle', m: 'PC', t: 'Sam et Flo saluent la boîte en H et le changement de mode facile. SuperChicane la trouvait chère à sa sortie, mais son prix a baissé depuis.', l: [['Sam et Flo, le test', 'https://lesmeilleursvolants.fr/simagic-ds-8x/'], ['SuperChicane, la présentation', 'https://superchicane.fr/ds-8x-simagic-lance-son-shifter-boite-en-h/']], v: [] },
  { nom: 'Lebois Racing SRT, à fabriquer', prix: 200, type: 'Les deux : en H et séquentielle, pistes interchangeables', m: 'PC', t: 'Projet français à imprimer en 3D, environ 200 € de pièces. Sam et Flo placent ses sensations bien au-dessus du levier Fanatec. La version V10 toute prête était annoncée entre 700 et 800 €.', l: [['Sam et Flo, le test', 'https://lesmeilleursvolants.fr/test-shifter-srt-lebois-racing/'], ['SuperChicane, la version V10', 'https://superchicane.fr/lebois-racing-srt-v10/'], ['Lebois Racing, le site', 'https://lebois-racing.fr/']], v: [] },
];
const SRC_BOITE = [['SuperChicane, guide des leviers de vitesses', 'https://superchicane.fr/meilleur-shifter-simracing/'], ['Fanatec, séquentiel ou en H', 'https://www.fanatec.com/eu/fr/explorer/products/shifters/sequential-vs-h-pattern-shifting-whats-the-difference/'], ['SRP, placer le levier et le frein à main (en anglais)', 'https://simracing-pro.com/sim-rig-build-guide/'], ['FPS Italia, régler son cockpit (en anglais)', 'https://fpsitalia.it/en/sim-racing-cockpit-setup/'], ['Simgasm, où monter les leviers (en anglais)', 'https://simgasm.com/blogs/articles/where-do-you-mount-a-t598-shifter-and-handbrake']];

// Volants. f : forme dessinée, dm : diamètre conseillé en mm
const VOLANTS = {
  gt: { nom: 'GT et endurance', f: 'papillon', dm: [300, 330], fn: 'Méplat en bas, ou ouvert en haut et en bas', t: 'On garde les mains en place : l\'ouverture libère la vue et les jambes. Les boutons tombent sous les pouces.' },
  formule: { nom: 'Formule', f: 'formule', dm: [260, 290], fn: 'Rectangulaire et compact', t: 'Peu d\'angle, des gestes courts et beaucoup de réglages. Inconfortable dès qu\'il faut croiser les bras.' },
  rallye: { nom: 'Rallye', f: 'rond', dm: [320, 350], fn: 'Rond', t: 'On croise les mains et on braque beaucoup. Un méplat accroche les doigts.' },
  drift: { nom: 'Drift', f: 'rond', dm: [330, 350], fn: 'Rond, simple et léger', t: 'Le volant file entre les mains pendant le contre-braquage : rien ne doit dépasser.' },
  route: { nom: 'Route et anciennes', f: 'rond', dm: [350, 400], fn: 'Rond, sans boutons', t: 'Les voitures anciennes avaient de grands volants. Un rond de 330 mm reste un bon compromis.' },
};
const EFFET = ['Plus le volant est petit, plus la base paraît forte. Plus il est grand, plus il est doux et précis à doser.', 'Sur une petite base à courroie comme le T300 RS, un volant de 320 mm réduit nettement la force ressentie.', 'Un seul volant pour tout ? Un rond de 300 à 330 mm passe partout, même s\'il n\'est idéal nulle part.'];
// d : disciplines, x : Xbox (licence dans la roue), ps : PlayStation possible avec une base sous licence
const ROUES = [
  { nom: 'CSL Steering Wheel P1 V2', b: 'Fanatec', dm: 300, f: 'formule', d: 'formule gt', prix: 140, m: 'PC, PlayStation selon la base', t: 'Le moins cher de la marque. Large pour une formule, donc facile à vivre.' },
  { nom: 'CSL Elite WRC', b: 'Fanatec', dm: 300, f: 'rond', d: 'rallye drift route', prix: 200, m: 'PC, Xbox, PlayStation selon la base', t: 'L\'entrée de gamme ronde, en Alcantara. Un peu petit pour le rallye.' },
  { nom: 'CSL Steering Wheel GT3', b: 'Fanatec', dm: 300, f: 'papillon', d: 'gt formule', prix: 200, m: 'PC, Xbox, PlayStation selon la base', t: 'Palettes magnétiques, embrayage au volant et petit écran.' },
  { nom: 'ClubSport Formula V3', b: 'Fanatec', dm: 290, f: 'formule', d: 'formule gt', prix: 350, m: 'PC, PlayStation selon la base', t: 'La formule moderne de la gamme. Pas de Xbox.' },
  { nom: 'ClubSport Formula V2.5 X', b: 'Fanatec', dm: 270, f: 'formule', d: 'formule', prix: 370, m: 'PC, Xbox, PlayStation selon la base', t: 'La formule compacte à choisir sur Xbox.' },
  { nom: 'ClubSport Steering Wheel 320', b: 'Fanatec', dm: 320, f: 'rond', d: 'gt rallye drift route', prix: 400, m: 'PC, Xbox, PlayStation selon la base', t: 'Le choix polyvalent de SuperChicane, pour le GT comme le rallye.' },
  { nom: 'CS V2P', b: 'Moza', dm: 330, f: 'rond', d: 'rallye drift route', prix: 219, m: 'PC', t: 'Simple, tout rond, palettes magnétiques.' },
  { nom: 'KS', b: 'Moza', dm: 300, f: 'papillon', d: 'gt formule', prix: 230, m: 'PC', t: 'Beaucoup de commandes pour son prix.' },
  { nom: 'GS V2P', b: 'Moza', dm: 300, f: 'papillon', d: 'gt formule', prix: 359, m: 'PC', t: 'Entre GT et formule, finition au-dessus du KS.' },
  { nom: 'CS Pro', b: 'Moza', dm: 325, f: 'rond', d: 'rallye drift route', prix: 329, m: 'PC', t: 'Rond avec écran. Très complet selon SuperChicane, mais arceau trop souple.', v: ['lVuD1JMgmbo', 'SuperChicane', 'Test du Moza CS Pro', 'fr'] },
  { nom: 'RS V2', b: 'Moza', dm: 330, f: 'rond', d: 'gt rallye drift route', prix: 359, m: 'PC', t: 'Le rond haut de gamme, sans écran.' },
  { nom: 'Neo X-330R', b: 'Simagic', dm: 330, f: 'rond', d: 'rallye drift route', prix: 254, m: 'PC', t: 'Le rond classique de la gamme. Il existe aussi en version rallye, le 330T.' },
  { nom: 'GT Neo', b: 'Simagic', dm: 300, f: 'papillon', d: 'gt formule', prix: null, m: 'PC', t: 'Un des volants GT les plus répandus. Poignées en silicone.' },
  { nom: 'Zeus Sport', b: 'Simagic', dm: 320, f: 'rond', d: 'gt rallye drift route', prix: 395, m: 'PC', t: 'Très bon toucher selon SuperChicane, façade un peu plastique.', v: ['BrAMm9K-sO8', 'SuperChicane', 'Test du Simagic Zeus Sport', 'fr'] },
  { nom: 'EVO Racing 32R', b: 'Thrustmaster', dm: 320, f: 'rond', d: 'gt rallye drift route', prix: 300, m: 'PC, PlayStation ou Xbox selon la base', t: 'La référence rallye de la marque selon SuperChicane. Attache un peu souple.' },
  { nom: 'Rally Wheel Sparco R383', b: 'Thrustmaster', dm: 330, f: 'rond', d: 'rallye drift route', prix: 200, m: 'PC, PlayStation ou Xbox selon la base', t: 'Réplique en suédine d\'un vrai volant de rallye. Ancien modèle à visser : adaptateur nécessaire sur T598 et T818.' },
  { nom: 'RS Round Wheel', b: 'Logitech', dm: 290, f: 'rond', d: 'rallye drift route', prix: null, m: 'PC, Xbox avec le moyeu Xbox, PlayStation avec une base PlayStation', t: 'Rigide et bien construit, un peu petit pour le rallye. Se monte sur le moyeu RS Wheel Hub, avec une base RS50 ou PRO.' },
];
const ATTACHES = {
  Fanatec: ['QR1 et QR2 ne vont pas ensemble', ['Une roue QR1 ne se monte pas sur une base QR2, et inversement.', 'C\'est la seule modification à prévoir : l\'attache de la roue se remplace, une par roue. Comptez 60 €, ou 100 € pour la version Pro, sur la boutique Fanatec.', 'Côté base, le QR2 existe pour les CSL DD et GT DD Pro (Type-C), et pour les Podium DD1 et DD2 (Type-M). ClubSport DD et DD+ l\'ont d\'origine. Rien n\'est prévu pour les anciennes bases à courroie.', 'Certaines roues anciennes ont une attache fixe, impossible à convertir : la ClubSport Formula Carbon, par exemple.', 'QR2 Lite : sur ClubSport DD, Fanatec annonce une limite de 8 Nm. Des roues récentes en sont dispensées : lisez la fiche de la roue.'], 'https://www.fanatec.com/eu/en/explorer/products/racing-wheels-wheel-bases/planning-your-upgrade-from-qr1-to-qr2/'],
  Moza: ['Une seule attache', ['Les volants Moza se montent sur toutes les bases de la marque.', 'Sur la R5, certains comme le RS V2 passent par une liaison filaire.', 'Une roue d\'une autre marque avec adaptateur garde la direction, mais perd ses boutons et ses palettes.'], 'https://simracingmanual.com/hardware/wheel-rims-and-quick-release/'],
  Simagic: ['QR50 et QR70', ['Les deux attaches diffèrent : le QR70 concerne surtout les séries GT1, P-325D et P-330R. Vérifiez celle de la roue avant d\'acheter.', 'Les Zeus et Neo X récents demandent un module Maglink sur les bases plus anciennes.'], 'https://simracingmanual.com/hardware/wheel-rims-and-quick-release/'],
  Thrustmaster: ['À visser ou à verrou', ['T300, TX, T-GT, TS-XW et TS-PC : la roue se visse.', 'T598 et T818 : attache rapide à verrou.', 'Une ancienne roue passe sur T598 ou T818 avec l\'adaptateur de la marque, environ 35 à 50 €.'], 'https://simracingmanual.com/hardware/wheel-rims-and-quick-release/'],
  Logitech: ['Un moyeu à part', ['Les roues RS se fixent sur le moyeu RS Wheel Hub, qui se monte sur les bases RS50 et PRO.', 'Pour la Xbox, il faut la version Xbox du moyeu.'], 'https://superchicane.fr/meilleur-volant-rallye/'],
};
const CONSOLE_ROUE = 'Sur console, la licence compte autant que l\'attache. Chez Fanatec, la licence PlayStation est dans la base et celle de la Xbox dans la roue.';
const CTL_ROUE = ['Demandez une photo de l\'arrière : c\'est là qu\'on voit l\'attache. Chez Fanatec, QR1, QR1 Lite, QR2 ou attache fixe.', 'Ajoutez le prix de la conversion au prix demandé avant de comparer avec le neuf.', 'Faites essayer chaque bouton, chaque molette et chaque palette dans le logiciel de la marque, en vidéo si vous êtes loin.', 'Un seul bouton mort : le bouton est usé. Plusieurs à la fois : souvent les contacts de l\'attache, sales ou tordus.', 'Regardez les coutures à l\'intérieur du cercle, l\'Alcantara lustré, le caoutchouc qui pèle et les vis oxydées.', 'Secouez la roue montée sur la base : elle ne doit avoir aucun jeu.', 'Vérifiez la console indiquée sur la roue, surtout pour une Xbox.', 'Modèle arrêté, comme la McLaren GT3 V2 : bonne affaire possible, mais pièces plus rares.'];
const SRC_VOLANT = [['SuperChicane, volants de rallye', 'https://superchicane.fr/meilleur-volant-rallye/'], ['Phildecaracing, quelle jante pour quel usage', 'https://phildecaracing.com/fr/actualites/jante-volant-formula-gt-rallye/'], ['HomeRacing, GT, formule ou rond', 'https://homeracing.fr/guide-comment-bien-choisir-son-volant-de-simracing/'], ['Fanatec, diamètre par discipline (en anglais)', 'https://www.fanatec.com/eu/en/explorer/products/steering-wheel/ideal-sim-racing-wheel-size/'], ['Sim Racing Manual, attaches rapides (en anglais)', 'https://simracingmanual.com/hardware/wheel-rims-and-quick-release/'], ['Fanatec, questions sur le QR2 (en anglais)', 'https://help.fanatec.com/hc/en-us/articles/48609612849425-QR2-FAQ'], ['SimRacingCockpit, volants Fanatec (en anglais)', 'https://simracingcockpit.gg/best-fanatec-wheel/'], ['Racing Rig Guide, volants Moza, guide d’achat sans essai (en anglais)', 'https://racingrigguide.com/blog/moza-steering-wheels-guide-2026'], ['SuperChicane, gamme Simagic', 'https://superchicane.fr/quel-volant-simagic-choisir-presentation-de-la-gamme/'], ['Jsem Racing, choisir sa jante', 'https://jsemracing.com/volant-simracing/volant-seul-pour-base/'], ['Overtake, guide des volants (en anglais)', 'https://www.overtake.gg/news/the-basic-sim-racing-wheel-guide-2026.4568/'], ['Simrace-her, Fanatec d\'occasion (en anglais)', 'https://simrace-her.com/fanatec-occasion/'], ['SimStaff, boutons Fanatec en panne (en anglais)', 'https://simstaff.net/fix-your-fanatec-v2-5x-button-input-issues/'], ['SimRev, prix des attaches QR2 (en anglais)', 'https://simrev.com/news/fanatec-qr2-vs-qr1-guide']];

// Améliorer son pédalier : [nom, prix, effet, lien, genre] ; f frein, v vibration, h hydraulique, a amortisseur, e embrayage, c confort
const AMELIO = {
 fortep: [
  ['Patins de frein (Elastomer Kit)', '≈ 50 €', 'Changent la fermeté et la course du frein.', 'https://www.asetek.com/simsports/product-category/accessories/pedal-accessories/', 'f'],
  ['Frein hydraulique THORP II', '≈ 400 €, en rupture lors du relevé', 'Remplace le frein par celui de l\'Invicta, avec ses patins et ses plaques. Comparez avec le prix de l\'Invicta complet.', 'https://simracingnerd.com/asetek-forte-vs-invicta/', 'h'],
  ['Pédale d\'embrayage', '≈ 150 €', 'Le modèle La Prima se monte sur le Forte.', 'https://www.asetek.com/simsports/product/la-prima-clutch-system/', 'e'],
  ['Vous avez le pédalier La Prima ?', '≈ 150 €', 'Un kit officiel le transforme en Forte.', 'https://superchicane.fr/asetek-simsports-upgradez-pedalier-kits/', 'f']],
 invictap: [
  ['Patins de frein (Elastomer Kit)', '≈ 50 €', 'Changent la fermeté et la course du frein.', 'https://www.asetek.com/simsports/product-category/accessories/pedal-accessories/', 'f']],
 "srp2": [
  [
   "Patins et ressorts de frein",
   "≈ 22 €",
   "Kit de performance : dix ressorts et des blocs de duretés différentes. Frein plus ferme ou plus souple, course plus courte.",
   "https://eu.mozaracing.com/fr/products/brake-kit",
   "f"
  ],
  [
   "Kit de vibration Moza",
   "≈ 45 à 50 € pour une pédale, puis 25 € par pédale",
   "Boîtier et moteur. Vous sentez l'ABS, le blocage et le patinage.",
   "https://simufy.com/en/products/sistema-de-vibracion-moza-pedal-haptic-feedback-kit",
   "v"
  ],
  [
   "Pédale d'embrayage",
   "≈ 50 €",
   "Ajoute une troisième pédale, à gauche. Utile si vous passez les vitesses avec un levier en H, comme dans une voiture de tous les jours. Avec les palettes du volant, vous pouvez vous en passer.",
   "https://eu.mozaracing.com/fr/collections/clutches",
   "e"
  ]
 ],
 "crp2": [
  [
   "Patins et ressorts de frein",
   "≈ 22 €",
   "Kit de performance : dix ressorts et des blocs de duretés différentes. Frein plus ferme ou plus souple, course plus courte.",
   "https://eu.mozaracing.com/fr/products/brake-kit",
   "f"
  ],
  [
   "Kit de vibration Moza",
   "≈ 45 à 50 € pour une pédale, puis 25 € par pédale",
   "Boîtier et moteur. Vous sentez l'ABS, le blocage et le patinage.",
   "https://simufy.com/en/products/sistema-de-vibracion-moza-pedal-haptic-feedback-kit",
   "v"
  ],
  [
   "Pédale d'embrayage",
   "≈ 109 €",
   "Ajoute une troisième pédale, à gauche. Utile si vous passez les vitesses avec un levier en H, comme dans une voiture de tous les jours. Avec les palettes du volant, vous pouvez vous en passer.",
   "https://eu.mozaracing.com/fr/collections/clutches",
   "e"
  ]
 ],
 "rsp": [
  [
   "Pédale d'embrayage RS",
   "≈ 40 €",
   "Ajoute une troisième pédale, à gauche. Utile si vous passez les vitesses avec un levier en H, comme dans une voiture de tous les jours. Avec les palettes du volant, vous pouvez vous en passer. Elle se fixe sur la même platine.",
   "https://www.logitechg.com/fr-fr/shop/p/rs-clutch-module",
   "e"
  ]
 ],
 "csllc": [
  [
   "Patins de frein",
   "≈ 24 à 26 €, petit fabricant",
   "Douze élastomères en trois duretés, pour régler la fermeté. Ce n'est pas un produit Fanatec : vérifiez qu'il s'agit bien des CSL Pedals, pas des CSL Elite.",
   "https://www.etsy.com/listing/1378207500/performance-elastomer-kit-for-fanatec",
   "f"
  ],
  [
   "Patins en métal (Tuning Kit)",
   "≈ 60 €",
   "Des patins en métal remplacent ceux d'origine, pour une meilleure adhérence. La Piloterie juge le prix élevé face au pédalier, et conseille d'abord le Load Cell Kit.",
   "https://lapiloterie.com/fanatec-csl-pedals-load-cell-test-avis/",
   "c"
  ],
  [
   "Vous avez les CSL Pedals sans capteur de pression ?",
   "≈ 80 €",
   "Le Load Cell Kit remplace le frein par un modèle à capteur de pression. C'est l'amélioration la plus utile.",
   "https://lapiloterie.com/fanatec-csl-pedals-load-cell-test-avis/",
   "f"
  ]
 ],
 "rl3": [
  [
   "Vous avez un Raceline LTE ou III ?",
   "≈ 140 à 150 €, vérifiez le stock",
   "Le kit Raceline LC Upgrade ajoute le frein à capteur de pression : il en fait un Raceline III LC. Celui-ci l'a déjà.",
   "https://shop.thrustmaster.com/fr_fr/raceline-lc-upgrade.html",
   "f"
  ]
 ],
 "p700": [
  [
   "Moteur de vibration P-HPR",
   "≈ 60 € par pédale, + 25 à 30 € d'alimentation",
   "Au frein, vous sentez le blocage des roues et l'ABS ; à l'accélérateur, le patinage. Une seule alimentation suffit pour toutes les pédales.",
   "https://thefrenchsimracer.com/products/simagic-haptic-reactor-p-hpr",
   "v"
  ]
 ],
 "v3": [
  [
   "Patins de frein (Brake Performance Kit)",
   "≈ 40 €",
   "Trois élastomères rouges, trois verts et un ressort en mousse. Course plus courte, frein plus ferme : 8 réglages, 16 avec la mousse.",
   "https://simhub.pro/fr-fr/products/fanatec-clubsport-pedals-v3-brake-perfomance-kit",
   "f"
  ],
  [
   "Kit amortisseur",
   "≈ 80 à 110 €, un par pédale",
   "Une molette règle la résistance. Fanatec le recommande surtout à l'accélérateur ; au frein, les avis sont plus partagés.",
   "https://www.fanatec.com/eu/en/explorer/products/pedals/v3pedals-damper-kit-advantage/",
   "a"
  ],
  [
   "Moteurs de vibration",
   "Déjà montés",
   "Celui du frein signale le blocage ou l'ABS, celui de l'accélérateur la perte d'adhérence.",
   "https://www.fanatec.com/eu/en/p/pedals/csp_v3/clubsport-pedals-v3",
   "v"
  ]
 ],
 "simnet": [
  [
   "Patins de frein",
   "Déjà fournis",
   "Neuf élastomères dans la boîte : essayez-les avant d'acheter autre chose.",
   "https://thefrenchsimracer.com/en/products/simnet-sp-evo-loadcell-2-pedals-with-2-dampers",
   "f"
  ],
  [
   "Moteurs de vibration SimNet",
   "≈ 18 à 69 € par pédale, + alimentation",
   "HPM-R pour la route et les vibreurs, PTT plus précis, HPM-L pour l'ABS au frein. Jusqu'à trois.",
   "https://thefrenchsimracer.com/en/collections/simnet-racing-pedal-accessories",
   "v"
  ],
  [
   "Frein hydraulique Hydro-Link",
   "≈ 150 à 170 €",
   "Un vrai circuit de liquide de frein : montée en pression plus réaliste.",
   "https://simwelten.de/fr/collections/simnet",
   "h"
  ]
 ],
 "p1000": [
  [
   "Patins et ressorts de frein (P-ORP)",
   "≈ 20 à 30 €",
   "Vingt patins en trois duretés et dix ressorts. Il existe une version pour frein mécanique et une pour frein hydraulique.",
   "https://thefrenchsimracer.com/en/products/simagic-p1000-optional-rubber-pads-springs-p-orp",
   "f"
  ],
  [
   "Frein hydraulique P-HYS",
   "≈ 140 à 190 €",
   "Remplace l'empilement de patins par un vérin hydraulique : le frein durcit de façon plus réaliste. P1000 inversé : prenez la version P-HYSi.",
   "https://trakracer.eu/products/simagic-p1000-hydraulic-braking-system-p-hys-series-upgrade-for-realistic-brake-feel",
   "h"
  ],
  [
   "Moteur de vibration P-HPR",
   "≈ 60 € par pédale, + 25 à 30 € d'alimentation",
   "Au frein, vous sentez le blocage des roues et l'ABS ; à l'accélérateur, le patinage. Une seule alimentation suffit pour toutes les pédales.",
   "https://thefrenchsimracer.com/products/simagic-haptic-reactor-p-hpr",
   "v"
  ],
  [
   "Moteur de vibration P-HPR GT",
   "≈ 49 € par pédale, + alimentation",
   "Version plus petite et plus légère, pour P1000 et P2000.",
   "https://www.simwear.fr/Simagic-P-HPR-GT",
   "v"
  ]
 ],
 "xp1": [
  [
   "Kit de vibration d'une autre marque",
   "Variable selon le kit",
   "Wolf Sim Racing, au Canada, vend des kits pour les pédaliers Sim-Lab. Vérifiez le modèle exact et les frais de douane.",
   "https://wolfsimracing.com/collections/sim-racing-pedals",
   "v"
  ]
 ],
 "sprint": [
  [
   "Patins de frein",
   "≈ 35 à 41 €",
   "Quatre élastomères plus récents. Les vôtres portent déjà leur longueur et leur dureté ? Vous avez la dernière version, n'achetez rien.",
   "https://heusinkveld.com/shop/sim-pedals/elastomer-kit/",
   "f"
  ],
  [
   "Support pour moteur de vibration",
   "≈ 7 à 33 € hors port, sans le moteur",
   "Pièce d'un petit fabricant, à associer à un vibreur et à un amplificateur. C'est du bricolage.",
   "https://simracemods.com/products/heusinkveld-sprint-haptic-rumble-bass-shaker-mounts",
   "v"
  ]
 ],
 "podium": [
  [
   "Patins et ressorts de frein",
   "Déjà fournis",
   "Quatre élastomères et quatre ressorts dans la boîte.",
   "https://simultimate.eu/en/product/fanatec-podium-pedals-formula",
   "f"
  ],
  [
   "Pédale d'embrayage",
   "≈ 235 € avec sa plaque",
   "Ajoute une troisième pédale, à gauche. Utile si vous passez les vitesses avec un levier en H, comme dans une voiture de tous les jours. Avec les palettes du volant, vous pouvez vous en passer. Disponibilité à vérifier. Si vous voulez trois pédales, le pédalier complet est au même prix que la version à deux pédales.",
   "https://forum.fanatec.com/news/podium-pedals-formula-launches-june-25-3-pedal-configuration-moves-to-q3-r584/",
   "e"
  ],
  [
   "Platine et repose-talons",
   "≈ 200 €",
   "Pour poser l'ensemble sur un support aux trous Fanatec. Pas toujours nécessaire.",
   "https://simracingcockpit.gg/fanatec-announces-podium-pedals-150kg-load-cell-for-q1-2026/",
   "c"
  ],
  [
   "Moteurs de vibration",
   "Rien en vente lors du relevé",
   "Les fixations sont prévues par Fanatec pour plus tard.",
   "https://www.fanatec.com/eu/en/p/pedals/crd-9030003-ww/podium-pedals-formula",
   "v"
  ]
 ]
};
const ORDRE_AMELIO = [['Le capteur de pression.', 'Si votre frein n\'en a pas, c\'est le changement le plus utile.'], ['Les patins de frein.', 'Des élastomères plus durs ou plus souples : 20 à 40 €, pour un effet immédiat. Souvent, il y en a déjà dans la boîte.'], ['Les vibrations.', 'Vous sentez le blocage des roues sous le pied. Commencez par le frein.'], ['L\'hydraulique en dernier.', 'Pour le réalisme du ressenti, sur un cockpit rigide.']];
const AMELIO_P2000 = [["Moteur de vibration P-HPR", "≈ 60 € par pédale, + 25 à 30 € d'alimentation", "Au frein, vous sentez le blocage des roues et l'ABS ; à l'accélérateur, le patinage. Une seule alimentation suffit pour toutes les pédales.", "https://thefrenchsimracer.com/products/simagic-haptic-reactor-p-hpr", "v"], ["Moteur de vibration P-HPR GT", "≈ 49 € par pédale, + alimentation", "Version plus petite et plus légère, pour P1000 et P2000.", "https://www.simwear.fr/Simagic-P-HPR-GT", "v"], ["Support de moteur pour P2000", "≈ 19 €", "Demandez au vendeur si votre P2000 en a besoin.", "https://www.simwear.fr/Simagic-P-HPR-GT", "v"]];
const FREINS = [
  { nom: 'Moza HBP', prix: 109, m: 'PC. Sur PS5, seulement Gran Turismo 7 avec une base Moza PlayStation', cap: 'Capteur de position', t: 'Le meilleur rapport qualité-prix sur PC selon SuperChicane. Vertical ou horizontal.', vis: ['Trous pour vis M6 : deux dans l\'axe suffisent.', 'https://image.gudsen.com/mozaracing/HBP%20Handbrake/MOZA%20HBP%20Handbrake%20User%20Manual.pdf'], v: [['ZaJRpdtHIWs', 'Phildecaracing', 'Son avis sur le frein à main Moza', 'fr'], ['ieQrOu2Pb0c', 'Olivier iRacing', 'Test du Moza HBP', 'fr']] },
  { nom: 'SimNet SHB-100', prix: 123, m: 'PC, PlayStation et Xbox avec une base Fanatec', cap: 'Capteur de pression, 100 kg', t: 'La référence de SuperChicane, y compris sur console. Rallonge et poignée souple conseillées.', v: [['zBINDoyrphA', 'Serial Driver', 'SHB-100, compatible PC et consoles', 'fr'], ['JUKOnKB9aD4', 'SuperChicane', 'Test du SimNet SHB-100', 'fr']] },
  { nom: 'Logitech G RS Shifter & Handbrake', prix: 150, m: 'PC, PlayStation et Xbox avec une base Logitech', cap: 'Levier de vitesses et frein à main en un', t: 'Le choix logique chez Logitech. Sur PlayStation, le dosage n\'a marché que dans Gran Turismo pendant leur test.', v: [['ekP2eTUX844', 'SuperChicane', 'Test du RS Shifter & Handbrake', 'fr']] },
  { nom: 'SRP HB', prix: 407, m: 'PC', cap: 'Piston à air', t: 'Leur préféré pour le drift et le rallye : très doux à doser. Châssis rigide obligatoire.', l: [['Site officiel SRP, prix du 28 décembre 2026', 'https://simracing-pro.com/product/srp-hb-handbrakes/']], v: [['G2QjIWZ2U38', 'SuperChicane', 'Test du SRP HB', 'fr']] },
  { nom: 'Asetek Load Cell Handbrake', prix: 180, m: 'PC', cap: 'Capteur de pression', t: 'Sorti en octobre 2026. C\'est la force qui compte, pas la position : il faut un temps d\'adaptation. Garantie 5 ans.', l: [['Sim-racing.fr, la présentation', 'https://sim-racing.fr/asetek-dual-mode-shifter-et-load-cell-handbrake-sortie-le-6-octobre/'], ['BoxThisLap, le test (en anglais)', 'https://boxthislap.org/asetek-racing-shifter-handbrake-review/']], v: [] },
  { nom: 'Fanatec ClubSport Handbrake V2', prix: 200, m: 'PC, PlayStation et Xbox avec une base Fanatec', cap: 'Capteur de pression', t: 'Le préféré de Sim-racing.fr, devant le XB1 de Sim-Lab pour les réglages. Un acheteur l\'a trouvé dur à doser en rallye avant de le modifier. Sans base Fanatec, il faut l\'adaptateur USB. Vu à 155 € chez The French SimRacer en octobre 2026. SuperChicane, qui ne l\'a pas testé, le juge moins pratique que le SimNet.', l: [['Sim-racing.fr, cinq freins à main', 'https://sim-racing.fr/freins-a-main-sim-racing/'], ['LDLC, avis d\'acheteurs', 'https://www.ldlc.com/fiche/PB00690103.html']], v: [] },
  { nom: 'Simagic TB-RS', prix: 320, m: 'PC', cap: 'Hydraulique', t: 'Excellent selon Sam et Flo, mais cher pour l\'usage. Il accepte le moteur de vibration P-HPR.', l: [['Sam et Flo, le test', 'https://lesmeilleursvolants.fr/simagic-tb-rs/']], v: [] },
];
const SRC_FREIN = [['SuperChicane, guide des freins à main', 'https://superchicane.fr/meilleur-frein-a-main-simracing/'], ['Simgasm, hauteur de montage', 'https://simgasm.com/fr/blogs/articles/configuration-du-frein-a-main-moza-hbp-montage-hauteur-calibrage-et-zones-mortes-1'], ['SRP, vertical ou horizontal', 'https://simracing-pro.com/handbrake-mounting-horizontal-vs-vertical/']];

// Vérins. mv : mouvements reproduits
const VERINS = {
  2: { mv: ['Freinage et accélération', 'Appui en virage'], t: 'Le cockpit penche, de façon simplifiée. C\'est l\'entrée de gamme.', prix: 'Environ 1 200 € à monter soi-même, autour de 3 000 € tout prêt.' },
  4: { mv: ['Freinage et accélération', 'Appui en virage', 'Bosses et vibreurs'], t: 'Un vérin à chaque coin : la configuration standard. Le châssis monte, descend et penche dans tous les sens.', prix: 'Environ 1 600 € et plus à monter soi-même, dès 3 200 € tout prêt.' },
  6: { mv: ['Freinage et accélération', 'Appui en virage', 'Bosses et vibreurs', 'Poussée avant et arrière', 'Perte d\'adhérence'], t: 'Le cockpit avance, recule et décroche de l\'arrière. Vous sentez la glisse avant de la voir.', prix: 'Environ 2 700 € à monter soi-même, dès 7 000 € tout prêt.' },
};
const SRC_VERINS = [['V-TRAX, kit à monter', 'https://vtrax.by-latelier.com/'], ['Stealth Gamer, D-BOX et Simrig', 'https://www.stealth-gamer.com/fr/blog/guide-verins-motion-simracing.html'], ['SimKing, plateformes et prix', 'https://simking.eu/fr_fr/motion-platform.html'], ['SimRacingCockpit, comparatif (en anglais)', 'https://simracingcockpit.gg/sim-racing-motion-platform/']];
const AVANT_VERINS = [
  'Un cockpit en profilé bien rigide. Sur un châssis souple, le mouvement se perd.',
  'Une bonne base, un bon pédalier et un bon écran d\'abord : ils changent plus la conduite.',
  'Un arrêt d\'urgence à portée de main, et rien ni personne sous le châssis.',
  'Un kit à monter fonctionne en 230 V. Faites vérifier le câblage par un électricien si vous avez le moindre doute.',
  'Le sol, le bruit et les voisins : le châssis bouge pour de vrai.',
];

// Prix d'occasion : o = [bas, haut] des prix demandés sur leboncoin, n = nombre d'annonces du produit seul, q = précision, v = annonces d'une autre version
const OCC = {
  'Asetek Forte Pedals': { o: [195, 350], n: 9 },
  'Fanatec CSL DD 8 Nm': { o: [350, 550], q: 'souvent avec la roue et les pédales' },
  'Fanatec GT DD Pro': { o: [290, 430], n: 10, q: 'base 8 Nm seule' },
  'Moza R9 V3': { o: [200, 300] },
  'Moza R12 V2': { o: [270, 500], n: 4 },
  'Simagic Alpha EVO Sport': { o: [360, 390], n: 2 },
  'Simagic Alpha EVO 12 Nm': { o: [490, 490], n: 1 },
  'Moza SRP2': { v: 1, o: [95, 130], n: 3, q: 'SR-P, la version d\'avant' },
  'Fanatec CSL Pedals LC': { v: 1, o: [50, 90], q: 'version sans capteur de pression, kit à ajouter' },
  'Simagic P700': { o: [180, 180], n: 1 },
  'Fanatec ClubSport V3': { o: [199, 325], n: 11 },
  'Moza CRP2': { v: 1, o: [180, 350], n: 3, q: 'CRP, la version d\'avant' },
  'Heusinkveld Sprint': { o: [350, 475] },
  'Fanatec ClubSport Shifter SQ V1.5': { o: [150, 220], n: 7 },
  'CSL Elite WRC': { o: [125, 160], n: 3 },
  'ClubSport Formula V2.5 X': { o: [220, 350], q: 'V2.5 et V2.5 X' },
  'ClubSport Steering Wheel 320': { o: [340, 340], n: 1 },
  'KS': { o: [180, 215], n: 4 },
  'GS V2P': { o: [285, 400], n: 5 },
  'RS V2': { o: [270, 290], n: 2 },
};
// Reconditionné vu pour un produit précis : [prix, précision]
const REC = {
  'Fanatec ClubSport V3': [231, 'chez Fanatec, garanti 2 ans, souvent épuisé'],
  'GS V2P': [279, 'chez Moza, épuisé en décembre'],
  'Moza HGP': [109, 'chez Moza, épuisé en décembre'],
  'Moza SRP2': [139, 'SR-P, chez Moza'],
};
// Reconditionné par marque
const RECOND = [
  { m: 'Fanatec', t: 'Programme officiel en Europe', x: 'Jusqu\'à 30 % de moins que le neuf, avec une garantie de 2 ans. Bases, volants et pédaliers, selon les arrivages.', ex: 'Exemples vus : ClubSport V3 à 231 € (épuisé depuis), CSL Pedals à 70 €.', l: [['Fanatec, reconditionné certifié (en anglais)', 'https://www.fanatec.com/eu/en/c/certified-refurbished'], ['Dealabs, ClubSport V3 reconditionné', 'https://www.dealabs.com/bons-plans/fanatec-clubsport-pedals-v3-refurbished-3482981']] },
  { m: 'Moza', t: 'Boutique officielle européenne', x: 'Matériel inspecté et testé. La garantie est indiquée sur la page de chaque produit : lisez-la avant de payer. Souvent épuisé.', ex: 'Exemples vus : SR-P à 139 € et Vision GS à 429 € en stock ; pack R5, GS V2P et HGP épuisés.', l: [['Moza, reconditionné', 'https://eu.mozaracing.com/fr/collections/refurbished-sim-racing-gear']] },
  { m: 'Logitech', t: 'Reconditionné certifié Logitech G', x: 'Retour et remboursement sous 30 jours. La durée de garantie n\'est pas écrite sur la page : vérifiez-la avant de payer.', ex: 'Exemples vus : G29 ou G920 à 199 €, PRO Racing Wheel à 880 €.', l: [['Logitech G, reconditionné', 'https://www.logitechg.com/fr-be/products/refurbished.html']] },
  { m: 'Thrustmaster', t: 'Rayon officiel « occasion et emballage abîmé »', x: 'Occasion : retours clients contrôlés, complets, garantis 6 mois en plus des garanties légales. Emballage abîmé : produit neuf, garanties légales seulement.', l: [['Thrustmaster, conditions (en anglais)', 'https://shop.thrustmaster.com/en_gb/refurb']] },
  { m: 'Simagic', t: 'Par des revendeurs', x: 'Pas de programme officiel trouvé. The French Simracer garantit 2 ans son Alpha EVO Pro reconditionnée. Chez Simufy, la garantie annoncée va de 1 à 3 ans selon les pages : faites-la confirmer.', l: [['Simufy, Alpha EVO Sport (en anglais)', 'https://simufy.com/en/products/base-simagic-alpha-evo-sport-9nm-reacondicionado'], ['The French Simracer, Alpha EVO Pro (en anglais)', 'https://thefrenchsimracer.com/en/products/refurb-simagic-alpha-evo-pro-18nm-certified-pre-owned']] },
];

// Jeux PC et volants. [nom, genres (c circuit, r rallye, a arcade et route, d drift, u utilitaires), niveau, texte, sources (clés de SRC_JEUX)]
// Niveau : 3 fait pour le volant, 2 volant pris en charge, 1 avec des réserves, 0 prenez une manette, -1 à tester (aucune source fiable)
const COMPAT = [
  ['iRacing', 'c', 3, 'Le jeu se règle finement, volant par volant. Abonnement payant.', 'moza irset'],
  ['Assetto Corsa', 'c d', 3, 'Pris en charge par toutes les grandes marques. Les ajouts de la communauté en font un bon choix pour débuter.', 'moza logi src'],
  ['Assetto Corsa Competizione', 'c', 3, 'Volants Moza reconnus sans réglage. Courses GT seulement.', 'moza logi src'],
  ['Assetto Corsa EVO', 'c', 3, 'Volant pris en charge. Le jeu est encore en accès anticipé et change souvent.', 'moza src'],
  ['Assetto Corsa Rally', 'r', 3, 'Volants Moza reconnus sans réglage. Encore en accès anticipé.', 'moza src'],
  ['Automobilista 2', 'c', 3, 'Volant pris en charge chez Moza, Fanatec et Logitech. Très varié : karts, prototypes, formules.', 'moza logi fana'],
  ['Le Mans Ultimate', 'c', 3, 'Profils prêts pour les volants courants. Le guide officiel conseille de couper Steam Input pour un meilleur retour de force.', 'moza lmu'],
  ['rFactor 2', 'c', 3, 'Retour de force jugé formidable par SimRacingCockpit. Le jeu, lui, n\'évolue plus.', 'moza src'],
  ['RaceRoom', 'c', 2, 'Gratuit au départ. Un guide signale des plantages avec certains volants quand le retour de force est actif.', 'moza kit'],
  ['RENNSPORT', 'c', 2, 'Le volant fonctionne, mais les avis des joueurs sur Steam sont partagés.', 'moza src'],
  ['Project Motor Racing', 'c', 2, 'Volant pris en charge, avec des réglages publiés par marque. Le jeu a reçu des avis partagés.', 'moza srs src'],
  ['F1 25', 'c', 3, 'Longue liste officielle de volants, avec les boutons déjà attribués.', 'f125'],
  ['Forza Motorsport', 'c', 2, 'Volants Moza reconnus sans réglage.', 'moza logi'],
  ['GRID Legends', 'c a', 2, 'Liste officielle : Fanatec jusqu\'aux DD1 et DD2, Logitech, Thrustmaster. Le frein à main Fanatec passe par l\'adaptateur USB.', 'grid'],
  ['DiRT Rally 2.0', 'r', 3, 'Une référence : physique et dégradation du terrain très appréciées. Pris en charge par les grandes marques.', 'moza logi src'],
  ['EA SPORTS WRC', 'r', 3, 'Volants Moza reconnus sans réglage, longue liste chez Fanatec et Thrustmaster. Des joueurs trouvent la direction trop lourde : prenez le temps de la régler.', 'moza wrc eawrc'],
  ['Richard Burns Rally', 'r', 3, 'Ancien, mais entretenu par la communauté RallySimFans. Installation plus technique.', 'moza logi'],
  ['WRC Generations', 'r', 2, 'Volant pris en charge. Un joueur n\'a pas réussi à faire reconnaître son frein à main Fanatec.', 'moza logi wrcg'],
  ['WRC 10', 'r', 2, 'Volant pris en charge.', 'moza logi'],
  ['WRC 9', 'r', 2, 'Volant pris en charge.', 'moza logi'],
  ['V-Rally 4', 'r', 2, 'Volant pris en charge chez Logitech et Fanatec.', 'logi fana'],
  ['Dakar Desert Rally', 'r', 2, 'Volant pris en charge.', 'moza logi'],
  ['DIRT 5', 'r a', 2, 'Le volant a été ajouté par une mise à jour. Jeu d\'arcade, plus simple que DiRT Rally.', 'dirt5 fana'],
  ['Forza Horizon 6', 'a d', 2, 'Le retour de force part vers le premier appareil USB. S\'il est absent, débranchez pédalier, levier et frein à main, puis branchez la base directement sur le PC. Bases Fanatec récentes et Moza : prise en charge complète attendue le 21 janvier 2027.', 'fh6'],
  ['Forza Horizon 5', 'a d', 2, 'Volants Logitech, Thrustmaster et Fanatec pris en charge, Moza aussi. Avec plusieurs appareils USB, le jeu peut n\'en reconnaître qu\'un.', 'fh5 moza'],
  ['The Crew Motorfest', 'a', 2, 'Vraie prise en charge : volants, leviers et freins à main sont dans la liste officielle. Un guide signale des plantages avec certains volants.', 'ubi moza kit'],
  ['The Crew 2', 'a', 1, 'Volants officiellement pris en charge, mais un guide signale de fortes chutes d\'images par seconde avec le retour de force.', 'crew2 kit'],
  ['Test Drive Unlimited Solar Crown', 'a', 2, 'Volants Moza reconnus sans réglage, profil prêt pour le G29. Toujours en ligne.', 'moza bk'],
  ['Tokyo Xtreme Racer', 'a', 2, 'Le retour de force a été refait depuis la sortie. Fanatec CSL DD, Moza R5, Logitech et Thrustmaster confirmés, boîte en H acceptée.', 'txr moza'],
  ['Need for Speed Unbound', 'a', 1, 'Six volants testés par EA. Les joueurs se plaignent d\'un retour de force très faible et de l\'absence de menu de réglage.', 'nfsu nfsub'],
  ['Need for Speed Heat', 'a', 1, 'Fonctionne de nouveau après une panne en 2025. Les commandes ne se changent pas dans le jeu.', 'kit logi'],
  ['Need for Speed Payback', 'a', 1, 'Volant accepté, mais presque aucune option pour changer les commandes.', 'logi nfsub'],
  ['Need for Speed (2016)', 'a', 1, 'Liste officielle courte et ancienne : Logitech G27, G29, G920, Thrustmaster T150 et T300.', 'nfs15 logi'],
  ['Need for Speed Rivals', 'a', 0, 'Des joueurs rappellent que la prise en charge du volant s\'est arrêtée avec ce jeu.', 'nfsr'],
  ['Need for Speed Most Wanted (2012)', 'a', 1, 'Demande un outil pour être détecté. Direction trop molle sur une base Direct Drive.', 'kit'],
  ['Need for Speed Hot Pursuit Remastered', 'a', 0, 'EA confirme : pas de prise en charge officielle du volant.', 'nfshp'],
  ['Burnout Paradise Remastered', 'a', 1, 'Demande un outil pour forcer la détection. Sans lui, le retour de force est absent ou ne tire que d\'un côté.', 'kit'],
  ['Ridge Racer Unbounded', 'a', 0, 'Pas de volant, selon un joueur qui l\'attendait.', 'rru'],
  ['STAR WARS: Galactic Racer', 'a', 0, 'Pas de volant ni de projet d\'en ajouter, d\'après la foire aux questions de l\'éditeur.', 'swgr'],
  ['RiMS Racing', 'c', 0, 'C\'est un jeu de moto : un volant n\'y a pas de sens.', ''],
  ['Wreckfest', 'a', 2, 'Volant pris en charge.', 'moza logi'],
  ['Wreckfest 2', 'a', 2, 'Accès anticipé. Le retour de force change avec les mises à jour ; des réglages existent pour les Logitech et le T248.', 'bk2'],
  ['CarX Drift Racing Online', 'd', 2, 'Volant pris en charge chez Moza et Logitech. Des possesseurs de bases moins courantes ont eu des soucis.', 'moza logi carx'],
  ['CarX Drift Racing Online 2', 'd', 2, 'Accès anticipé. L\'éditeur conseille un volant à retour de force et dit accepter la plupart des leviers.', 'carx2'],
  ['CarX Street', 'd a', 1, 'Volant reconnu, mais un joueur équipé en Moza juge le retour de force presque inutilisable.', 'logi carx'],
  ['JDM: Japanese Drift Master', 'd', 2, 'Volant pris en charge chez Moza et Fanatec. Une roue ronde est conseillée.', 'moza jdm'],
  ['DRIFT CE', 'd', 2, 'Volant pris en charge.', 'moza'],
  ['BeamNG.drive', 'a d', 3, 'Volants Moza reconnus sans réglage, guide officiel très complet. Sur une base puissante, baissez la force : les chocs sont violents.', 'moza beam'],
  ['Euro Truck Simulator 2', 'u', 2, 'Volant pris en charge. American Truck Simulator aussi.', 'moza logi'],
  ['SnowRunner', 'u', 2, 'Volant pris en charge.', 'moza logi'],
  ['iRacing Arcade', 'c a', -1, 'Fanatec le décrit comme pensé pour la manette. Rien de sûr sur le volant.', 'irarc'],
  ['Gear.Club Unlimited 2', 'a', -1, 'Sur console, un volant Hori n\'y marche qu\'en mode manette. Rien de sûr sur PC.', 'hori'],
  ['Gear.Club Unlimited 3', 'a', -1, 'Sorti en octobre 2026. Aucune information fiable trouvée.', ''],
  ['PISTA Motorsport', 'c', -1, 'Simulation en accès anticipé. Aucune information fiable trouvée.', ''],
  ['Initial Drift Online', 'd', -1, 'Aucune information fiable trouvée.', ''],
  ['Torque Drift', 'd', -1, 'Aucune information fiable trouvée.', ''],
  ['Split/Second', 'a', -1, 'Aucune information fiable trouvée.', ''],
];
const SRC_JEUX = {
  moza: ['Moza, jeux compatibles (en anglais)', 'https://support.mozaracing.com/en/support/solutions/articles/70000629729-game-support-list'],
  logi: ['Logitech, jeux compatibles (en anglais)', 'https://www.logitechg.com/innovation/trueforce.html'],
  fana: ['SimRacingSetup, jeux et Fanatec (en anglais)', 'https://simracingsetup.com/product-guides/fanatec-game-compatibility/'],
  src: ['SimRacingCockpit, les jeux (en anglais)', 'https://simracingcockpit.gg/sim-racing-games'],
  srs: ['SimRacingSetup, Project Motor Racing (en anglais)', 'https://simracingsetup.com/?p=14891697'],
  irset: ['SimRacingSetup, régler iRacing (en anglais)', 'https://simracingsetup.com/iracing/how-to-set-up-a-racing-wheel-in-iracing/'],
  kit: ['Sim Gamer Kit, guides par jeu (en anglais)', 'https://code-monet.github.io/sim-gamer-kit/game_guides/'],
  lmu: ['Le Mans Ultimate, guide officiel (en anglais)', 'https://guide.lemansultimate.com/hc/en-gb/articles/13152295737359'],
  f125: ['EA, volants de F1 25 (en anglais)', 'https://www.ea.com/games/f1/f1-25/f1-25-controls-hub/supported-devices-pc'],
  grid: ['EA, volants de GRID Legends (en anglais)', 'https://forums.ea.com/discussions/other-ea-racing-games-en/supported-controllers-for-grid-legends/8495615'],
  wrc: ['Traxion, volants d\'EA SPORTS WRC (en anglais)', 'https://traxion.gg/ea-sports-wrc-wheel-compatibility-list/'],
  eawrc: ['Forum EA, retour de force du WRC (en anglais)', 'https://forums.ea.com/discussions/wrc-technical-issues-en/poor-wheel-force-feedback/8392289'],
  wrcg: ['Forum Fanatec, frein à main (en anglais)', 'https://forum.fanatec.com/discussion/comment/93112'],
  dirt5: ['RacingGames, volants de DIRT 5 (en anglais)', 'https://racinggames.gg/article/dirt-5-wheel-support-options-revealed-fanatec-logitech-thrustmaster-ps4-ps5-xbox-pc-steam'],
  fh6: ['Forza, volants de FH6 (en anglais)', 'https://support.forza.net/hc/en-us/articles/51674028831251-FH6-Supported-Wheels-and-Devices'],
  fh5: ['Forza, volants de FH5 (en anglais)', 'https://support.forza.net/hc/en-us/articles/4409263414547-FH5-Supported-Wheels-and-Devices'],
  ubi: ['Ubisoft, volants de Motorfest', 'https://www.ubisoft.com/fr-fr/game/the-crew/motorfest/news-updates/nV9xO7iPHNa7eHP3I2oBs'],
  crew2: ['Ubisoft, volants de The Crew 2 (en anglais)', 'https://steamcommunity.com/app/646910/discussions/1/3017941618733395609'],
  bk: ['Brian Koponen, réglages G29 (en anglais)', 'https://www.briankoponen.com/test-drive-unlimited-solar-crown-logitech-g29-g920-settings/'],
  bk2: ['Brian Koponen, Wreckfest 2 (en anglais)', 'https://www.briankoponen.com/wreckfest-2-logitech-g29-g920-settings/'],
  txr: ['Notes de mise à jour, SteamDB (en anglais)', 'https://steamdb.info/patchnotes/18546634'],
  nfsu: ['EA, volants testés sur Unbound (en anglais)', 'https://forums.ea.com/discussions/need-for-speed-unbound-discussion-en/steering-wheel-support/9393858/replies/9393890'],
  nfsub: ['Forum EA, témoignages (en anglais)', 'https://forums.ea.com/discussions/need-for-speed-unbound-discussion-en/nfs-unbound-wheel-and-clutchshifter-support/9414430/replies/9414432'],
  nfs15: ['EA, volants de Need for Speed (en anglais)', 'https://forums.ea.com/discussions/need-for-speed-franchise-discussion-en/pc-troubleshooting-for-wheels-controllers-controls/9285739'],
  nfsr: ['Forum EA, l\'histoire du volant dans la série (en anglais)', 'https://forums.ea.com/discussions/need-for-speed-unbound-discussion-en/steering-wheel-support/9393858/replies/9393865'],
  nfshp: ['EA, réponse officielle (en anglais)', 'https://forums.ea.com/discussions/need-for-speed-franchise-discussion-en/nfs-hot-pursuit-wheel-support/13423120'],
  rru: ['Forum Steam, témoignage (en anglais)', 'https://steamcommunity.com/app/1203190/discussions/0/4522262088836349743'],
  swgr: ['Evetech, volant et Galactic Racer (en anglais)', 'https://evezone.evetech.co.za/launch-radar/star-wars-galactic-racer-support-racing-wheel'],
  carx: ['Forum Steam, CarX (en anglais)', 'https://steamcommunity.com/app/1114150/discussions/0/3122659822728691690'],
  carx2: ['Steam, fiche du jeu', 'https://store.steampowered.com/app/1826420'],
  jdm: ['Fanatec, JDM (en anglais)', 'https://fanatec.com/eu/en/explorer/games/gaming-tips/japanese-drift-master-system-reqs/'],
  beam: ['BeamNG, régler son volant (en anglais)', 'https://docs.beamng.com/support/hardware/steering_wheel_setup/'],
  irarc: ['Fanatec, iRacing Arcade (en allemand)', 'https://www.fanatec.com/au/de/explorer/games/gaming-tips/iracing-arcade-system-requirements-and-recommended-specs/'],
  hori: ['Hori, jeux compatibles (en anglais)', 'https://hori.co.uk/racing-wheel-overdrive-for-xbox-compatible-games'],
};
const DEPART_JEU = [
  'Allumez et calibrez le volant avant de lancer le jeu.',
  'Branchez la base directement sur le PC, sans boîtier USB multiprise.',
  'Rien ne bouge ou le volant est mal reconnu ? Coupez Steam Input dans les propriétés du jeu.',
  'Base Direct Drive : commencez avec une force basse, surtout dans un jeu d\'arcade ancien. Montez ensuite par petites étapes.',
  'Pas de retour de force ? Débranchez le levier et le frein à main USB : le jeu envoie parfois la force au mauvais appareil.',
];
// Accueil : la question du visiteur, la rubrique qui y répond
// SAV et fiabilité, par marque. fr : communauté française, int : internationale, pb : pannes signalées, l : preuves
const SAV = {
  Fanatec: { g: '3 ans', gd: 'Depuis le 3 juin 2025, avec 30 jours pour changer d\'avis', fr: 'Longtemps le point noir. Fin 2023, commandes en retard et SAV débordé ; la maison mère fait faillite en juillet 2024 et Corsair reprend la marque en septembre. SuperChicane note une amélioration des délais, avec encore quelques dossiers bloqués plusieurs semaines.', int: 'Traxion parle d\'un service « glacial » fin 2023. En mars 2026, SimRaceBench relève 2 jours à 2 semaines pour une réponse, et 3 à 4 semaines pour remplacer une base. Trustpilot : 4,3 sur 5, mais 40 % d\'avis à une étoile sur l\'ensemble.', pb: 'Pédalier ClubSport V3 : capteur de pression qui casse ou faiblit, signalé plusieurs fois depuis 2020. La pièce se remplace. Bases ClubSport DD : arrêts après une mise à jour de 2026, corrigés par la suivante ; quelques claquements signalés.', c: 'Achetez sur le site officiel, et ne faites pas une mise à jour la veille d\'une course.', l: [['SuperChicane, le SAV après le rachat', 'https://superchicane.fr/corsair-aura-restructure-le-sav-de-fanatec-pour-juin-2025/'], ['Phildecaracing, histoire de la marque', 'https://phildecaracing.com/fr/actualites/fanatec-histoire-marque/'], ['Sam et Flo, la garantie de 3 ans', 'https://lesmeilleursvolants.fr/fanatec-garantie/'], ['Trustpilot, avis Fanatec', 'https://fr.trustpilot.com/review/fanatec.com'], ['Traxion, mise à jour ratée (en anglais)', 'https://traxion.gg/fanatec-addresses-recent-firmware-foibles/'], ['Forum Fanatec, capteur du V3 (en anglais)', 'https://forum.fanatec.com/topic/7390-v3-load-cell-be-aware/']] },
  Moza: { g: '1 à 2 ans', gd: 'Les documents de la marque ne disent pas tous la même chose : gardez la facture', fr: 'Jsem Racing a comparé les textes : jusqu\'à 24 mois sur la boutique, mais 12 pour le corps d\'un pédalier et 6 pour les câbles.', int: 'Très partagé. SimRaceBench relève des réponses en 24 à 48 h et un Discord où les ingénieurs participent. Sur Trustpilot, 3,8 sur 5 : des clients ravis, d\'autres sans réponse pendant des semaines, surtout sur les livraisons.', pb: 'Rien de récurrent trouvé sur une pièce précise. Les plaintes portent surtout sur la livraison et les retours.', c: 'Passez par un revendeur européen : c\'est lui qui gère la panne.', l: [['Jsem Racing, les garanties comparées', 'https://jsemracing.com/pedalier-simracing/meilleur-pedalier-simracing/'], ['SimRaceBench, trois marques comparées', 'https://simracebench.com/fr/comparatifs/fanatec-vs-moza-vs-thrustmaster/'], ['Trustpilot, avis Moza (en anglais)', 'https://au.trustpilot.com/review/mozaracing.com']] },
  Simagic: { g: '2 ans', gd: 'Étendue au monde entier, y compris pour le matériel déjà vendu', fr: 'Pas assez de témoignages français trouvés pour conclure.', int: 'Tout dépend du vendeur. Les revendeurs européens spécialisés sont bien notés quand une pièce tombe en panne. En achat direct ou sur une grande plateforme, un client raconte être resté coincé entre le vendeur et la marque.', pb: 'Rien de récurrent trouvé.', c: 'Choisissez d\'abord le revendeur, ensuite le prix.', l: [['SimRacingCockpit, la garantie (en anglais)', 'https://simracingcockpit.gg/simagic-sim-racing/'], ['Trustpilot, avis Simagic (en anglais)', 'https://www.trustpilot.com/review/simagic.com'], ['Trustpilot, le revendeur Simline (en anglais)', 'https://ie.trustpilot.com/review/simline.eu']] },
  Asetek: { g: '5 ans', gd: 'La plus longue de cette liste', fr: 'Sam et Flo ont rencontré la marque et confirment les cinq ans.', int: 'Le support le mieux noté de cette liste : réponses rapides, réparation au Danemark en quelques jours pour un client. Boosted Media rapporte la même chose.', pb: 'Boutons, contacteurs ou alimentations défectueux signalés par quelques clients, puis remplacés.', c: 'PC seulement. Vérifiez que votre support a les bons trous.', l: [['Sam et Flo, la garantie de 5 ans', 'https://lesmeilleursvolants.fr/asetek-simexpo-2026-nouveautes/'], ['Trustpilot, avis Asetek (en anglais)', 'https://www.trustpilot.com/review/asetek.com/simsports'], ['Boosted Media, guide des bases (en anglais)', 'https://boostedmedia.net/sim-racing/hardware-reviews/the-essential-direct-drive-sim-racing-buyers-guide/']] },
  Thrustmaster: { g: '2 ans', gd: 'Marque française, support par téléphone et par mail', fr: 'SimRaceBench le juge meilleur que ceux de Fanatec et Moza, et Simracing-Lab le dit réactif. Sur les forums français, des membres se plaignent surtout de la suite : une fois la garantie finie, la réparation peut coûter plus que l\'occasion.', int: 'Pas assez de sources solides pour comparer.', pb: 'T300 : la base chauffe et perd de la force. À tester longuement en occasion.', c: 'Contactez-les dès le premier signe, avant la fin des deux ans.', l: [['SimRaceBench, trois marques comparées', 'https://simracebench.com/fr/comparatifs/fanatec-vs-moza-vs-thrustmaster/'], ['Simracing-Lab, la gamme Thrustmaster', 'https://simracing-lab.fr/volants/volant-thrustmaster/'], ['racingfr, le sujet du SAV Thrustmaster', 'https://www.racingfr.net/wbb/index.php?thread%2F573-com-sav-thrustmaster%2F='], ['Hardware.fr, volants Thrustmaster', 'https://forum.hardware.fr/hfr/HardwarePeripheriques/Joys/unik-volants-thrustmaster-sujet_52783_131.htm']] },
  Heusinkveld: { g: '2 ans', gd: 'Pièces détachées annoncées pour de nombreuses années', fr: 'Jsem Racing salue une documentation complète, avec un entretien précis : un lubrifiant sec toutes les 100 heures.', int: 'SimRacingCockpit a utilisé ses Sprint environ deux ans sans signaler de panne.', pb: 'Rien de récurrent trouvé.', c: 'Un bon choix d\'occasion : les pièces se trouvent.', l: [['Jsem Racing, les garanties comparées', 'https://jsemracing.com/pedalier-simracing/meilleur-pedalier-simracing/'], ['SimRacingCockpit, les pédales Heusinkveld (en anglais)', 'https://simracingcockpit.gg/heusinkveld-sim-pedals/']] },
  Logitech: { g: '2 ans', gd: 'Selon les guides français consultés', fr: 'Les anciens volants G29 et G923 ont une bonne réputation de solidité. L\'usure vient des capteurs de pédales.', int: 'Aucune panne récurrente trouvée sur le RS50, mais il date de fin 2025 : trop tôt pour juger.', pb: 'G29 : capteurs de pédales qui s\'usent avec le temps.', c: 'Vendu partout : achetez dans un magasin qui reprend le produit lui-même.', l: [['GamingLab, garantie et solidité', 'https://gaminglab.fr/guide-volant-sim-racing-debutant/']] },
  Simucube: { g: '3 ans', gd: '5 ans pour l\'Ultimate, 2 ans sur les anciennes Simucube 2 Sport et Pro', fr: 'Sam et Flo n\'ont eu aucune panne en 140 heures, juste des vis d\'attache à resserrer.', int: 'Partagé sur le forum officiel. La marque y répond et répare même après la garantie. Mais un client américain raconte en octobre 2026 une Simucube 2 Pro en panne et des messages restés sans vraie réponse.', pb: 'Rien de récurrent trouvé. Quelques cas isolés sur les Simucube 2.', c: 'Choisissez un revendeur européen qui s\'occupe lui-même du retour en Finlande.', l: [['Sam et Flo, test après 140 heures', 'https://lesmeilleursvolants.fr/simucube-3-sport-pro-test/'], ['Simucube, durée des garanties (en anglais)', 'https://simucube.com/pages/simucube-3'], ['Forum Simucube, une panne mal suivie (en anglais)', 'https://community.granitedevices.com/t/simucube-2-pro-failing-no-real-support-after-days-very-disappointed-us-customer/12770'], ['Forum Simucube, après la garantie (en anglais)', 'https://community.granitedevices.com/t/does-granite-devices-offer-a-repair-service-for-simucube-2-which-is-out-of-warranty/3194']] },
  'Sim-Lab': { g: '3 ans', gd: 'Sur les cockpits', fr: 'Sim-racing.fr en fait le choix par défaut pour un premier cockpit en aluminium. Expédition annoncée en 3 à 12 jours ouvrés selon le modèle.', int: 'Pas assez de témoignages trouvés sur le SAV pour conclure.', pb: 'Rien de récurrent trouvé.', c: 'Comptez le siège, la glissière et le support d\'écran : le prix affiché est celui du châssis nu.', l: [['Sim-racing.fr, Sim-Lab ou Trak Racer', 'https://sim-racing.fr/sim-lab-vs-trak-racer/']] },
  'Trak Racer': { g: '5 ans', gd: 'Racheté par Corsair, comme Fanatec, en août 2026', fr: 'Sim-racing.fr salue le contenu pour le prix. Les frais de retour sont pour l\'acheteur. Des clients français regrettent des stocks mal affichés et des semaines d\'attente.', int: 'Produits jugés très solides, et un support qui envoie les pièces manquantes. Le point faible revient partout : la livraison, et des colis incomplets.', pb: 'Pas de casse récurrente. Pièces manquantes ou abîmées à la réception.', c: 'Ouvrez et comptez tout dès l\'arrivée, avant de jeter les cartons.', l: [['Sim-racing.fr, Sim-Lab ou Trak Racer', 'https://sim-racing.fr/sim-lab-vs-trak-racer/'], ['Trustpilot, avis Trak Racer en français', 'https://fr-be.trustpilot.com/review/www.trakracer.com?page=2'], ['Trustpilot, avis Trak Racer (en anglais)', 'https://www.trustpilot.com/review/www.trakracer.com?page=4']] },
  Oplite: { g: '2 ans', gd: 'Garantie légale. Certains magasins vont jusqu\'à 3 ans', fr: 'Marque française vendue chez LDLC et Boulanger, avec de très bons avis d\'acheteurs sur la rigidité. Un client signale un gros retard de livraison en 2024.', int: 'Peu connue hors de France : pas de quoi comparer.', pb: 'Légère résonance possible avec une base très puissante.', c: 'L\'achat en magasin simplifie tout : retour et SAV près de chez vous.', l: [['LDLC, avis d\'acheteurs', 'https://www.ldlc.com/avis/PB00579799.html'], ['Boulanger, GTR S8 Infinity Force', 'https://www.boulanger.com/ref/1218109'], ['Simracing Generation, test du GTR S8', 'https://simracing-generation.fr/oplite-gtr-test-avis/']] },
  RSeat: { g: '2 à 5 ans', gd: '5 ans sur le B1, 2 ans sur les S1 et N1 : lisez la fiche du modèle', fr: 'SuperChicane juge le B1 très beau et bien fini. Pas assez de témoignages sur le SAV pour conclure.', int: 'Pas assez de témoignages trouvés pour conclure.', pb: 'Rien de récurrent trouvé.', c: 'Demandez le délai avant de payer : plusieurs références étaient en rupture lors du relevé.', l: [['SuperChicane, le test du B1', 'https://superchicane.fr/test-rseat-b1/'], ['RSeat, fiche du B1', 'https://www.rseat-europe.com/fr/b1-noir'], ['RSeat, fiche du S1', 'https://www.rseat-europe.com/fr/s1-noir-chassis-argent']] },
  Conspit: { g: '2 ans', gd: 'Garantie légale du vendeur. Durée propre à la marque non trouvée', fr: 'Sam et Flo ont vu la marque corriger ses bases par une mise à jour gratuite. Logiciel encore jeune selon SuperChicane.', int: 'Pas assez de témoignages trouvés pour conclure. La marque publie ses mises à jour et leurs notes, la dernière en décembre 2026.', pb: 'Rien de récurrent trouvé, mais la marque est récente.', c: 'Achetez chez un revendeur français : c\'est lui qui répondra en cas de panne.', l: [['Sam et Flo, la mise à jour des bases', 'https://lesmeilleursvolants.fr/conspit-ares-direct-drive-test/'], ['Conspit, mises à jour (en anglais)', 'https://conspit.com/en/support/']] },
  BavarianSimTec: { g: '2 ans', gd: 'Selon les revendeurs consultés', fr: 'Sam et Flo ont acheté leur volant Alpha et l\'ont gardé un mois : finition très haut de gamme.', int: 'Un seul avis de client trouvé, très content du service. C\'est trop peu pour conclure.', pb: 'Rien de récurrent trouvé.', c: 'Confirmez l\'attache qui va avec votre base avant de payer.', l: [['Sam et Flo, test de l\'Alpha', 'https://lesmeilleursvolants.fr/bavarian-simtec-alpha-test/'], ['Sim Race Webshop, avis et garantie', 'https://simracewebshop.eu/fr/collections/bavarian-sim-tec/products/volant-bavarian-sim-tec-alpha-sim']] },
};
// Pédales actives, un moteur crée la résistance
const ACTIVES = [
  ['Moza mBooster', '≈ 800 €, ou 1 000 € avec l\'accélérateur', 'La première sous 1 000 €. Gaga Racing et Sim-racing.fr saluent le prix.', 'Se branche seule sur le PC. Encombrante, et bruyante selon Sim-racing.fr.', [['Gaga Racing, le test complet', 'https://gagaracing.com/articles/moza-mbooster-active-pedal-test-complet'], ['Sim-racing.fr, le test', 'https://sim-racing.fr/moza-mbooster-active-pedals-test-avis/']]],
  ['Simucube ActivePedal Pro', '≈ 1 700 €, plus le Link Hub', 'La référence pour SuperChicane.', 'Boosted Media la trouve difficile à justifier depuis l\'arrivée de la Simagic P-Active, plus douce et moins chère.', [['SuperChicane, le test', 'https://superchicane.fr/test-simucube-active-pedal-pro/'], ['Boosted Media, les trois comparées (en anglais)', 'https://boostedmedia.net/sim-racing/hardware-reviews/simucube/active-pedal-showdown-simucube-vs-simagic-vs-moza/']]],
];
// Volants à brancher en USB, pour toutes les bases sur PC
const UNIV = [
  ['BavarianSimTec Alpha', '≈ 1 000 à 1 300 €', 'GT, 295 mm. Ergonomie et finition au sommet pour Sam et Flo.', 'Pas d\'écran. Palettes un peu bruyantes selon Simrace-her. Entraxe de 70 mm.', [['Sam et Flo, le test', 'https://lesmeilleursvolants.fr/bavarian-simtec-alpha-test/'], ['Sim Racing Nerd, le test', 'https://simracingnerd.com/bavariansimtec-alpha-avis/']]],
  ['BavarianSimTec Delta Pro et Omega Pro', '≈ 1 400 à 2 200 €', 'Les modèles formule, avec un niveau de prix de vraie compétition.', 'Pas encore de test français cité ici. Omega Pro 2 : entraxes de 50,8 et 70 mm.', [['Sim Race Webshop, la gamme', 'https://simracewebshop.eu/fr/collections/high-end-steering-wheels']]],
  ['Conspit H.AO', '≈ 500 à 580 € sans jante', 'Un boîtier en carbone avec écran, bien fini selon SuperChicane.', 'Jantes d\'une autre marque : perçage à prévoir. Câble fixé au volant, peu pratique si vous en changez souvent.', [['SuperChicane, le test', 'https://superchicane.fr/test-du-volant-conspit-hao-un-produit-premium-multifonction/']]],
];
// Ce qu'on fixe sur un châssis en profilé
const FIXER = [
  ['Siège', 'M8', 'Deux équerres sur les côtés du baquet, puis sur le profilé ou sur une glissière.'],
  ['Base', 'M6 ou M8', 'Un plateau par-dessous, ou un support en façade. La vis dépend de la base : voir sa fiche.'],
  ['Pédalier', 'M6 le plus souvent', 'Une plaque inclinée. Serrez fort : un frein à capteur de pression pousse avec tout votre poids.'],
  ['Boîte et frein à main', 'M6', 'Un petit bras à droite du siège, réglable en hauteur.'],
  ['Écran', 'M6 ou M8', 'Mieux sur un pied séparé : il ne tremble pas avec le volant.'],
  ['Boîtier de boutons, tablette', 'M5 ou M6', 'Une équerre près du volant.'],
  ['Vibreurs', 'Selon le modèle', 'Sous le siège ou la plaque des pédales, vissés dans du dur.'],
  ['Vérins', 'Kit de la marque', 'Aux quatre coins. Le kit doit correspondre à votre châssis.'],
];
const SIEGES = [
  ['Baquet fixe', '≈ 250 à 650 €', 'Le meilleur maintien. Le dossier ne plie pas quand vous freinez.', 'Fixation sur les côtés : quatre vis M8, entraxe de 290 mm le plus souvent.', [['Jsem Racing, quatre sièges comparés', 'https://jsemracing.com/cockpit-simracing/siege-baquet-simracing/'], ['GPerformance, les baquets Sparco', 'https://gperformance.eu/fr/collections/siege']]],
  ['Siège inclinable', 'Prix très variables', 'Le confort, et plusieurs personnes à la maison.', 'Fixation par-dessous. Le dossier peut bouger avec un frein dur.', [['Simulateur-racing, choisir son siège', 'https://www.simulateur-racing.com/choisir-siege-simracing-parfait-setup/']]],
  ['Siège de voiture', 'Selon la casse', 'Le petit budget confortable.', 'Aucun entraxe standard : il faut mesurer et fabriquer des équerres. Ne branchez ni ne démontez jamais un airbag de siège : choisissez un siège sans.', []],
];
// Tendeurs de harnais
const HARNAIS = [
  ['Projet Simple Active Belt Tensioner', '≈ 250 €, harnais compris', 'Le plus accessible : ni soudure ni programmation, pièces à imprimer.', 'Fichiers gratuits. Fonctionne avec les jeux reconnus par SimHub, licence en plus.', [['Le projet complet (en anglais)', 'https://github.com/giantorth/Simple-Active-Belt-Tensioner']]],
  ['Lebois Racing GT', 'Petit budget, à fabriquer', 'Le projet d\'un Français reconnu, piloté par SimHub.', 'Soudure et électronique. L\'auteur prévient lui-même que l\'appareil peut être dangereux.', [['Le guide de Lebois Racing (en anglais)', 'https://lebois-racing.com/seat-belt-tensioner-gt/']]],
  ['Qubic System QS-BT1', '≈ 1 230 à 1 680 €', 'La référence toute prête : deux côtés indépendants, jusqu\'à 200 N. Gaga Racing l\'utilise et le trouve très bon.', 'PC seulement. Harnais et baquet en plus. Un modèle moins cher est annoncé.', [['Gaga Racing, son avis', 'https://gagaracing.com/articles/simracing-expo-2026-interviews-douze-marques'], ['Simufy, à quoi ça sert', 'https://simufy.com/fr/blogs/actualites/belt-tensioner-simracing']]],
  ['Simrig SBM', '1 650 € hors taxes, ≈ 1 980 € en France', 'Jusqu\'à 30 kg de chaque côté. SuperChicane l\'a essayé sur le simulateur de Naga Racing.', 'Tout récent : peu de recul sur la fiabilité.', [['SuperChicane, l\'essai', 'https://superchicane.fr/simrig-sbm-tendeur-ceinture/']]],
];
const SRC_FIX = [['SimSeatClub, quelle vis à quel endroit (en anglais)', 'https://simseatclub.com/t-nuts-sim-rig-size-guide/'], ['MySimRig, monter un siège (en anglais)', 'https://mysimrig.nl/en/blog/simracing/seat-brackets-sliders-aluminum-profile-rig/'], ['Sim-Lab, équerres et glissière, Simwear', 'https://www.simwear.fr/Equerres-glissi%C3%A8re'], ['Simgasm, montage pas à pas', 'https://simgasm.com/fr/blogs/articles/guide-de-montage-du-cockpit-sim-racing-simgasm-hobby-1']];
const SRC_BOUTIQUE = [['The French SimRacer', 'https://thefrenchsimracer.com/'], ['Trustpilot, avis The French SimRacer', 'https://fr.trustpilot.com/review/www.thefrenchsimracer.com']];
// Cockpits : [nom, prix, pour qui, à savoir, liens]
const CHASSIS = [
  ['Oplite Nitrokart', '≈ 225 à 350 €', 'Pas de place : il se plie, siège compris.', 'Pour un volant à engrenages ou une petite base.', [['Simracing-Lab, comparatif des cockpits', 'https://simracing-lab.fr/cockpits/meilleur-cockpit-sim-racing/']]],
  ['Trak Racer TR40S', '≈ 300 €', 'Le plus petit budget en aluminium.', 'Profilé fin, un seul carton de 25 kg. Siège en plus. Garantie 5 ans.', [['Sim-racing.fr, le comparatif', 'https://sim-racing.fr/sim-lab-vs-trak-racer/']]],
  ['Sim-Lab GT1 Evo', '≈ 380 €', 'Le premier cockpit qui évolue avec vous.', 'Siège en plus. Accepte presque toutes les bases. Complet, il dépasse 1 350 €.', [['VR Actu, test après achat', 'https://vractu.com/sim-lab-gt1-evo-un-excellent-cockpit-a-petit-prix-test/'], ['HomeRacing, les cockpits', 'https://homeracing.fr/tests/cockpits/']]],
  ['Oplite GTR S8 Infinity', '≈ 470 à 625 €', 'Tout compris, siège baquet inclus, prêt à rouler.', 'Tubes d\'acier de 48 mm. Lourd, ne se plie pas. Moins modulable que l\'aluminium.', [['Simracing Generation, le test', 'https://simracing-generation.fr/oplite-gtr-test-avis/'], ['LDLC, avis d\'acheteurs', 'https://www.ldlc.com/avis/PB00579799.html']]],
  ['Trak Racer TR8 Pro', '≈ 510 à 600 €', 'Un tube rigide, plus joli qu\'un profilé.', 'Siège en plus. Traxion n\'a senti aucun jeu avec une Moza R9, même en freinant fort.', [['Traxion, le test (2022, en anglais)', 'https://traxion.gg/trak-racer-tr8-pro-review-a-solid-option/'], ['SimRacingCockpit, les cockpits comparés (en anglais)', 'https://simracingcockpit.gg/best-sim-rigs-on-the-market/']]],
  ['Trak Racer TR160 V5', '≈ 600 à 650 €', 'Le plus de contenu pour le prix.', 'Glissière et support de levier inclus, siège en plus. Garantie 5 ans.', [['Sim-racing.fr, le comparatif', 'https://sim-racing.fr/sim-lab-vs-trak-racer/']]],
  ['Sim-Lab P1X Pro', '≈ 780 à 870 €', 'Grosse base montée en façade, longues sessions.', 'Siège en plus. Rigidité sans défaut selon HomeRacing, peinture moyenne selon Sim-racing.fr.', [['Sim-racing.fr, le test', 'https://sim-racing.fr/simlab-p1x-pro/'], ['HomeRacing, les cockpits', 'https://homeracing.fr/tests/cockpits/']]],
  ['RSeat RS1', '≈ 600 €, ou 1 000 € avec siège', 'Un tube évolutif, sans profilé.', 'Tous les supports sont en option.', [['SuperChicane, quel RSeat choisir', 'https://superchicane.fr/rseat-cockpit-meilleur/']]],
  ['RSeat B1', '≈ 500 à 600 €', 'Des lignes courtes, en carré d\'acier.', 'Siège en plus. Garantie 5 ans. En rupture lors du relevé.', [['SuperChicane, le test', 'https://superchicane.fr/test-rseat-b1/']]],
  ['RSeat S1', '≈ 900 €, ou 1 180 € avec siège', 'Stable, avec une vraie finition.', 'Châssis hybride. Garantie 2 ans.', [['SuperChicane, quel RSeat choisir', 'https://superchicane.fr/rseat-cockpit-meilleur/']]],
  ['RSeat N1', '≈ 1 200 €', 'Le haut de gamme de la marque.', 'Siège en plus. Garantie 2 ans.', [['SuperChicane, quel RSeat choisir', 'https://superchicane.fr/rseat-cockpit-meilleur/']]],
];
// Fait maison
const VENT = { faut: ['Une carte Arduino Uno, version 3. La version 4 ne marche pas.', 'Deux ventilateurs de PC à quatre fils, capables de s\'arrêter complètement.', 'Une alimentation 12 V, un boîtier et deux buses imprimés.'], l: ['Le 12 V va aux ventilateurs, jamais à l\'Arduino : lui se contente de l\'USB.', 'Reliez les masses ensemble : alimentation, ventilateurs et Arduino.', 'Fil de commande du premier ventilateur sur la broche 9, du second sur la broche 10.', 'Dans SimHub, onglet Arduino : deux sorties « PWM FANS », puis envoyez vers la carte.', 'Onglet ShakeIt Wind : un ventilateur à gauche, un à droite. Commencez à 40 %.'], piege: 'Le 12 V sur le fil de commande détruit le ventilateur. Les couleurs changent selon les modèles : vérifiez la notice.', src: [['Gaga Racing, le guide complet', 'https://gagaracing.com/articles/wind-simulator-diy-simhub-arduino-tuto'], ['Azzurion, régler le vent dans SimHub', 'https://azzurion.fr/configurer-simulateur-de-vent-simhub/'], ['Buse 120 mm, Printables (en anglais)', 'https://www.printables.com/model/481058-fan-shroud-120mm-for-simrig'], ['SimbaSim, notice de 46 pages, MakerWorld (en anglais)', 'https://makerworld.com/en/models/1775079-simbasim-wind-sim-fan-system'], ['Boosted Media, sa version en vidéo (en anglais)', 'https://boostedmedia.net/technology/building-a-diy-wind-simulator-part-1/']] };
const SHAKER = [['Pour essayer', '≈ 150 à 175 €', 'Un vibreur sous le siège', 'Un Dayton BST-1 (≈ 54 €), un petit ampli (≈ 80 à 100 €) et une carte son USB (≈ 15 à 20 €).'], ['Pédales et siège', '≈ 165 à 200 €', 'Distinguer l\'avant de l\'arrière', 'On ajoute un petit Dayton TT25 (≈ 16 €) sous la platine des pédales : blocage et ABS d\'un côté, chocs de l\'autre.'], ['Les quatre coins', '≈ 500 €', 'Sentir chaque roue', 'Quatre vibreurs moyens et une carte son à plusieurs sorties. Cockpit rigide conseillé.']];
const SRC_SHAKER = [['Sam et Flo, tout savoir sur les vibreurs', 'https://lesmeilleursvolants.fr/bass-shakers-simracing/'], ['HomeRacing, le guide', 'https://homeracing.fr/bass-shaker-simracing-le-guide/'], ['DIY Sim Studio, matériel et prix (en anglais)', 'https://www.diysimstudio.com/2026/12/19/sim-racing-bass-shaker/']];
const CARTES_ARD = [['Uno, version 3', 'Le vent. Grande, facile à brancher.'], ['Nano', 'Les LED et les petits afficheurs. Se cache partout.'], ['Pro Micro', 'Les boîtiers de boutons et le frein à main : le PC la voit comme une manette.'], ['Mega', 'Les gros montages, avec beaucoup de fils.']];
const DEPARTS = [
  ['Je débute, je ne sais pas quoi acheter', 'materiel', 'Trois questions, puis des ensembles compatibles'],
  ['Mon budget est serré', 'occasion', 'Occasion, reconditionné et pannes à repérer'],
  ['J\'ai un volant, marche-t-il dans mon jeu ?', 'compat', 'Jeux PC, du circuit à l\'arcade'],
  ['Je veux mon volant dans mes vieux jeux', 'emu', 'Quel émulateur, et le retour de force enfin réglé'],
  ['SimHub, je n\'y comprends rien', 'simhub', 'Choisissez un résultat, suivez seulement les étapes utiles'],
  ['Quel cockpit, et à quel prix ?', 'chassis', '36 cockpits de neuf marques, du pliable à l\'aluminium'],
  ['J\'ai peur des pannes et du SAV', 'sav', 'Garanties, pannes connues et support, marque par marque'],
  ['Je veux fabriquer mes accessoires', 'atelier', 'Arduino, vent, vibreurs, afficheurs'],
  ['Quelle roue pour ma discipline ?', 'volants', 'Diamètre, forme et attaches'],
  ['Où mettre la boîte et le frein à main ?', 'frein', 'Type de levier et position, vus de dessus'],
  ['Écran large, trois écrans ou casque VR ?', 'ecran', 'Ce que l\'on voit vraiment, calculé'],
  ['Je veux aller au bout', 'verins', 'Vérins et cockpits hors normes'],
];
// SimHub : ce que l'on veut obtenir, puis seulement les étapes utiles
const NIVEAUX = ['', ['Très facile', 'Vous savez relier un téléphone au Wi-Fi.'], ['Facile', 'Vous savez installer un logiciel et brancher un appareil USB.'], ['Moyen', 'Vous suivez une notice sans sauter d\'étape, et vous osez ouvrir les réglages de Windows.'], ['Difficile', 'Vous avez déjà soudé, ou vous avez envie d\'apprendre.'], ['Expert', 'Vous montez, dépannez et adaptez vous-même.']];
const HUB = {
  tel: { nom: 'Un compteur sur mon téléphone', niv: 1, dur: '5 minutes', soud: 'Non', prog: 'Non', savoir: 'Savoir quel Wi-Fi utilise le PC.', prix: 'Gratuit', faut: ['Un PC et un téléphone sur le même Wi-Fi. Rien à installer sur le téléphone.'], l: ['Ouvrez SimHub et choisissez votre jeu.', 'Allez dans Dash Studio.', 'Cliquez sur « Ouvrir sur téléphone ou tablette » et scannez le code.', 'Choisissez un tableau de bord, passez en plein écran, téléphone à l\'horizontale.'], piege: 'La page ne s\'ouvre pas ? Autorisez SimHub dans le pare-feu de Windows.', s: 'sgt oeph' },
  ped: { nom: 'Des vibrations dans mes pédales', niv: 2, dur: '30 minutes', soud: 'Non', prog: 'Non', savoir: 'Visser un moteur sur la pédale et trouver un port USB libre.', prix: 'À partir de 45 € environ de matériel', faut: ['Un moteur prévu pour votre pédalier. La liste est dans « Base et pédalier ».', 'Moza : son logiciel Pit House suffit. SimHub n\'est pas obligatoire.', 'Simagic : SimPro Manager ou SimHub, au choix. Pas les deux à la fois.'], l: ['Ouvrez ShakeIt Motors, et pas ShakeIt Bass Shakers.', 'Affectez un moteur au frein et testez-le.', 'Activez un seul effet : l\'ABS. Si la voiture n\'en a pas, le blocage des roues.', 'Roulez trois tours, puis baissez la force si ça vibre tout le temps.', 'Ajoutez le patinage sur l\'accélérateur, et arrêtez-vous là au début.'], piege: 'Tout activer d\'un coup donne un bourdonnement où l\'on ne reconnaît plus rien.', s: 'gag sx gl' },
  siege: { nom: 'Des vibrations dans mon siège', niv: 3, dur: 'Une soirée', soud: 'Non, des câbles à visser', prog: 'Non', savoir: 'Choisir une sortie audio dans Windows, et savoir que l\'ampli se règle en partant de zéro.', prix: 'Vibreur, amplificateur et câbles', faut: ['Un vibreur vissé sous le siège.', 'Un amplificateur, sauf si le vibreur a le sien.', 'Une sortie audio rien que pour lui. Une petite carte son USB suffit souvent.'], l: ['Ouvrez ShakeIt Bass Shakers.', 'Choisissez la sortie audio du vibreur, jamais celle de votre casque.', 'Volume de l\'ampli au plus bas, puis lancez un effet de test.', 'Gardez un ou deux effets : les chocs de la route et le patinage.', 'Ajoutez le passage de vitesse si vous aimez : il est bref, il ne gêne pas.'], piege: 'Pas plus de trois effets continus par vibreur, sinon tout se mélange.', s: 'gag ss ssg' },
  console: { nom: 'L\'utiliser avec ma console', niv: 3, dur: '20 minutes', soud: 'Non', prog: 'Non', savoir: 'Trouver l\'adresse IP du PC ou de la console, et ouvrir un port dans le pare-feu. C\'est là que l\'on bloque le plus souvent.', prix: 'Gratuit, mais il faut un PC', faut: ['Un PC Windows sur le même réseau que la console : SimHub ne s\'installe pas dessus.', 'Un jeu qui envoie ses données : Gran Turismo 7, les F1, Forza Horizon, Project Cars 2.', 'Assetto Corsa Competizione et les autres simulations sur console : non.'], l: ['Gran Turismo 7 : entrez dans SimHub l\'adresse IP de la PlayStation. Ouvrez les ports UDP 33739 et 33740 dans le pare-feu.', 'F1 et Forza : c\'est l\'inverse. Activez l\'envoi des données (UDP ou « data out ») dans le jeu, et donnez-lui l\'adresse IP du PC.', 'Sous Windows, passez le réseau en « Privé ».', 'Roulez : les valeurs ne bougent qu\'en piste.'], piege: 'Vibreurs et écrans se branchent sur le PC, pas sur la console.', s: 'con gt7' },
  flag: { nom: 'Des drapeaux et des lumières', niv: 2, dur: '15 minutes si acheté, une soirée si fabriqué', soud: 'Non si acheté, trois fils sinon', prog: 'Non', savoir: 'Reconnaître le port de la carte dans SimHub. À fabriquer, comptez un niveau de plus.', prix: '≈ 35 à 110 €', faut: ['Un boîtier à LED : iFlag, GearUp ou GRID Brows, à acheter ou à fabriquer. Voir plus bas.', 'Un PC. Ces lumières ne se branchent pas sur une console.'], l: ['Placez-les au bord de votre regard : un de chaque côté de l\'écran, jamais devant la piste.', 'Branchez en USB, puis ouvrez SimHub. Un appareil reconnu s\'ajoute dans « Devices ». Un montage maison ou artisanal passe par l\'onglet Arduino : suivez la notice du vendeur.', 'Gardez d\'abord deux informations : les drapeaux, et la voiture à côté de vous.', 'Ajoutez ensuite le régime moteur, pour passer les vitesses sans regarder le compteur.', 'Baissez la luminosité, surtout le soir.'], piege: 'Un drapeau n\'apparaît que si le jeu envoie l\'information.', s: 'gag grid' },
  vent: { nom: 'Du vent, mes propres montages', niv: 4, dur: 'Un week-end', soud: 'Oui', prog: 'Non, SimHub prépare la carte', savoir: 'Lire un schéma, et ne jamais alimenter un ventilateur par la carte : il lui faut son propre bloc d\'alimentation.', prix: 'Selon les pièces', faut: ['Une carte Arduino : Uno R3, Nano, Mega ou Pro Micro. L\'Uno R4 n\'est pas prise en charge.', 'Des LED ou un ventilateur avec sa propre alimentation.'], l: ['Commencez par le compteur sur téléphone : il prouve que le jeu envoie bien ses données.', 'Dans l\'onglet Arduino, SimHub prépare la carte pour vous, sans une ligne de code.', 'Une seule chose à la fois : les lumières d\'abord, le vent ensuite.'], piege: 'Vérifiez la liste des cartes prises en charge avant d\'acheter.', s: 'gag' },
};
// Accessoires à fixer : [nom, prix, rôle, à savoir, [lien, texte]…]
const ACCESS = [
  ['Votre téléphone, clipsé sur la base', '≈ 16 à 40 €', 'Vitesse, temps et carburant sous les yeux. Le moins cher : vous avez déjà l\'écran.', 'Prenez le support prévu pour votre base. Avec une imprimante 3D, il se fabrique.', [['Support Fanatec ou Moza, SimRacerShop', 'https://simracershop.fr/product/support-de-telephone/'], ['Support réglable toutes bases, Etsy', 'https://www.etsy.com/fr/listing/1599233193/support-de-telephone-reglable-pour']], ['Facile, sans électronique', [['Boîtier de tableau de bord pour téléphone, MakerWorld (en anglais)', 'https://makerworld.com/en/models/745467-sim-racing-phone-dashboard-case-samsung-note-8'], ['Les autres supports', '#diy']]]],
  ['iFlag, le drapeau à LED', '≈ 35 à 60 €', 'Un petit carré lumineux : drapeaux, rapport engagé, voiture à gauche ou à droite.', 'Souvent fait par de petits artisans. SimHub obligatoire.', [['iFlag, AG Racing', 'https://www.agracing.fr/produits.html'], ['Les modèles artisanaux, Etsy', 'https://www.etsy.com/fr/market/iflag']], ['Moyen, trois fils à souder', [['iFlag aimanté, notice et vidéo pas à pas, Cults', 'https://cults3d.com/fr/mod%C3%A8le-3d/jeu/iflag-simracing-64-led-ws2812-8x8-arduino-pro-micro-usb-c-support-aimante'], ['Boîtier gratuit avec réglages SimHub, Printables (en anglais)', 'https://www.printables.com/model/996781-spotter-flag-box-8x8-led-matrix']]]],
  ['Les afficheurs SymProjects', '≈ 25 à 150 € avant TVA et port', 'GearUp : rapport engagé et huit LED de régime. GI Max : un gros chiffre. Pro-Race Micro : neuf LED. Il existe aussi un iFlag et un écran, le DDU10.', 'SimHub les reconnaît directement : rien à programmer. Boutique au Royaume-Uni, comptez la TVA et la douane en plus.', [['GearUp et GI Max (en anglais)', 'https://www.symprojects.com/categories-gear-indicators'], ['Toute la gamme (en anglais)', 'https://www.symprojects.com/categories-all-products']], ['Moyen, quelques soudures', [['Régime et rapport réunis, comme le GearUp, Printables (en anglais)', 'https://www.printables.com/model/81275-rev-light-and-gear-indicator-for-sim-racing'], ['Barre de 8 LED, comme le Pro-Race Micro, GitHub (en anglais)', 'https://github.com/NIK4658/SimRacing-RevLeds-1x8LED'], ['Gros chiffre, comme le GI Max, notice en français, MakerWorld', 'https://makerworld.com/en/models/1154279-gear-indicator']]]],
  ['GRID Brows, de Sim-Lab', '≈ 92 à 110 €', 'Deux barrettes de 9 LED à poser autour de l\'écran : régime, drapeaux, blocage des roues.', 'PC seulement, avec SimHub ou RaceDirector. On peut en brancher plusieurs à la suite.', [['GRID Brows, Sim-Lab', 'https://sim-lab.eu/fr-fr/products/grid-brows'], ['GRID Brows, The French Simracer (en anglais)', 'https://thefrenchsimracer.com/en/products/grid-brows']], ['Moyen, quelques soudures', [['Deux barrettes de 9 LED, Thingiverse (en anglais)', 'https://www.thingiverse.com/thing:6432494'], ['À coller sur l\'écran, MakerWorld (en allemand)', 'https://makerworld.com/en/models/1855615-eye-brows-for-simracing'], ['Deux barres de 15 LED, SimRacing-PC (en anglais)', 'https://simracing-pc.de/en/2024/12/18/diy-project-simracing-spotter-lights-simhub-arduino-with-30-leds/']]]],
  ['L\'écran de tableau de bord', '≈ 150 à 440 €', 'Un vrai petit écran derrière la roue, plus net et plus stable qu\'un téléphone.', 'Moza CM2, Simagic MagicDash 4, Ascher ou modèles universels. Essayez d\'abord avec votre téléphone.', [['Comparer les écrans, Sim Race Webshop', 'https://simracewebshop.eu/fr/collections/dashboard-and-buttonbox'], ['Écrans universels, AG Racing', 'https://www.agracing.fr/produits.html']], ['Facile avec un vieux téléphone, avancé avec un écran VoCore', [['Boîtier pour téléphone, MakerWorld (en anglais)', 'https://makerworld.com/en/models/745467-sim-racing-phone-dashboard-case-samsung-note-8'], ['Boîtier et écran de 5 pouces, MakerWorld (en anglais)', 'https://makerworld.com/en/models/492182-b5-ddu-simracing-magnetic-dashboard']]]],
];
// À faire soi-même : [nom, niveau, ce que c'est, pièces, [lien, texte]…]
// Ce qu'il faut savoir faire, projet par projet : [soudure, programmation, le reste]
const SAVOIR = {
  'Des vibrations dans le siège': ['Non, des fils à visser', 'Non', 'Brancher un ampli, et vérifier que ses ohms vont avec ceux du vibreur.'],
  'Un générateur de vent': ['Quelques fils', 'Non, SimHub prépare la carte', 'Suivre un schéma, et séparer le 12 V des ventilateurs de la carte.'],
  'Un ancien téléphone en vrai tableau de bord': ['Non', 'Non', 'Mesurer un téléphone et changer l\'échelle d\'une pièce avant de l\'imprimer.'],
  'Un iFlag': ['Trois fils', 'Non, SimHub prépare la carte', 'Reconnaître l\'entrée de la matrice, marquée DIN.'],
  'Des GRID Brows maison': ['Une dizaine de fils', 'Non, SimHub prépare la carte', 'Respecter le sens des LED d\'une barrette à l\'autre.'],
  'Un support de téléphone': ['Non', 'Non', 'Lancer une impression 3D, ou la commander.'],
  'Un afficheur de rapport et de drapeaux': ['Trois fils', 'Non, SimHub prépare la carte', 'Suivre un schéma de câblage.'],
  'Un témoin de passage de vitesse': ['Trois fils', 'Non, SimHub prépare la carte', 'Suivre un schéma de câblage.'],
  'Les témoins de voiture à côté': ['Six fils', 'Non, SimHub prépare la carte', 'Relier deux barres dans le bon sens.'],
  'Un vrai tableau de bord': ['Seulement avec des LED', 'Non', 'Monter un écran fragile et choisir le bon connecteur.'],
  'Une vieille tablette recyclée': ['Seulement avec des LED', 'Non', 'Régler la tablette pour qu\'elle reste allumée.'],
  'Un boîtier de boutons': ['Beaucoup de fils', 'Copier un programme tout prêt', 'Percer proprement, et retrouver un faux contact.'],
  'Un frein à main à capteur de pression': ['Oui, avec soin', 'Copier un programme tout prêt', 'De la mécanique, et étalonner un capteur.'],
  'Un pédalier hydraulique': ['Un peu', 'Selon la carte choisie', 'De la mécanique précise, et purger un circuit.'],
  'Un tendeur de harnais': ['Oui', 'Oui, à adapter', 'L\'électricité de puissance. À réserver aux bricoleurs confirmés.'],
  'Une boîte de vitesses': ['Un peu', 'Selon la carte choisie', 'Imprimer des pièces solides et ajuster des ressorts.'],
  'Un frein à main à petit prix': ['Oui, un petit capteur', 'Selon la carte choisie', 'Démonter et remonter un petit amortisseur.'],
  'Des palettes de rallye': ['Quelques fils', 'Selon votre volant ou votre base', 'Assembler de petites pièces avec précision.'],
  'Des moteurs dans les pédales': ['Oui, avec soin', 'Copier un programme tout prêt', 'Séparer le 12 V des moteurs de l\'USB de la carte.'],
  'Une façade de volant à boutons': ['Beaucoup de fils', 'Selon la carte choisie', 'Poser des inserts à chaud et câbler proprement.'],
  'Un pédalier en profilés': ['Oui, avec soin', 'Copier un programme tout prêt', 'De la mécanique, et compléter une notice inachevée.'],
  'Un cockpit en profilés': ['Non', 'Non', 'Couper ou faire couper des profilés, et tout aligner.'],
};
const DIY = [
  ['Un ancien téléphone en vrai tableau de bord', 'Facile, sans électronique', 'Un boîtier imprimé habille le téléphone comme un écran de course. SimHub envoie l\'image par le Wi-Fi.', 'Une impression 3D et le câble de charge. Le modèle est fait pour un Samsung Note 8 (logement de 163 × 75 × 9 mm) : mesurez le vôtre et changez l\'échelle. Batterie gonflée ou téléphone qui chauffe : ne l\'utilisez pas. Laissez l\'air passer et débranchez-le après la partie.', [['Le boîtier, MakerWorld (en anglais)', 'https://makerworld.com/en/models/745467-sim-racing-phone-dashboard-case-samsung-note-8'], ['iPhone ou iPad ancien : SimClient, gratuit (en anglais)', 'https://apps.apple.com/us/app/simclient/id6757168432'], ['Envoyer l\'image avec SimHub, pas à pas', '#simhub']]],
  ['Des vibrations dans le siège', 'Moyen, sans soudure', 'Un vibreur vissé sous le siège fait sentir les chocs, le patinage et les rapports.', 'Un vibreur Dayton BST-1 (≈ 54 €) ou deux petits TT25, un mini-ampli 2 × 50 W et une carte son USB. Vissez-le sur une planche de 12 mm ou une plaque d\'aluminium de 5 mm, sous le siège. Comptez 150 à 175 € en tout.', [['Le montage expliqué, SuperChicane', 'https://superchicane.fr/bass-shakers-buttkicker-des-vibrations-pour-plus-de-plaisir/'], ['Étape par étape, Sim Racing Hub', 'https://www.simracinghub.nl/fr/simulateur-de-course-de-bass-shaker-diy/'], ['Deux vibreurs pilotés par SimHub, forum Team GTR3', 'http://www.team-gtr3.fr/viewtopic.php?t=2943'], ['Le montage sur planche, AMSTUDIO (en anglais)', 'https://amstudioprojects.com/ready-to-rumble-how-to-install-and-setup-budget-bass-shakers/'], ['Le régler dans SimHub', '#simhub'], ['Les fixer sous le pédalier, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/universal-pedal-mount-for-bass-shakers']]],
  ['Un générateur de vent', 'Difficile, un week-end', 'Deux ventilateurs qui soufflent selon votre vitesse.', 'Un Arduino Uno version 3, deux ventilateurs de PC, une alimentation 12 V et des pièces imprimées. Moins de 100 € selon Gaga Racing. Le schéma et le piège à éviter sont en haut de cette page.', [['Le guide complet, Gaga Racing', 'https://gagaracing.com/articles/wind-simulator-diy-simhub-arduino-tuto'], ['SimbaSim, notice illustrée de 46 pages, MakerWorld (en anglais)', 'https://makerworld.com/en/models/1775079-simbasim-wind-sim-fan-system'], ['Kit complet avec tuyaux, MakerWorld (en anglais)', 'https://makerworld.com/en/models/2327549-sim-racing-wind-simulator-complete-kit'], ['Le régler dans SimHub', '#simhub'], ['Buse compacte pour ventilateur de 120 mm, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/windsim-blower-fan-shroud']]],
  ['Un iFlag', 'Moyen, trois fils à souder', 'Le drapeau lumineux : jaune, bleu, damier, et la voiture à côté de vous.', 'Une matrice WS2812 de 64 LED, une carte Arduino Pro Micro ou Nano, quatre vis et un morceau de plexiglas fumé.', [['iFlag aimanté, notice et vidéo pas à pas, Cults', 'https://cults3d.com/fr/mod%C3%A8le-3d/jeu/iflag-simracing-64-led-ws2812-8x8-arduino-pro-micro-usb-c-support-aimante'], ['Boîtier gratuit avec réglages SimHub, Printables (en anglais)', 'https://www.printables.com/model/996781-spotter-flag-box-8x8-led-matrix'], ['Tutoriel complet, AMSTUDIO (en anglais)', 'https://amstudioprojects.com/dash-displays/']]],
  ['Des GRID Brows maison', 'Moyen, quelques soudures', 'Deux barrettes de 9 LED de chaque côté de l\'écran, comme celles de Sim-Lab.', 'Deux rubans de 9 LED WS2812B, un câble USB pour les relier et un Arduino Pro Micro.', [['GRID Brows, Thingiverse (en anglais)', 'https://www.thingiverse.com/thing:6432494'], ['À coller sur l\'écran, MakerWorld (en allemand)', 'https://makerworld.com/en/models/1855615-eye-brows-for-simracing']]],
  ['Un support de téléphone', 'Facile, sans électronique', 'Le meilleur premier projet : une impression, deux vis.', 'PETG conseillé pour la partie qui serre le téléphone. Modèle Fanatec : deux vis M6 × 20.', [['Pour base Fanatec, réglable, MakerWorld', 'https://makerworld.com/en/models/38514-parametric-phone-mount-for-fanatec-dashboard'], ['Pour Moza R3 et R5, MakerWorld', 'https://makerworld.com/en/models/2578727-moza-r3-and-r5-dashboard-phone-holder-for-simhub'], ['À vos cotes, avec FlexKey simracing (prototype)', 'https://makuproject3d-web.github.io/flexkey-simracing/']]],
  ['Un afficheur de rapport et de drapeaux', 'Moyen, trois fils à souder', 'La version maison du GearUp et du GI Max de SymProjects.', 'Une matrice 8 × 8 WS2812B, une carte Arduino Nano ou Pro Micro, du fil et quelques vis.', [['Modèle avec notice en français, MakerWorld', 'https://makerworld.com/en/models/1154279-gear-indicator'], ['Drapeaux LED, Printables (en anglais)', 'https://www.printables.com/model/66026-simracing-led-flag-indicator'], ['Discussion en français, racingfr', 'https://www.racingfr.net/wbb/index.php?thread%2F6281-diy-gear-indicator-avec-arduino-nano-module-led-8x8-simhub%2F='], ['Mini drapeau de 25 LED, une seule pièce à imprimer, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/mini-sim-flag-display']]],
  ['Un témoin de passage de vitesse', 'Moyen', 'Une lumière qui prévient quand il faut passer le rapport.', 'Un petit cercle de sept LED WS2812 et une carte Arduino.', [['Barre de 8 LED, sans programmer, GitHub (en anglais)', 'https://github.com/NIK4658/SimRacing-RevLeds-1x8LED'], ['Shift light, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/shift-light-rev-indicator-for-sim-racing'], ['Régime et rapport réunis, Printables (en anglais)', 'https://www.printables.com/model/81275-rev-light-and-gear-indicator-for-sim-racing']]],
  ['Les témoins de voiture à côté', 'Moyen', 'Deux barres de 15 LED autour de l\'écran, dans l\'esprit des GRID Brows.', 'Un Arduino Nano et 30 LED. Gère aussi les drapeaux et la voie des stands.', [['Spotter Lights, Printables (en anglais)', 'https://www.printables.com/model/1112804-diy-simracing-spotter-lights-simhub-project-with-3']]],
  ['Un vrai tableau de bord', 'Avancé', 'Un écran de 5 pouces dans un boîtier imprimé, avec ou sans LED.', 'Un écran VoCore 5 pouces, la pièce la plus chère. Vérifiez la version du connecteur avant d\'imprimer.', [['Boîtier simple pour Moza R5, Printables (en anglais)', 'https://www.printables.com/model/975558-sim-racing-ddu-for-simhub-with-5-vocore-screen'], ['Boîtier pour base Fanatec, MakerWorld (en anglais)', 'https://makerworld.com/en/models/728581-vocore-5inch-dashboard'], ['B5-DDU, complet avec LED, MakerWorld (en anglais)', 'https://makerworld.com/en/models/492182-b5-ddu-simracing-magnetic-dashboard'], ['Style rallye, aimanté, pour Fanatec et Simagic, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/rally-style-ddu-20']]],
  ['Une vieille tablette recyclée', 'Moyen', 'Une tablette Fire 7 dans un boîtier de course, avec des LED de régime.', 'La tablette, un Arduino Nano et des rubans de LED. Sans les LED, aucune soudure.', [['GT3 DDU Fire, MakerWorld (en anglais)', 'https://makerworld.com/en/models/495577-gt3-ddu-fire-sim-racing-dashboard']]],
  ['Un boîtier de boutons', 'Moyen à avancé', 'Jusqu\'à 32 commandes sous la main : phares, stands, freinage.', 'Une carte Pro Micro, des boutons et de la patience pour les fils. Prenez deux cartes, elles sont fragiles.', [['Button box, Printables (en anglais)', 'https://www.printables.com/model/821920-button-box-sim-racing'], ['Le montage pas à pas, Instructables (en anglais)', 'https://www.instructables.com/Sim-Racing-Button-Box/'], ['Le montage en 8 étapes, Sim Racing Hub (en anglais)', 'https://www.simracinghub.nl/en/?p=985']]],
  ['Un frein à main à capteur de pression', 'Avancé', 'Un vrai frein qui dose, pour le rallye et le drift.', 'Un capteur de 10 kg, un amplificateur HX711, une carte Arduino.', [['Frein à main, DIY Sim Studio (en anglais)', 'https://www.diysimstudio.com/2024/06/05/diy-sim-handbrake/'], ['Frein à main, Printables (en anglais)', 'https://www.printables.com/model/453287-load-cell-sim-racing-handbrake-updated-202408']]],
  ['Un pédalier hydraulique', 'Avancé', 'Les pédales SRT de Lebois Racing : plans et fichiers gratuits, notice en français.', 'Entre 100 et 200 € de pièces, avec une imprimante 3D. Le modèle P1 a un vrai frein hydraulique, le GT coûte moins cher. Sous son guide, un utilisateur signale la casse du support de piston : surveillez cette pièce.', [['Lebois Racing, les pédales SRT', 'https://lebois-racing.fr/pedales-srt'], ['Le tutoriel sur racingfr', 'https://www.racingfr.net/wbb/index.php?thread/5707-diy-tuto-fabrication-d-un-p%C3%A9dalier-haut-de-gamme-srt/']]],
  ['Un tendeur de harnais', 'Avancé, avec prudence', 'Un moteur serre le harnais au freinage.', 'Lisez d\'abord la règle de sécurité dans la rubrique Vérins. Le modèle DIY-SIM reprend celui de SimHub, renforcé et élargi pour des sangles de 75 mm. Sa page donne les pièces à imprimer ; le moteur, l\'alimentation et le câblage sont dans le guide de SimHub.', [['Le tendeur piloté par SimHub, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/simhub-stepper-belt-tensioner'], ['Voir les tendeurs, rubrique Vérins', '#harnais']]],
  ['Une boîte de vitesses', 'Avancé', 'La SRT de Lebois Racing : en H et séquentielle, une des plus réputées, même face aux modèles du commerce.', 'Environ 200 € de pièces et six jours d\'impression 3D, puis une après-midi de montage.', [['Sam et Flo, la découverte', 'https://lesmeilleursvolants.fr/boite-srt-lebois-racing/'], ['Sam et Flo, le test', 'https://lesmeilleursvolants.fr/test-shifter-srt-lebois-racing/']]],
  ['Un frein à main à petit prix', 'Moyen, une soudure délicate', 'Un amortisseur de voiture télécommandée donne la résistance, comme un frein hydraulique.', 'Un amortisseur de 110 mm, un capteur magnétique SS49E, deux aimants, deux roulements et 10 cm de profilé 3030. La poignée est à trouver. L\'auteur signale un peu de jeu dans l\'amortisseur.', [['Le frein à main façon hydraulique, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/easy-diy-hydro-handbrake']]],
  ['Des palettes de rallye', 'Moyen, beaucoup de petites pièces', 'Une seule grande palette, à pousser ou à tirer, pour monter et descendre les rapports.', 'Deux micro-interrupteurs, des aimants, deux roulements, de la visserie M3 et environ 450 g de filament. Fixations pour Simagic Alpha et Fanatec CSL DD. Le câblage n\'est pas détaillé sur la page.', [['Palettes à pousser et tirer, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/push-pull-rally-paddle-shifter-v2']]],
  ['Des moteurs dans les pédales', 'Moyen, bonnes soudures', 'Des moteurs de manette Xbox font vibrer la pédale quand une roue bloque ou patine.', 'Un Arduino Uno version 3, une carte Motor Shield V2, une alimentation 12 V et de un à quatre moteurs. Prenez les moteurs gauches, plus puissants. Retirez le cavalier d\'alimentation de la carte avant de brancher le 12 V.', [['Pour Heusinkveld Ultimate+, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/pedal-rumble-motors-for-he-ultimate'], ['Pour pédales OMP, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/omp-pedal-set-rumble-motors']]],
  ['Une façade de volant à boutons', 'Avancé', 'La plaque à visser derrière une jante à trois branches, style rallye ou GT : neuf boutons et une molette.', 'Des boutons de 12 mm et de 6 mm, une molette « funky switch », des inserts M3 et environ 270 g de filament. Prévue pour un moyeu Fanatec émulé, utilisable avec d\'autres cartes. Vérifiez que l\'entraxe va avec votre jante.', [['Façade rallye et GT, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/rally-gt-universal-button-plate'], ['Monter sa roue soi-même', '#volants']]],
  ['Un pédalier en profilés', 'Avancé, notice incomplète', 'Trois pédales en aluminium : capteur de pression de 120 kg au frein, capteurs magnétiques ailleurs.', 'Du profilé 3030, des amortisseurs, six roulements, un amplificateur HX711 et une carte Pro Micro. L\'auteur n\'a pas fini la notice ni la liste des pièces : à réserver à ceux qui savent improviser.', [['Pédales 3030, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/diy-3030-sim-lc-hall-pedals']]],
  ['Un cockpit en profilés', 'Avancé, sans électronique', 'Le 5780 Lite : un châssis qui utilise le moins de profilés possible en restant rigide.', 'La liste des pièces est gratuite, en PDF. Châssis de 1,30 m sur 50 cm. Aucun couple maximum n\'est donné, ni de budget : chiffrez les pièces avant de commencer et comparez avec un cockpit du commerce.', [['Le 5780 Lite, DIY-SIM (en anglais)', 'https://www.diy-sim.com/projects/5780-lite-sim-racing-rig'], ['Comparer avec les cockpits du commerce', '#chassis']]],
];
const HUB_ONGLETS = [['Accueil', 'oui', 'Votre jeu et vos appareils. Si les valeurs bougent ici, tout va bien.'], ['Dash Studio', 'oui', 'Les tableaux de bord, sur téléphone, tablette ou écran.'], ['Devices', 'plus tard', 'Les écrans et lumières reconnus, comme le GearUp.'], ['ShakeIt Motors', 'plus tard', 'Les moteurs de pédales et le coussin HF8.'], ['ShakeIt Bass Shakers', 'plus tard', 'Les vibreurs de siège, branchés sur un ampli.'], ['Control Mapper', 'plus tard', 'Regroupe les boutons de plusieurs volants et boîtiers.'], ['Arduino', 'non', 'Pour fabriquer ses propres afficheurs et lumières.'], ['ShakeIt Wind', 'non', 'Des ventilateurs qui suivent la vitesse.'], ['Ambient lights', 'non', 'L\'éclairage de la pièce suit l\'écran. Encore expérimental.'], ['Motion', 'non', 'Les vérins. Licence séparée, 34,99 €.']];
const HUB_PANNES = [
  ['SimHub reste bloqué au démarrage', ['S\'il s\'arrête sur « Initializing: CoreData », il manque .NET Framework 4.8. Installez-le depuis le site de Microsoft.'], 'oe'],
  ['Aucune donnée du jeu', ['Entrez en piste : dans les menus, beaucoup de jeux n\'envoient rien.', 'Vérifiez que le bon jeu est choisi. Sans licence, il faut le changer à la main.', 'Pour les F1 et Forza, activez l\'envoi des données dans le jeu.', 'Une seule application peut recevoir ces données : fermez les autres.', 'Le jeu tourne en administrateur ? Lancez SimHub en administrateur aussi.'], 'jeux jd'],
  ['Le tableau de bord saccade', ['Sans licence, les écrans branchés, les cartes et les vibreurs sont limités à 10 images par seconde. Avec, 60.'], 'lic'],
  ['Un effet de vibration ne se déclenche jamais', ['Le jeu n\'envoie peut-être pas cette information. Essayez le même effet dans un autre jeu avant de tout démonter.'], 'gag'],
  ['L\'antivirus bloque l\'installation', ['Une version toute récente peut être signalée à tort. Vérifiez surtout que le fichier vient bien de simhubdash.com.'], 'gag'],
];
const SRC_HUB = { grid: ['Simufy, GRID Brows (en anglais)', 'https://simufy.com/en/products/cejas-led-grid'], site: ['SimHub, site officiel (en anglais)', 'https://www.simhubdash.com/'], lic: ['SimHub, la licence (en anglais)', 'https://www.simhubdash.com/get-a-license/'], gag: ['Gaga Racing, SimHub onglet par onglet', 'https://gagaracing.com/articles/simhub-presentation-logiciel-sim-racing'], sgt: ['Simgasm, téléphone en tableau de bord', 'https://simgasm.com/fr/blogs/articles/comment-utiliser-un-telephone-comme-tableau-de-bord-simhub'], ssg: ['Simgasm, réglage des vibreurs (en anglais)', 'https://simgasm.com/blogs/articles/simhub-bass-shaker-tuning-deep-dive-effects-frequencies-clean-mounting'], ss: ['SimStaff, réglage des vibreurs (en anglais)', 'https://simstaff.net/best-simhub-bass-shaker-settings/'], sx: ['SimXPro, débuter avec ShakeIt (en anglais)', 'https://simxpro.com/en-us/blogs/guides/simhub-shakeit-for-beginners-tactile-feedback-that-makes-sense'], gl: ['G-Load Motion, vibrations (en anglais)', 'https://gloadmotion.com.au/bass-shaker-sim-racing/'], oe: ['OESimRacing, guide SimHub (en anglais)', 'https://oesimracing.com/simhub/'], oeph: ['OESimRacing, compteur sur téléphone (en anglais)', 'https://oesimracing.com/simhub/phone-speedometer/'], con: ['OESimRacing, SimHub et consoles (en anglais)', 'https://oesimracing.com/simhub/console/'], gt7: ['OESimRacing, Gran Turismo 7 (en anglais)', 'https://oesimracing.com/simhub/games/gran-turismo-7/'], jeux: ['OESimRacing, données par jeu (en anglais)', 'https://oesimracing.com/simhub/games/'], jd: ['JDWinelist, dépannage (en anglais)', 'https://rlasupport.jdwinelist.com/contents/en-uk/d1104_simhub-info.html'] };
const HUB_VIDEOS = [['xYdUeoigstU', 'Flartist', 'Installer et paramétrer un tableau de bord', 'fr'], ['Ln5QY3bkwBM', '3x0ticplayer', 'Régler les vibreurs du pédalier', 'fr'], ['JG-8jSKJ7Ks', 'Tucci54Gaming', 'Afficher les infos sur tablette ou téléphone', 'fr'], ['POqqJ2ycUB8', 'Yiolo', 'Quatre vibreurs sur iRacing, partie 1 sur 4', 'fr'], ['_iSe1y4dbYw', 'Phildecaracing', 'Aller plus loin : le tableau de bord DNR', 'fr']];
// Émulation. f : 2 retour de force, 1 partiel, 0 non
const EMU = {
  ps2: { site: [["PCSX2", "https://pcsx2.net/"]], nom: 'PlayStation 2', emu: 'PCSX2', f: 2, r: 'Il imite les volants Logitech de l\'époque.', faire: ['Paramètres, Contrôleurs, puis Port USB 1.', 'Choisissez un volant, par exemple Driving Force Pro.', 'Attribuez la direction, les pédales, puis la ligne « Force Feedback » : sans elle, rien ne bouge.', 'Dans le jeu, réglez le centre et calibrez si le menu existe.'], angle: '900° avec Driving Force Pro. Environ 200° avec le premier Driving Force.', jeux: 'Gran Turismo 4, Enthusia, Initial D Special Stage, Tokyo Xtreme Racer.', piege: 'Des joueurs signalent des coupures sur GT4 selon la version, et aucun effet sur GT3. En CSL DD, si « tourner à gauche » n\'est pas détecté, la solution est dans « Ça ne marche pas ? ».', s: 'pc1 pc2 pc3 pc5 bat' },
  ps3: { site: [["RPCS3", "https://rpcs3.net/"]], nom: 'PlayStation 3', emu: 'RPCS3', f: 1, r: 'Il imite un Logitech G27. La fonction est encore en bêta.', faire: ['Configuration, USB Devices, puis Logitech G27 Wheel.', 'Attribuez le volant, les pédales et les boutons.', 'Choisissez votre volant comme appareil de retour de force.', 'Déconnectez la manette si le jeu ignore le volant.'], angle: '900°.', jeux: 'Conçu pour Gran Turismo 5 et 6. Étendu ensuite à OutRun Online Arcade, Midnight Club: Los Angeles ou Need for Speed: Undercover.', piege: 'La force est dosée pour un G27, bien moins puissant qu\'une base Direct Drive : baissez-la avant de rouler. F1 2010 ne marchait pas chez un joueur en Fanatec. En T300, un joueur a pris Driving Force GT et baissé la force à 25 %.', s: 'rp1 rp2 rp3 rp4 gtp' },
  dc: { site: [["Flycast", "https://github.com/flyinghead/flycast"]], nom: 'Dreamcast et Naomi', emu: 'Flycast', f: 1, r: 'Le retour de force existe pour les versions arcade, pas pour toute la Dreamcast.', faire: ['Prenez une version 2.4 ou plus récente.', 'Attribuez le volant dans les réglages des manettes.', 'Pour les bornes, calibrez dans le menu Test du jeu.', 'Rien ne bouge ? Essayez FFB Arcade Plugin.'], angle: '270°, comme les bornes.', jeux: 'F355 Challenge, 18 Wheeler, Initial D, Club Kart, King of Route 66, Maximum Speed, Faster Than Speed.', piege: 'Crazy Taxi n\'est pas dans la liste : FFB Arcade Plugin gère la version PC de Steam.', s: 'fl1 ffb' },
  gc: { site: [["Dolphin", "https://dolphin-emu.org/"]], nom: 'GameCube', emu: 'Dolphin', f: 2, r: 'Il imite le volant Logitech Speed Force.', faire: ['Manettes, Port 1 : choisissez Steering Wheel.', 'Attribuez la direction et les pédales.', 'Pour la vibration (Rumble), choisissez l\'effet « Constant » de votre volant.', 'Le volant tire du mauvais côté ? Passez la plage de 100 à -100.'], angle: '270° pour commencer.', jeux: 'F-Zero GX est la référence. Burnout 2, les Need for Speed et Mario Kart: Double Dash acceptent aussi le volant.', piege: 'Reconnaître le volant ne veut pas dire avoir le retour de force : cela dépend du jeu.', s: 'do1 do2 bat' },
  m2: { site: [["Keishō", "https://github.com/Keisho-Emu/Keisho"]], nom: 'Sega Model 2', emu: 'Model 2 Emulator ou Keishō', f: 2, r: 'Les premières bornes 3D de Sega, avec leurs effets d\'origine.', faire: ['Model 2 Emulator : ouvrez EMULATOR.INI et mettez EnableFF=1.', 'Keishō : cochez le retour de force et réglez sa force.', 'Attribuez le volant dans le jeu lancé.', 'Une force constante d\'un côté ? Essayez FFB Arcade Plugin.'], angle: '270°.', jeux: 'Daytona USA, Sega Rally, Sega Touring Car, Indy 500, Super GT 24h.', piege: 'Dans Sega Rally, un joueur avait un volant qui tirait toujours à gauche.', s: 'ac3 as1 ffb rb' },
  m3: { site: [["Supermodel", "https://github.com/trzy/Supermodel"]], nom: 'Sega Model 3', emu: 'Supermodel', f: 1, r: 'Prévu pour trois jeux seulement, sous Windows.', faire: ['Dans la configuration, mettez ForceFeedback = 1.', 'Gardez le mode d\'entrée DirectInput.', 'Baissez DirectInputConstForceMax (100 au départ) sur une base puissante.', 'Le fichier de la carte moteur doit être présent avec le jeu, sinon rien ne bouge et aucun message ne le dit.'], angle: '270°.', jeux: 'Scud Race, Daytona USA 2, Sega Rally 2. FFB Arcade Plugin ajoute Dirt Devils, LeMans 24 et Emergency Call Ambulance.', piege: 'Avec FFB Arcade Plugin, coupez le retour de force de Supermodel : pas les deux à la fois.', s: 'sm ffb' },
  tp: { site: [["TeknoParrot", "https://teknoparrot.com/"], ["FFB Arcade Plugin", "https://github.com/Boomslangnz/FFBArcadePlugin"]], nom: 'Bornes récentes', emu: 'TeknoParrot', f: 2, r: 'Le retour de force passe par FFB Arcade Plugin, gratuit.', faire: ['Installez les fichiers Visual C++ indiqués par le module.', 'Lancez FFBPluginGUI et lisez « Setup Help » : chaque jeu a ses fichiers.', 'Coupez le retour de force de TeknoParrot lui-même.', 'Fanatec : le volant apparaît deux fois, essayez la seconde ligne.'], angle: '270°.', jeux: 'Environ 70 jeux : Initial D, Wangan Midnight, Sega Rally 3, Mario Kart Arcade GP DX, Daytona Championship USA.', piege: 'Certains jeux demandent un abonnement TeknoParrot.', s: 'ffb ac1 ac2 rbtp' },
  mame: { site: [["MAME", "https://www.mamedev.org/"], ["FFB Arcade Plugin", "https://github.com/Boomslangnz/FFBArcadePlugin"]], nom: 'Bornes anciennes', emu: 'MAME', f: 1, r: 'Avec FFB Arcade Plugin, pour une quarantaine de jeux.', faire: ['Copiez le fichier du module à côté de MAME.', 'Dans mame.ini, mettez « output windows ».', 'Vérifiez l\'option dans le menu de service du jeu.'], angle: '270°.', jeux: 'OutRun, San Francisco Rush, Daytona USA, Sega Rally, Virtua Racing.', piege: 'Rave Racer et Virtua Racing demandent un réglage dans le menu de la borne.', s: 'ffb' },
  autre: { nom: 'PS1, Saturn, N64', emu: 'Émulateur au choix', f: 0, r: 'À notre connaissance, presque aucun volant de ces consoles n\'avait de vrai retour de force.', faire: ['Le volant peut servir de manette analogique, sans effets.', 'Pour les sensations, passez à la version arcade : Model 2, Model 3 ou MAME.'], angle: 'Selon le jeu.', jeux: 'Daytona USA, Sega Rally et San Francisco Rush existent en version arcade.', piege: '', s: 'bat' },
  xb: { site: [["xemu", "https://xemu.app/"], ["x360ce", "https://www.x360ce.com/"]], nom: 'Xbox', emu: 'xemu', f: 0, r: 'Pas de retour de force confirmé. On fait passer le volant pour une manette, avec un petit logiciel gratuit : x360ce.', faire: ['Installez x360ce. Acceptez le pilote ViGEmBus qu\'il propose, puis relancez-le.', 'Attribuez la direction au stick gauche, l\'accélérateur et le frein aux deux gâchettes.', 'Page Left Stick, liste Apply Preset : prenez « 1% DeadZone, 100% Controller Anti-DeadZone ». La voiture répond alors au moindre mouvement.', 'Dans xemu : Machine, Settings, onglet Input. Choisissez Xbox Controller, puis la manette créée par x360ce.', 'Laissez x360ce ouvert pendant que vous jouez.'], angle: '270° pour commencer.', jeux: '', piege: 'Sans effets du jeu, le volant tourne dans le vide. L\'onglet Wheel de x360ce peut ajouter un rappel au centre.', s: 'x3 x3g xe bat' },
  x360: { site: [["HercuFork360", "https://github.com/0herculabs/hercufork360"]], nom: 'Xbox 360', emu: 'HercuFork360, dérivé de Xenia', f: 1, r: 'Tout récent : un amateur a ajouté les volants et leur vrai retour de force à l\'émulateur Xenia Canary.', faire: ['Volant branché en mode PC, sans jeu lancé : menu HID, puis Input setup.', 'Input method : choisissez Steering wheel, puis votre volant.', 'Lancez Start guided calibration et suivez les étapes.', 'Partie FFB : cochez Enable native FFB. Commencez à 10 % et montez peu à peu.', 'Cliquez sur Save and enable wheel, puis redémarrez l\'émulateur.'], angle: 'Selon le jeu.', jeux: 'Forza Motorsport 2, 3 et 4.', piege: 'Essayé seulement avec une Moza R3. Les pédales branchées à part en USB ne sont pas gérées : elles doivent passer par la base. Projet expérimental, à télécharger uniquement sur sa page.', s: 'hf' },
  wii: { site: [["Dolphin", "https://dolphin-emu.org/"], ["Cemu", "https://cemu.info/"]], nom: 'Wii et Wii U', emu: 'Dolphin et Cemu', f: 0, r: 'Pas de retour de force, mais le volant marche comme une manette, sans autre logiciel.', faire: ['Mario Kart Wii accepte la manette GameCube : on passe par elle.', 'Dans Dolphin : Manettes, Port 1, Standard Controller, puis Configurer. Attribuez la direction et les pédales.', 'Wii U, dans Cemu : créez une Wii U Pro Controller, choisissez DirectInput, puis votre volant.'], angle: '270° pour commencer.', jeux: 'Mario Kart Wii, Mario Kart 8.', piege: 'D\'autres jeux Wii n\'acceptent que la télécommande.', s: 'do3 xo ce' },
};
// Régler sa base pas à pas : marque → base → [titre, étapes], puis les sources
const MENU_FAN = ['Appuyez une fois sur le bouton Tuning Menu de la roue. Sur la CSL GT3, c\'est le petit bouton au centre.', 'Vous voyez A SET ou C SET ? Gardez ce bouton appuyé 4 secondes : vous passez en menu avancé, avec cinq profils. Relâchez dès que ça change : plus longtemps, il efface vos profils.', 'Choisissez 1 SET pour l\'arcade. Dans A SET, c\'est le jeu qui décide et rien ne se règle.', 'Avec la croix ou le FunkySwitch, allez sur SEN pour l\'angle (270 pour une borne), FF pour la force (commencez vers 20) et NDP si le volant oscille.', 'Appuyez encore sur le bouton pour fermer. Refaites-le dans 2 SET pour vos simulations, avec SEN sur AUTO.'];
const REGLER = {
  Fanatec: {
    dd: { nom: 'CSL DD, GT DD Pro, ClubSport DD et DD+, Podium DD', b: [
      ['Passer en mode compatibilité', ['Base allumée, appuyez brièvement sur le bouton d\'alimentation. Chaque appui passe au mode suivant.', 'Arrêtez-vous sur le jaune : c\'est le mode compatibilité.', 'Le rouge est le mode PC normal, à remettre pour vos jeux récents. Le vert est la Xbox, le bleu la PlayStation.', 'Ne gardez pas le bouton appuyé : au bout de 3 secondes, la base s\'éteint.']],
      ['Régler l\'angle, la force et deux profils', MENU_FAN]], s: [['Fanatec, notice de la DD+', 'https://www.fanatec.com/eu/fr/explorer/products/racing-wheels-wheel-bases/cs-dd-plus/'], ['TurnKey, les couleurs du voyant (en anglais)', 'https://turnkeyracingsims.com/pages/support-howto-wheel-base-modes'], ['Fanatec, le menu avancé (en anglais)', 'https://help.fanatec.com/hc/en-us/articles/30312152662033-How-do-I-change-to-the-advanced-tuning-menu']] },
    podium: { nom: 'Podium DD1 et DD2', roues: 1, b: [
      ['Passer en mode compatibilité', ['Ici, le bouton d\'alimentation ne sert à rien. Le mode se change avec deux boutons de la roue, pressés ensemble.', 'Regardez l\'écran de la base, en haut à gauche : il affiche PC.', 'Pressez les deux boutons de votre roue, dans la liste ci-dessous, jusqu\'à lire CS2.5 ou Comp V2.5. Windows émet un son : c\'est normal.', 'La même combinaison ramène au mode PC. La base garde le dernier mode choisi, même éteinte.']],
      ['Régler l\'angle, la force et deux profils', MENU_FAN]], s: [['Fanatec, notice de la DD1 (en anglais)', 'https://www.fanatec.com/eu/en/explorer/products/racing-wheels-wheel-bases/podium-wheel-base-dd1-qr2/'], ['Forum Fanatec, le changement de mode (en anglais)', 'https://forum.fanatec.com/topic/3081-how-to-change-to-compatibility-mode/'], ['Fanatec, les boutons ClubSport (en anglais)', 'https://www.fanatec.com/ww/en/explorer/products/steering-wheel/cs_bcp/'], ['TurnKey, les boutons par roue (en anglais)', 'https://turnkeyracingsims.com/pages/support-howto-wheel-base-modes'], ['Fanatec, le menu avancé (en anglais)', 'https://help.fanatec.com/hc/en-us/articles/30312152662033-How-do-I-change-to-the-advanced-tuning-menu']] },
  },
  Moza: {
    toutes: { nom: 'Toutes les bases', b: [
      ['Régler l\'angle et la force', ['Tout se passe sur le PC, dans le logiciel Pit House. Ouvrez votre base, puis les réglages de base (Basic Settings).', 'Maximum Steering Angle : l\'angle. Mettez 270 pour une borne.', 'Game Force Feedback Intensity : la force. Commencez vers 20 %.']],
      ['Garder deux profils', ['Enregistrez ces réglages sous un nom, par exemple « Arcade ».', 'Faites pareil pour « Simulation », puis chargez celui qu\'il vous faut avant de lancer le jeu.']]], s: [['Moza, les réglages de Pit House (en anglais)', 'https://mozaracing.com/blogs/blog/moza-ffb-settings-for-iracing-r5-r9-r12-r16-and-r21']] },
  },
  Logitech: {
    rs: { nom: 'RS50', b: [
      ['Sans ordinateur, sur la base', ['Appuyez sur le bouton Settings de la base, marqué d\'une roue dentée.', 'Tournez une molette du volant pour choisir, enfoncez-la pour valider.', 'Strength : la force, de 1 à 8 Nm. Commencez à 1 ou 2.', 'Angle : 270 pour une borne.', 'Cinq profils sont enregistrés dans la base : gardez-en un pour l\'arcade.']],
      ['Un jeu ne reconnaît pas le volant', ['Dans le même menu, ouvrez Compatibility Mode et choisissez PRO. Le volant se présente alors comme un PRO, connu de plus de jeux.']]], s: [['Logitech, notice du RS50 (en anglais)', 'https://www.logitech.com/content/dam/support/simulation/rs50/rs50-ps-and-pc-setup-guide-ap.pdf']] },
    g29: { nom: 'G29', b: [
      ['Choisir la position', ['Débranchez l\'USB d\'abord.', 'L\'interrupteur est en haut du volant, juste derrière les voyants de régime.', 'PS4 pour un jeu PC avec le logiciel Logitech. PS3 si un émulateur ne trouve pas le volant.', 'Rebranchez, et laissez-le tourner tout seul pour se centrer.']],
      ['Régler l\'angle et la force', ['Dans le logiciel G HUB, ouvrez le volant, puis réglez l\'angle et la force.', 'Créez un profil par jeu ou par émulateur.']]], s: [['Logitech, l\'interrupteur du G29 (en anglais)', 'https://support.logi.com/hc/en-us/articles/360023181054-Set-the-G29-racing-wheel-for-PlayStation-4-PlayStation-3-or-PC-platforms'], ['RetroBat, volants (en anglais)', 'https://wiki.retrobat.org/controllers/supported-controllers/wheels']] },
  },
  Thrustmaster: {
    t300: { nom: 'T300, T-GT, TS-XW, TS-PC', b: [
      ['Changer l\'angle, sans logiciel', ['Pressez ensemble MODE et la croix vers la gauche pour réduire, vers la droite pour augmenter.', 'Comptez les clignotements : 1 pour 270°, 2 pour 360°, 3 pour 540°, 4 pour 900°, 5 pour 1080°.', 'Ce choix n\'est pas gardé : il faut le refaire après avoir éteint.']],
      ['T300 : être reconnu sur PC', ['Débranchez l\'USB, mettez l\'interrupteur de la base sur PC, puis rebranchez. Sur les premières séries, cette position est marquée PS3.']]], s: [['Thrustmaster, changer l\'angle à la main', 'https://ts.thrustmaster.com/faqs/eng/thr_eng_00151.pdf'], ['Thrustmaster, notice du T300', 'https://ts.thrustmaster.com/download/accessories/Manuals/T300RS/T300_RS_GT_manual.pdf']] },
    t598: { nom: 'T598', b: [
      ['Passer en mode PC', ['Appuyez sur le bouton MODE de la base.', 'Avec les flèches, choisissez PC MODE sur l\'écran.', 'Appuyez encore sur MODE pour valider.']]], s: [['Thrustmaster, notice du T598 (en anglais)', 'https://ts.thrustmaster.com/download/accessories/Manuals/T598/T598_Bundle_User_Manual_EN.pdf']] },
  },
  Autre: {
    simagic: { nom: 'Simagic', b: [
      ['Régler l\'angle et la force', ['Tout se passe sur le PC, dans le logiciel SimPro Manager.', 'Angle : cliquez sur une valeur toute prête, ou tapez 270.', 'La force s\'appelle Force Feedback sur les Alpha EVO, et Max Torque sur les Alpha plus anciennes. Commencez vers 20 %.']]], s: [['Simrace-her, tous les réglages expliqués (en anglais)', 'https://simrace-her.com/simagic-simpro-2/']] },
  },
};
// Fanatec, schémas maison. c : cadre, v : volant, p : platine, b : petits boutons, g : molettes, e : écran, m : les deux à presser, t : Tuning Menu
const ROUES_MODE = [
  { n: 'CSL Steering Wheel GT3', c: '385 435 540 310', v: 'M462 466Q400 560 436 716M846 466Q908 560 872 716', p: 'M470 452H545Q600 498 654 498Q708 498 763 452H838L806 560L812 660L842 728H466L496 660L502 560Z', b: [[494, 472], [569, 514], [738, 514], [814, 472], [783, 487], [537, 591], [769, 548], [769, 591], [782, 679]], g: [[609, 524], [699, 524], [653, 590], [526, 679]], e: [634, 512, 40, 24], m: [[524, 487], [537, 548]], t: [626, 566], x: 'Le bouton N, puis le premier bouton rond en dessous.' },
  { n: 'ClubSport BMW M3 GT2 V2', c: '185 95 670 655', v: 'M519 132A300 295 0 1 1 518 132ZM355 400L250 380M683 400L788 380M519 560V700', p: 'M368 318L440 318L470 268H568L600 318L670 318L712 405L668 520L560 578H478L370 520L326 405Z', b: [[387, 332], [437, 338], [600, 338], [519, 358], [396, 465], [642, 465], [415, 520], [622, 520], [551, 549]], g: [[354, 410], [679, 410]], e: [482, 274, 76, 42], m: [[651, 332], [487, 549]], t: [474, 330], x: 'Le plus à droite de la rangée du haut, et tout en bas, à gauche du centre.' },
  { n: 'ClubSport Formula V2.5', c: '262 315 512 325', v: 'M306 392Q282 510 352 606M730 392Q754 510 684 606', p: 'M314 348Q518 318 722 348L712 400L686 480L600 520L575 566H461L436 520L350 480L324 400Z', b: [[330, 373], [364, 367], [399, 361], [638, 361], [707, 373], [470, 430], [566, 430], [518, 523], [550, 545]], g: [[435, 438], [601, 438], [398, 467], [638, 467], [464, 485], [518, 473], [570, 485]], e: [497, 371, 43, 23], m: [[672, 367], [487, 545]], t: [474, 383], x: 'En haut à droite, le milieu des trois. En bas, à gauche.' },
  { n: 'Podium BMW M4 GT3', c: '318 28 400 292', v: 'M352 92Q318 190 352 252Q410 296 518 296Q626 296 684 252Q718 190 684 92', p: 'M360 56L392 40L470 84H566L644 40L676 56L640 190L606 250H430L396 190Z', b: [[389, 62], [411, 73], [433, 84], [437, 117], [431, 141], [646, 62], [602, 84], [599, 117], [605, 141], [612, 164]], g: [[480, 128], [554, 128], [518, 221], [518, 170]], e: [502, 92, 32, 17], m: [[424, 164], [624, 73]], t: [518, 126], x: 'Le plus bas du panneau gauche, et le deuxième du panneau droit.' },
  { n: 'Podium GT3 Endurance', c: '262 240 506 415', v: '', p: 'M322 282Q350 256 378 290L436 262H592L650 290Q678 256 706 282L738 345L722 440L752 490L704 600L632 645L592 576H438L398 645L324 600L278 490L308 440L292 345Z', b: [[346, 306], [320, 348], [305, 487], [322, 533], [709, 348], [723, 487], [706, 533], [680, 576], [386, 549], [642, 549]], g: [[352, 488], [676, 488], [398, 608], [630, 608]], e: [438, 297, 152, 40], m: [[349, 576], [683, 306]], t: [365, 344], x: 'En bas à gauche et en haut à droite, pendant une seconde.' },
  { n: 'Podium Monte Carlo Rally', c: '240 235 540 355', v: '', p: 'M282 252H338L396 304H624L682 252H740L758 300L708 462L700 545Q510 600 322 545L314 462L264 300Z', b: [[338, 354], [398, 365], [360, 415], [683, 354], [662, 415], [604, 436], [511, 431]], g: [[300, 288], [721, 288], [366, 508], [511, 519], [655, 508]], e: [478, 328, 66, 38], m: [[622, 365], [417, 436]], t: [581, 332], x: 'En haut à droite, le plus proche du centre. En bas à gauche, celui au demi-anneau.' },
  { n: 'CSL Elite Porsche Vision GT', c: '285 262 472 330', v: 'M398 566Q312 560 310 450Q306 340 384 302Q520 276 658 302Q736 340 732 450Q730 560 644 566', p: 'M344 404H698L690 462L650 520L600 572H442L392 520L352 462Z', b: [[358, 339], [682, 339], [402, 431], [630, 414], [639, 431], [645, 449]], g: [[418, 501], [491, 550], [550, 550]], e: [606, 480, 38, 34], m: [[411, 414], [396, 449]], t: [520, 452], x: 'Parmi les trois petits boutons de gauche, celui du haut et celui du bas.' },
  { n: 'Podium R300, Universal Hub V2', c: '0 0 420 420', v: 'M210 34A176 176 0 1 1 209 34Z', p: 'M210 130A80 80 0 1 1 209 130ZM70 172Q52 150 78 128L96 110H146Q172 122 156 148L104 180Q84 186 70 172ZM350 172Q368 150 342 128L324 110H274Q248 122 264 148L316 180Q336 186 350 172Z', b: [[102, 130], [140, 130], [280, 130], [338, 158]], g: [], m: [[82, 158], [318, 130]], x: 'Groupe de gauche, le plus à gauche. Groupe de droite, celui du milieu.' },
];
const EMU_MARQUE = {
  Fanatec: ['Le mode compatibilité présente la base comme une ClubSport V2.5, que les vieux jeux connaissent.', 'RetroBat reconnaît les DD1, DD2 et DD, mais seuls TeknoParrot et les bornes Lindbergh ont des réglages prêts.'],
  Moza: ['RetroBat : réglages prêts pour la R5 dans une partie des émulateurs.', 'Batocera annonce le retour de force sur les R9 et R12 V2.'],
  Logitech: ['Le G29 est le volant le mieux préparé : réglages prêts dans tous les émulateurs gérés par RetroBat.', 'G29 : Logitech conseille la position PS4 sur PC, avec son logiciel. Mais RetroBat demande la position PS3 : essayez celle-là si l\'émulateur ne voit pas le volant.', 'Sa force modérée convient bien aux vieux jeux : c\'est le matériel pour lequel les émulateurs sont écrits.'],
  Thrustmaster: ['T300RS : interrupteur sur PC (marqué PS3 sur les premières séries), pédales réglées sur « séparées » dans le panneau Thrustmaster.'],
  Autre: ['Simagic et Simucube : dans RetroBat, réglages prêts surtout pour TeknoParrot et les bornes Lindbergh.', 'Votre volant doit exister comme appareil DirectInput sous Windows.'],
};
// Pannes : [genre, problème, solutions, sources]
const PANNES = [
  ['Le volant oscille tout seul, de plus en plus fort', ['Lâchez-le et coupez la base. C\'est un cas connu sur les bases Direct Drive : les bornes avaient un moteur lourd qui freinait, pas la vôtre.', 'Montez l\'amortisseur de la base (NDP chez Fanatec).', 'Élargissez l\'angle dans le jeu, à 540° par exemple.', 'Baisser seulement la force n\'a pas suffi dans le cas étudié.'], 'rea'],
  ['Aucun retour de force', ['PCSX2 : attribuez la ligne « Force Feedback » dans Port USB 1.', 'Model 2 : EnableFF=1. Supermodel : ForceFeedback = 1, et seulement trois jeux.', 'TeknoParrot et MAME : il faut FFB Arcade Plugin.', 'Certaines bornes ont l\'option coupée dans leur menu de service.'], 'pc5 ac3 sm ffb lb'],
  ['Le volant tire du mauvais côté', ['RPCS3 : cochez l\'inversion du retour de force.', 'Dolphin : passez la plage de la vibration de 100 à -100.'], 'rp1 do2'],
  ['La direction semble molle, il faut trop tourner', ['L\'angle du volant est trop grand. Passez à 270° pour une borne, 900° pour Gran Turismo 4, 5 et 6.', 'Faites un profil par type de jeu dans le logiciel du volant.'], 'as1 rea'],
  ['La direction est trop dure ou trop vive', ['À 270° sur une base Direct Drive, le recentrage devient très raide. Essayez 360° ou 540°.', 'Baissez la force dans l\'émulateur plutôt que d\'ajouter du ressort.'], 'rea'],
  ['PCSX2 ne détecte la direction que d\'un côté', ['Vu avec une Fanatec CSL DD. Fermez PCSX2 et copiez PCSX2.ini pour pouvoir revenir en arrière.', 'Dans la partie [USB1], les deux lignes Pad_SteeringLeft et Pad_SteeringRight doivent viser le même axe, l\'une avec -, l\'autre avec +.'], 'pc4'],
  ['Le retour de force se coupe dans PCSX2', ['Un joueur l\'a réglé en attribuant seulement « Force Feedback » au même volant sur le Port USB 2. D\'autres n\'ont rien gagné.', 'Essayez une autre version : le défaut varie de l\'une à l\'autre.'], 'pc4 pc2'],
  ['Le volant est bloqué à fond d\'un côté', ['Calibrez dans le menu du jeu, ou dans le menu Test de la borne.', 'Coupez le retour de force, lancez une course, touchez un mur, puis réactivez-le.'], 'bat'],
  ['Le volant n\'est pas centré au lancement', ['Tournez-le à fond à gauche, puis à droite : l\'émulateur apprend ses limites.'], 'bat'],
  ['Il marche dans les menus, pas en course', ['Le jeu garde la manette. Déconnectez-la, puis relancez.', 'Le jeu n\'a peut-être jamais accepté de volant : vérifiez sa notice d\'époque.'], 'rp3 bat'],
  ['FFB Arcade Plugin ne marche plus', ['Un joueur a perdu le retour de force après la version 2.0.0.10 : essayez une version plus ancienne.', 'Fanatec : choisissez la seconde des deux lignes.', 'Coupez le retour de force de l\'émulateur : un seul des deux doit commander.'], 'ac4 ac1 ac2'],
  ['RetroBat ne propose pas le volant', ['Il n\'est jamais activé tout seul : options avancées du système, WHEELS, ENABLE WHEEL.', 'Il faut un pédalier branché. Sans levier, activez DISABLE GEAR STICK.'], 'rb'],
];
const SRC_EMU = {
  pc1: ['Forum PCSX2, volants (en anglais)', 'https://forums.pcsx2.net/Thread-Plans-for-Wheel-support-with-Qt'],
  pc2: ['Forum PCSX2, coupures sur GT4 (en anglais)', 'https://forums.pcsx2.net/Thread-GT4-Force-Feedback-randomly-cutting-out'],
  pc3: ['Forum PCSX2, GT3 (en anglais)', 'https://forums.pcsx2.net/Thread-Gran-Turismo-3-no-force-feedback-in-nightly'],
  pc4: ['PCSX2, défaut avec une CSL DD (en anglais)', 'https://github.com/PCSX2/pcsx2/issues/11129'],
  pc5: ['Forum PCSX2, réglage du volant (en anglais)', 'https://forums.pcsx2.net/Thread-wheel-setup'],
  rp1: ['RPCS3, guide officiel des volants (en anglais)', 'https://wiki.rpcs3.net/index.php?title=Help%3APeripherals_and_accessories'],
  rp2: ['RPCS3, ajout du volant virtuel (en anglais)', 'https://github.com/RPCS3/rpcs3/pull/17135'],
  rp3: ['RPCS3, jeux ajoutés ensuite (en anglais)', 'https://github.com/RPCS3/rpcs3/pull/17926'],
  rp4: ['RPCS3, F1 2010 en Fanatec (en anglais)', 'https://github.com/RPCS3/rpcs3/issues/17191'],
  gtp: ['GTPlanet, GT5 sur RPCS3 (en anglais)', 'https://www.gtplanet.net/forum/threads/gt5-on-rpcs3-and-logitech-g29-please-help-god.436863/'],
  fl1: ['Flycast, notes de version (en anglais)', 'https://github.com/flyinghead/flycast/releases'],
  do1: ['Forum Dolphin, F-Zero GX (en anglais)', 'https://forums.dolphin-emu.org/Thread-anybody-own-a-logitech-speed-force-racing-wheel-for-gamecube?pid=359133'],
  do2: ['Forum Dolphin, jeux testés (en anglais)', 'https://forums.dolphin-emu.org/Thread-steering-wheel-support-gc-testing-report'],
  sm: ['Supermodel, notice (en anglais)', 'https://github.com/trzy/Supermodel/blob/master/Docs/README.txt'],
  as1: ['Arcade Controls, volant sur Model 2 (en anglais)', 'https://forum.arcadecontrols.com/index.php/topic,151883.0.html'],
  ffb: ['FFB Arcade Plugin, jeux et installation (en anglais)', 'https://github.com/Boomslangnz/FFBArcadePlugin'],
  ac1: ['Arcade Controls, Fanatec en double (en anglais)', 'https://forum.arcadecontrols.com/index.php?topic=157734.800'],
  ac2: ['Arcade Controls, FFB Arcade Plugin (en anglais)', 'https://forum.arcadecontrols.com/index.php?topic=157734.0'],
  ac3: ['Arcade Controls, Sega Rally (en anglais)', 'https://forum.arcadecontrols.com/index.php/topic,151012.0.html'],
  ac4: ['Arcade Controls, versions du module (en anglais)', 'https://forum.arcadecontrols.com/index.php/topic,157734.960.html'],
  lb: ['LaunchBox, retour de force (en anglais)', 'https://forums.launchbox-app.com/topic/58105-force-feedback-arcade-plugin/'],
  rea: ['Oscillation en Direct Drive, cas étudié (en anglais)', 'https://github.com/akitaonrails/rea-teknoparrot-sega-series/issues/6'],
  rb: ['RetroBat, volants (en anglais)', 'https://wiki.retrobat.org/controllers/supported-controllers/wheels'],
  rbtp: ['RetroBat, TeknoParrot (en anglais)', 'https://wiki.retrobat.org/systems-and-emulators/supported-game-systems/arcade/teknoparrot'],
  x3: ['x360ce, le logiciel (en anglais)', 'https://github.com/x360ce/x360ce'],
  x3g: ['x360ce, réglages pour la conduite (en anglais)', 'https://github.com/x360ce/x360ce/wiki/Help.GameSettings'],
  xe: ['Retro Handheld HQ, guide xemu (en anglais)', 'https://retrohandheldhq.com/posts/xemu-setup-guide/'],
  hf: ['HercuFork360, le projet (en anglais)', 'https://github.com/0herculabs/hercufork360'],
  do3: ['Forum Dolphin, manette GameCube sur Wii (en anglais)', 'https://forums.dolphin-emu.org/Thread-gamecube-config-wii-emulation'],
  xo: ['XOutput, régler Dolphin (en anglais)', 'https://xoutput.org/dolphin-emulator-controller-setup/'],
  ce: ['Reddit, Mario Kart 8 au volant (en anglais)', 'https://www.reddit.com/r/cemu/comments/l1wxdx/mk8_with_a_racing_wheelpedals_in_ultrawide_thank/'],
  bat: ['Batocera, volants (en anglais)', 'https://wiki.batocera.org/emulators:wheel_games'],
  fan: ['Fanatec, modes de la base (en anglais)', 'https://www.fanatec.com/ca/en/explorer/products/racing-wheels-wheel-bases/p-dd/'],
  fan2: ['Fanatec, réglages du Tuning Menu (en anglais)', 'https://help.fanatec.com/hc/en-us/articles/43901256649233-In-the-Tuning-Menu-of-your-wheel-base-you-can-adjust-a-variety-of-parameters'],
};

// Démonstration des mouvements : [bouton, vue, classe d'animation, titre, texte, il faut]
const SENS = {
  frein: ['Freinage', 'cote', 'Le nez plonge', 'Votre corps part vers l\'avant, comme dans une vraie voiture. Vous dosez mieux la pédale.', 'Deux vérins suffisent.'],
  gaz: ['Accélération', 'cote', 'L\'avant se lève', 'Vous êtes poussé dans le siège, puis relâché à chaque passage de vitesse.', 'Deux vérins suffisent.'],
  virage: ['Virage', 'arriere', 'Le cockpit penche', 'Le poids passe d\'un côté à l\'autre. Vous sentez jusqu\'où la voiture s\'appuie.', 'Deux vérins suffisent.'],
  bosse: ['Bosse', 'cote', 'Tout monte d\'un coup', 'Le cockpit entier se soulève : c\'est ce qui manque le plus aux systèmes à deux vérins.', 'Quatre vérins, un par coin.'],
  vibreur: ['Vibreur', 'cote', 'Des coups courts et rapides', 'Les vérins rapides font sentir chaque dent du vibreur et le moteur. De simples vibreurs sous le siège donnent déjà une partie de l\'effet.', 'Quatre vérins rapides, ou des vibreurs.'],
  glisse: ['Glisse', 'dessus', 'L\'arrière décroche', 'Le cockpit pivote : vous sentez la glisse avant de la voir à l\'écran.', 'Six vérins, ou un système qui fait pivoter le châssis comme le DOF Reality H3.'],
};
// Matériel : t = d (à monter), p (prêt à brancher), v (vibrations). prix = pour trier
const MOTION = [
  { n: 'Next Level Racing HF8', t: 'v', prix: 149, px: '149 €', f: [['Principe', 'Coussin à 8 vibreurs, posé sur le siège']], x: 'Le moins cher pour essayer. Ça vibre, mais rien ne bouge.', l: [['Voir chez Stealth Gamer', 'https://www.stealth-gamer.com/fr/next-level-racing-hf8-haptic-pad.html']], v: [] },
  { n: 'ButtKicker Gamer Plus', t: 'v', prix: 379, px: '379 €', f: [['Principe', 'Un gros vibreur fixé au châssis']], x: 'SimRacingCockpit le conseille avant tous les vérins : le meilleur effet pour le prix.', l: [['Voir chez Stealth Gamer', 'https://www.stealth-gamer.com/fr/buttkicker-gamer-plus.html']], v: [] },
  { n: 'V-TRAX', t: 'd', prix: 1200, px: '1 200 € à 2 700 €', f: [['Vérins', 'De 2 à 6'], ['Origine', 'Projet français']], x: 'Vous achetez leur boîtier de commande et commandez le reste chez les fournisseurs indiqués. Prix annoncés tout compris, de deux à six vérins.', l: [['Voir chez V-TRAX', 'https://vtrax.by-latelier.com/']], v: [] },
  { n: 'Lebois Racing SRT80', t: 'd', prix: 1620, px: '1 620 € à 1 760 €', f: [['Vérins', '4'], ['Mouvements', 'Tangage, roulis, montée']], x: 'Kit français : moteurs et mécanique. Boîtier de commande, pièces imprimées et filtres en plus. Existe aussi prêt à monter, autour de 4 000 €.', l: [['Voir le kit', 'https://lebois-racing-store.fr/produit/kit-diy-verins-srt80-pieces-mecaniques-et-moteurs-pour-simulateur-de-mouvement'], ['Voir la version prête', 'https://lebois-racing-store.fr/produit/verins-srt80-plug-and-play-pour-simulateur-de-mouvements-sim-racing-flight-simulator'], ['Guide de montage', 'https://lebois-racing.fr/verins-srt80-pour-simulateur-de-mouvements']], v: [['5YIq-rBRehA', 'Lebois Racing', 'Les vérins SRT80 et leur créateur', 'fr']] },
  { n: 'SFX-100', t: 'd', prix: 1700, px: 'Selon vos pièces', f: [['Vérins', '4'], ['Mouvements', 'Tangage, roulis, montée']], x: 'Plans et logiciel libres, pour un usage privé. On cherche, imprime et assemble tout soi-même : le projet le plus long.', l: [['Voir le projet (en anglais)', 'https://opensfx.com/'], ['Discussion en français, racingfr', 'https://www.racingfr.net/wbb/index.php?thread%2F4576-diy-v%C3%A9rins-sfx-100%2F=']], v: [['fyj70VnjiTY', 'GP Race Simulation', 'Une version moins chère, partie 1', 'en']] },
  { n: 'Next Level Racing Motion Plus', t: 'p', prix: 2999, px: '2 999 €', f: [['Mouvements', 'Tangage, roulis'], ['Charge', '250 kg']], x: 'Un seul bloc sous le châssis, évolutif avec un second. Épuisé chez ce vendeur lors du relevé.', l: [['Voir chez Stealth Gamer', 'https://www.stealth-gamer.com/fr/next-level-racing-motion-plus.html']], v: [['BxSZ7lnPswk', 'SimRacing604', 'Le meilleur produit que je possède', 'en']] },
  { n: 'Moza HMA150', t: 'p', prix: 3199, px: '3 199 €', f: [['Vérins', '4'], ['Course', '150 mm'], ['Charge', '350 kg'], ['Bruit', '58 dB annoncés']], x: 'Beaucoup de course pour le prix. Aucun jeu de console dans la liste officielle : vérifiez avant d\'acheter pour une PS5. En précommande lors du relevé.', l: [['Voir chez Stealth Gamer', 'https://www.stealth-gamer.com/fr/moza-racing-hma150-haptic-motion-actuator.html'], ['Voir chez Moza', 'https://eu.mozaracing.com/fr/products/hma150']], v: [['s9WqCb-Onxk', 'SuperChicane', 'Test : l\'excellence presque abordable', 'fr'], ['rVcRRlk8F-8', 'Realistic Simcockpit', 'Les vérins Moza et la question de la PS5', 'fr'], ['0i8Zyw-4NC0', 'The Simpit', 'Le moins cher... mais est-il bon ?', 'en']] },
  { n: 'DOF Reality H3', t: 'p', prix: 3249, px: 'Dès 3 249 €', f: [['Mouvements', 'Tangage, roulis, pivot arrière'], ['Charge', '150 kg']], x: 'Le moins cher pour sentir l\'arrière décrocher. En échange, il ne monte pas sur les bosses. Siège, volant et pédales en plus.', l: [['Voir chez Stealth Gamer', 'https://www.stealth-gamer.com/fr/dof-reality-h3-config.html']], v: [['e439v2fX2I0', 'Driviest Rig', 'Verdict honnête et défauts', 'en']] },
  { n: 'COG SHH-3DOF', t: 'p', prix: 3630, px: '3 630 €, port en plus', f: [['Vérins', '4'], ['Course', '150 mm'], ['Charge', '300 kg'], ['Bruit', '71 à 80 dB mesurés']], x: 'Noté 8,8 sur 10 par Sam et Flo : simple et immersif, mais bruyant et peu parlant au freinage. PC seulement.', l: [['Le test de Sam et Flo', 'https://lesmeilleursvolants.fr/verins-simracing-cog-shh-3dof/']], v: [] },
  { n: 'Simrig SR1, SR2, SR3', t: 'p', prix: 3849, px: 'Dès 3 849 €', f: [['Vérins', '4'], ['Course', '70 mm (SR1, SR2)'], ['Charge', '250 kg (SR3)']], x: 'La référence la plus testée en français. SR2 dès 4 439 €, SR3 dès 4 979 €. SuperChicane a essayé le SR3 sur PC, Xbox et PS5.', l: [['Voir le SR1', 'https://www.stealth-gamer.com/fr/simrig-sr1.html'], ['Voir le SR2', 'https://www.stealth-gamer.com/fr/simrig-sr2.html'], ['Voir le SR3', 'https://www.stealth-gamer.com/fr/simrig-sr3.html']], v: [['AQcBk0KlRwg', 'SuperChicane', 'Test du SR3 sur PC, PlayStation et Xbox', 'fr'], ['CufErehPSyU', 'OwlGame', 'J\'ai testé, et ça change tout', 'fr'], ['qAexIKK_5o8', 'Serial Driver', 'SR2 : test et réglages', 'fr'], ['N8TBnbsju94', 'Inside Sim Racing', 'SR3 : ce que l\'on ressent vraiment', 'en']] },
  { n: 'Circuit One D Force 1', t: 'p', prix: 4400, px: '4 400 €', f: [['Vérins', '4'], ['Course', '50 mm'], ['Charge', '180 kg par vérin'], ['Consoles', 'PS5, Gran Turismo 7 seulement']], x: 'Très compact, mouvement et vibrations dans le même vérin. En précommande lors du relevé.', l: [['Voir chez Simufy (en anglais)', 'https://simufy.com/en/products/circuit-one-d-force-1-3dof-sistema-de-movimiento-haptico']], v: [['go8mUhJk-G4', 'Serial Driver', 'Un concurrent sérieux au Simrig SR3 ?', 'fr']] },
  { n: 'Qubic System QS-210', t: 'p', prix: 4220, px: '3 515 € à 6 680 € hors taxes', f: [['Vérins', '2, puis 4'], ['Course', '60 mm'], ['Charge', '200 à 250 kg'], ['Bruit', '54 à 59 dB annoncés']], x: 'On peut commencer à deux vérins et compléter plus tard.', l: [['Comparatif de SimRacingCockpit (en anglais)', 'https://simracingcockpit.gg/sim-racing-motion-platform/']], v: [['v35uUOt5DzY', 'The SimRacing Den', 'Plusieurs mois avec, la vérité', 'en'], ['iNFpDPhe0KI', 'Sarah Nocchi', 'Montage et premières impressions', 'en']] },
  { n: 'D-BOX G5', t: 'p', prix: 6249, px: '6 249 €', f: [['Vérins', '4'], ['Course', '38 mm'], ['Charge', '114 kg par vérin']], x: 'Peu de course, mais les détails les plus fins : chaque jeu est réglé à la main par la marque. Épuisé chez ce vendeur lors du relevé.', l: [['Voir chez Stealth Gamer', 'https://www.stealth-gamer.com/fr/dbox-g5.html']], v: [['9wQxRP1K3oQ', 'Boosted Media', 'Test du G5 4250i', 'en'], ['e7ObHeJXdeM', 'Sim Racing Garage', 'Le système démonté et essayé', 'en']] },
  { n: 'DOF Reality H6', t: 'p', prix: 7500, px: '7 500 à 8 100 €', f: [['Mouvements', 'Les six']], x: 'Le premier prix pour tous les mouvements à la fois. Siège, volant et pédales en plus.', l: [['Voir chez Simufy (en anglais)', 'https://simufy.com/en/products/simulador-movimiento-de-6-ejes-hero-h6'], ['Prix des plateformes à six axes (en anglais)', 'https://www.ark-dynamics.com/compare/motion-simulator-prices/']], v: [['ZNGe7oo5KUM', 'vrgamerdude', 'Un mois avec le H6', 'en']] },
];

// Avis sur les leviers et les freins à main : [source, 1 favorable / 5 partagé / 0 défavorable, résumé, lien, date, nature]
const G_LEV = 'https://superchicane.fr/meilleur-shifter-simracing/', G_FRN = 'https://superchicane.fr/meilleur-frein-a-main-simracing/';
const C_LEV = 'https://simracingcockpit.gg/sim-racing-shifters/', C_FRN = 'https://simracingcockpit.gg/sim-racing-handbrakes/', S_LEV = 'https://simracingsetup.com/product-guides/best-sim-racing-shifters/';
const GA = 'guide d\'achat', TE = 'test', TV = 'test vidéo';
const AVIS_LEV = {
  'Thrustmaster TH8S': [['sc', 1, 'Recommandé pour le rallye, les boîtes manuelles et le camion. Finition très plastique et câbles courts. Il faut s\'habituer pour ne pas se tromper de rapport.', 'https://superchicane.fr/test-thrustmaster-th8s/', 'nov. 2023', TE]],
  'Moza SGP': [['sc', 1, 'Bien fabriqué et cohérent avec son prix. Résistance légère, loin d\'une vraie voiture.', G_LEV, 'oct. 2026', GA + ', d\'après leur test vidéo'],
    ['src', 1, 'Très bien construit pour son prix, simple à installer. Essayé sur le cockpit de l\'auteur.', C_LEV, 'consulté en déc. 2026', GA],
    ['srs', 1, 'Très bon choix avec du matériel Moza. Léger jeu au repos.', S_LEV, 'janv. 2026', GA]],
  'Moza HGP': [['srf', 1, 'Noté 9,2 sur 10. Belle fabrication, mais ni mode séquentiel ni fixation autrement que par-dessous.', 'https://sim-racing.fr/moza-hgp-shifter-test-avis/', '2024', TE],
    ['sc', 5, 'Tout en métal, engagement franc. Mais la grille est moins lisible que celle du Logitech : ils se sont parfois trompés de rapport.', G_LEV, 'oct. 2026', 'pas de test dédié, comparé au levier Logitech'],
    ['src', 1, 'Solide, tout en métal, au-dessus de son prix. Passages durs et petits défauts de logiciel.', C_LEV, 'consulté en déc. 2026', GA],
    ['srs', 1, 'Bon prix, utilisé un temps comme levier principal. Socle large.', S_LEV, 'janv. 2026', GA]],
  'Logitech G RS H-Shifter': [['sc', 5, 'Excellent sur un cockpit, limité sur un bureau : le support fourni bouge en 7e et en marche arrière. Sensations plus légères que chez Moza ou Fanatec.', 'https://superchicane.fr/test-logitech-g-rs-h-shifter/', 'avril 2026', TE]],
  'Fanatec ClubSport Shifter SQ V1.5': [['srf', 1, 'Noté 9,5 sur 10, premier de leur guide. Tout en métal et réaliste.', 'https://sim-racing.fr/leviers-de-vitesse-sim-racing/', 'août 2024', GA],
    ['src', 1, 'Vaut toujours le coup avec une base Fanatec, surtout sur console. L\'auteur a dû réparer le sien avec du ruban isolant.', C_LEV, 'consulté en déc. 2026', GA],
    ['srs', 1, 'Le préféré de l\'auteur, qui l\'utilise depuis environ cinq ans. Socle très large, délicat à fixer.', S_LEV, 'janv. 2026', GA]],
  'Heusinkveld MagShift': [['sc', 1, 'Les meilleures sensations des séquentiels qu\'ils ont testés. Dur, bruyant et peu polyvalent.', G_LEV, 'oct. 2026', GA + ', d\'après leur test vidéo'],
    ['srs', 1, 'Parmi les meilleurs séquentiels. Très cher, et assez haut une fois fixé.', S_LEV, 'janv. 2026', GA]],
  'Asetek Dual Mode Shifter': [['btl', 1, 'Solide et polyvalente : on passe du H au séquentiel sans rien démonter. Un temps d\'adaptation est nécessaire.', '', '', TE]],
  'Simagic DS-8X': [['lmv', 5, 'Excellent levier dans les deux modes, mais trop cher selon eux à 442 €. Il coûte moins cher depuis.', 'https://lesmeilleursvolants.fr/simagic-ds-8x/', 'avril 2023', TE],
    ['src', 1, 'Longtemps le levier installé chez l\'auteur. Doux, tout en métal, sans logiciel. Dépassé depuis par le Conspit CHS.', C_LEV, 'consulté en déc. 2026', GA]],
  'Lebois Racing SRT, à fabriquer': [['lmv', 1, 'Imbattable en H pour un bricoleur exigeant. Le mode séquentiel déçoit, la boîte est bruyante et demande un châssis très rigide.', 'https://lesmeilleursvolants.fr/test-shifter-srt-lebois-racing/', 'juin 2022', TE]],
  'Moza HBP': [['sc', 1, 'Une réussite à petit prix : rigide, sans jeu, naturel à l\'usage. Pas de capteur de pression.', 'https://superchicane.fr/test-du-frein-a-main-hbp-moza-racing-la-reussite-a-petit-prix/', '', TE],
    ['srf', 1, 'Noté 9,5 sur 10. Très bien fabriqué et très réglable, mais pas de fixation sur les côtés.', 'https://sim-racing.fr/moza-hbp-handbrake-test-avis-test-avis/', '', TE],
    ['src', 1, 'Le meilleur rapport qualité-prix. Très solide et doux. Peu d\'angles possibles pour le levier.', C_FRN, 'consulté en déc. 2026', GA]],
  'SimNet SHB-100': [['sc', 1, 'Leur capteur de pression de référence, sur PC comme sur console. Un peu de jeu sur le côté.', G_FRN, 'oct. 2026', GA + ', d\'après leur test vidéo'],
    ['isr', 1, 'Très bon frein à main, même sans son kit hydraulique. À savoir : SimNet a fourni le matériel et ce site vend la marque.', '', '', TE]],
  'Logitech G RS Shifter & Handbrake': [['sc', 5, 'Excellente option pour compléter un volant Logitech sans trop dépenser. Sur PlayStation, le dosage n\'a marché que dans Gran Turismo.', 'https://superchicane.fr/test-logitech-rs-shifter-and-handbrake/', 'sept. 2024', TE],
    ['srs', 1, 'Un excellent ajout, on change vite de mode. Socle large.', S_LEV, 'janv. 2026', GA]],
  'SRP HB': [['sc', 1, 'Leur préféré pour le drift et le rallye : lisse et progressif. Le ressenti ne se règle pas et il faut un châssis rigide.', G_FRN, 'oct. 2026', GA + ', d\'après leur test vidéo']],
  'Asetek Load Cell Handbrake': [['btl', 1, 'Vaut le coup si vous faites du rallye, du rallycross ou du drift. Dur, il faut s\'y habituer.', '', '', TE]],
  'Fanatec ClubSport Handbrake V2': [['srf', 1, 'Noté 9,9 sur 10, premier de leur guide. Tout en métal, précis et réglable.', 'https://sim-racing.fr/freins-a-main-sim-racing/', 'déc. 2026', GA],
    ['src', 1, 'Le bon choix avec une base Fanatec. Lourd, bien construit, mais cher.', C_FRN, 'consulté en déc. 2026', GA]],
  'Simagic TB-RS': [['lmv', 5, 'Noté 9,2 sur 10, excellent à l\'usage. Mais le côté hydraulique s\'oublie en roulant, et son prix est difficile à justifier.', 'https://lesmeilleursvolants.fr/simagic-tb-rs/', 'août 2024', TE]],
};
[...BOITES, ...FREINS].forEach(p => { p.avis = AVIS_LEV[p.nom]; const vus = p.avis.map(a => a[3] || SOURCES[a[0]].url); p.l = (p.l || []).filter(x => !vus.includes(x[1])); });

// Année et suivi des jeux : [sortie, 2 évolue / 1 peu d'ajouts / 0 terminé / -1 inconnu, suivi, numéro Steam ou lien]. Relevé sur Steam le 26 décembre 2026.
const SUITE = {
  'iRacing': ['2008', 2, 'Nouvelle saison en décembre 2026. Voitures et circuits s\'achètent à part, dans le jeu.', 266410],
  'Assetto Corsa': ['2014', 0, 'Plus de nouveautés de l\'éditeur. DLC officiels toujours en vente, et la communauté continue d\'ajouter voitures et circuits.', 244210],
  'Assetto Corsa Competizione': ['2019', 1, 'Dernier ajout annoncé : un lot de livrées, en décembre 2025. DLC toujours en vente.', 805550],
  'Assetto Corsa EVO': ['Accès anticipé depuis 2025', 2, 'Version 0.10.2 en décembre 2026. Aucun DLC.', 3058630],
  'Assetto Corsa Rally': ['Accès anticipé depuis fin 2025', 2, 'Version 0.7 en novembre 2026 : rallye de Suède, Lancia Delta S4 et week-end de rallye en ligne. Aucun DLC.', 3917090],
  'Automobilista 2': ['2020', 2, 'Version 1.7 en décembre 2026. 23 DLC, le dernier en juillet 2026.', 1066890],
  'Le Mans Ultimate': ['2025, après un accès anticipé en 2024', 2, 'Version 1.5 en décembre 2026, avec un DLC de circuits américains.', 2399420],
  'rFactor 2': ['2013', 0, 'Le jeu perd du contenu : le Nürburgring et les contenus Reiza ne seront plus vendus après le 31 décembre 2026, et le service en ligne RaceControl s\'arrête. Les serveurs des joueurs restent.', 365960],
  'RaceRoom': ['2013', 2, 'Dijon et la Clio Cup en décembre 2026. Voitures et circuits s\'achètent dans le jeu.', 211500],
  'RENNSPORT': ['2025', 2, 'DLC de voitures GT4 en décembre 2026.', 2077750],
  'Project Motor Racing': ['2025', 2, 'Version 2.4 fin novembre 2026. Plusieurs DLC et un pass de saison.', 299970],
  'F1 25': ['2025', 2, 'La saison 2026 est un DLC payant, sorti en juin 2026.', 3059520],
  'Forza Motorsport': ['2023', 0, 'Développement arrêté en décembre 2025 : ni voitures, ni circuits, ni corrections régulières.', 2440510],
  'GRID Legends': ['2022', 0, 'Aucune annonce sur Steam depuis janvier 2023.', 1307710],
  'DiRT Rally 2.0': ['2019', 0, 'Plus de nouveautés. DLC de voitures et de rallyes toujours en vente.', 690790],
  'EA SPORTS WRC': ['2023', 0, 'EA a arrêté le développement en avril 2025. Le jeu reste vendu et jouable.', 1849250],
  'Richard Burns Rally': ['2004', 2, 'Neuf spéciales et la saison 1994 ajoutées par RallySimFans en août 2026, gratuitement.', 'https://traxion.gg/new-rsf-richard-burns-rally-mod-update-adds-historic-sanremo-and-rac-rally-stages-plus-94-wrc-season/'],
  'WRC Generations': ['2022', 0, 'Dernière mise à jour annoncée en décembre 2022.', 1953520],
  'WRC 10': ['2021', 0, 'Remplacé par WRC Generations.', 1462810],
  'WRC 9': ['2020, puis 2021 sur Steam', 0, 'Remplacé par WRC 10.', 1267540],
  'V-Rally 4': ['2018', 0, 'Dernière annonce sur Steam en décembre 2018. Quelques DLC.', 658700],
  'Dakar Desert Rally': ['2022', 0, 'Dernière correction annoncée en mars 2024.', 1839940],
  'DIRT 5': ['2020', 0, 'Dernier contenu annoncé en octobre 2021.', 1038250],
  'Forza Horizon 6': ['2026', 2, 'Nouveautés toutes les semaines. Première extension, Racers Paradise, datée du 21 janvier 2027 sur Steam. Une seconde est prévue. Beaucoup de voitures vendues à part.', 2483190],
  'Forza Horizon 5': ['2021', 1, 'Des événements continuent, mais la suite est sortie en 2026.', 1551360],
  'The Crew Motorfest': ['2023, puis 2024 sur Steam', 2, 'Programme mis à jour chaque semaine.', 2698940],
  'The Crew 2': ['2018', 1, 'Un mode jouable hors ligne a été ajouté en octobre 2025.', 646910],
  'Test Drive Unlimited Solar Crown': ['2024', 2, 'Saison 7 en cours, collaboration Initial D annoncée en novembre 2026.', 1249970],
  'Tokyo Xtreme Racer': ['2025', 2, 'Version 1.6.2 en novembre 2026. Des rivaux invités gratuits en DLC.', 2634950],
  'Need for Speed Unbound': ['2022', 0, 'Dernier gros ajout, le volume 9, en novembre 2024.', 1846380],
  'Need for Speed Heat': ['2019, puis 2020 sur Steam', 0, 'Plus que des promotions sur Steam depuis 2024.', 1222680],
  'Need for Speed Payback': ['2017, puis 2020 sur Steam', 0, 'Plus que des promotions sur Steam depuis 2024.', 1262580],
  'Need for Speed (2016)': ['2016 sur PC', 0, 'Ancien jeu, remplacé par les suivants.', 1262540],
  'Need for Speed Rivals': ['2013', 0, 'Ancien jeu, remplacé par les suivants.', 1262600],
  'Need for Speed Most Wanted (2012)': ['2012', 0, 'Ancien jeu, remplacé par les suivants.', 1262560],
  'Need for Speed Hot Pursuit Remastered': ['2020', 0, 'Plus que des promotions sur Steam depuis 2024.', 1328660],
  'Burnout Paradise Remastered': ['2018, puis 2020 sur Steam', 0, 'Plus que des promotions sur Steam depuis 2024.', 1238080],
  'Ridge Racer Unbounded': ['2012', 0, 'Ancien jeu. Quelques petits DLC.', 202310],
  'STAR WARS: Galactic Racer': ['2026', 2, 'Sorti en octobre 2026. Des véhicules sont vendus en DLC.', 4078430],
  'RiMS Racing': ['2021', 0, 'Dernière annonce sur Steam en janvier 2023. Quelques DLC.', 1346010],
  'Wreckfest': ['2018', 0, 'Le studio se consacre à Wreckfest 2.', 228380],
  'Wreckfest 2': ['Accès anticipé depuis 2025', 2, 'Dixième mise à jour de contenu en décembre 2026. Aucun DLC.', 1203190],
  'CarX Drift Racing Online': ['2017', 2, 'Version 2.29 en décembre 2026.', 635260],
  'CarX Drift Racing Online 2': ['Accès anticipé depuis 2026', 2, 'Version 0.22 en décembre 2026. Aucun DLC.', 1826420],
  'CarX Street': ['2024 sur PC', 2, 'Grosse mise à jour en décembre 2026. Plusieurs DLC de voitures.', 1114150],
  'JDM: Japanese Drift Master': ['2025', 2, 'Mise à jour en décembre 2026. Deux DLC de voitures et un pack de soutien.', 1153410],
  'DRIFT CE': ['2021', 0, 'Derniers DLC en mars 2024.', 520950],
  'BeamNG.drive': ['Accès anticipé depuis 2015', 2, 'Version 0.41 en décembre 2026. Aucun DLC : tout est compris.', 284160],
  'Euro Truck Simulator 2': ['2012', 2, 'Encore un DLC en décembre 2026. Beaucoup de DLC, surtout des régions et des camions.', 227300],
  'SnowRunner': ['2020, puis 2021 sur Steam', 2, 'Journal de développement publié chaque mois. Extensions par saison.', 1465360],
  'iRacing Arcade': ['2026', 2, 'Nouveau contenu en décembre 2026. Aucun DLC.', 3226450],
  'Gear.Club Unlimited 2': ['2018 sur Switch, 2021 sur PC', 0, 'Dernière correction annoncée en février 2022.', 1557860],
  'Gear.Club Unlimited 3': ['2026', 2, 'Version 1.3 en décembre 2026. Deux petits DLC.', 3659460],
  'PISTA Motorsport': ['Accès anticipé depuis 2024', 2, 'Version 0.9 en novembre 2026. Aucun DLC.', 2434120],
  'Initial Drift Online': ['2023, après un accès anticipé en 2020', 1, 'Dernière annonce en mars 2026. Quelques petits DLC.', 1456200],
  'Torque Drift': ['2021', 1, 'Dernière annonce en décembre 2025. Une suite, Torque Drift 2, est en vente.', 1029550],
  'Split/Second': ['2010', 0, 'Ancien jeu, aucune annonce sur Steam.', 297860],
  'Gran Turismo 7': ['2022', 2, 'Mise à jour gratuite 1.73 le 10 décembre 2026 : sept voitures et le circuit Autumn Ring. Un seul gros DLC payant, le Power Pack.', 'https://racinggames.gg/article/gran-turismo-7-update-173-spec-iv-part-2-launches-with-autumn-ring-seven-new-cars-and-free-gt-sophy-30'],
};
SUITE['EA Sports WRC'] = SUITE['EA SPORTS WRC']; SUITE['Rennsport'] = SUITE['RENNSPORT'];
SUITE['Forza Horizon et Forza Motorsport'] = ['2021 à 2026', 2, 'Horizon 6, sorti en 2026, évolue toujours. Forza Motorsport, lui, est arrêté depuis décembre 2025.', 2483190];

// Packs : base, volant et pédalier. v = versions vendues (machines couvertes par une même boîte), eco = ce qu'on gagne face aux pièces séparées
const G_VOL = 'https://superchicane.fr/meilleur-volant-simracing/', G_XB = 'https://superchicane.fr/quel-meilleur-volant-pour-xbox/', G_FA = 'https://superchicane.fr/guide-dachat-quel-bundle-fanatec-choisir/', P_FA = 'https://superchicane.fr/fanatec-nouveaux-prix-bundles/';
const S_PK = 'https://simracingsetup.com/product-guides/best-sim-racing-bundles/', C_PK = 'https://simracingcockpit.gg/direct-drive-bundles/', H_VOL = 'https://homeracing.fr/tests/volants/';
const DIX = ['Environ 10 %', 'Hors promotion, un pack Fanatec coûte 10 % de moins que ses pièces, d\'après le calcul de SuperChicane.', P_FA];
const PACKS = [
  { nom: 'Thrustmaster T248', v: [['pc', 'ps'], ['pc', 'xb']], nm: 3, prix: 250, c: 'Volant non détachable et pédalier à trois pédales. Moteur hybride, pas un direct drive.', lc: 0, note: 'Prix en promotion, 300 € d\'habitude. Prenez la version de votre console.', avis: [
    ['sc', 1, 'Conseillé pour débuter à petit budget. Palettes bruyantes et évolutions limitées.', G_XB, 'déc. 2026', GA + ', d\'après leur test'],
    ['srs', 1, 'Son choix parmi les petits prix Thrustmaster.', S_PK, 'janv. 2026', GA]] },
  { nom: 'Moza R3 Bundle', v: [['pc', 'xb']], nm: 4, prix: 340, c: 'Base R3 de 3,9 Nm, volant et deux pédales. La version Xbox marche aussi sur PC.', lc: 0, note: 'Prix en promotion, 400 € d\'habitude.', avis: [
    ['sc', .5, 'Un des direct drive les moins chers sur Xbox, mais trop juste pour durer. Ils lui préfèrent un T300 ou un TX.', G_XB, 'déc. 2026', GA + ', d\'après leur test vidéo'],
    ['hr', 1, 'Rapport qualité-prix noté 10 sur 10, pour le bureau et les jeux accessibles. Pédales faibles.', H_VOL, 'janv. 2026', GA],
    ['src', 1, 'Leur pack à petit budget, et leur choix pour Xbox.', C_PK, 'déc. 2026', GA]] },
  { nom: 'Moza R5 Pro', v: [['pc']], nm: 6, prix: 400, c: 'Base R5 Pro, volant de 28 cm, deux pédales et pince de bureau.', lc: 0, eco: ['Pack seulement', 'Moza ne la vend qu\'en pack : pas de comparaison possible.'], avis: [
    ['sc', 1, 'Un bon premier direct drive sur PC. Volant en plastique et pédales molles.', 'https://superchicane.fr/meilleur-volant-direct-drive/', 'nov. 2026', GA + ', d\'après leur test vidéo']] },
  { nom: 'Thrustmaster T598', v: [['pc', 'ps'], ['pc', 'xb']], nm: 5, prix: 430, c: 'Base de 5 Nm constants, volant interchangeable et pédalier.', lc: 0, note: 'Prix en promotion, 500 € d\'habitude. Prenez la version de votre console.', avis: [
    ['sc', 1, 'Leur choix par défaut sur Xbox, et le meilleur premier direct drive sur PlayStation. Volant et frein à améliorer.', G_XB, 'déc. 2026', GA + ', d\'après leur test sur PlayStation'],
    ['lmv', .5, 'Très bon moteur, à conseiller sur PlayStation mais pas pour un joueur uniquement PC.', 'https://lesmeilleursvolants.fr/thrustmaster-t598/', 'fév. 2026', TE],
    ['srs', 1, 'Le choix Thrustmaster dans cette gamme de prix.', S_PK, 'janv. 2026', GA]] },
  { nom: 'Fanatec CSL DD Ready2Race 5 Nm', v: [['pc']], nm: 5, prix: 460, c: 'Base CSL DD, volant rond P1 V2 et deux pédales en acier.', lc: 0, note: 'Prix en promotion, 510 € d\'habitude. La version 8 Nm est à 550 €.', eco: ['60 à 110 €', 'Séparément : 570 €. Vous gagnez 60 € au prix habituel, 110 € au prix de décembre 2026.', P_FA], avis: [
    ['sc', .5, 'Le pack Fanatec le plus accessible, mais ils conseillent plutôt la version 8 Nm.', G_FA, 'déc. 2026', GA + ', volant non testé'],
    ['src', 1, 'Le pack à prendre pour un premier équipement Fanatec.', C_PK, 'déc. 2026', GA],
    ['srs', 1, 'Leur meilleur pack de milieu de gamme.', S_PK, 'janv. 2026', GA],
    ['hr', .5, 'Un choix sûr, moins compétitif face aux nouveaux venus.', H_VOL, 'janv. 2026', GA]] },
  { nom: 'Fanatec CSL DD Ready2Race WRC 5 Nm', v: [['pc', 'xb']], nm: 5, prix: 525, c: 'Base CSL DD, volant rond WRC sous licence Xbox et deux pédales.', lc: 0, note: 'Prix en promotion, 585 € d\'habitude.', eco: ['65 à 125 €', 'Séparément : 650 €. Vous gagnez 65 € au prix habituel, 125 € au prix de décembre 2026.', P_FA], avis: [
    ['sc', .5, 'L\'option Xbox polyvalente. Alcantara à entretenir, et couple en retrait face à une R9 V3 ou une RS50.', G_FA, 'déc. 2026', GA + ', volant non testé']] },
  { nom: 'Fanatec GT DD Pro 8 Nm', v: [['pc', 'ps']], nm: 8, prix: 680, c: 'Base sous licence PlayStation, volant Gran Turismo de 28 cm et deux pédales.', lc: 0, eco: DIX, avis: [
    ['sc', 1, 'Le passage obligé sur PlayStation, en version 8 Nm. Pas de capteur de pression au frein.', G_FA, 'déc. 2026', GA + ', d\'après leur test de la version 5 Nm'],
    ['src', 1, 'Leur meilleur pack pour PlayStation.', C_PK, 'déc. 2026', GA]] },
  { nom: 'Fanatec CSL DD Ready2Race GT3 8 Nm', v: [['pc', 'xb']], nm: 8, prix: 700, c: 'Base CSL DD, volant GT3 avec écran et pédalier à capteur de pression.', lc: 1, note: 'Prix en promotion, 775 € d\'habitude.', eco: DIX, avis: [
    ['sc', 1, 'Le pack CSL DD le plus cohérent pour le circuit, sur PC ou Xbox.', G_FA, 'déc. 2026', GA + ', volant testé en vidéo']] },
  { nom: 'Simagic Green Flag', v: [['pc']], nm: 9, prix: 720, c: 'Base Alpha EVO Sport, volant GT Neo ou rond de 33 cm, et pédalier P700.', lc: 1, eco: ['Environ 270 €', 'Séparément : 990 € chez le même vendeur, contre 720 € en pack (relevé par La Piloterie).', 'https://lapiloterie.com/simagic-green-flag-bundle-test-avis/'], avis: [
    ['pil', 1, 'Ensemble très cohérent, excellent rapport entre équipement, sensations et prix. Les 9 Nm montrent leur limite sur les gros efforts.', 'https://lapiloterie.com/simagic-green-flag-bundle-test-avis/', 'déc. 2026', TE],
    ['srf', 1, 'Noté 9 sur 10. Montage des pédales fastidieux, frein très ferme.', 'https://sim-racing.fr/simagic-green-flag-bundle-test-avis/', 'juil. 2026', TE],
    ['gag', .5, 'Cohérent pour débuter ou sur un bureau. La course des pédales est trop longue et ne se règle pas. Pack fourni par Simagic.', '', 'déc. 2026', TE],
    ['sc', 1, 'Au sommet sous 10 Nm. La base chauffe en rallye avec un grand volant.', G_VOL, 'déc. 2026', GA + ', d\'après leur test vidéo']] },
  { nom: 'Conspit Ares Apex Bundle', v: [['pc']], nm: 8, prix: 740, c: 'Base de 8 Nm, volant 310 Apex avec écran et pédalier hydraulique CPP Apex.', lc: 1, frein: 'Frein hydraulique', eco: ['Volant pour 40 €', 'Base et pédalier seuls coûtent déjà environ 700 € : le volant ne revient qu\'à 40 €.'], avis: [
    ['lmv', 1, 'Très bon rapport qualité-prix pour une première base. Le pédalier, trop bas, est le point faible. Article en partenariat avec Conspit.', 'https://lesmeilleursvolants.fr/conspit-ares-apex-bundle/', 'août 2026', TE],
    ['srf', 1, 'Belle base, conseillée surtout en pack pour débuter.', 'https://sim-racing.fr/conspit-ares-test-avis/', 'avril 2026', TE],
    ['sc', .5, 'Volant apprécié, mais pédalier trop petit sur un cockpit et réglage difficile en rallye.', G_VOL, 'déc. 2026', GA + ', d\'après leur test vidéo']] },
  { nom: 'Logitech G RS50 McLaren', v: [['pc', 'ps']], nm: 8, prix: 850, pc: 750, c: 'Base RS50, volant de type formule, moyeu, pédalier RS et pince de bureau.', lc: 1, note: 'La version PC seule coûte 750 €, la version PlayStation et PC 850 €.', eco: ['Environ 190 €', 'Traxion compte 168 £ d\'économie face aux pièces séparées, convertis en euros.', 'https://traxion.gg/logitech-announces-new-rs50-mclaren-racing-bundle-featuring-8nm-wheelbase-and-load-cell-pedals/'], avis: [
    ['sc', 1, 'Excellent sur PC et dans Gran Turismo 7. Sur PS5 pour les autres jeux, ils préfèrent le GT DD Pro.', 'https://superchicane.fr/test-logitech-rs50-mclaren-racing-bundle/', 'oct. 2026', TE]] },
  { nom: 'Asetek La Prima GT Bundle', v: [['pc']], nm: 12, prix: 850, c: 'Base de 12 Nm, volant rond de 33 cm et pédalier La Prima à deux pédales.', lc: 1, note: 'Prix vu en promotion à l\'automne 2026. Hors promotion, c\'est bien plus cher : attendez-en une.', eco: ['Volant et pédalier pour 90 €', 'La base seule est affichée environ 760 €. À revérifier hors promotion.', 'https://superchicane.fr/asetek-la-prima-promo/'], avis: [
    ['srs', 1, 'Leur meilleur pack haut de gamme : excellent pédalier et base qui peut évoluer.', S_PK, 'janv. 2026', GA]] },
  { nom: 'Fanatec ClubSport DD+ Ready2Race GT3', v: [['pc', 'ps', 'xb']], nm: 18, prix: 945, c: 'Base DD+ de 18 Nm, volant GT3 et pédalier ClubSport V3 à trois pédales.', lc: 1, note: 'Le même pack marche sur PC, PlayStation et Xbox. Prix en promotion, 1 080 € d\'habitude.', eco: ['Volant compris, et 35 € de moins', 'Base et pédalier seuls coûtent déjà environ 980 €.', 'https://www.fanatec.com/eu/en/p/sim-racing-bundles/r2r_cs_dd+_qr2_gt3_eu/clubsport-dd-plus-ready2race-gt3-bundle-for-xbox-eu'], avis: [
    ['sc', 1, 'En tête de leur catalogue Fanatec, à condition d\'avoir un support rigide.', G_FA, 'déc. 2026', GA + ', base et pédalier testés']] },
];
PACKS.forEach(p => { p.m = [...new Set(p.v.flat())]; p.avis.forEach(a => { if (!a[3]) a[3] = SOURCES[a[0]].url; }); });

// Générations par marque : q = l'essentiel, c = colonnes [titre, lignes], g = si vous avez l'ancienne, o = en occasion, s = sources
const RRG = 'https://racingrigguide.com/blog/';
const GENS = {
  Fanatec: { q: 'Les Podium DD1 et DD2 restent de très bonnes bases.', p: 'Les récentes ajoutent surtout le FullForce : des vibrations fines (moteur, route, vibreurs) envoyées par la base en plus du retour de force, dans les jeux qui le gèrent.',
    c: [['Podium DD1 et DD2', ['20 et 25 Nm en pointe', 'Pas de FullForce', 'PC, et Xbox avec une roue sous licence. PlayStation : seulement la version F1 de la DD1.', 'D\'occasion ou reconditionnées']],
      ['ClubSport DD et DD+', ['15 et 18 Nm tenus, avec la mise à jour gratuite de 2026', 'FullForce', 'DD+ : PC et PlayStation, plus Xbox avec une roue sous licence.', 'DD : PC, plus Xbox avec une roue sous licence. Pas de PlayStation.']],
      ['Podium DD, 2026', ['25 Nm tenus', 'FullForce, retour plus doux et plus direct que les DD1 et DD2', 'Le haut de gamme actuel']]],
    g: 'Rien ne presse. Changez pour le FullForce ou pour la PlayStation, pas pour la force.', o: 'Vérifiez l\'attache, QR1 ou QR2 : elles ne vont pas ensemble.',
    s: [['Fanatec, bases avec FullForce', 'https://help.fanatec.com/hc/en-us/articles/30312099004689-Which-wheel-bases-currently-support-FullForce'], ['Fanatec, mise à jour du couple', 'https://www.fanatec.com/eu/en/explorer/products/racing-wheels-wheel-bases/more-torque-same-hardware/'], ['Fanatec, DD1, DD2 et Podium DD', 'https://www.fanatec.com/eu/fr/explorer/products/racing-wheels-wheel-bases/fanatec-podium-dd-vs-dd1-vs-dd2-key-differences/'], ['Fanatec, bases PlayStation', 'https://help.fanatec.com/hc/en-us/articles/30312136021649-Is-compatible-to-PlayStation'], ['SimRacingCockpit, test de la Podium DD (en anglais)', 'https://simracingcockpit.gg/fanatec-podium-dd-review/']] },
  Moza: { q: 'Même force, meilleure électronique.', p: 'De la R9 à la R12, la nouvelle version ne tire pas plus fort. Elle lit la position du volant bien plus finement (capteur 21 bits au lieu de 15).',
    c: [['Premières versions, V1', ['R9, R12, R16 et R21', 'Liaison sans fil avec la roue sur les R9, R16 et R21', 'Plusieurs roues récentes ne marchent pas sur la R9 V1, ni sur les R16 et R21 d\'avant 2023']],
      ['R9 V2 et R5', ['9 et 5,5 Nm en pointe', 'Capteur 15 bits', 'Encore de bonnes bases']],
      ['R5 Pro, R9 V3 et R12 V2', ['6, 9 et 12 Nm en pointe', 'Capteur 21 bits', 'R9 V3 : refroidissement actif. R12 V2 : trous de fixation à l\'avant']],
      ['R16, R21 et R25 Ultra', ['16, 21 et 25 Nm, tenus et non en pointe', 'Nouveau moteur, fixation dessous, devant et sur les côtés', 'Cockpit rigide obligatoire']]],
    g: 'R5 ou R9 V2 en bon état : gardez-la, l\'écart est mince. Passer à une Ultra a du sens si la force vous manque.', o: 'Demandez la version exacte, V1 ou V2, et l\'année. Sur Xbox, il faut la roue ESX, qui ne marche pas sur ces premières versions. Sur PS5, seules la R5S Pro et la R16S Ultra, sorties le 10 décembre 2026, conviennent.',
    s: [['SuperChicane, comparatif des bases Moza', 'https://superchicane.fr/moza-racing-base-direct-drive/'], ['Racing Rig Guide, versions Moza, guide d’achat sans essai (en anglais)', RRG + 'moza-racing-guide']] },
  Simagic: { q: 'Plus précise, et mieux pensée pour se fixer.', p: 'Les EVO remplacent peu à peu les Alpha. Attention aux noms : la petite EVO est un peu moins forte que l\'Alpha Mini, 9 Nm contre 10.',
    c: [['Alpha Mini, Alpha et Alpha Ultimate', ['10, 15 et 23 Nm', 'Fixation par-dessous seulement', 'Les roues Zeus demandent un accessoire, le MagLink', 'Encore en vente']],
      ['Alpha EVO Sport, EVO, EVO Pro et EVO Ultra', ['9, 12, 18 et 28 Nm', 'Capteur 21 bits et refroidissement actif', 'Fixation dessous, sur les côtés ou devant', 'Garde les anciennes roues Simagic et ajoute une liaison plus rapide']]],
    g: 'Gardez-la si elle vous suffit : vos roues Simagic vous suivront le jour où vous changerez.', o: 'Une Alpha d\'occasion n\'a d\'intérêt que nettement sous le prix d\'une EVO neuve. Aucune ne marche officiellement sur console.',
    s: [['Racing Rig Guide, Alpha et EVO, guide d’achat sans essai (en anglais)', RRG + 'simagic-sim-racing-guide'], ['SimRacingCockpit, guide Simagic (en anglais)', 'https://simracingcockpit.gg/simagic-sim-racing/']] },
  Simucube: { q: 'Une évolution, pas une révolution.', p: 'Les Sport et Pro gardent le moteur de la génération 2. Le gain vient des sensations tirées du jeu (route, ABS, régime) et de l\'attache, qui alimente la roue sans câble.',
    c: [['Simucube 2', ['Sport 17, Pro 25, Ultimate 32 Nm', 'Se branche en USB, sans boîtier', 'Fixation par l\'avant', 'Garantie 2 ans, 5 pour l\'Ultimate']],
      ['Simucube 3', ['Sport 15, Pro 25, Ultimate 35 Nm', 'Link Hub obligatoire et attache Link, vendus à part', 'Fixation par l\'avant ou par-dessous', 'Garantie 3 ans, 5 pour l\'Ultimate']]],
    g: 'Gardez-la : Simucube promet mises à jour et réparations. SimRacingCockpit roule toujours avec sa Simucube 2 Pro de 2021.', o: 'La Simucube 2 est une valeur sûre sur PC. L\'attache Link se monte dessus avec un adaptateur, mais sans l\'alimentation sans fil.',
    s: [['Simucube, les différences (en anglais)', 'https://simucube.com/news/differences-between-simucube-2-and-simucube-3/'], ['SimRacingCockpit, avis (en anglais)', 'https://simracingcockpit.gg/simucube-3/']] },
  Asetek: { q: 'Des gammes qui s\'ajoutent, sans se remplacer.', p: 'La Prima, Forte et Invicta n\'ont pas eu de deuxième version. Les nouveautés sont les bases d\'entrée de gamme, avec un capteur moins fin (14 bits contre 22). Marque danoise, garantie cinq ans.',
    c: [['La Prima, Forte et Invicta', ['12, 18 et 27 Nm', 'La Prima monte à 16 Nm avec un kit', 'Capteur 22 bits', 'PC seulement']],
      ['Initium, 2025', ['5,5 Nm, 8 avec un kit', 'Capteur 14 bits', 'Refuse les volants à écran Forte Formula Pro et Invicta Formula']],
      ['Initium DD10, fin 2026', ['10 Nm, ≈ 500 €. 14 Nm annoncés avec un kit', 'Capteur 14 bits, accepte l\'USB des volants d\'autres marques', 'Prête pour la Xbox, mais aucun volant sous licence n\'est encore vendu']]],
    g: 'Aucune raison de changer : la plus récente n\'est pas la meilleure.', o: 'Une La Prima en promotion ou d\'occasion peut coûter moins cher qu\'une DD10 neuve, avec plus de force.',
    s: [['SuperChicane, guide Asetek', 'https://superchicane.fr/quel-volant-asetek-choisir/'], ['SuperChicane, la DD10 et la Xbox', 'https://superchicane.fr/asetek-racing-initium-dd10/'], ['Sam et Flo, garantie de cinq ans', 'https://lesmeilleursvolants.fr/asetek-simexpo-2026-nouveautes/'], ['HomeRacing, La Prima ou DD10', 'https://homeracing.fr/black-friday-asetek-2026/']] },
  Logitech: { q: 'Ici, le saut est énorme.', p: 'On passe d\'un moteur à engrenages de 2,3 Nm à un moteur en prise directe de 8 ou 11 Nm.',
    c: [['G29, G920 et G923', ['2,3 Nm, à engrenages', 'Volant non détachable', 'La G923 ajoute les vibrations TRUEFORCE', 'Pédalier à trois pédales compris']],
      ['PRO, 2022', ['11 Nm en prise directe, avec TRUEFORCE', 'Base imposante', 'Vendue aussi seule sous le nom PRO DD11, version PC']],
      ['RS50, 2025', ['8 Nm en prise directe, avec TRUEFORCE', 'Plus petite et moins chère', 'Volants interchangeables']]],
    g: 'G29 ou G923 : changer se sent tout de suite. Gardez pédalier et levier, ils se rebranchent en USB sur PC, ou avec le Racing Adapter sur console. PRO : gardez-la, la RS50 est moins forte.', o: 'Vérifiez la console : chaque version est liée à PlayStation ou à Xbox.',
    s: [['Racing Rig Guide, gamme Logitech, guide d’achat sans essai (en anglais)', RRG + 'logitech-racing-wheels-guide'], ['Nerdsnack, G29, G923, RS50 et PRO (en anglais)', 'https://nerdsnack.com/logitech-racing-wheels-compared/']] },
  Thrustmaster: { q: 'De la courroie à la prise directe.', p: 'Le moteur entraîne maintenant le volant sans courroie : le ressenti est plus net. Thrustmaster ne publie pas la force de ses anciens modèles.',
    c: [['T300, TX, TS-XW, TS-PC et T-GT II', ['À courroie', 'T300 et T-GT II : PlayStation et PC. TX et TS-XW : Xbox et PC. TS-PC : PC', 'Attache à visser']],
      ['T818', ['10 Nm tenus, en prise directe', 'PC seulement', 'Attache à verrou']],
      ['T598', ['5 Nm tenus, en prise directe', 'Une version PlayStation et PC, une version Xbox et PC', 'Attache à verrou']]],
    g: 'Un T300 qui marche peut encore servir. Si vous passez au T598 ou au T818, vos pédales et votre frein à main TSS se rebranchent. Vos anciennes roues demandent un adaptateur.', o: 'T300 : écoutez le ventilateur et essayez une longue session, la surchauffe est le défaut à surveiller. T-GT II : le T598, plus récent, coûte moins cher neuf.',
    s: [['Racing Rig Guide, gamme Thrustmaster, guide d’achat sans essai (en anglais)', RRG + 'thrustmaster-racing-wheels-guide'], ['TechRadar, test du T598 (en anglais)', 'https://www.techradar.com/gaming/thrustmaster-t598-force-feedback-wheel-review']] },
  Conspit: { q: 'Les anciennes se mettent à jour gratuitement.', p: 'L\'Ares et la Platinum ont gagné 2 Nm par une mise à jour du logiciel interne. La vraie différence à l\'achat est l\'attache.',
    c: [['Ares et Platinum, premières ventes', ['Annoncées à 10 et 18 Nm', '12 et 20 Nm après la mise à jour gratuite', 'Attache CDP']],
      ['Ares 12 et Platinum 20', ['12 et 20 Nm', 'Capteur optique 23 bits', 'Attache CDR ou CDP selon la version']],
      ['Ares Apex', ['8 Nm', 'Capteur magnétique 21 bits', 'Attache CDR seulement']]],
    g: 'Installez la dernière mise à jour avant de penser à changer.', o: 'Demandez l\'attache, CDP ou CDR : ne comptez pas qu\'une roue aille sur l\'autre. PC seulement.',
    s: [['The French SimRacer, guide des Ares (en anglais)', 'https://thefrenchsimracer.com/en/blogs/reviews/conspit-ares-wheelbase-range-guide'], ['SimRacingBeast, mise à jour du couple (en anglais)', 'https://simracingbeast.pro/gear/wheelbases/conspit'], ['Sam et Flo, test des Ares', 'https://lesmeilleursvolants.fr/conspit-ares-direct-drive-test/']] },
};

/* Cockpits : ce qu'on peut monter dessus. L et l en cm, nm = limite annoncée, 0 = la marque n'en affiche pas */
const CH = {
  'Oplite Nitrokart': { L: '100 à 158', l: '49', dim: 'Longueur réglable. Largeur relevée sur la première version, en bas du châssis. 20 kg.', nm: 12, vendu: 'Oui, inclus', change: 'Pas confirmé sur la version 2. Sam et Flo indiquent que la première acceptait un autre siège : demandez à Oplite avant d\'acheter.',
    base: 'Oplite annonce 12 Nm. La Piloterie l\'a essayé avec une base de 8 Nm à pleine puissance : châssis assez rigide. Son test ne garantit pas le même résultat avec toutes les bases de 10 ou 12 Nm.', ped: 'Capteur de pression jusqu\'à 80 kg. Un frein très dur fait plier le support quand le cockpit est déplié loin.', lev: 'Possible, support en option', frein: 'Possible, même support en option. Les deux ensemble : pas confirmé.',
    l2: [['Oplite, fiche de la version 2', 'https://oplitegames.com/fr-fr/products/nitrokart-black-v2'], ['La Piloterie, test de la version 2', 'https://lapiloterie.com/test-oplite-nitrokart-2/'], ['Sam et Flo, test de la première version', 'https://lesmeilleursvolants.fr/test-oplite-nitro-kart/'], ['JVTech, dimensions de la première version', 'https://www.jeuxvideo.com/high-tech/tests/test-1558072.htm']] },
  'Trak Racer TR40S': { L: '121', l: '66', dim: '76 cm de large avec le support de levier. 25 kg.', nm: 10, vendu: 'Non', change: 'Oui, le siège de votre choix, fixé par les côtés ou par-dessous. Équerres et glissière en option.',
    base: '10 Nm. Un revendeur annonce 20 Nm : gardez le chiffre de la marque.', ped: 'Plaques déjà percées pour les grandes marques. Pas de limite de freinage affichée.', lev: 'Possible, support en option', frein: 'Possible, support en option',
    l2: [['Trak Racer USA, fiche', 'https://shop.readysetsim.com/products/tr40s-racing-simulator'], ['SimRacingCockpit, la gamme Trak Racer (en anglais)', 'https://simracingcockpit.gg/trak-racer-buyers-guide/'], ['Sam et Flo, dimensions mesurées (en anglais)', 'https://simrace-her.com/trak-racer-tr40s/']] },
  'Sim-Lab GT1 Evo': { L: '135', l: '58', dim: 'Hauteur 66 cm. 39 kg.', nm: 40, vendu: 'Non', change: 'Oui, le siège de votre choix. Équerres et glissière en option.',
    base: '40 Nm sur le papier. Un test voit le support bouger un peu au-delà de 15 Nm : avec une grosse base, prenez le support de façade, en option.', ped: 'Plaque réglable en hauteur et en angle, déjà percée pour les grandes marques.', lev: 'Oui, support latéral inclus', frein: 'Oui, sur ce même support. Il est prévu pour l\'un ou l\'autre.',
    l2: [['Sim-Lab, fiche (en anglais)', 'https://sim-lab.us/products/gt1-evo-simracing-cockpit'], ['SimRacerGear, le test (en anglais)', 'https://simracergear.com/en/products/simlab-gt1-evo/'], ['Simpatico, contenu du carton (en anglais)', 'https://simpaticosims.com/products/gt1-evo-base-cockpit']] },
  'Oplite GTR S8 Infinity': { L: '152', l: '60 à 66', dim: 'Siège reculé compris. 66 cm pour la version Force. 37 à 41 kg. Des boutiques écrivent 97 × 50 cm : c\'est le carton.', nm: 25, vendu: 'Oui, baquet inclus', change: 'Le châssis existe aussi sans siège aux États-Unis. En France, demandez l\'écart entre les vis avant de changer.',
    base: '25 Nm annoncés. À partir de 15 Nm, préférez la version Force : son kit renforce le châssis.', ped: 'Capteur de pression jusqu\'à 200 kg, chiffre de la version Force.', lev: 'Possible, support en option (environ 60 €)', frein: 'Possible, support pour les deux en option (environ 70 €)',
    l2: [['Oplite, fiche de la version Force', 'https://oplitegames.com/produit/cockpit-gtr-s8-infinity-force/'], ['Oplite, fiche de l\'Infinity (en anglais)', 'https://oplitegames.com/en-pl/products/cockpit-gtr-s8-infinity'], ['Oplite USA, guide du GTR S8', 'https://oplite-usa.com/fr/blogs/news/gtr-s8-buying-guide']] },
  'Trak Racer TR8 Pro': { L: '130', l: '60', dim: '51 kg.', nm: 25, vendu: 'Non', change: 'Oui. Équerres et glissière incluses, pour la plupart des baquets. Équerres pour siège inclinable en option.',
    base: '25 Nm conseillés. La marque dit que le tube tient jusqu\'à 30 Nm.', ped: 'Plaque prévue pour 180 kg de freinage, déjà percée.', lev: 'Oui, support inclus, à gauche ou à droite', frein: 'Possible, support en option',
    l2: [['Trak Racer, fiche (en anglais)', 'https://trakracer.eu/products/tr8-pro-racing-simulator-1'], ['SimRacingPicker, les limites (en anglais)', 'https://www.simracingpicker.com/cockpits/trak-racer-tr8-pro-v2']] },
  'Trak Racer TR160 V5': { L: '145', l: '66', dim: '41 kg.', nm: 30, plus: 1, vendu: 'Non', change: 'Oui, le siège de votre choix. Glissière incluse. Vérifiez les équerres à la commande.',
    base: '30 Nm et plus.', ped: 'Trois plaques au choix à la commande : percée, en profilé, ou GT et Formule.', lev: 'Oui, support inclus', frein: 'Possible, support en option',
    l2: [['Trak Racer, fiche (en anglais)', 'https://trakracer.eu/collections/simulators/products/tr160-v5'], ['Trak Racer USA, caractéristiques (en anglais)', 'https://shop.readysetsim.com/products/tr160-v5-racing-simulator-with-seat-slider-kit']] },
  'Sim-Lab P1X Pro': { L: '135', l: '58 à 68', dim: '68 cm au point le plus large. Hauteur 77 cm.', nm: 40, vendu: 'Non', change: 'Oui, le siège de votre choix. Vis fournies, équerres en option.',
    base: '40 Nm. Trois supports au choix : en façade, à plat, ou pour les Fanatec DD.', ped: 'Support réglable en position et en angle.', lev: 'Oui, support latéral inclus. Le support réglable est en option.', frein: 'Oui, sur ce même support latéral',
    l2: [['Sim-Lab, fiche', 'https://sim-lab.eu/fr-fr/products/p1x-pro-sim-racing-cockpit'], ['SimRaceReviews, le test (en anglais)', 'https://simracereviews.com/reviews/sim-lab-p1x-pro/']] },
  'RSeat RS1': { L: '130 à 148', l: '69', dim: 'Hauteur 110 cm avec le siège.', nm: 0, vendu: 'Au choix : 600 € sans, 1 000 € avec', change: 'Oui : baquet de 45 cm de large au plus, vis écartées de 287,5 mm.',
    base: 'Direct drive accepté, mais je n\'ai trouvé aucune limite chiffrée par RSeat. Demandez avant une grosse base.', ped: 'Support simple, réglable en angle. Pas de limite affichée.', lev: 'Possible, support en option', frein: 'Pas confirmé : demandez à RSeat',
    l2: [['RSeat, dimensions et siège (en anglais)', 'https://rseatamerica.com/index.php?product_id=100&route=product%2Fproduct'], ['SuperChicane, quel RSeat choisir', 'https://superchicane.fr/rseat-cockpit-meilleur/']] },
  'RSeat B1': { L: '178', l: '62', dim: 'Le plus long de la liste. 65 kg.', nm: 0, vendu: 'Au choix : 600 € sans, 1 000 € avec', change: 'Oui, baquet ou siège sport, fixé par les côtés ou par-dessous. Glissière incluse.',
    base: 'Pas de limite affichée. SuperChicane y a mis une Fanatec DD1 à fond : le support n\'a pas bougé.', ped: 'Fixé en quatre points. Environ 2 mm de souplesse mesurés avec un ClubSport V3, peu sensibles en jeu.', lev: 'Possible, kit en option', frein: 'Possible, dans le même kit',
    l2: [['RSeat, fiche', 'https://www.rseat-europe.com/fr/chassis-simracing/b1/b1-noir'], ['SuperChicane, le test', 'https://superchicane.fr/test-rseat-b1/']] },
  'RSeat S1': { L: '150', l: '63', dim: 'Hauteur 118 cm avec le siège. 48 kg.', nm: 0, vendu: 'Au choix : 900 € sans, 1 180 € avec', change: 'Vendu aussi sans siège. Demandez l\'écart entre les vis pour monter le vôtre.',
    base: 'Direct drive accepté, sans limite chiffrée par RSeat.', ped: 'Plaque sur rails, réglable en profondeur. Pas de limite affichée.', lev: 'Possible, kit en option', frein: 'Possible, dans le même kit, à gauche ou à droite',
    l2: [['RSeat, dimensions (en anglais)', 'https://www.rseat-shop.co.uk/s1-black-black-red-frame'], ['RSeat, kit levier et frein à main (en anglais)', 'https://www.rseat-europe.com/en/RSeat-Upgrades-Accessories/s1-accessories/s1-shifter-handbrake-upgrade-kit-black']] },
  'RSeat N1': { L: '182', l: '64', dim: 'Hauteur 131 cm avec le siège. 65 à 100 kg selon les fiches.', nm: 0, vendu: 'Au choix : 1 200 € sans, 1 490 € avec', change: 'Vendu aussi sans siège. Demandez l\'écart entre les vis pour monter le vôtre.',
    base: 'Prévu pour les très grosses bases selon RSeat, sans chiffre.', ped: 'Double rail pour le siège et les pédales. Pas de limite affichée.', lev: 'Possible, kit en option', frein: 'Possible, dans le même kit',
    l2: [['RSeat, dimensions (en anglais)', 'https://rseat.asia/index.php?route=product%2Fproduct&product_id=135'], ['RSeat, accessoires du N1 (en anglais)', 'https://www.rseat-europe.com/RSeat-Upgrades-Accessories/N1-Accessories']] },
};

/* Avis ajoutés le 26 décembre 2026 */
Object.assign(SOURCES, {
  ovt: { nom: 'OverTake', url: 'https://www.overtake.gg/', date: '2025', en: 1 },
  trx: { nom: 'Traxion', url: 'https://traxion.gg/', date: '2025', en: 1 },
  spc: { nom: 'Simracing-PC', url: 'https://simracing-pc.de/en/', date: '2025', en: 1 },
  gra: { nom: 'GamesRadar', url: 'https://www.gamesradar.com/', date: '2025', en: 1 },
  tom: { nom: 'Tom\'s Guide', url: 'https://www.tomsguide.com/', date: '2026', en: 1 },
  tcr: { nom: 'TechRadar', url: 'https://www.techradar.com/', date: '2025', en: 1 },
  dan: { nom: 'Danny Lee', url: 'https://www.dannylee.co.uk/', date: '2023', en: 1 },
  gbl: { nom: 'Gameblog', url: 'https://www.gameblog.fr/', date: '2025' },
  ovc: { nom: 'Overclocking.com', url: 'https://overclocking.com/', date: '2025' },
});
{ const S = 'https://simracingsetup.com/product-guides/best-direct-drive-racing-wheel/', M = 'https://boostedmedia.net/sim-racing/hardware-reviews/moza-racing-complete-guide/', H = 'https://homeracing.fr/tests/volants/', V = 'https://sim-racing.fr/heusinkveld-sprint-vs-fanatec-v3/', EVO = 'https://sim-racing.fr/simagic-alpha-evo-test-avis/', G = 'guide d\'achat', T = 'test';
  const plus = {
    t598: [['srf', 1, 'Noté 8,5 sur 10. Performant et abordable pour débuter. Fabrication moyenne et boutons mal placés.', 'https://sim-racing.fr/thrustmaster-t598-test-avis/', 'déc. 2024', T],
      ['tcr', 1, 'Leur meilleure porte d\'entrée vers le direct drive. Beaucoup de plastique, réglages à reprendre dans certains jeux.', 'https://www.techradar.com/gaming/thrustmaster-t598-force-feedback-wheel-review', 'fév. 2025', T]],
    csldd: [['srs', 1, 'Son choix pour Xbox, le plus performant pour son coût. Stocks irréguliers.', S, 'janv. 2026', G],
      ['gag', .5, 'Bonne base, mais il ne conseille plus ce pack aux joueurs PC.', 'https://gagaracing.com/articles/fanatec-csl-dd-ready2race-8-nm-test', 'déc. 2026', 'test du pack']],
    gtdd: [['srs', 1, 'Son choix pour PS5. Souvent difficile à trouver en stock.', S, 'janv. 2026', G]],
    rs50: [['srf', 1, 'Noté 9,8 sur 10. Une vraie rivale pour Fanatec, Moza et Simagic. Plus chère en version PlayStation.', 'https://sim-racing.fr/logitech-g-rs-50-test-avis/', 'sept. 2026', T],
      ['gbl', 1, 'Compacte, bien fabriquée, réglable sur son petit écran. Achetez base et volant séparément : les packs sont trop chers.', 'https://www.gameblog.fr/tech/hardware/tests/test-logitech-rs50-volant-704264', 'nov. 2025', T],
      ['ovc', 1, 'Précise et facile à poser sur un bureau, essayée un mois. Un peu chère.', 'https://overclocking.com/test-simulateur-logitech-rs50-et-rs-pedals/', 'déc. 2025', T],
      ['gra', 1, 'Un premier choix pour la plupart des joueurs. Peu de réglages dans le logiciel.', 'https://www.gamesradar.com/hardware/gaming-controllers/logitech-g-rs50-review/', 'oct. 2025', T],
      ['tom', 1, 'Douce et détaillée après de longues heures d\'essai. À 8 Nm, elle est trop forte pour un simple bureau.', 'https://www.tomsguide.com/gaming/gaming-peripherals/logitech-g-rs50-review', 'fév. 2026', T]],
    r9: [['bm', .5, 'À prendre si elle est nettement moins chère qu\'une R12. Retour de force jugé moyen face aux rivales.', M, 'déc. 2026', G],
      ['srf', 1, 'Noté 9,7 sur 10. Attention : c\'est la première R9, pas la V3.', 'https://sim-racing.fr/moza-r9/', '2024', 'test de la première version']],
    r12: [['bm', 1, 'La Moza qu\'ils conseillent à la plupart des joueurs PC, même si le retour de force reste en retrait.', M, 'déc. 2026', G],
      ['srs', 1, 'Son premier choix sur PC, utilisée dans son studio.', S, 'janv. 2026', 'guide d\'achat, sur la R12'],
      ['srf', 1, 'Noté 9,6 sur 10. C\'est la première R12, pas la V2.', 'https://sim-racing.fr/moza-r12/', '2024', 'test de la première version'],
      ['dan', 1, 'Achat raisonnable, sans gros défaut. L\'écart de prix avec la R9 lui paraît élevé.', 'https://www.dannylee.co.uk/post/moza-r12-wheelbase-review', 'oct. 2023', 'test de la première version']],
    r16: [['hr', 1, 'Noté 8 sur 10. Fine, compacte et bien placée en prix. Elle chauffe un peu.', 'https://homeracing.fr/tests/volants/moza-r16-ultra/', 'juil. 2026', T]],
    evos: [['srf', 1, 'Gamme EVO jugée très bien placée en prix.', EVO, 'mars 2026', 'test de la gamme']],
    evo12: [['srf', 1, 'Gamme EVO jugée très bien placée en prix.', EVO, 'mars 2026', 'test de la gamme']],
    evop: [['lmv', 1, 'Noté 9,1 sur 10. Fluide et précise. Il lui faut un châssis très rigide, et la fixation de face se paie en plus.', 'https://simrace-her.com/simagic-alpha-evo-pro-18nm-test/', 'mai 2025', 'test, sur leur site en anglais'],
      ['srf', .5, 'Bonne gamme, mais une Moza R21 coûte moins cher et donne plus de force.', EVO, 'mars 2026', 'test de la gamme'],
      ['ovt', 1, 'Noté 4,75 sur 5. Une évolution solide à un prix juste. Trop forte pour un bureau.', 'https://www.overtake.gg/news/simagic-alpha-evo-pro-review-not-missing-those-extra-5-nm.3134/', 'avril 2025', T],
      ['trx', 1, 'Beaucoup de force pour le prix. Façade en plastique, et une panne réglée en réinstallant le logiciel interne.', 'https://traxion.gg/simagic-alpha-evo-pro-review-a-powerful-direct-drive-bargain/', 'août 2025', T],
      ['spc', 1, 'Achat conseillé sans vraie faiblesse. Notice trop légère.', 'https://simracing-pc.de/en/2025/05/22/simagic-alpha-evo-pro-18-nm-wheel-base-review/', 'mai 2025', T]],
    'dd+': [['lmv', 1, 'Noté 9,3 sur 10, leur première place sur console. Trop chère si on ne joue que sur console.', 'https://lesmeilleursvolants.fr/fanatec-clubsport-racing-wheel-f1/', 'mai 2026', 'test du pack F1'],
      ['srf', 1, 'Noté 9,8 sur 10. Immersion totale, prix élevé.', 'https://sim-racing.fr/fanatec-clubsport-dd-plus/', 'mars 2025', T],
      ['hr', 1, 'Très bien notée en retour de force et en fabrication, moins bien en prix.', H, 'janv. 2026', 'classement'],
      ['srs', 1, 'Sa préférée. Il la trouve un peu trop chère.', S, 'janv. 2026', G]],
    forteb: [['srs', 1, 'Pour lui, le meilleur équilibre de la gamme Asetek.', S, 'janv. 2026', G]],
    sc3p: [['src', 1, 'Choix sensé, qui fait évoluer la génération précédente sans la bouleverser.', 'https://simracingcockpit.gg/simucube-3/', 'oct. 2026', T]],
    rsp: [['ovc', 1, 'Bonne surprise à ce prix, tout en métal. Les patins sont indispensables sans cockpit.', 'https://overclocking.com/test-simulateur-logitech-rs50-et-rs-pedals/', 'déc. 2025', T],
      ['gbl', .5, 'Précis et solide. Plaque de frein trop basse, et aucune gomme de rechange fournie.', 'https://www.gameblog.fr/tech/hardware/tests/test-logitech-rs50-volant-704264', 'nov. 2025', T]],
    csllc: [['hr', .5, 'Noté 6 sur 10. Le frein est dur et ne se règle pas.', 'https://homeracing.fr/tests/pedaliers/fanatec-csl-lc/', 'juil. 2025', T]],
    p700: [['gag', .5, 'Bon ensemble, mais la course du frein est trop longue : son principal défaut.', 'https://gagaracing.com/articles/simagic-green-flag-bundle-test-alpha-evo-sport-gt-neo-p700', 'août 2026', 'test du pack']],
    v3: [['hr', 1, 'Noté 8 sur 10. Toujours une valeur sûre.', 'https://homeracing.fr/tests/pedaliers/clubsport-v3/', 'août 2025', T],
      ['srf', 1, 'Très bon rapport qualité-prix pour le rallye, le drift et le GT. Vibrations peu fiables sur iRacing.', V, 'juin 2023', 'comparatif']],
    crp2: [['hr', 1, 'Noté 8 sur 10. Il s\'approche d\'un Heusinkveld Sprint sans l\'égaler.', 'https://homeracing.fr/tests/pedaliers/moza-crp2/', 'août 2025', T],
      ['bm', .5, 'Bon pédalier, mais on trouve parfois mieux pour ce prix.', M, 'déc. 2026', G]],
    p1000: [['srf', 1, 'Noté 9,2 sur 10. Belle sensation. Câbles mal protégés, et le prix grimpe vite avec les options.', 'https://sim-racing.fr/simagic-p1000-test-avis/', 'consulté en oct. 2026', T],
      ['bm', 1, 'Très bien noté pour son prix, frein un peu en dessous.', 'https://boostedmedia.net/buyers-guides/the-essential-sim-racing-pedals-buyers-guide/', 'déc. 2026', G]],
    sprint: [['srf', 1, 'Très haut niveau de précision, entièrement réglable. Pas pour un premier pédalier.', V, 'juin 2023', 'comparatif'],
      ['srs', 1, 'Des performances de haut niveau encore accessibles.', '', 'janv. 2026', G]],
    cpplite: [['src', 1, 'Un bon frein hydraulique. L\'auteur l\'a possédé.', 'https://simracingcockpit.gg/sim-racing-pedals/', 'déc. 2026', G]],
  };
  for (const [id, l] of Object.entries(plus)) { const p = [...BASES, ...PEDALES].find(x => x.id === id); if (!p) throw Error('avis sans produit : ' + id); for (const a of l) if (!p.avis.some(b => b[0] === a[0])) p.avis.push(a); }
}

/* Technologies de dalle, vues par un joueur de simracing */
const DALLES = [
  ['IPS', 'Le choix sûr pour les longues courses', ['Ne se marque pas, même avec le même cockpit affiché toute la nuit.', 'Garde ses couleurs vue de côté : la meilleure pour trois écrans.', 'La plupart sont annoncées sans scintillement.'], ['Le noir est gris foncé : une course de nuit paraît délavée.', 'Un peu plus lente que l\'OLED.']],
  ['VA', 'Beau contraste, mais attention à la nuit', ['Un noir environ trois fois plus profond que l\'IPS.', 'Souvent moins chère, et courante sur les écrans courbés.', 'Ne se marque pas.'], ['Beaucoup laissent une traînée sombre derrière ce qui bouge, la nuit ou sous la pluie.', 'L\'image change vue de côté. Quelques modèles rapides font exception : lisez un test du modèle exact.']],
  ['TN', 'À éviter aujourd\'hui', ['Rapide et pas chère, surtout en occasion.'], ['Couleurs ternes, et l\'image change dès que vous bougez la tête.', 'Mauvais choix pour les écrans de côté d\'un triple.']],
  ['Mini-LED', 'La plus lumineuse, sans marquage', ['C\'est une IPS ou une VA avec un éclairage par zones : noir plus profond, et beaucoup de lumière.', 'Ne se marque pas. Idéale dans une pièce claire.'], ['Un halo autour des phares et des textes clairs sur fond noir.', 'Peut scintiller avec le G-Sync ou le FreeSync. Trop lumineuse la nuit si on ne la baisse pas.']],
  ['OLED et QD-OLED', 'La plus belle image, avec des précautions', ['Un vrai noir et une netteté en mouvement inégalée : la référence pour rouler de nuit.', 'Belle vue de côté aussi.'], ['Peut se marquer : le tableau de bord, le volant et les compteurs restent au même endroit pendant des heures.', 'Peut scintiller dans les scènes sombres quand les images par seconde varient.', 'QD-OLED : le noir devient gris dans une pièce claire. Prix plus élevé.']],
  ['OLED tandem', 'L\'OLED de dernière génération', ['Plusieurs couches de lumière empilées, donc plus de luminosité : 335 nits annoncés en image blanche, contre 250 à 275 avant.', 'Chaque couche travaille moins : les marques annoncent une durée de vie plus longue.'], ['C\'est toujours de l\'OLED : le risque de marquage baisse, il ne disparaît pas.', 'La durée de vie est une promesse de fabricant. Des testeurs ont vu des bandes grises dans les scènes presque noires.']],
  ['MicroLED', 'Pas encore pour nous', ['Sur le papier, le noir de l\'OLED, plus de lumière et aucun marquage.'], ['Je n\'ai trouvé aucun écran de bureau de ce type en vente. Il existe en très grand, à des prix de voiture.', 'Des annonces à petit prix utilisent ce mot pour des écrans ordinaires : vérifiez la fiche.']],
];
const CHOIX_DALLE = [
  ['Longues courses, même jeu tous les soirs', 'IPS, ou mini-LED'], ['Trois écrans', 'IPS'], ['Beaucoup de courses de nuit, pièce sombre', 'OLED, bien réglé'], ['Pièce claire, fenêtre dans le dos', 'Mini-LED, ou IPS'], ['Petit budget', 'IPS. VA seulement si un test du modèle ne montre pas de traînées'], ['L\'écran sert aussi au télétravail', 'IPS ou mini-LED : barre des tâches et fenêtres fixes marquent l\'OLED'],
];
const SRC_DALLE = [['SimRacingCockpit, quelle dalle pour le simracing (en anglais)', 'https://simracingcockpit.gg/gaming-monitors-guide/'], ['TFTCentral, l\'OLED tandem (en anglais)', 'https://tftcentral.co.uk/articles/4th-gen-primary-rgb-tandem-oled-monitors-are-here-gigabyte-mo27q28g-showcase'], ['TFTCentral, le scintillement de l\'OLED mesuré (en anglais)', 'https://tftcentral.co.uk/articles/exploring-and-testing-oled-vrr-flicker'], ['RTINGS, mini-LED ou OLED (en anglais)', 'https://www.rtings.com/monitor/learn/mini-led-vs-oled'], ['RTINGS, IPS ou VA (en anglais)', 'https://www.rtings.com/monitor/learn/ips-vs-va'], ['Étude sur la fatigue visuelle, téléphones LCD et OLED (en anglais)', 'https://www.sciencedirect.com/science/article/abs/pii/S0141938221000767'], ['Revue de 12 études sur le confort visuel (en anglais)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10512131/'], ['Association américaine d\'optométrie, fatigue devant un écran (en anglais)', 'https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome'], ['Acer, régler la luminosité (en anglais)', 'https://blog.acer.com/en/discussion/4462/best-monitor-settings-to-reduce-eye-strain-and-fatigue']];
const VIDEOS_DALLE = [
  ['glbijy-PO1U', 'Le Lab Tech', 'TN, VA, IPS, OLED : les différences expliquées', 'fr'],
  ['WKj1jpAOB08', 'Viblang', 'Choisir son écran en 2026-2027 : OLED, mini-LED, HDR', 'fr'],
  ['XqhQKhY5ZGg', 'Binbin Tech', 'OLED ou QD-mini-LED : faire le bon choix', 'fr'],
  ['Ha8q50CRIAs', 'Tech Saumon', 'IPS, OLED et mini-LED comparés, PC et console', 'fr'],
];

/* Tour complet des cockpits, 26 décembre 2026.
   o : prix du support de boîte, du frein à main, puis des deux ensemble. 0 = inclus, null = prix non trouvé.
   e : support d'écran [type, prix, détail]. fix = fixé au cockpit, pied = pied séparé. tags : pli = pliable, form = position Formule */
{
  const TRE = ['Trak Racer Europe, supports et prix (en anglais)', 'https://trakracer.eu/collections/trak-racer-products'], SLE = ['Sim-Lab, supports et prix (en anglais)', 'https://sim-lab.eu/en-nl/collections/sim-racing-accessories'], SLC = ['SimRacingMatch, les Sim-Lab comparés (en anglais)', 'https://simracingmatch.com/blog/sim-lab-cockpit-comparison/'], SCR = ['SuperChicane, quel RSeat choisir', 'https://superchicane.fr/rseat-cockpit-meilleur/'], NLP = ['Next Level Racing, pied d\'écran', 'https://nextlevelracing.com/products/next-level-racing-free-standing-single-monitor-stand/?lang=fr'], GTP = ['GT Omega, la gamme PRIME (en anglais)', 'https://www.gtomega.eu/pages/prime-range'], GTE = ['GT Omega, supports d\'écran (en anglais)', 'https://www.gtomega.eu/collections/monitor-solutions'], PSE = ['Playseat, pied TV Stand Pro', 'https://fr.alternate.be/Playseat/TV-stand-PRO-Support/html/product/1215086'], RSA = ['RSeat, accessoires B1, C1 et P1', 'https://www.rseat-europe.com/fr/upgrades-accessories/b1-accessories'];
  const EPROF = ['fix', 129, 'Un écran jusqu\'à 60 pouces. Pied séparé jusqu\'à 80 pouces : 229 €.'], ERV = ['pied', null, 'Pieds séparés RSeat, pour un ou trois écrans.'], EPS = ['pied', 200, 'TV Stand Pro : un écran jusqu\'à 65 pouces. Kit pour trois écrans : environ 200 € de plus.'], ENL = ['pied', 199, 'Un écran de 24 à 85 pouces. Version pour trois écrans : 399 €.'];
  const baquet = 'Oui, le siège de votre choix.';
  const maj = {
    'Oplite Nitrokart': { o: [50, 50, 50], levt: 'Le support reçoit les deux.', frt: 'Les deux ensemble : pas confirmé par le test.', e: ['ded', 100, 'Support de la marque, prévu pour ce cockpit.'], lien: [['Oplite, support levier et frein à main', 'https://oplitegames.com/produit/nitrokart-gear-shift-handbrake-black-v2/?to=FR']] },
    'Trak Racer TR40S': { o: [35, 39, 74], e: ['fix', 129, 'Un écran jusqu\'à 60 pouces. Parfois offert avec le cockpit. Pied séparé jusqu\'à 80 pouces : 229 €.'], lien: [TRE] },
    'Sim-Lab GT1 Evo': { o: [0, 0, 30], levt: 'Bras latéral fourni.', frt: 'Sur le même bras. Platine pour monter les deux : 30 €.', e: ['fix', 129, 'Trois écrans : 279 €.'], change: baquet + ' Équerres 40 €, glissière 40 €.', lien: [SLE, SLC] },
    'Oplite GTR S8 Infinity': { o: [60, 70, 70], levt: 'Support pour la boîte seule.', frt: 'Ce support reçoit aussi la boîte.', e: ['ded', 100, 'Support de la marque, prévu pour ce cockpit. Version Elite : 120 €.'], change: 'Oui, tout baquet à fixation latérale, vis écartées de 290 mm. Le châssis existe sans siège, 350 €, épuisé chez Oplite fin décembre.', lien: [['Oplite, châssis sans siège', 'https://oplitegames.com/fr-fr/products/chassis-gtr-s8-infinity']] },
    'Trak Racer TR8 Pro': { o: [0, 39, 39], e: ['fix', 80, 'Un écran jusqu\'à 70 pouces. Trois écrans de 27 à 45 pouces : 299 €, souvent en promotion.'], lien: [TRE] },
    'Trak Racer TR160 V5': { o: [0, 39, 39], e: EPROF, change: baquet + ' Glissière incluse, équerres 39 €.', lien: [TRE] },
    'Sim-Lab P1X Pro': { o: [0, 0, 30], levt: 'Bras latéral fourni.', frt: 'Sur le même bras. Platine pour monter les deux : 30 €.', e: ['fix', 190, 'Trois écrans : 300 €.'], change: baquet + ' Équerres 40 €, glissière 40 €.', lien: [SLE, SLC] },
    'RSeat RS1': { o: [null, null, null], levt: 'Support en option.', frt: 'Le kit du N1 s\'y adapte avec le support de boîte du RS1.', e: ERV },
    'RSeat B1': { o: [169, 169, 169], frt: 'Le même kit pour les deux.', dim: '65 kg. Long : siège compris.', e: ['fix', 169, 'Un écran de 24 à 49 pouces.'], lien: [RSA] },
    'RSeat S1': { o: [169, 169, 169], frt: 'Le même kit pour les deux. En rupture fin décembre.', e: ERV },
    'RSeat N1': { o: [170, 170, 170], frt: 'Le même kit pour les deux. Ancien prix d\'un revendeur.', e: ERV },
  };
  for (const [n, x] of Object.entries(maj)) { const c = CH[n]; if (!c) throw Error('cockpit ? ' + n); c.l2.push(...(x.lien || [])); delete x.lien; Object.assign(c, x); }
  for (const n of ['RSeat RS1', 'RSeat S1', 'RSeat N1', 'RSeat B1']) { const r = CHASSIS.find(x => x[0] === n); r[3] = 'Absent de rseat.fr fin décembre : cherchez chez un revendeur ou en occasion.'; }
  const add = (n, prix, t, s, c, l) => { CHASSIS.push([n, prix, t, s, []]); CH[n] = Object.assign({ levt: '', frt: '', nm: 0 }, c, { l2: l }); };
  add('Oplite GT3 Superfast V2', '≈ 300 €', 'Complet et accessible, avec un vrai siège inclinable.', 'Tubes d\'acier de 35 mm. Pilotes de 1,35 m à 1,95 m, 100 kg au plus.', { L: '130', l: '55', dim: 'Hauteur 110 cm. 27 kg. Ne se plie pas.', nm: 12, vendu: 'Oui, siège inclinable inclus', change: 'Pas prévu par la fiche : le siège a ses propres glissières.', base: '', ped: 'Capteur de pression jusqu\'à 120 kg.', o: [30, null, null], frt: 'Aucun support de la marque trouvé.', e: ['fix', 70, 'Support prévu pour ce cockpit.'] }, [['Oplite, fiche', 'https://oplitegames.com/fr-fr/products/gt3-superfast-v2'], ['Oplite, support de boîte (en anglais)', 'https://oplitegames.com/en/product/gear-shift-holder-for-gt3-superfast/'], ['Simulateur-Racing, avis et dimensions', 'https://www.simulateur-racing.com/cockpit-oplite-gt3-superfast/']]);
  add('Oplite R8 Fury', '≈ 550 à 650 €', 'Le plus solide des Oplite, siège baquet compris.', 'Aluminium et tubes d\'acier. Des acheteurs l\'utilisent à 18 Nm sans aucun mouvement. Châssis seul : 380 à 500 €.', { L: '160', l: '60', dim: 'Siège reculé compris ; 120 × 60 cm pour le châssis. 50 à 65 kg selon les fiches.', nm: 30, vendu: 'Oui, baquet inclus', change: 'Oui, tout baquet à fixation latérale, vis écartées de 290 mm.', base: 'Le châssis vendu seul est donné pour 35 Nm.', ped: 'Capteur de pression jusqu\'à 200 kg.', o: [80, 80, 80], frt: 'Le même support pour les deux.', e: ['fix', 100, 'Un écran. Second support au-dessus : 80 €.'] }, [['Oplite, fiche et avis d\'acheteurs', 'https://oplitegames.com/fr-fr/products/cockpit-r8-fury-black'], ['Oplite, châssis sans siège', 'https://oplitegames.com/fr-fr/products/chassis-r8-fury-black'], ['Oplite, tous les prix', 'https://oplitegames.com/fr-fr/collections/all']]);
  add('Trak Racer TR80S V6', '≈ 380 à 450 €', 'Compact, en aluminium, position GT ou Formule.', 'Finition qui se raye facilement, selon TweakTown.', { L: '120', l: '66', dim: '32 kg.', nm: 16, tags: ['form'], vendu: 'Non', change: baquet + ' Équerres 39 €, glissière 39 € si elle n\'est pas dans votre version.', base: '', ped: 'Plaque pour position GT ou Formule.', o: [35, 39, 74], levt: 'La fiche européenne l\'annonce inclus, le comparateur de la marque en option : vérifiez.', e: EPROF }, [['Trak Racer Europe, fiche (en anglais)', 'https://trakracer.eu/products/tr80s-racing-simulator'], ['Trak Racer, comparateur (en anglais)', 'https://trakracer.com/pages/compare-racing-simulators?compare=tr80s%2Ctr160%2Ctr200-pro'], ['TweakTown, le test (en anglais)', 'https://www.tweaktown.com/reviews/11638/trak-racer-tr80s-v6-sim-racing-cockpit/index.html'], TRE]);
  add('Trak Racer TR120S V2', '≈ 500 à 600 €', 'La force d\'un grand châssis, sans le prix du TR160.', 'Profilé de 120 mm. Accepte des vérins.', { L: '145', l: '66', dim: '37 kg.', nm: 30, plus: 1, vendu: 'Non', change: baquet + ' Glissière incluse, équerres 39 €.', base: '', ped: 'Trois plaques au choix : percée, profilé, ou GT et Formule.', o: [85, 39, 124], levt: 'Support avec renfort latéral. Platine simple : 35 €.', e: EPROF }, [['Trak Racer Europe, fiche (en anglais)', 'https://trakracer.eu/products/tr120s-v2-racing-simulator-1'], ['SimRacingCockpit, la gamme Trak Racer (en anglais)', 'https://simracingcockpit.gg/trak-racer-buyers-guide/'], TRE]);
  add('Trak Racer TRX V2', '≈ 850 à 1 000 €', 'GT ou Formule en quelques minutes, sans outil.', 'Tube d\'acier. Le tube à acheter selon SimRacingCockpit, mais montage aux tolérances serrées.', { L: '151', l: '62', dim: '89 kg : il ne se déplace pas seul.', nm: 30, tags: ['form'], vendu: 'Non', change: 'Oui, le siège de votre choix. Support réglable et glissière inclus.', base: '', ped: 'Plaque prévue pour 180 kg de freinage.', o: [49, null, null], levt: 'Des vendeurs l\'annoncent inclus : vérifiez.', frt: 'Support en option.', e: ['pied', 229, 'Un écran jusqu\'à 80 pouces.'] }, [['SimRacingCockpit, la gamme Trak Racer (en anglais)', 'https://simracingcockpit.gg/trak-racer-buyers-guide/'], ['Gamer Gear Direct, contenu (en anglais)', 'https://gamergeardirect.com.au/products/trak-racer-trx-v2-simulator-black'], TRE]);
  add('Trak Racer TR200 Pro', '≈ 900 €', 'Le plus rigide de la marque.', 'Profilé de 200 mm. En précommande, livraison annoncée fin février 2027.', { L: '144', l: '66', dim: '41 kg.', nm: 99, sans: 1, tags: ['form'], vendu: 'Non', change: baquet + ' Glissière incluse, équerres 39 €.', base: 'La marque annonce « sans limite ».', ped: 'Plaque GT et Formule, réglable sans outil.', o: [0, 39, 39], e: EPROF }, [['Trak Racer, fiche (en anglais)', 'https://trakracer.com/products/tr200-pro-tank-racing-simulator'], ['SimRacingCockpit, la gamme Trak Racer (en anglais)', 'https://simracingcockpit.gg/trak-racer-buyers-guide/'], TRE]);
  add('Sim-Lab GT1 Pro', '≈ 650 €', 'Plus rigide que le GT1 Evo, support de façade fourni.', 'Profilé de 80 mm.', { L: '135', l: '58 à 68', dim: '68 cm au point le plus large. Hauteur 77 cm.', nm: 40, vendu: 'Non', change: baquet + ' Équerres 40 €, glissière 40 €.', base: '', ped: 'Support réglable.', o: [0, 0, 30], levt: 'Bras latéral fourni.', frt: 'Sur le même bras. Platine pour monter les deux : 30 €.', e: ['fix', 129, 'Trois écrans : 279 €.'] }, [['Sim-Lab, fiche (en anglais)', 'https://sim-lab.us/products/gt1-pro-simracing-cockpit'], SLE, SLC]);
  add('Sim-Lab P1X Ultimate', '≈ 900 €', 'Des rainures partout, pour ajouter ce que vous voulez.', 'Le P1X Pro dans sa version la plus modulable.', { L: '135', l: '58', dim: 'Hauteur 77 cm.', nm: 40, vendu: 'Non', change: baquet + ' Équerres 40 €, glissière 40 €.', base: 'Montage en façade, à plat ou Fanatec DD.', ped: 'Support réglable.', o: [null, null, 30], levt: 'Bras latéral à vérifier dans le contenu.', frt: 'Platine pour monter les deux : 30 €.', e: ['fix', 189, 'Trois écrans : 299 €.'] }, [SLC, SLE]);
  add('RSeat P1', '≈ 550 à 740 €', 'Il ne bronche pas, même avec un pédalier hydraulique.', 'Noté 9 sur 10 par SuperChicane, qui trouve le frein à main trop loin du volant. Garantie 5 ans.', { L: '178', l: '60', dim: '77 kg. Il faut 2 m de large avec tous les accessoires.', vendu: 'Au choix : 740 € sans, environ 940 € avec le moins cher', change: 'Oui, presque tous les baquets, par les côtés ou par-dessous. Glissière incluse.', base: 'Donné pour les grosses bases direct drive, sans chiffre. SuperChicane n\'a vu aucun mouvement.', ped: 'Simple, à capteur de pression ou hydraulique. Réglable sur rails.', o: [169, 169, 169], levt: 'Très stable : le testeur est monté dessus.', frt: 'Le même kit pour les deux.', e: ['fix', 169, 'Un écran de 24 à 49 pouces. SuperChicane le trouve trop loin du volant.'] }, [['SuperChicane, le test', 'https://superchicane.fr/test-du-rseat-p1-cockpit-sim-racing-qui-ne-bronche-pas/'], ['RSeat, fiche', 'https://www.rseat-europe.com/fr/simracing-rigs/p1/p1-noir'], ['RSeat, support d\'écran', 'https://www.rseat-europe.com/fr/support-d\'ecran-pour-rseat-b1-c1-p1-noir']]);
  add('RSeat EVO GT', '≈ 590 à 790 €', 'Le nouveau châssis de la marque, plus léger.', 'Existe aussi en version Formule, 889 €. Garantie 5 ans.', { L: '144', l: '81', dim: 'Hauteur 70 cm. 46 kg.', nm: 35, plus: 1, vendu: 'Non', change: 'Vendu sans siège. Demandez l\'écart entre les vis pour monter le vôtre.', base: '', ped: 'Plaque fournie. Montage inversé en option.', o: [109, 109, 109], frt: 'Le même support pour les deux, à gauche ou à droite.', e: ['fix', null, 'Un écran jusqu\'à 57 pouces, ou trois de 32 pouces.'] }, [['RSeat, fiche', 'https://www.rseat-europe.com/fr/simracing-rigs/evo/chassis-rseat-evo-gt-noir'], ['RSeat, la gamme EVO (en anglais)', 'https://www.rseat-europe.com/simracing-rigs/evo'], ['Driftshop, dimensions (en anglais)', 'https://www.driftshop.com/rseat-evo-gt-black-cockpit.html']]);
  add('RSeat A1 PRO', '≈ 670 à 840 €', 'L\'aluminium de RSeat, en GT ou en Formule.', 'Profilé de 160 mm. Prix de la version Formule ; la GT vaut 770 €. Garantie 5 ans.', { L: '143', l: '76', dim: '60 à 67 kg.', nm: 35, plus: 1, tags: ['form'], vendu: 'Au choix : sans siège, ou avec un Sparco à 685 €', change: 'Oui, baquet avec vis écartées de 285 à 295 mm. Glissière incluse.', base: '', ped: 'Capteur de pression ou hydraulique.', o: [139, 139, 139], frt: 'Le même kit pour les deux, à gauche ou à droite.', e: ['fix', null, 'Un écran jusqu\'à 57 pouces.'] }, [['RSeat, fiche', 'https://www.rseat-europe.com/fr/simracing-rigs/a1/a1-pro-formula-rouge'], ['RSeat, fixation du siège (en anglais)', 'https://www.rseat-europe.com/a1-pro-formula-black'], ['RSeat, accessoires A1', 'https://www.rseat-europe.com/fr/upgrades-accessories/a1-accessories']]);
  add('Playseat Challenge X', '≈ 290 €', 'Il se plie et se range en quelques secondes.', 'Pour un petit logement ou un salon. 12 kg.', { L: '140', l: '60', dim: 'Déplié. Hauteur 105 cm.', tags: ['pli'], vendu: 'Oui, siège en toile intégré', change: 'Non, le siège fait partie du cockpit.', base: 'Pas de chiffre trouvé. Réservez-le aux volants à courroie et aux petites bases.', ped: 'Pédalier léger.', o: [0, null, null], frt: 'Aucun support de la marque trouvé.', e: EPS }, [['Playseat, fiche (en anglais)', 'https://www.playseat.com/en-us/products/playseat-challenge-x'], ['HomeRacing, la gamme Playseat', 'https://homeracing.fr/playseat-avis-tour-dhorizon-de-la-marque-specialiste-en-cockpit/'], PSE]);
  add('Playseat Evolution Pro', '≈ 335 à 400 €', 'Le classique : un vrai fauteuil sur un châssis simple.', 'Le dossier se rabat, mais il ne se plie pas.', { L: '130', l: '50', dim: 'Hauteur 98 cm. 21 kg.', vendu: 'Oui, siège inclus', change: 'Pas prévu par la marque.', base: 'Aucune consigne direct drive de Playseat. Simulateur-Racing le conseille jusqu\'à 10 à 12 Nm.', ped: 'Pas de limite affichée.', o: [50, null, null], frt: 'Aucun support de la marque trouvé.', e: EPS }, [['Simulateur-Racing, la gamme Playseat', 'https://www.simulateur-racing.com/meilleur-cockpit-playseat/'], ['HomeRacing, la gamme Playseat', 'https://homeracing.fr/playseat-avis-tour-dhorizon-de-la-marque-specialiste-en-cockpit/'], PSE]);
  add('Playseat Trophy', '≈ 600 €', 'Très léger, confortable, prévu pour le direct drive.', 'Une seule personne le porte. Il ne se plie pas.', { L: '140', l: '58', dim: 'Hauteur 100 cm. 16 kg.', vendu: 'Oui, siège intégré', change: 'Non, le siège fait partie du cockpit.', base: 'Recommandé pour le direct drive par Playseat, sans chiffre.', ped: 'Capteur de pression jusqu\'à 100 kg.', o: [59, 59, 59], frt: 'Le même support pour les deux.', e: EPS }, [['Playseat, fiche (en anglais)', 'https://www.playseat.com/en-us/products/playseat-trophy-black'], ['Playseat, support levier et frein à main (en anglais)', 'https://playseat.com/products/playseat-trophy-gearshift-and-handbrake-holder'], ['HomeRacing, la gamme Playseat', 'https://homeracing.fr/playseat-avis-tour-dhorizon-de-la-marque-specialiste-en-cockpit/'], PSE]);
  add('Playseat Formula Instinct', '≈ 600 à 640 €', 'Pour rouler allongé, comme en Formule 1.', 'Position Formule uniquement.', { L: '150', l: '87', dim: 'Hauteur 60 cm. 23 kg.', tags: ['form'], vendu: 'Oui, siège inclus', change: 'Non, le siège fait partie du cockpit.', base: 'Annoncé prêt pour le direct drive, sans chiffre.', ped: 'Pas de limite affichée.', o: [null, null, null], levt: 'Aucun support trouvé : en Formule, on change les vitesses au volant.', frt: 'Aucun support trouvé.', e: EPS }, [['HomeRacing, la gamme Playseat', 'https://homeracing.fr/playseat-avis-tour-dhorizon-de-la-marque-specialiste-en-cockpit/'], ['SimRacerZone, dimensions (en anglais)', 'https://simracerzone.com/collections/playseat'], PSE]);
  add('Next Level Racing GTLite Pro', '≈ 330 €', 'Le pliable qui accepte un petit direct drive.', 'Roulettes, sangles anti-flexion. Boîte et frein à main en même temps.', { L: '176', l: '87 à 93', dim: 'Déplié. Hauteur 105 cm environ.', nm: 13, tags: ['pli'], vendu: 'Oui, siège intégré', change: 'Non, le siège fait partie du cockpit.', base: '', ped: 'Pas de limite affichée.', o: [0, 0, 0], levt: 'Bras fourni, des deux côtés.', frt: 'Plaque fournie : les deux ensemble.', e: ENL }, [['Next Level Racing, fiche (en anglais)', 'https://nextlevelracing.com/products/gtlite-pro-carbon-grey-edition/'], ['Traxion, le test (en anglais)', 'https://traxion.gg/next-level-racing-gtlite-pro-review-a-step-up-for-entry-level-sim-racing-rigs/'], ['Adapt Network, le test et les dimensions (en anglais)', 'https://www.adaptnetwork.com/adventure/sim-racing/next-level-racing-gt-lite-pro-foldable-cockpit-review/'], NLP]);
  add('Next Level Racing GTtrack', '≈ 800 €', 'Tout est dans le carton : siège, supports, harnais, roulettes.', 'Acier. Châssis sans siège : environ 565 à 600 €.', { L: '138 à 140', l: '55 à 60', dim: 'Hauteur 120 cm. 48 kg.', vendu: 'Oui, siège inclinable inclus', change: 'Oui avec la version sans siège : ses équerres prennent les baquets à fixation latérale.', base: 'Donné pour les grosses bases direct drive, sans chiffre.', ped: 'Pédaliers à capteur de pression. Pas de limite affichée.', o: [0, 0, 0], e: ENL }, [['JVTech, le test', 'https://www.jeuxvideo.com/news/1280643/test-du-cockpit-next-level-racing-gttrack-serieux-et-evolutif.htm'], ['Son-Vidéo, fiche technique', 'https://www.son-video.com/article/365-sieges-simulation-auto/next-level-racing/gttrack'], ['Top Achat, châssis sans siège', 'https://www.topachat.com/pages/detail2_cat_est_gaming_puis_rubrique_est_wg_pcvol_puis_ref_est_in20019246.html'], NLP]);
  add('Next Level Racing F-GT Elite', '≈ 1 100 €', 'GT, Formule ou position mixte, en aluminium.', 'JVTech l\'aime mais le juge environ 40 % plus cher que ses rivaux.', { L: '120', l: '70', dim: 'Hauteur 84 cm. 57 kg.', tags: ['form'], vendu: 'Non', change: baquet, base: 'Pas de limite trouvée. Version à fixation de façade ou de côté : 1 250 €.', ped: 'Plaque réglable. Pas de limite affichée.', o: [0, 0, 0], e: ['fix', 279, 'Un écran de 27 à 43 pouces, ou ultra large jusqu\'à 49. Pied séparé jusqu\'à 65 pouces : environ 300 €.'] }, [['JVTech, le test', 'https://www.jeuxvideo.com/high-tech/tests/test-1742700.htm'], ['SuperChicane, la gamme Elite', 'https://superchicane.fr/next-level-racing-tout-sur-la-gamme-elite-en-profile-daluminium/'], ['Next Level Racing, support d\'écran', 'https://nextlevelracing.com/products/elite-direct-monitor-mount-black-edition/?lang=fr']]);
  add('Next Level Racing F-GT Elite 160', '≈ 1 300 €', 'Le sommet de la marque, en profilé de 160 mm.', 'GT, Formule, position mixte ou camion.', { L: '136', l: '84', dim: 'Hauteur 94 cm. 60 kg.', tags: ['form'], vendu: 'Non', change: baquet, base: 'Pas de limite trouvée. Montage en façade ou de côté inclus.', ped: 'Pas de limite affichée.', o: [0, 0, 0], levt: 'Support annoncé par SuperChicane.', e: ['fix', 279, 'Un écran de 27 à 43 pouces, ou ultra large jusqu\'à 49. Pied séparé jusqu\'à 65 pouces : environ 300 €.'] }, [['SuperChicane, la gamme Elite', 'https://superchicane.fr/next-level-racing-tout-sur-la-gamme-elite-en-profile-daluminium/'], ['Materiel.net, fiche', 'https://www.materiel.net/produit/202307040113.html'], ['Next Level Racing, support d\'écran', 'https://nextlevelracing.com/products/elite-direct-monitor-mount-black-edition/?lang=fr']]);
  add('GT Omega PRIME Lite-R', '≈ 220 à 250 €', 'L\'aluminium au prix d\'un pliable.', 'Profilé de 40 mm, étroit et léger.', { L: '137', l: '58', dim: 'Hauteur 80 cm. 25 kg.', vendu: 'Non', change: baquet, base: 'Pour les volants à courroie et les petits direct drive selon la marque. Un acheteur roule à 8 Nm sans souci.', ped: 'Un frein à 200 kg fait légèrement grincer la plaque, selon un acheteur.', o: [40, null, null], levt: 'Prix du support PRIME Lite : vérifiez qu\'il va sur le Lite-R.', frt: 'Pas confirmé pour ce modèle.', e: ['pied', 180, 'Un écran, transformable en trois : 95 € de plus.'] }, [GTP, GTE, ['GT Omega, fiche et avis d\'acheteurs (en anglais)', 'https://www.gtomega.co.uk/products/prime-lite-r']]);
  add('GT Omega PRIME Lite', '≈ 420 à 490 €', 'Le milieu de gamme en aluminium.', 'Profilé de 80 mm, 200 kg de charge.', { L: '137', l: '68', dim: 'Hauteur 77 cm. 30 kg.', vendu: 'Non', change: baquet, base: 'Pas de chiffre de la marque.', ped: 'Plaque réglable en hauteur, distance et angle.', o: [0, 25, 25], frt: 'Prix du support pour frein à main Fanatec.', e: ['fix', 190, 'Un écran, transformable en trois : 95 € de plus.'] }, [GTP, ['GT Omega, fiche (en anglais)', 'https://www.gtomega.eu/collections/best-sellers/products/prime-lite-cockpit'], ['GT Omega, support de frein à main (en anglais)', 'https://www.gtomega.eu/products/fanatec-handbrake-mount'], GTE]);
  add('GT Omega PRIME', '≈ 625 à 700 €', 'Pour les grosses bases, selon la marque.', 'Profilé de 160 mm. SimRaceReviews note quelques vibrations autour de 18 Nm.', { L: '137', l: '68', dim: 'Hauteur 79 cm. 45 kg.', vendu: 'Non', change: baquet, base: 'Pas de chiffre de la marque. SimRacingSetup le donne pour 25 Nm.', ped: 'Plaque réglable en hauteur, distance et angle.', o: [0, 25, 25], frt: 'Prix du support pour frein à main Fanatec.', e: ['fix', 190, 'Un écran, transformable en trois : 95 € de plus.'] }, [['SimRaceReviews, le test (en anglais)', 'https://simracereviews.com/reviews/gt-omega-prime-cockpit/'], ['SimRacingSetup, tableau comparatif (en anglais)', 'https://simracingsetup.com/product-guides/sim-racing-cockpit-comparison/'], GTP, GTE]);
  add('Fanatec CSL Cockpit V1.5', '≈ 250 €', 'Compact et abordable, surtout si vous êtes en Fanatec.', 'Aluminium et acier.', { L: '133', l: '66', dim: '20 kg.', nm: 25, vendu: 'Non', change: 'Oui, la plupart des sièges de course courants, en position GT.', base: 'Annoncé pour les bases Fanatec. Pour une autre marque, vérifiez le perçage.', ped: 'Plaque prévue pour les pédaliers Fanatec à capteur de pression.', o: [70, 70, 70], levt: 'Prévu pour les leviers Fanatec.', frt: 'Le frein Fanatec se fixe sur le côté du levier ClubSport.', e: ['fix', 140, 'Un écran jusqu\'à 34 pouces, ou ultra large jusqu\'à 49. Pied séparé jusqu\'à 60 pouces : 250 €.'] }, [['Fanatec, dimensions (en anglais)', 'https://help.fanatec.com/hc/en-us/articles/30312079952401-What-are-the-dimensions-width-length-height-weight-of-the-CSL-Cockpit'], ['The French SimRacer, l\'avis (en anglais)', 'https://thefrenchsimracer.com/en/blogs/reviews/fanatec-csl-cockpit-v1-5-review'], ['Fanatec, support levier et frein à main (en anglais)', 'https://www.fanatec.com/eu/en/p/sim-racing-accessories/csl_c_sh/csl-cockpit-shifter-holder'], ['Fanatec, support d\'écran (en anglais)', 'https://www.fanatec.com/eu-en/accessories/cockpit-accessories/csl-cockpit-monitor-holder'], ['GTPlanet, la limite de 25 Nm (en anglais)', 'https://www.gtplanet.net/fanatec-reveals-new-400-csl-cockpit-20240404/']]);
  add('Fanatec ClubSport GT Cockpit', '≈ 715 à 920 €', 'Se règle sans outil, avec le support d\'écran inclus.', 'Tubes d\'acier de 50 mm. SimRacerGear trouve que le support de boîte bouge un peu.', { L: '168', l: '78', dim: 'Hauteur 73 cm.', vendu: 'Non', change: 'Oui. Siège Fanatec en option, ou celui de votre choix.', base: 'Prévu pour les grosses bases direct drive, sans chiffre de la marque.', ped: 'Pédaliers à forte pression. Pas de limite affichée.', o: [170, 170, 170], frt: 'Le même support pour les deux. Le frein Fanatec V2 seul demande un perçage.', e: ['fix', 0, 'Un écran de 32 à 49 pouces. Pied séparé jusqu\'à 65 pouces : 330 €.'] }, [['The French SimRacer, l\'avis (en anglais)', 'https://thefrenchsimracer.com/en/blogs/reviews/fanatec-clubsport-gt-cockpit-review'], ['SimRacerGear, le test (en anglais)', 'https://simracergear.com/en/products/fanatec-clubsport-gt-cockpit/'], ['Fanatec, support levier et frein à main (en anglais)', 'https://www.fanatec.com/eu/en/p/sim-racing-accessories/crd-9900023-ww/gt-cockpit-shifter-mount-left-black'], ['Fanatec, pied d\'écran (en anglais)', 'https://www.fanatec.com/eu/en/p/cockpits/crd-9060002-ww/gt-cockpit-monitor-stand-white']]);
  add('Simgasm Hobby', '≈ 250 à 290 €', 'Petit, en aluminium, avec le bras de boîte fourni.', 'Profilé de 40 mm. Garantie 2 ans.', { L: '127 à 130', l: '50 à 58', dim: '20 kg.', nm: 16, vendu: 'Non', change: baquet + ' Glissière en option.', base: '', ped: '150 kg de freinage.', o: [0, 0, null], levt: 'Bras latéral fourni.', frt: 'Sur ce même bras. Les deux ensemble : pas confirmé.', e: ['fix', 119, 'Un écran. Trois écrans : environ 200 à 220 €.'] }, [['Simgasm, fiche (en anglais)', 'https://simgasm.com/products/hobby-racing-simulator-silver'], ['Simgasm, support d\'écran (en anglais)', 'https://simgasm.com/products/simgasm-integrated-single-monitorstand']]);
}

/* Écran et vérins */
const EV_CAS = [
  ['Vibreurs seulement', 'Les deux marchent. Le cockpit ne se déplace pas.'],
  ['Le siège seul', 'Fixé au châssis ou sur pied : le châssis reste immobile.'],
  ['Tout le cockpit, vérins à petite course (50 mm ou moins)', 'Pied séparé conseillé. Fixé possible si l\'écran est léger.'],
  ['Tout le cockpit, vérins à grande course (100 mm et plus)', 'Pied séparé. Un pilote équipé en 150 mm trouvait l\'écran fixé inconfortable à pleine force.'],
  ['Plateforme qui pivote ou à six axes', 'Suivez la marque. DOF Reality vend un support fixé, pour un écran de 15 kg au plus.'],
  ['Casque VR', 'La question ne se pose plus.'],
];
const EV_PC = [
  ['Pied séparé', ['L\'image ne tremble pas : on lit mieux la corde et le freinage.', 'Vos écrans ne prennent pas les secousses.', 'Leur poids ne compte pas dans la charge des vérins.', 'Écrans plus grands possibles.'], ['Le cockpit bouge par rapport à l\'image : la distance et l\'angle varient un peu.', 'Il faut de la place au sol, et refaire l\'alignement si le cockpit glisse.']],
  ['Fixé au cockpit', ['L\'écran reste à la même distance de vos yeux.', 'Moins de place au sol.', 'Un des trois pilotes l\'a préféré en rallye : l\'image saute avec la voiture.'], ['L\'image bouge sans arrêt, ce qui peut gêner.', 'Les secousses fatiguent l\'écran et ses fixations.', 'Du poids en plus, en hauteur : le cockpit bascule plus facilement.']],
];
const EV_COMMENT = [
  'Assis, faites bouger les vérins au maximum depuis leur logiciel, tout doucement. Mesurez jusqu\'où avance le cockpit.',
  'Laissez au moins cette distance, plus quelques centimètres, entre le cockpit et le pied, l\'écran et les murs.',
  'Le pied ne doit pas toucher le cockpit. Prenez-le assez large pour passer autour du châssis.',
  'Marquez au sol la place du cockpit et du pied avec du ruban adhésif : sur du parquet, un cockpit à vérins se déplace.',
  'Laissez du mou à tous les câbles entre le cockpit et le reste.',
  'Écran fixé malgré tout ? Support court et rigide, écran léger, et vérins réglés plus doucement. Ajoutez le poids de l\'écran et du support à la charge à porter.',
  'Dans le jeu, baissez les mouvements de caméra : vos vérins font déjà bouger la tête.',
];
const SRC_EV = [['Inside Sim Racing, écran fixé ou séparé, le test (en anglais)', 'https://isrtv.com/motion-rig-monitors-attached-vs-detached-tested/'], ['Race@Home, trois écrans et des vérins (en anglais)', 'https://blog.raceathome.co.uk/post/how-to-mount-triple-screens-with-a-motion-rig'], ['Full Push, le conseil de Next Level Racing (en anglais)', 'https://fullpush.com/en-us/blogs/news/sim-racing-monitor-stand-triple-screen-guide'], ['OverTake, l\'avis de ceux qui en ont (en anglais)', 'https://www.overtake.gg/threads/static-or-moving-monitors-for-motion.186472/'], ['DOF Reality, support d\'écran (en anglais)', 'https://dofreality.com/faq/']];

/* Cockpits et vérins : [statut, nombre, détail, sources]. o = oui, k = oui avec un kit, a = annoncé, d = à demander, n = non */
const SMR = ['Simrig, liste des cockpits compatibles (en anglais)', 'https://www.simrig.se/documentation/motion-system/rig-compatibility.html'];
const TRM = ['Trak Racer, pattes pour 2, 3 ou 4 vérins D-BOX (en anglais)', 'https://trakracer.com/products/tr-move-universal-brackets-for-2-3-or-4-d-box-g5-motion-kit'];
const NLM = ['Next Level Racing, plateforme Motion Plus (en anglais)', 'https://support.nextlevelracing.com/hc/en-us/articles/13018614173199-Motion-Plus-Platform-NLR-M007'];
const DRX = ['Oplite, vérins DRX PRO', 'https://oplitegames.com/fr-be/pages/drx-v2'];
const VER_ETAT = { o: 'Oui', k: 'Oui, avec un kit', a: 'Annoncé pour 2027', d: 'À demander', n: 'Non' };
const S4 = 'Simrig l\'inscrit dans sa liste, pour ses kits de 4 vérins.';
const VER = {
  'Oplite Nitrokart': ['n', '', 'Simrig le classe non compatible.', [SMR]],
  'Oplite GT3 Superfast V2': ['n', '', 'Simrig classe le GT3 Superfast non compatible.', [SMR]],
  'Oplite GTR S8 Infinity': ['a', '4', 'Oplite prépare ses propres vérins, avec une plateforme pour la S8. Simrig, lui, le classe non compatible.', [DRX, SMR]],
  'Oplite R8 Fury': ['o', '4', 'Oplite l\'annonce prévu pour des vérins, et Simrig le confirme. Avec Simrig, prenez la fixation « 20x20 ».', [SMR, DRX]],
  'Trak Racer TR40S': ['d', '4', 'Simrig accepte le TR40, mais ne cite pas le TR40S. Demandez avant d\'acheter.', [SMR]],
  'Trak Racer TR80S V6': ['o', '2, 3 ou 4', 'Avec les pattes D-BOX de la marque. Chez Simrig, 4 vérins sur profilés longs de 88 cm.', [TRM, SMR]],
  'Trak Racer TR120S V2': ['o', '2, 3 ou 4', 'Avec les pattes D-BOX de la marque. Chez Simrig, 4 vérins sur profilés longs de 88 cm.', [TRM, SMR]],
  'Trak Racer TR160 V5': ['o', '2, 3 ou 4', 'Trak Racer le vend aussi avec 4 vérins D-BOX. ' + S4, [TRM, SMR]],
  'Trak Racer TR8 Pro': ['k', '2, 3 ou 4', 'En tube : il faut la plateforme TR Move de la marque, ou le kit Simrig fait pour lui.', [TRM, SMR]],
  'Trak Racer TRX V2': ['k', '2, 3 ou 4', 'En tube : il faut la plateforme TR Move de la marque, ou le kit Simrig fait pour le TRX.', [TRM, SMR]],
  'Trak Racer TR200 Pro': ['d', 'non trouvé', 'Aucune liste trouvée ne le cite. Demandez à Trak Racer.', []],
  'Sim-Lab GT1 Evo': ['o', '4', S4, [SMR]],
  'Sim-Lab GT1 Pro': ['o', '4', S4, [SMR]],
  'Sim-Lab P1X Pro': ['o', '4', S4 + ' Prenez la fixation « EasyBracket », la seule qui va dessus.', [SMR]],
  'Sim-Lab P1X Ultimate': ['o', '4', S4, [SMR]],
  'RSeat RS1': ['k', '3 ou 4', 'RSeat vend un cadre et des vérins D-BOX faits pour lui.', [['RSeat, kit RS1 à 4 vérins (en anglais)', 'https://rseatamerica.com/index.php?route=product/product&product_id=78']]],
  'RSeat S1': ['k', '3 ou 4', 'Prévu pour des vérins D-BOX, avec un support en option.', [['Son-Vidéo, fiche du S1', 'https://www.son-video.com/article/accessoires-extras-accessoires-home-cinema/rseat/s1-siege-noir-structure-noir']]],
  'RSeat N1': ['o', '4', 'RSeat le vend aussi déjà équipé de 4 vérins D-BOX. ' + S4, [['RSeat, N1 à 4 vérins (en anglais)', 'https://www.rseat-europe.com/index.php?product_id=206&route=product/product'], SMR]],
  'RSeat B1': ['d', 'non trouvé', 'Aucun kit trouvé pour lui. Demandez à RSeat.', []],
  'RSeat P1': ['d', 'non trouvé', 'Aucun kit trouvé pour lui. Demandez à RSeat.', []],
  'RSeat EVO GT': ['d', 'non trouvé', 'Aucune liste trouvée ne le cite. Demandez à RSeat.', []],
  'RSeat A1 PRO': ['o', '4', S4, [SMR]],
  'Playseat Challenge X': ['n', '', 'Il se plie. Simrig exclut les châssis pliants.', [SMR]],
  'Playseat Evolution Pro': ['n', '', 'Simrig le classe non compatible.', [SMR]],
  'Playseat Trophy': ['k', 'non trouvé', 'Seulement avec la plateforme D-BOX de Playseat, vendue pour lui. Simrig le classe non compatible.', [['D-BOX, l\'accord avec Playseat (en anglais)', 'https://www.d-box.com/en/news/d-box-partners-with-playseat'], ['Annonce de la plateforme pour Trophy (en anglais)', 'https://www.ebay.ca/itm/256586800530'], SMR]],
  'Playseat Formula Instinct': ['n', '', 'Simrig le classe non compatible, et la plateforme D-BOX de Playseat ne le cite pas.', [SMR]],
  'Next Level Racing GTLite Pro': ['n', '', 'Il se plie. Simrig exclut les châssis pliants.', [SMR]],
  'Next Level Racing GTtrack': ['k', '1 ou 2 modules', 'Seulement avec les plateformes de la marque, qui se posent dessous (Motion Plus). Simrig le classe non compatible.', [NLM, SMR]],
  'Next Level Racing F-GT Elite': ['o', '4', S4 + ' Ou 1 à 2 modules Motion Plus de la marque.', [SMR, NLM]],
  'Next Level Racing F-GT Elite 160': ['o', '4', S4 + ' Ou 1 à 2 modules Motion Plus de la marque.', [SMR, NLM]],
  'GT Omega PRIME Lite-R': ['o', '4', S4 + ' Prenez la fixation « 20x20 ».', [SMR]],
  'GT Omega PRIME Lite': ['o', '4', S4, [SMR]],
  'GT Omega PRIME': ['o', '4', S4, [SMR]],
  'Fanatec CSL Cockpit V1.5': ['n', '', 'Simrig classe le CSL Cockpit non compatible.', [SMR]],
  'Fanatec ClubSport GT Cockpit': ['k', '4', 'Simrig vend un kit fait pour lui : trois barres à poser dessous.', [SMR]],
  'Simgasm Hobby': ['o', '4', 'Simgasm vend un jeu de 4 pattes pour vérins, valable sur toute sa gamme.', [['Simgasm, quels accessoires vont sur quel cockpit (en anglais)', 'https://simgasm.com/blogs/articles/which-simgasm-accessories-fit-the-hobby-club-sport-and-pro-cockpits-in-2026']]],
};

/* Place réelle du frein à main */
const FM_REEL = [
  ['Rallye', 'Volant, vitesses, frein à main', 'Deux grands leviers verticaux côte à côte, à la même hauteur. Celui des vitesses est à quelques centimètres du volant : il sert bien plus souvent.'],
  ['Drift', 'Volant, frein à main, vitesses', 'Un grand levier vertical entre le volant et les vitesses. On le tire en plein contre-braquage, donc au plus court.'],
  ['Voiture à palettes', 'Volant, frein à main', 'Pas de levier de vitesses : le frein à main prend la place, au plus près.'],
  ['Voiture de série', 'Volant, vitesses, frein à main', 'Le frein à main est bas, couché, entre les sièges.'],
];
const FM_FAIRE = [
  'Vous faites surtout du drift : frein à main entre le volant et les vitesses, la poignée un peu plus haut que le pommeau. Reculez les vitesses vers la hanche.',
  'Vous faites surtout du rallye : vitesses contre le volant, frein à main juste à droite, poignées à la même hauteur.',
  'Vous faites les deux : gardez l\'ordre du drift. En rallye, passez les vitesses avec les palettes si la voiture le permet, le frein à main reste au plus près.',
  'Sur un châssis en profilé, on échange les deux sans percer. Essayez chaque ordre une soirée avant de décider.',
  'Vérifiez volant braqué à fond : ni la main ni la jante ne doivent toucher un levier.',
];
const SRC_FM = [['CompleteCar, à bord d\'une Skoda Fabia R5 (en anglais)', 'https://www.completecar.ie/features/post/5531/Flat-out-in-Skodas-Fabia-R5'], ['Drifted, guide du frein à main hydraulique (en anglais)', 'https://www.drifted.com/hydraulic-handbrake/'], ['OnAllCylinders, qui cite aussi la place à côté ou derrière (en anglais)', 'https://www.onallcylinders.com/2025/10/08/hydraulic-handbrakes-101/'], ['Simgasm, disposition rallye et drift', 'https://simgasm.com/fr/blogs/articles/configurations-rally-et-drift-pour-le-montage-du-levier-de-vitesses-et-du-frein-a-main-fanatec-1']];

/* Vraies voitures : [titre, ce qu'il faut regarder, vidéos] */
const VRAIES = [
  ['Rallye', 'Où va la main droite avant une épingle ? Quel levier est le plus près du volant ?', [['3rQmJ848bo8', 'Thomas Chauffray', 'Rallye Côte Fleurie 2025, à bord d\'une Skoda Fabia Rally2', 'fr'], ['AMAvi9FqtTY', 'FFSA TV', 'Quentin Giordano en Hyundai i20 R5', 'fr'], ['pfz9i2Q_H-M', 'Hyundai Motorsport', 'Toutes les commandes d\'une voiture de rallye expliquées', 'en'], ['fJT-0G_G-gc', 'Hyundai Motorsport', 'Les secrets du frein à main par un pilote', 'en'], ['8BGXarvW65A', 'FIA World Rally Championship', 'Spéciale à bord, Rallye du Japon 2022', 'en'], ['YQAH62XLqdk', 'DirtFish', 'Le virage au frein à main, par une école de rallye', 'en']]],
  ['Drift', 'Combien de temps le frein à main reste-t-il tiré ? Que fait le volant pendant ce temps ?', [['A3_TdZQhk3s', 'James Deane', 'À bord en Formula Drift : le frein à main est entre le volant et les vitesses', 'en'], ['6_MrlqYpCso', 'Red Bull Driftbrothers', 'Le frein à main en drift : oui ou non ?', 'en'], ['n0JtgPPYTWM', 'Team O\'Neil', 'Lancer la glisse au frein à main', 'en']]],
  ['GT', 'Les mains quittent-elles le volant ? À quel moment le pilote freine-t-il ?', [['GkU0tnf7uG0', 'Alessio Clemente Picariello', 'Nordschleife en Porsche 911 GT3 R, vue du pilote', 'en'], ['hRk4bwLvI_8', 'Coach Dave Academy', 'Un tour de Spa en Ferrari 296 GT3, vue du pilote', 'en'], ['v28ViFthHTA', 'James Baldwin', 'Un relais aux 24 Heures de Spa, par un pilote venu du simracing', 'en']]],
  ['Formule 1', 'De combien tourne le volant ? Bien moins que dans une voiture de route.', [['gyPX2bBwQQU', 'FORMULA 1', 'La première pole d\'Isack Hadjar, Abu Dhabi 2026', 'en'], ['_xMS_SIcBpo', 'FORMULA 1', 'Un tour d\'Austin dans le casque du pilote', 'en'], ['69RtS31TSrM', 'FORMULA 1', 'Spa dans le casque de Fernando Alonso', 'en']]],
  ['Endurance', 'Que voit-on la nuit ? Comment gère-t-il les voitures plus lentes ?', [['lmuYjKSj_Do', 'FIA World Endurance Championship', 'Un tour du Mans de nuit en Ferrari Hypercar', 'en']]],
  ['Voitures de tourisme', 'Quel pied freine, et quand ?', [['cOjpHRwgG_k', 'CrawfordPhotography', 'Caméra aux pieds : le freinage pied gauche en BTCC', 'en']]],
];

/* Cockpits hors normes, deuxième vague. g : 1 = géants des constructeurs, 0 = passionnés */
EXTREMES.forEach(x => { x.g = 0; });
EXTREMES.unshift(
  { g: 0, nom: 'Le simulateur d\'un champion du monde', t: 'Naga Racing nous fait entrer chez un champion du monde.', v: ['m0y6kX0m5NI', 'Naga Racing', 'Il est champion du monde… Voici son simulateur.', 'fr'] },
  { g: 1, nom: 'Le monstre de Dallara', t: 'Six vérins plus longs qu\'un homme portent une cage de 4 mètres, avec l\'écran et le poste de pilotage dedans. Il pousse à plus de 2 g et bouge dans un volume de 8 × 8 × 6 mètres. Dallara y a mis au point sa Super Formula.', lien: ['La fiche technique, en anglais', 'https://www.mobilityengineeringtech.com/component/content/article/52110-replicating-the-racing-experience'], v: ['q8g9y4t4Mus', 'Alberto Naska ENG', 'À l\'essai chez Dallara', 'en'] },
  { g: 1, nom: 'La Mercedes entière dans une bulle', t: 'Une vraie voiture enfermée dans une capsule avec un écran à 360°. Le tout est posé sur six vérins, eux-mêmes sur un rail de 12 mètres.', lien: ['La présentation de Mercedes-Benz, en anglais', 'https://group.mercedes-benz.com/technology/innovation/development/driving-simulator.html'], v: ['wdGsJkYv__A', 'The Auto Channel', 'Le simulateur Mercedes-Benz en action', 'en'] },
  { g: 1, nom: 'La F1 au bout d\'un bras de robot', t: 'L\'institut Max Planck a assis le pilote au bout d\'un robot industriel à six axes. Le siège monte et descend d\'environ 1,50 mètre dans un virage.', lien: ['L\'histoire, en anglais', 'https://singularityhub.com/2010/10/26/want-a-great-formula-1-simulator-ride-this-robot-arm-video/'], v: ['8OucvUW9y6I', 'MPIRobotics', 'Le robot conduit une Ferrari', 'en'] },
  { g: 1, nom: 'Celui qui coûte des millions', t: 'Le simulateur d\'Ansible Motion : 16 ordinateurs, un écran courbe de 8 mètres et 11 axes de mouvement ou plus. Prix annoncé : 2,5 millions de livres, soit environ 3 millions d\'euros.', lien: ['L\'essai, en anglais', 'https://www.motoringresearch.com/car-news/driving-worlds-most-advanced-simulator/'] },
  { g: 1, nom: 'Le manège qui tourne sans fin', t: 'Le Force Dynamics 401cr pivote à 360° sans s\'arrêter : en tête-à-queue, vous tournez vraiment. À partir de 84 000 € environ, converti du dollar, sans les taxes ni le transport.', lien: ['Le prix et les mesures, en anglais', 'https://vanguardsimrigs.com/pages/force-dynamics-301-401cr-commercial'], v: ['KSw266RZaoI', 'DansGamingVan', 'Essai d\'un simulateur à 360°', 'en'] },
  { g: 1, nom: 'Le cockpit à 164 000 €', t: 'Un simulateur clé en main de Driven Dynamix, montré au Sim Gaming Expo 2025. Prix converti du dollar (175 000 $).', v: ['BNoC2aGBrzc', 'Inside Sim Racing', 'La visite avec son fabricant', 'en'] },
  { g: 0, nom: 'Six vérins faits par deux frères', t: 'Les Frères Poulain fabriquent leur simulateur à six vérins dans leur atelier : base en acier, cockpit perché dessus. La version atelier du monstre de Dallara, et c\'est français.', v: ['nSFEa25P4sw', 'Les Freres Poulain', '6 vérins, 1 cockpit : l\'assemblage', 'fr'] },
  { g: 0, nom: 'Le cockpit qui flotte', t: 'Naga Racing retourne chez un abonné passé à six axes de mouvement. Naga Racing lui attribue l\'idée du guidon de moto sur une base de volant.', v: ['gP_F8RrEy2k', 'Naga Racing', 'Visite d\'un setup à six axes', 'fr'] },
  { g: 0, nom: 'Le simulateur de Régis', t: 'Quatre vérins Qubic, pédalier Simucube et casque VR Pimax. Naga Racing en est à sa cinquième visite.', v: ['vxeP-UYr8no', 'Naga Racing', 'L\'essai du simulateur presque terminé', 'fr'] },
  { g: 0, nom: 'Huit moteurs dans un salon', t: 'Un cockpit à six axes, animé par huit servomoteurs, avec baquet Recaro et harnais. En rallye, ça secoue.', v: ['VbwGuZznCB4', 'Matthias Fulczyk', 'DiRT Rally 2.0 à la limite', 'en'] },
  { g: 0, nom: 'Une coque de F1 sur vérins', t: 'Un châssis en forme de Formule 1 posé sur une plateforme D-BOX, dans un studio de simracing.', v: ['RTelJp4Z1V8', 'THOMB', 'L\'installation de la F1', 'en'] },
);

/* Toutes les roues, marque par marque. dm null : diamètre non trouvé. prix null : prix en euros non trouvé */
{
  const maj = { 'CSL Elite WRC': [220], 'CS V2P': [249], 'KS': [209], 'CS Pro': [349], 'Neo X-330R': [300], 'GT Neo': [251], 'RS Round Wheel': [80] };
  ROUES.forEach(r => { if (maj[r.nom]) r.prix = maj[r.nom][0]; if (r.b === 'Moza') r.m = 'PC, PlayStation avec une base Moza sous licence'; });
  const F = 'https://www.fanatec.com/eu/en/c/steering-wheels', FS = 'https://thefrenchsimracer.com/en/collections/fanatec-steering-wheels', FC = 'https://simracingcockpit.gg/best-fanatec-wheel/', MZ = 'https://eu.mozaracing.com/collections/steering-wheel', SG = 'https://thefrenchsimracer.com/en/collections/simagic-simracing-steering-wheels', TH = 'https://shop.thrustmaster.com/fr_fr/products-steering-wheels/type/wheels.html', TK = 'https://support.thrustmaster.com/fr/kb/1801-fr/', CO = 'https://conspit.com/fr/products/', BS = 'https://www.bavariansimtec.com/', AS = 'https://www.asetek.com/simsports/product-category/steering-wheels/';
  const PS = 'PC, PlayStation selon la base', PX = 'PC, Xbox, PlayStation selon la base', MO = 'PC, PlayStation avec une base Moza sous licence', TT = 'PC, PlayStation ou Xbox selon la base', PC = 'PC';
  const a = (b, nom, dm, f, d, prix, m, t, u) => ROUES.push({ nom, b, dm, f, d, prix, m, t, u });
  a('Fanatec', 'CSL Elite Porsche Vision GT', 310, 'papillon', 'gt route', 350, PS, 'Le volant de Gran Turismo, avec palettes magnétiques. Pas de Xbox.', FC);
  a('Fanatec', 'ClubSport F1 Esports V2', 270, 'formule', 'formule', 240, PS, 'Une formule compacte, dont les palettes peuvent être changées. Pas de Xbox.', FC);
  a('Fanatec', 'ClubSport BMW M3 GT2 V2', 320, 'rond', 'gt rallye drift route', 320, PS, 'Réplique BMW en Alcantara, palettes magnétiques. Pas de Xbox.', 'https://simultimate.eu/product/fanatec-clubsport-bmw-m3-gt2-v2-wheel/');
  a('Fanatec', 'ClubSport RS', 320, 'rond', 'gt rallye drift route', 330, PS, 'Rond en cuir, façade en carbone.', 'https://simline.eu/en/fanatec-steering-wheels/fanatec-clubsport-bmw-m3-gt2-v2');
  a('Fanatec', 'ClubSport GT3 pour Xbox', 318, 'papillon', 'gt', 390, PX, 'Forme GT3 sur moyeu Xbox : on peut changer la jante plus tard.', 'https://www.fanatec.com/eu/en/c/steering-wheels/gt');
  a('Fanatec', 'ClubSport R330 V2 pour Xbox', 330, 'rond', 'rallye drift route', 450, PX, 'Grand rond sur moyeu Xbox, pour le rallye et le drift sur console.', F);
  a('Fanatec', 'ClubSport GT3 Endurance pour Xbox', 318, 'papillon', 'gt', 600, PX, 'Écran et molettes de GT3, avec la licence Xbox.', F);
  a('Fanatec', 'ClubSport Porsche 911 GT3 R V2 pour Xbox', 320, 'papillon', 'gt', 600, PX, 'Réplique Porsche avec la licence Xbox.', F);
  a('Fanatec', 'Podium Porsche 911 GT3 R', 320, 'papillon', 'gt', 650, PS, 'La même réplique sur moyeu Podium, plus rigide. Pas de Xbox.', F);
  a('Fanatec', 'Podium GT3 Endurance', 318, 'papillon', 'gt', 650, PS, 'Façade en carbone et écran. Tout se démonte et se remplace. Pas de Xbox.', 'https://www.fanatec.com/eu/en/p/steering-wheels/sw_p_gt3_e_qr2/podium-steering-wheel-gt3-endurance-qr2');
  a('Fanatec', 'Podium Monte Carlo Rally', null, 'rond', 'rallye drift', 700, PS, 'Rond avec le module de boutons Rally, à gros boutons.', 'https://simultimate.eu/en/configurator/fanatec');
  a('Fanatec', 'Podium BMW M4 GT3', 308, 'papillon', 'gt', 1500, PS, 'Le vrai volant de la voiture de course, qui marche aussi sur une base. Pas de Xbox.', FC);
  a('Fanatec', 'Podium Bentley GT3', 310, 'papillon', 'gt', 1500, 'PC, console à vérifier', 'Un vrai volant de GT3 lui aussi. Vu à 1 200 € en promotion fin 2026.', 'https://www.fanatec.com/eu/en/c/steering-wheels/gt');
  a('Moza', 'ESX', 280, 'rond', 'gt route', 139, 'PC et Xbox', 'Le seul volant Moza sous licence Xbox. Petit, il accepte une autre jante (voir les modules).', MZ);
  a('Moza', 'TSW Truck Wheel', 400, 'rond', 'route', 249, MO, 'Le volant de camion, aussi grand qu\'en vrai pour une voiture ancienne.', MZ);
  a('Moza', 'KS Pro', 300, 'papillon', 'gt formule', 349, MO, 'Le KS avec un écran de 2,99 pouces.', MZ);
  a('Moza', 'FSR2', 280, 'formule', 'formule', 639, MO, 'La formule haut de gamme : écran tactile de 4,3 pouces et six palettes.', MZ);
  a('Moza', 'Vision GS', 310, 'papillon', 'gt', 769, MO, 'Écran rond au centre. Il ne marche pas avec SimHub.', 'https://racingrigguide.com/blog/moza-steering-wheels-guide-2026');
  a('Moza', 'Lamborghini Revuelto', 340, 'papillon', 'route gt', 429, MO, 'Volant de route à méplat, sous licence.', MZ);
  a('Moza', 'Ford Mustang GTD', 330, 'papillon', 'route gt', 449, MO, 'Sorti en octobre 2026. Écran de 2,99 pouces.', MZ);
  a('Moza', 'Lamborghini Essenza SCV12', 310, 'papillon', 'gt', 1399, MO, 'Réplique de prestige avec écran de 4,3 pouces.', MZ);
  a('Moza', 'Porsche Mission R', 320, 'papillon', 'gt', 1399, MO, 'Grand écran OLED courbe de 5,4 pouces.', MZ);
  a('Simagic', 'Neo X-310G', 310, 'papillon', 'gt', 300, PC, 'La version GT du Neo X. La jante se change.', SG);
  a('Simagic', 'Neo X-330T', 330, 'rond', 'rallye drift route', 300, PC, 'Le rond simple du Neo X.', SG);
  a('Simagic', 'Neo X-350W', 350, 'rond', 'drift rallye route', 285, PC, 'Pensé pour le drift : grand et léger à lancer.', SG);
  a('Simagic', 'Zeus GT', 300, 'papillon', 'gt formule', 420, PC, 'Poignées interchangeables. Écran en option.', SG);
  a('Simagic', 'Zeus Formula', 280, 'formule', 'formule', 600, PC, 'La formule récente de la marque, écran selon le pack.', SG);
  a('Simagic', 'FX Pro', 290, 'formule', 'formule', 660, PC, 'Formule avec écran de 4,3 pouces. Génération précédente, épuisé lors du relevé.', SG);
  a('Simagic', 'KTM X-BOW GT2', 320, 'papillon', 'gt', 660, PC, 'Réplique sous licence.', SG);
  a('Simagic', 'Aston Martin Valkyrie', 320, 'papillon', 'gt', 955, PC, 'Réplique sous licence, le plus cher de la gamme.', SG);
  a('Thrustmaster', 'Ferrari 488 GT3', 310, 'papillon', 'gt', 250, TT, 'Les deux attaches sont dans la boîte : il va sur les anciennes bases comme sur T598 et T818.', 'https://shop.thrustmaster.com/fr_fr/ferrari-488-gt3-wheel-add-on.html');
  a('Thrustmaster', 'GT Wheel Add-On', 280, 'papillon', 'gt route', 250, 'PC et PlayStation', 'Le volant officiel Gran Turismo, molettes déjà réglées dans le jeu. T598 et T818 seulement.', 'https://traxion.gg/thrustmaster-gt-and-ferrari-sf-25-wheel-add-ons-set-to-launch-in-april/');
  a('Thrustmaster', 'EVO Racing 31U', 310, 'papillon', 'gt formule', 300, TT, 'La version en U de la gamme EVO. Jante et palettes se changent.', 'https://shop.thrustmaster.com/fr_fr/evo-racing-31u-leather.html');
  a('Thrustmaster', 'Formula Ferrari SF-25', 280, 'formule', 'formule', 400, TT, 'Réplique de F1 avec écran. T598 et T818 seulement.', 'https://superchicane.fr/thrustmaster-volants-ferrari-gran-turismo/');
  a('Thrustmaster', 'Formula Ferrari SF1000', null, 'formule', 'formule', 400, TT, 'La génération d\'avant, à visser : adaptateur nécessaire sur T598 et T818.', TK);
  a('Thrustmaster', 'Hypercar', null, 'papillon', 'route gt', 400, TT, 'Volant de voiture de sport de luxe. T598 et T818 seulement.', TH);
  a('Thrustmaster', 'TM Open Wheel', 280, 'papillon', 'formule gt', null, TT, 'Ancien modèle à visser, courant en occasion. Adaptateur sur T598 et T818.', 'https://www.thrustmaster.com/fr-fr/products/tm-open-wheel-add-on/');
  a('Logitech', 'RS Track Wheel', 290, 'papillon', 'gt formule', 80, 'PC, Xbox avec le moyeu Xbox, PlayStation avec une base PlayStation', 'La jante GT la moins chère. Il faut le moyeu RS Wheel Hub, en plus.', 'https://www.raceclutchcenter.com/blogs/news/review-logitech-rs50-rs-pedals');
  a('Logitech', 'RS Formula McLaren', null, 'formule', 'formule', 120, 'PC, Xbox avec le moyeu Xbox, PlayStation avec une base PlayStation', 'Jante formule, à monter sur le moyeu RS Wheel Hub, en plus.', 'https://www.raceclutchcenter.com/blogs/news/review-logitech-rs50-rs-pedals');
  a('Logitech', 'MOMO SIM GT 320', 320, 'rond', 'gt rallye drift route', 229, 'PC, Xbox avec le moyeu Xbox, PlayStation avec une base PlayStation', 'Fait main en Italie. Le vrai choix rallye chez Logitech. Moyeu RS en plus.', 'https://shop.momo.com/fr/volants-de-jeu/4030-sim-gt-320.html');
  a('Logitech', 'MOMO SIM GT-Racer 290', 290, 'papillon', 'gt formule', 229, 'PC, Xbox avec le moyeu Xbox, PlayStation avec une base PlayStation', 'La version GT de MOMO, 450 g. Moyeu RS en plus.', 'https://www.driftshop.fr/volant-momo-logitech-g-sim-gt-racer-290.html');
  a('Asetek', 'La Prima Formula', 290, 'formule', 'formule gt', 420, PC, 'L\'entrée de gamme, ouverte en bas. Souvent en forte promotion fin 2026.', 'https://simracingnerd.net/asetek-simsports-steering-wheels-for-sim-racing-comparison/');
  a('Asetek', 'Forte Formula', 290, 'formule', 'formule gt', 538, PC, 'Davantage de commandes. Vu à 377 € en promotion en décembre 2026.', 'https://boxthislap.org/asetek-racing-end-of-year-sale-2026/');
  a('Asetek', 'Forte Formula Pro', null, 'formule', 'formule gt', 665, PC, 'Prix calculé avec une TVA de 20 % : la marque l\'affiche 554 € hors taxes.', AS);
  a('Simucube', 'Valo GT-23', 320, 'papillon', 'gt', 905, PC, 'Sans fil. Version Simucube 3 : il faut le boîtier Link Hub, en plus.', 'https://gperformance.eu/products/simucube-valo-gt-23');
  a('Simucube', 'Tahko GT-21', 330, 'papillon', 'gt', 822, PC, 'Sans fil, en suédine. Prix relevé dans un guide de 2024, à revérifier.', 'https://simracingsetup.com/product-guides/best-simucube-compatible-steering-wheels/');
  a('Simucube', 'Tahko Round', null, 'rond', 'rallye drift route', 822, PC, 'La version ronde, en cuir. Prix relevé dans un guide de 2024, à revérifier.', 'https://simracingsetup.com/product-guides/best-simucube-compatible-steering-wheels/');
  a('Conspit', '280 FR', 280, 'formule', 'formule', 359, PC, 'Compact, ouvert en haut.', CO);
  a('Conspit', '310 Apex', 310, 'rond', 'gt route drift rallye', 359, PC, 'Rond avec écran, jante interchangeable. Sur une base Conspit, comptez 100 € de plus pour l\'attache.', 'https://lesmeilleursvolants.fr/conspit-310-apex/');
  a('Conspit', '300 GT', 300, 'papillon', 'gt formule', 449, PC, 'Carbone, 1 150 g et écran.', 'https://simracingcockpit.gg/conspit-290gp-300gt-max01-review/');
  a('Conspit', '290 GP', 290, 'formule', 'formule', 719, PC, 'Formule avec écran de 4,3 pouces.', CO);
  a('Conspit', 'Max 01', 304, 'formule', 'formule gt', 799, PC, 'Écran tactile, compatible SimHub.', CO);
  a('Conspit', 'PW1', 280, 'formule', 'formule', 1880, PC, 'Tout en carbone, le sommet de la gamme.', CO);
  a('BavarianSimTec', 'Alpha', 295, 'papillon', 'gt formule', 1095, 'PC, toutes les bases en USB', 'Aluminium, sans écran.', BS);
  a('BavarianSimTec', 'Delta PULSE', 295, 'formule', 'formule gt', 1195, 'PC, toutes les bases en USB', 'Sans écran et très léger : 1 230 g. Bon choix en VR.', 'https://gagaracing.com/articles/bavarian-delta-pulse-test-complet');
  a('BavarianSimTec', 'Delta PRO', 295, 'formule', 'formule gt', 1395, 'PC, toutes les bases en USB', 'Écran de 4,3 pouces et six palettes.', BS);
  a('BavarianSimTec', 'Delta PRO SC', 295, 'formule', 'formule gt', 1589, 'PC, bases Simucube 3', 'Le Delta PRO avec l\'attache Simucube Link, sans câble.', BS);
  a('BavarianSimTec', 'Omega PRO 2', 300, 'formule', 'formule', 1990, 'PC, toutes les bases en USB', 'Le plus cher. Gaga Racing l\'a testé et préfère le Delta.', 'https://gagaracing.com/articles/bavariansimtec-omegapro-v2-test-volant-formule');
}
Object.assign(ATTACHES, {
  Asetek: ['Une attache maison, sans câble', ['Les volants Asetek reçoivent le courant et les données par l\'attache : rien à brancher.', 'Un volant USB d\'une autre marque se monte avec un adaptateur, et son câble va au PC.', 'PC seulement.'], 'https://www.asetek.com/simsports/product/la-prima-gt-steering-wheel-black/'],
  Simucube: ['Deux générations différentes', ['Simucube 3 : attache Link, qui alimente le volant sans contact.', 'Tous les volants sans fil de la marque marchent sur Simucube 3, avec le boîtier Link Hub en plus.', 'Un volant vendu pour Simucube 3 sans batterie ne marche pas sur Simucube 2.', 'Les volants USB d\'autres marques restent utilisables. PC seulement.'], 'https://simracingmanual.com/hardware/simucube-link/'],
  Conspit: ['L\'attache est parfois en plus', ['Le 310 Apex est livré avec un adaptateur pour les autres marques. L\'attache des bases Conspit Ares se paie à part, 100 €.', 'Demandez au vendeur quelle attache est dans la boîte.', 'PC seulement.'], 'https://lesmeilleursvolants.fr/conspit-310-apex/'],
});

/* Modules : [famille, à quoi ça sert, [[nom, prix, texte, lien]]] */
const MODULES = [
  ['Le moyeu', 'C\'est le cœur : il se fixe sur la base, porte l\'électronique, et on visse la jante dessus. Une seule pièce chère, plusieurs jantes.', [
    ['Fanatec CSL Universal Hub V2', '≈ 170 €', 'L\'entrée de gamme. Boutons et palettes coulissent selon la taille de la jante. PC et PlayStation.', 'https://help.fanatec.com/hc/en-us/articles/43914984975889-Modular-Wheels-A-FAQ'],
    ['Fanatec ClubSport Universal Hub V2 pour Xbox', '≈ 340 €', 'Le seul moyeu Fanatec qui marche sur Xbox. Boutons et palettes magnétiques compris.', 'https://help.fanatec.com/hc/en-us/articles/43914984975889-Modular-Wheels-A-FAQ'],
    ['Fanatec Podium Hub', '≈ 270 €, vu à 185 €', 'Plus léger et plus rigide, mais nu : ni bouton ni palette. PC et PlayStation.', 'https://thefrenchsimracer.com/en/collections/fanatec-steering-wheels'],
    ['Simagic Neo X Hub', '≈ 215 €', 'Palettes en plus. Accepte les jantes Neo X, de 310 à 350 mm. PC.', 'https://thefrenchsimracer.com/en/collections/simagic-simracing-steering-wheels'],
    ['Logitech RS Wheel Hub', '≈ 139 € PC, 159 € Xbox', 'Obligatoire pour les jantes RS et MOMO. La version Xbox ouvre aussi la Xbox à une base PlayStation.', 'https://simracing-pc.de/en/2024/09/17/logitech-rs-wheel-hub-rs-wheel-rs-qr-adapter-and-new-logitech-x-momo-wheels/'],
    ['Asetek GT Button Box', '≈ 309 € La Prima, 381 € Forte', 'Boîtier complet avec palettes. La jante est en plus, environ 113 €. PC.', 'https://www.asetek.com/simsports/product-category/gt-button-boxes-and-rims/'],
    ['Thrustmaster EVO Racing Hub', 'Prix en euros non trouvé', 'Le cœur des volants EVO. Attention, son entraxe de 58 mm est propre à la marque : une jante Sparco ou MOMO ne se visse pas dessus.', 'https://superchicane.fr/thrustmaster-evo-racing/']]],
  ['Les boutons', 'Un module qui se glisse entre le moyeu et la jante. Utile si vous réglez l\'ABS ou l\'antipatinage en roulant.', [
    ['Fanatec Podium Button Module Endurance', '≈ 220 €', '12 boutons, molettes et petit écran. Jante percée en 6 × 70 mm, sur Podium Hub ou ClubSport Universal Hub V2.', 'https://www.fanatec.com/us/en/explorer/products/steering-wheel/podium-button-module-endurance/'],
    ['Fanatec Podium Button Module Rally', '≈ 270 €', 'Gros boutons faciles à trouver avec des gants. Mêmes moyeux.', 'https://simracingcockpit.gg/best-fanatec-wheel/'],
    ['Fanatec Button Cluster Pack', '≈ 40 €', 'Quelques boutons de plus sur un Podium Hub. La solution économique.', 'https://thefrenchsimracer.com/en/collections/fanatec-steering-wheels']]],
  ['Les palettes', 'Deux palettes passent les vitesses. Deux de plus, analogiques, servent d\'embrayage pour les départs, ou de frein à main.', [
    ['Fanatec ClubSport Magnetic Paddle Module', '≈ 110 €', 'Vitesses seulement, clic magnétique. Déjà monté sur le ClubSport Universal Hub V2.', 'https://thefrenchsimracer.com/en/collections/fanatec-steering-wheels'],
    ['Fanatec Podium Advanced Paddle Module', '≈ 200 €', 'Ajoute deux palettes analogiques : embrayage, frein et accélérateur, ou frein à main. Utile si vous ne pouvez pas utiliser les pédales.', 'https://www.simracingpicker.com/wheel-accessories/fanatec-podium-advanced-paddle-module'],
    ['Moza Paddles Add-on Kit', '≈ 42 €, converti du dollar', 'Fait passer le CS Pro de quatre à six palettes.', 'https://mozaracing.com/blogs/blog/moza-sim-racing-buying-guide-holiday-edition-2026']]],
  ['Les jantes seules', 'Elles changent la taille et la forme sans racheter l\'électronique.', [
    ['Jantes Fanatec ClubSport et Podium', '≈ 150 à 170 €', 'Rondes, GT ou anciennes, de 300 à 350 mm. Pour les moyeux Fanatec.', 'https://thefrenchsimracer.com/en/collections/fanatec-steering-wheels'],
    ['Jantes Moza pour ES, ES Lite et ESX', '≈ 49 € formule, 69 € ronde', 'La formule fait 280 mm, la ronde 12 pouces. La façon la moins chère de faire évoluer un R3 ou un R5.', 'https://simultimate.eu/en/brands/moza'],
    ['Jantes Simagic P-330R, P-325D, P-325C', '≈ 71 €', 'Pour le GT Pro Hub. Elles ne vont pas sur les Zeus.', 'https://thefrenchsimracer.com/en/collections/simagic-simracing-steering-wheels'],
    ['Jantes Conspit', '≈ 79 €', 'Pour le H.AO et la gamme Apex. Vérifiez la référence.', 'https://conspit.com/fr/products/']]],
  ['Marier deux marques', 'Des pièces pour monter une roue sur la base d\'une autre marque. Sur PC : la roue se branche en USB.', [
    ['Moza Universal Hub Kit', '≈ 55 €, converti du dollar', 'Une roue Moza sur la base d\'une autre marque, avec ses boutons.', 'https://simracingmanual.com/hardware/wheels/moza-porsche-mission-r/'],
    ['Logitech RS QR Adapter', '≈ 70 €', 'Une roue d\'une autre marque sur une base RS50 ou PRO. Percé en 70 et 50,8 mm.', 'https://simracing-pc.de/en/2024/09/17/logitech-rs-wheel-hub-rs-wheel-rs-qr-adapter-and-new-logitech-x-momo-wheels/'],
    ['Fanatec Wheel Hub', 'Prix non trouvé', 'Une roue USB d\'une autre marque sur une base Fanatec. PC seulement, aucun module possible.', 'https://help.fanatec.com/hc/en-us/articles/43914984975889-Modular-Wheels-A-FAQ'],
    ['Simagic MagLink', 'Selon la version', 'Une roue Simagic en USB sur une autre base. Les Zeus demandent le MagLink Pro.', 'https://racingrigguide.com/blog/simagic-sim-racing-guide']]],
];
const ENTRAXES = [['6 × 70 mm', 'MOMO, Sparco, OMP, Sabelt, NRG. Et Fanatec, Simucube, Moza CS Pro.', 'Le plus courant : visez celui-là.'], ['6 × 74 mm', 'Nardi, Personal.', 'Ne se visse pas sur du 6 × 70. Un adaptateur existe.'], ['3 × 50,8 mm', 'Beaucoup de volants de simulation USB.', 'Souvent percé en plus du 70 mm.'], ['58 mm', 'Thrustmaster EVO.', 'Propre à la marque.']];
const MONTER = ['Partez de votre base et de votre console : elles décident du moyeu. Sur Xbox chez Fanatec, un seul choix.', 'Choisissez la jante selon la discipline, puis vérifiez son entraxe avant de payer : 6 × 70 mm dans la plupart des cas.', 'Vérifiez que les palettes ressortent assez derrière la jante. Une jante creuse les éloigne, une jante large les cache.', 'Vissez en croix, à la main, puis serrez peu à peu. Mettez toutes les vis.', 'Tournez à fond des deux côtés, moteur faible, avant de rouler : aucun câble ne doit tirer.', 'Comparez avec la roue complète. Chez Fanatec, Podium Hub, module Endurance et jante GT3 font 640 € au détail, contre 650 € pour la roue montée.'];
const SRC_ROUES = [['Racing Rig Guide, la gamme Moza, guide d’achat sans essai (en anglais)', 'https://racingrigguide.com/blog/moza-steering-wheels-guide-2026'], ['Racing Rig Guide, la gamme Simagic, guide d’achat sans essai (en anglais)', 'https://racingrigguide.com/blog/simagic-sim-racing-guide'], ['Thrustmaster, compatibilité des volants', 'https://support.thrustmaster.com/fr/kb/1801-fr/'], ['Fanatec, volants modulaires (en anglais)', 'https://help.fanatec.com/hc/en-us/articles/43914984975889-Modular-Wheels-A-FAQ'], ['GSM Performance, entraxe MOMO et Nardi (en anglais)', 'https://gsmperformance.co.uk/customer-question-i-have-a-nardi-steering-wheel-can-i-use-a-momo-boss-kit/'], ['Patipatina, entraxe par marque (en anglais)', 'https://www.patipatina.com/steering-wheel-bolt-patterns-pcd/'], ['OverTake, guide des volants 2026 (en anglais)', 'https://www.overtake.gg/news/the-basic-sim-racing-wheel-guide-2026.4568/']];

/* ===== Suite : volants testés, marques, écosystèmes, accessoires, budget ===== */
Object.assign(SOURCES, {
  shn: { nom: 'Sim Racing Hub', url: 'https://www.simracinghub.nl/fr/', date: '2026' },
  srn: { nom: 'Sim Racing Nerd', url: 'https://simracingnerd.com/', date: '2026' },
  jvt: { nom: 'JVTech', url: 'https://www.jeuxvideo.com/high-tech/tests/test-2109585.htm', date: 'oct. 2026' },
  spc: { nom: 'SimRacing-PC', url: 'https://simracing-pc.de/en/', date: '2026', en: 1 },
  dsz: { nom: 'Dan Suzuki', url: 'https://dansuzuki.com/', date: '2026', en: 1 },
  trx: { nom: 'Traxion', url: 'https://traxion.gg/', date: '2026', en: 1 },
  twk: { nom: 'TweakTown', url: 'https://www.tweaktown.com/', date: 'mars 2026', en: 1 },
  car: { nom: 'CAR Magazine', url: 'https://www.carmagazine.co.uk/', date: 'déc. 2024', en: 1 },
  ggd: { nom: 'Git Gud Racing Academy', url: 'https://gitgudracingacademy.com/', date: 'nov. 2026', en: 1 },
  dle: { nom: 'Danny Lee', url: 'https://www.dannylee.co.uk/', date: '2026', en: 1 },
});
const CONSOLES_ROUE = {
  Fanatec: 'PlayStation : la licence est dans la base. Xbox : elle est dans la roue ou le moyeu. Il faut donc une base PlayStation et une roue Xbox pour jouer sur les deux.',
  Moza: 'PlayStation : seulement avec les bases R5S Pro et R16S Ultra. Xbox : seulement avec la roue ESX, sur les autres bases.',
  Simagic: 'PC seulement. Aucune roue ni base Simagic sous licence console.',
  Thrustmaster: 'La console dépend de la base : T598 en version PlayStation ou Xbox, T818 pour PC. Le GT Wheel Add-On ne va pas sur Xbox.',
  Logitech: 'PlayStation : la licence est dans la base. Xbox : elle est dans le moyeu RS version Xbox. Une base PlayStation avec ce moyeu fait les deux.',
  Asetek: 'PC seulement.', Simucube: 'PC seulement.', Conspit: 'PC seulement.',
};

BASES.push(
  { id: 'evou', nom: 'Simagic Alpha EVO Ultra', marque: 'Simagic', m: ['pc'], nm: 28, prix: 1045, note: '1 160 € hors promotion. Cockpit très rigide obligatoire.', avis: [
    ['bm', 1, 'Prix toujours très bien placé, même si l\'on paie des Nm que peu de gens utilisent.', 'https://boostedmedia.net/sim-racing/hardware-reviews/simagic/simagic-alpha-evo-direct-drive-wheel-bases-detailed-review/', 'oct. 2026'],
    ['dsz', 1, 'La base la plus impressionnante de la marque, noté 8,3 sur 10. Très rapide et très détaillée.', 'https://dansuzuki.com/vs/simagic-alpha-evo-ultra-vs-vnm-dd-premier/', 'mars 2026'],
    ['trx', .5, 'Excellente, mais démesurée pour la plupart des pilotes.', 'https://traxion.gg/simagic-alpha-evo-ultra-review-one-for-the-hardcore/', 'mars 2026'],
    ['twk', 1, 'Noté 95 sur 100. Bon prix, bonne fabrication.', 'https://www.tweaktown.com/reviews/11368/simagic-alpha-evo-ultra-28nm-wheelbase/index.html', 'mars 2026']], videos: [] },
  { id: 'pdd', nom: 'Fanatec Podium DD', marque: 'Fanatec', m: ['pc', 'xb'], nm: 25, prix: 1100, note: 'Remplace les DD1 et DD2. Pas de PlayStation. Rallonge de 10 cm fournie. Xbox avec une roue sous licence.', avis: [
    ['sc', .5, 'Finition de haut niveau, mais 25 Nm amplifient la moindre erreur de réglage. Difficile de sortir des réglages Fanatec.', 'https://superchicane.fr/test-du-fanatec-podium-dd-25-nm-de-couple/', 'nov. 2026'],
    ['shn', 1, 'Le retour réussi de Fanatec dans le haut de gamme. Agréable surtout quand on n\'utilise pas toute sa force.', 'https://www.simracinghub.nl/fr/fanatec-stage-dd-review-le-vaisseau-amiral-dont-fanatec-avait-besoin/', 'juil. 2026'],
    ['srn', 1, 'Prix agressif, bon niveau de détail. Réglages délicats.', 'https://simracingnerd.com/fanatec-podium-dd-avis/', 'fév. 2026'],
    ['spc', 1, 'Parmi les meilleures bases du moment, plus directe que les DD1 et DD2.', 'https://simracing-pc.de/en/2026/03/09/fanatec-podium-dd-25-nm-review/', 'mars 2026']], videos: [] },
  { id: 'r21', nom: 'Moza R21 Ultra', marque: 'Moza', m: ['pc', 'xb'], nm: 21, prix: 730, note: 'Xbox avec la roue Moza ESX.', avis: [
    ['spc', 1, 'Excellent rapport qualité-prix. Nettement au-dessus du reste de la gamme.', 'https://simracing-pc.de/en/2025/10/30/moza-racing-r21-and-r25-ultra-dd-wheel-bases-review/', 'oct. 2025'],
    ['srs', 1, 'Une très bonne option pour monter en puissance.', 'https://simracingsetup.com/review/moza-r25-ultra/', 'oct. 2025'],
    ['bm', .5, 'Beaucoup de force pour le prix, mais moins vive que des bases plus faibles entre 10 et 14 Nm.', 'https://boostedmedia.net/sim-racing/hardware-reviews/moza/moza-r21-ultra-direct-drive-wheel-base-detailed-review/', 'juil. 2026']], videos: [] },
  { id: 'r25', nom: 'Moza R25 Ultra', marque: 'Moza', m: ['pc', 'xb'], nm: 25, prix: 910, note: 'Xbox avec la roue Moza ESX. Cockpit très rigide obligatoire.', avis: [
    ['srs', 1, 'Gros progrès de sensations face aux anciennes bases Moza.', 'https://simracingsetup.com/review/moza-r25-ultra/', 'oct. 2025'],
    ['src', 1, 'Très vive, sans retard perceptible. Bien moins chère qu\'une Simucube 3 de même force.', 'https://simracingcockpit.gg/moza-r21-and-r25-ultra-review-high-end-direct-drive-wheelbases-tested/', 'oct. 2026'],
    ['bm', .5, 'Énorme force pour le prix, pas forcément le meilleur choix : moins vive que des rivales à force réduite.', 'https://boostedmedia.net/sim-racing/hardware-type/sim-racing-wheelbases/moza-r25-ultra-direct-drive-wheel-base-detailed-review/', 'juil. 2026']], videos: [] },
  { id: 'vnmp', nom: 'VNM Direct Drive Premier', marque: 'VNM', m: ['pc'], nm: 13, prix: 700, note: 'Marque vietnamienne, encore peu connue en France.', avis: [
    ['dsz', 1, 'Noté 8,4 sur 10, un peu mieux que la Simagic EVO Ultra dans son barème, pour bien moins cher.', 'https://dansuzuki.com/vs/simagic-alpha-evo-ultra-vs-vnm-dd-premier/', 'oct. 2025']], videos: [] },
);
PEDALES.push(
  { id: 'elv2', nom: 'Fanatec CSL Elite Pedals V2', marque: 'Fanatec', m: ['pc', 'ps', 'xb'], via: ['Fanatec'], prix: 300, frein: 'Capteur de pression, 90 kg', note: '3 pédales. Se posent aussi une par une, sans la platine.', avis: [
    ['srf', 1, 'Leur meilleur rapport qualité-prix chez Fanatec.', 'https://sim-racing.fr/pedalier-fanatec/', 'oct. 2025', 'guide d\'achat'],
    ['bm', 1, 'Très bon achat, et nettement mieux que les CSL Pedals à capteur. Plus facile à régler que le V3.', 'https://boostedmedia.net/sim-racing/hardware-reviews/fanatec/fanatec-csl-elite-v2-load-cell-pedals-detailed-review/', 'juil. 2026'],
    ['dle', 1, 'Le meilleur compromis de la gamme. Le V3 n\'apporte surtout qu\'un meilleur embrayage.', 'https://www.dannylee.co.uk/post/fanatec-csl-elite-v2-pedals-review', 'mai 2026']], videos: [] },
  { id: 'podsport', nom: 'Fanatec Podium Pedals Sport', marque: 'Fanatec', m: ['pc', 'ps', 'xb'], via: ['Fanatec'], lie: 1, prix: 600, frein: 'Capteur de pression, force selon les sources (150 à 200 kg)', cockpit: 1, note: '2 pédales. Platine en plus, 200 € : voir « Avant d\'acheter des Podium » plus bas.', avis: [
    ['jvt', 1, 'Dosage très fin au bord du blocage, réglages gardés même sur console. Il faut du temps pour le régler, et la platine porte la note à presque 800 €.', 'https://www.jeuxvideo.com/high-tech/tests/test-2109585.htm', 'oct. 2026']], videos: [] },
  { id: 'vxpro', nom: 'Simgrade VX-PRO', marque: 'Simgrade', m: ['pc'], prix: 480, frein: 'Capteur de pression, 200 kg', cockpit: 1, note: 'Prix pour 2 pédales. Existe en 3 pédales.', avis: [
    ['car', 1, 'Leur meilleur pédalier à ce prix. Notice à revoir.', 'https://www.carmagazine.co.uk/features/car-culture/simgrade-vx-pro-pedals-review/', 'déc. 2024'],
    ['bm', 1, 'Pas meilleur à conduire qu\'un Sprint, mais mieux conçu que tous ses rivaux.', 'https://boostedmedia.net/sim-racing/hardware-reviews/simgrade/simgrade-vx-pro-pedals-detailed-review/', 'oct. 2026'],
    ['dsz', 1, 'Toujours comme neuf après trois ans d\'usage. Très bon frein à deux étages.', 'https://dansuzuki.com/reviews/simgrade-vx-pro/', 'juil. 2026'],
    ['ggd', 1, 'Frein solide et prévisible, aussi rapide que son Ultimate+. Accélérateur un peu en retrait.', 'https://gitgudracingacademy.com/guides/simgrade-vx-pro-pedals-review/', 'nov. 2026']], videos: [] },
  { id: 'ultimate', nom: 'Heusinkveld Ultimate+', marque: 'Heusinkveld', m: ['pc'], prix: 1170, frein: 'Capteur de pression, 200 kg', cockpit: 1, note: 'Prix pour 2 pédales. Platine en plus. Cockpit très rigide obligatoire.', avis: [
    ['srn', 1, 'Finition parfaite et freinage très proche d\'une vraie voiture. Cher, support vendu à part.', 'https://simracingnerd.com/heusinkveld-sim-pedals-ultimate/', 'juil. 2025']], videos: [] },
);

/* Modèles qui existent mais sans test lu : [type, marque, nom, prix, machines, à savoir, lien] */
const TB = 'https://thefrenchsimracer.com/collections/bases-direct-drive', TP = 'https://thefrenchsimracer.com/collections/pedaliers-simracing';
const AUTRES = [
  ['b', 'Fanatec', 'CSL DD 5 Nm', 330, 'PC, Xbox avec une roue sous licence', 'La même base que la 8 Nm, sans le bloc d\'alimentation puissant, qui s\'ajoute ensuite.', TB],
  ['b', 'Fanatec', 'ClubSport DD, 15 Nm', 600, 'PC, Xbox avec une roue sous licence', 'La sœur de la DD+, sans PlayStation. Vue à 500 €.', TB],
  ['b', 'Fanatec', 'Gran Turismo DD Extreme, 18 Nm', 1100, 'PC, PlayStation, Xbox avec une roue sous licence', 'Le pack Gran Turismo autour de la DD+.', TB],
  ['b', 'Moza', 'R5S Pro, 6 Nm', 500, 'PC et PlayStation', 'Pack avec volant et pédales. Une des deux seules bases Moza pour PlayStation.', TB],
  ['b', 'Moza', 'R16S Ultra, 18 Nm', 700, 'PC et PlayStation', 'L\'autre base Moza pour PlayStation. 800 € avec le volant ES Pro.', TB],
  ['b', 'VNM', 'Élite, 18 Nm', 900, 'PC', 'Au-dessus de la Premier.', TB],
  ['b', 'VNM', 'Supreme, 25 Nm', 1200, 'PC', 'Cockpit très rigide.', TB],
  ['b', 'VNM', 'Xtreme, 32 Nm', 1390, 'PC', 'Cockpit très rigide.', TB],
  ['b', 'Sim-Lab', 'DDS26 TorqueSync', 1500, 'PC', 'Première série, en précommande.', TB],
  ['b', 'Sim-Lab', 'DDS39 TorqueSync', 2000, 'PC', 'Première série, en précommande.', TB],
  ['b', 'Simucube', '3 Ultimate, 35 Nm', 3150, 'PC', 'Le sommet du marché grand public.', TB],
  ['p', 'Fanatec', 'Podium Pedals, 3 pédales', 700, 'PC. Consoles avec une base Fanatec', 'Le même frein que le Sport et le Formula, avec un embrayage dont le point de patinage se déplace. En précommande lors du relevé.', 'https://www.fanatec.com/us/en/explorer/products/pedals/fanatec-podium-pedals-compared-3-pedal-set-vs-sport-vs-formula/'],
  ['p', 'Fanatec', 'ClubSport Pedals V3 Inverted', 430, 'PC. Consoles avec une base Fanatec', 'Frein et embrayage suspendus, comme en voiture de route. Des propriétaires sont partagés : certains apprécient, un autre ne le rachèterait pas.', 'https://www.simracingrecs.com/gear/fanatec-clubsport-pedals-v3-inverted'],
  ['p', 'P1Sim', 'Mistral', 650, 'PC', '2 pédales, capteur de 200 kg. Embrayage 250 € en plus.', TP],
  ['p', 'Simagic', 'P1000i, inversé', 645, 'PC', '3 pédales suspendues.', TP],
  ['p', 'Simagic', 'P2000 S200-RF, hydraulique', 730, 'PC', '2 pédales.', TP],
  ['p', 'SimRacing-Pro', 'GT-S', 725, 'PC', 'Frein pneumatique.', 'https://simracing-pro.com/product/srp-gt-s-pedals/'],
  ['p', 'SimRacing-Pro', 'GT-R V5', 974, 'PC', 'Frein pneumatique, 2 ou 3 pédales.', 'https://simracing-pro.com/product/srp-gt-r-sim-racing-pedal/'],
  ['p', 'Conspit', 'CPP EVO V2, hydraulique', 800, 'PC', '2 pédales. Vu à 700 €.', TP],
  ['p', 'Simgrade', 'R7 Spec C', 1060, 'PC', 'Haut de gamme de la marque, en rupture lors du relevé.', TP],
];

/* Roues en plus */
{
  const V = 'https://thefrenchsimracer.com/collections/volants-simracing', a = (b, nom, dm, f, d, prix, t, m = 'PC', u = V) => ROUES.push({ nom, b, dm, f, d, prix, m, t, u });
  const fs = 'https://thefrenchsimracer.com/collections/fanatec-steering-wheels';
  a('Fanatec', 'CSL Steering Wheel BMW', null, 'rond', 'gt rallye drift route', 160, 'L\'entrée de gamme ronde. Épuisé lors du relevé, courant en occasion.', 'PC, PlayStation selon la base', fs);
  a('Fanatec', 'ClubSport Formula V3 Red Bull', 290, 'formule', 'formule gt', 450, 'La Formula V3 aux couleurs de l\'écurie.', 'PC, PlayStation selon la base', fs);
  a('Fanatec', 'ClubSport Sparco GT pour Xbox', null, null, 'gt route', 450, 'Jante Sparco sur moyeu Xbox.', 'PC, Xbox, PlayStation selon la base', 'https://simrigbase.com/volants?page=3');
  a('Ascher Racing', 'McLaren Artura Sport', 300, 'papillon', 'gt formule', 800, 'La porte d\'entrée de la marque.');
  a('Ascher Racing', 'McLaren Artura Pro', 300, 'papillon', 'gt formule', 1130, 'Plus de commandes que le Sport.');
  a('Ascher Racing', 'McLaren Artura Ultimate', 300, 'papillon', 'gt formule', 1500, 'Le haut de gamme. Épuisé lors du relevé.');
  a('Cube Controls', 'F-PRO', null, 'formule', 'formule gt', 900, 'Fabrication italienne.');
  a('Cube Controls', 'Mercedes-AMG GT Edition', 320, 'papillon', 'gt', 955, 'Réplique sous licence. Épuisé lors du relevé.');
  a('Cube Controls', 'Phoenix Premium', null, null, 'gt formule', 1170, 'Existe aussi en Extreme, 1 430 €.');
  a('Cube Controls', 'Formula CSX-3', null, 'formule', 'formule', 1370, 'Formule avec écran.');
  a('GSI', 'GXL V2', 300, 'papillon', 'gt', 1280, '1 400 g selon Gaga Racing.');
  a('GSI', 'Formula Pro Elite V2', 300, 'formule', 'formule', 1660, 'Un classique du haut de gamme.');
  a('GSI', 'Artemis', 290, 'formule', 'formule', 1975, 'Très haut de gamme.');
  a('GSI', 'Hyper P1', null, 'formule', 'formule', 2050, 'Le plus cher de la marque.');
  a('LeoXZ', 'XF1 Ultimate', 295, 'formule', 'formule', 680, 'Bien moins cher que les autres marques spécialisées.');
  a('LeoXZ', 'XGT Ultimate', null, 'papillon', 'gt', 680, 'La version GT.');
  a('Simucube', 'Savu Sport SC3', 295, 'formule', 'formule gt', 898, 'Pour les bases Simucube 3.', 'PC, bases Simucube 3');
  a('Simucube', 'Savu Pro SC3', 295, 'formule', 'formule gt', 1258, 'Pour les bases Simucube 3. 1 750 g, attache comprise.', 'PC, bases Simucube 3');
  a('Sim-Lab', 'Porsche 911 RSR', null, 'papillon', 'gt', 2000, 'Réplique sous licence.');
  a('Sim-Lab', 'Mercedes-AMG F1', null, 'formule', 'formule', 2700, 'La réplique la plus chère du tableau.');
  a('VPG Sim', 'Porsche 911 Cup', null, 'papillon', 'gt', 1755, 'Réplique.');
  a('VPG Sim', 'Mission Sim', 290, 'formule', 'formule', 1755, 'Formule.');
  a('VPG Sim', 'Porsche 911 GT3 R Evo', null, 'papillon', 'gt', 1900, 'Réplique.');
  a('VPG Sim', 'Ford Mustang GT3', null, 'papillon', 'gt', 1900, 'Réplique.');
  a('Soelpec', 'Terra LX', null, null, 'gt formule', 1050, 'L\'entrée de gamme de la marque.');
  a('Soelpec', 'Spectra LT', null, null, 'gt formule', 1430, 'Sous le Spectra XR.');
  a('Soelpec', 'Spectra XR', 302, null, 'gt formule', 1800, 'Le haut de gamme.');
  a('Pokornyi', 'PGT Vector', null, null, 'gt', 1500, 'La marque vend aussi des plans et des pièces pour fabriquer son volant.');
  a('Pokornyi', 'HYP-R PRO', null, null, 'gt', 1630, 'En précommande lors du relevé.');
}
/* Tests : [verdict 1 / .5 / 0 / null (vidéo ou page non résumée), auteur, résumé, lien, langue] */
const TESTS = {
  'CSL Elite Porsche Vision GT': [[0, 'Sam et Flo', 'Bel objet de collection, mauvais volant de course : les pouces ne trouvent pas leur place. Noté 5,3 sur 10.', 'https://lesmeilleursvolants.fr/fanatec-csl-porsche-vision-gt/'], [.5, 'SuperChicane', 'Très beau, mais en dessous de leurs attentes.', 'https://superchicane.fr/test-video-fanatec-porsche-vision-g/'], [1, 'Sim-racing.fr', 'Bonne prise en main, à envisager en GT. Gêne aux pouces sur la durée.', 'https://sim-racing.fr/fanatec-porsche-vision-gt-test-avis/'], [.5, 'OC Racing', 'Amusant et rigide, mais l\'ergonomie passe après le style.', 'https://ocracing.com/reviews/fanatec-csl-elite-porsche-vision-gt-review/', 'en']],
  'CSL Steering Wheel GT3': [[1, 'SuperChicane', 'Leur meilleur achat chez Fanatec, avec la licence Xbox.', 'https://superchicane.fr/guide-dachat-quel-volant-fanatec-choisir/'], [1, 'Sim Racing Hub', 'À acheter sans hésiter pour le GT à petit prix. Noté 7,8 sur 10.', 'https://www.simracinghub.nl/fr/volant-fanatec-csl-gt3-review/']],
  'ClubSport Formula V3': [[1, 'SuperChicane', 'Leur nouvelle référence chez Fanatec : efficace, à un prix correct.', 'https://superchicane.fr/test-du-clubsport-formula-v3-enfin-un-volant-avec-ecran-chez-fanatec/']],
  'ClubSport Steering Wheel 320': [[1, 'SuperChicane', 'Leur choix polyvalent, à l\'aise en GT comme en rallye.', 'https://superchicane.fr/guide-dachat-quel-volant-fanatec-choisir/']],
  'Podium BMW M4 GT3': [[1, 'SuperChicane', 'Leur choix en haut de gamme.', 'https://superchicane.fr/guide-dachat-quel-volant-fanatec-choisir/']],
  'KS Pro': [[1, 'Gaga Racing', 'Écrase sa gamme de prix : écran, neuf molettes, vrais commutateurs.', 'https://gagaracing.com/articles/test-moza-ks-pro-volant-ecran-350-euros']],
  'GS V2P': [[1, 'HomeRacing', 'Convaincant en milieu de gamme, à l\'aise en GT et en formule. Un peu lourd et bruyant. Noté 7 sur 10.', 'https://homeracing.fr/test-du-moza-gs-v2p-une-option-gt-de-milieu-de-gamme-performante-et-abordable/'], [1, 'Sim-racing.fr', 'Très solide et bien fini.', 'https://sim-racing.fr/moza-gs-v2p-gt-test-avis/']],
  'CS V2P': [[1, 'Sim Racing Nerd', 'Excellent rapport qualité-prix. Un peu lourd : à éviter sur une petite base.', 'https://simracingnerd.com/moza-cs-v2p/'], [1, 'Sim-racing.fr', 'Très bonne qualité. Peu de commandes.', 'https://sim-racing.fr/moza-cs-v2p-test-avis/']],
  'CS Pro': [[1, 'SuperChicane', 'La roue ronde la plus complète de Moza, bien placée en prix. Arceau trop souple.', 'https://superchicane.fr/meilleur-volant-rallye/']],
  'FSR2': [[1, 'Sim-racing.fr', 'Très haut de gamme, évolution légère de l\'ancien FSR. Six palettes bien placées.', 'https://sim-racing.fr/moza-fsr2-test-avis/']],
  '310 Apex': [[1, 'Sam et Flo', 'Tout proche du sans-faute. L\'attache pour les bases Conspit se paie à part.', 'https://lesmeilleursvolants.fr/conspit-310-apex/'], [1, 'SuperChicane', 'Leur premier choix en rallye sur PC.', 'https://superchicane.fr/meilleur-volant-rallye/']],
  '300 GT': [[null, 'SuperChicane', 'Test en vidéo, dans leur liste des volants testés.', 'https://superchicane.fr/category/redac/les-tests/tests-volants/']],
  'Lamborghini Revuelto': [[null, 'SuperChicane', 'Test : pour qui, pour quoi ?', 'https://superchicane.fr/category/redac/les-tests/tests-volants/']],
  'EVO Racing 32R': [[.5, 'SuperChicane', 'Leur référence rallye chez Thrustmaster, avec une attache un peu souple.', 'https://superchicane.fr/meilleur-volant-rallye/']],
  'Alpha': [[1, 'Boosted Media', 'Bonne taille polyvalente, un peu plus étroit en main que les Delta.', 'https://boostedmedia.net/sim-racing/hardware-reviews/bavarian-simtec/bavariansimtec-alpha-delta-and-omega-pro/', 'en'], [null, 'Sam et Flo', 'Test complet.', 'https://lesmeilleursvolants.fr/bavarian-simtec-alpha-test/']],
  'Delta PULSE': [[null, 'Gaga Racing', 'Test complet, avec ses rivaux directs.', 'https://gagaracing.com/articles/bavarian-delta-pulse-test-complet']],
  'Omega PRO 2': [[.5, 'Gaga Racing', 'Le plus cher de la gamme, et pourtant il préfère le Delta.', 'https://gagaracing.com/articles/bavariansimtec-omegapro-v2-test-volant-formule']],
};
const VID_ROUES = {
  'Podium BMW M4 GT3': [['933BRz0HATw', 'SuperChicane', 'Test du volant BMW M4 GT3', 'fr'], ['H8DOm9JCvWY', 'Skywalker78 TV', 'Présentation et test du BMW M4 GT3', 'fr']],
  'ClubSport GT3 Endurance pour Xbox': [['zjVm7yBnmm8', 'Tidave de Montreuil', 'Présentation du ClubSport GT3 Endurance', 'fr']],
  'ClubSport Formula V3': [['NU8CLNJh90I', 'Franconen', 'Fanatec ClubSport Formula V3', 'fr']],
  'ClubSport GT3 pour Xbox': [['gvwdKz3UC8U', 'Franconen', 'La jante ClubSport GT3', 'fr']],
  'CSL Elite Porsche Vision GT': [['mP_FhuwhnT8', 'Digit Racing', 'Vision GT : tient-il ses promesses ?', 'en']],
  'KS': [['YN62p8ErYmw', 'SuperChicane', 'Test du KS de Moza Racing', 'fr']],
  'GS V2P': [['XGD2Ga36_fM', 'Serial Driver', 'Volants Moza FSR et GS : lequel choisir ?', 'fr']],
  'KS Pro': [['JTzVoOMpGQA', 'MakaRSR', 'J\'ai testé le Moza KS Pro', 'fr'], ['kdh5P-mVu-U', 'Bordeaux Team Racing', 'Moza KS Pro, comparé au KS', 'fr']],
  'FSR2': [['BUXtsLLpERI', 'MakaRSR', 'Volant Moza FSR2 : le test', 'fr']],
  '300 GT': [['Cz6s7NJ0I-k', 'Le Simracing de Mic', 'Conspit 300 GT : vraiment le meilleur ?', 'fr']],
  'Vision GS': [['-hOF_VVe6WQ', 'Sim Racing France', 'La vérité honnête sur le Moza Vision GS', 'fr']],
};
ROUES.forEach(r => { if (TESTS[r.nom]) r.te = TESTS[r.nom]; const v = [...(r.v ? [r.v] : []), ...(VID_ROUES[r.nom] || [])]; r.vs = v; });

/* Composer sa roue Fanatec */
const COMPO = [
  ['GT et endurance', 'PC, PlayStation', 'Podium Hub', 'Button Module Endurance', 'Advanced Paddle Module', 'GT3 ou GT3 Endurance, 318 mm', '≈ 790 à 840 € en pièces. La roue complète, avec tout cela, coûte 650 € : prenez-la.'],
  ['Rallye et drift', 'PC, PlayStation', 'Podium Hub', 'Button Module Rally', 'Magnetic Paddle Module', 'R330, 320 ou Sparco Rally', '≈ 800 € en pièces.'],
  ['Petit budget', 'PC, PlayStation', 'CSL Universal Hub V2', 'Déjà compris', 'Déjà comprises', 'Toute jante percée en 6 × 70 mm', '≈ 320 à 340 € avec une jante Fanatec.'],
  ['Toutes disciplines', 'PC, Xbox, PlayStation', 'ClubSport Universal Hub V2 pour Xbox', 'Déjà compris, module en option', 'Magnétiques, déjà comprises', 'Au choix', '≈ 490 à 510 €. Le seul moyeu Fanatec pour la Xbox.'],
  ['Route et anciennes', 'PC, PlayStation', 'CSL Universal Hub V2', 'Déjà compris', 'Déjà comprises', 'Classic 2, 350 mm', '≈ 320 €.'],
  ['Formule', 'Selon la roue', 'Aucun', 'Déjà compris', 'Déjà comprises', 'Aucune', 'N\'assemblez pas : une Formula V3 ou V2.5 X complète coûte 350 à 370 €.'],
  ['Une roue d\'une autre marque', 'PC seulement', 'Podium Hub ou Fanatec Wheel Hub', 'Ceux de la roue, en USB', 'Celles de la roue', 'Aucune', 'La base Fanatec ne donne de la force que si elle reconnaît un moyeu Fanatec.'],
];
const JANTES = [['ClubSport R330', '330 mm', 'Rallye, drift', 150], ['ClubSport 320, cuir', '320 mm', 'Toutes disciplines', 170], ['ClubSport 320 Alcantara', '320 mm', 'Toutes disciplines', 150], ['ClubSport GT, cuir ou Alcantara', 'Voir la fiche', 'GT, route', 150], ['ClubSport Classic 2', '350 mm', 'Route et anciennes', 150], ['ClubSport GT3', '318 mm', 'GT', 100], ['ClubSport GT3 Endurance', '318 mm', 'GT et endurance', 150], ['ClubSport Sparco GT', 'Voir la fiche', 'GT, route', 160], ['ClubSport Sparco Rally', 'Voir la fiche', 'Rallye', 160], ['Podium R300', '300 mm', 'GT, circuit', 170], ['Podium Porsche 911 GT3 Cup, cuir ou suédine', 'Voir la fiche', 'GT', 170]];
{ const i = MONTER.findIndex(t => t.startsWith('Comparez avec la roue complète')); MONTER[i] = 'Comparez avec la roue complète. Chez Fanatec, la Podium GT3 Endurance réunit moyeu, boutons, palettes avancées et jante pour 650 € ; les mêmes pièces au détail coûtent environ 840 €.'; }
MODULES.push(['Chez les autres marques', 'Les mêmes idées, avec d\'autres noms.', [
  ['Simube Powerlink USB QR2', '≈ 145 à 180 €', 'Attache pour base Fanatec avec le passage du câble USB, pour une roue d\'une autre marque.', 'https://thefrenchsimracer.com/collections/simracing-accessories'],
  ['LeoXZ QR2', '≈ 120 €', 'Attache côté volant, en trois versions.', 'https://thefrenchsimracer.com/collections/simracing-accessories'],
  ['VPG Duo-Mode Paddles', '≈ 183 €', 'Palettes d\'embrayage analogiques, pour les volants VPG.', 'https://thefrenchsimracer.com/collections/simracing-accessories'],
  ['Moza Multi-function Stalks', '≈ 215 €', 'Clignotants et essuie-glaces, pour le camion et la route.', 'https://thefrenchsimracer.com/collections/simracing-accessories'],
  ['Attache Asetek de BavarianSimTec', '≈ 150 €', 'Pour monter un volant BavarianSimTec sur une base Asetek.', 'https://thefrenchsimracer.com/collections/simracing-accessories']]]);

/* Rallonge */
const RALL_OUI = ['Vos coudes sont presque tendus alors que vos pieds sont bien placés : le volant est trop loin.', 'La base touche l\'écran, ou l\'empêche de venir assez près.', 'Votre cockpit fixe la base loin du siège, et le support ne coulisse plus.', 'Vous voulez cacher la base derrière l\'écran ou un tableau de bord.'];
const RALL_NON = ['Vos coudes sont pliés, autour de 90 à 120 degrés, les épaules contre le siège : ne touchez à rien.', 'Le support de base ou le siège peut encore avancer : c\'est gratuit, essayez d\'abord.', 'Vous jouez sur un bureau : la rallonge éloigne la force de la pince et fait bouger la table.', 'Votre support est souple : la rallonge accentue le mouvement.'];
const RALL = [['Fanatec Podium DD', '10 cm', 'Fournie', 'https://simracingnerd.net/fanatec-podium-dd-my-honest-opinion-on-this-base/'], ['Fanatec ClubSport DD et DD+', '15 cm', '≈ 120 €', 'https://thefrenchsimracer.com/collections/simracing-accessories'], ['Fanatec DD1 et DD2', '10 ou 15 cm', 'Prix à vérifier (Simube)', 'https://simube.com/products/dd1-dd2-shaft-extension'], ['Moza', '15 cm', '≈ 120 €', 'https://thefrenchsimracer.com/collections/simracing-accessories'], ['Conspit Ares', '15 cm', '≈ 120 €', 'https://thefrenchsimracer.com/collections/simracing-accessories'], ['Simucube 3', 'Voir la fiche', '≈ 196 €', 'https://thefrenchsimracer.com/collections/simracing-accessories'], ['Volant USB d\'une autre marque', '10 cm (GSI AH100)', '≈ 170 €', 'https://thefrenchsimracer.com/collections/simracing-accessories']];

/* Pédalier inversé, platine */
const INVERSE = [
  ['Au sol (le plus courant)', ['Se fixe sur presque tous les cockpits.', 'Le talon reste posé : dosage plus facile.', 'Proche des GT modernes et des formules.', 'Moins cher.'], ['Moins proche d\'une voiture de route.']],
  ['Suspendu, ou « inversé »', ['Frein et embrayage descendent d\'en haut, comme dans une voiture de route ou beaucoup de voitures de rallye.', 'Agréable en position assise haute.'], ['Demande un cockpit prévu pour, ou un support : Sim-Lab en vend un à 200 €.', 'Plus cher, et plus long à régler.', 'Le pied peut manquer d\'appui si l\'angle est mal choisi.']],
];
const PLATINE = ['Oui et non : la platine Fanatec (200 €) n\'est pas obligatoire, mais il faut une surface pleine et rigide.', 'Sur un cockpit en profilé d\'aluminium ou avec un plateau de pédales solide, les pédales se vissent directement. Boosted Media estime que beaucoup n\'en auront pas besoin.', 'Sur un cockpit en tubes, comme beaucoup de modèles pliables ou à barres, comptez-la d\'office : sans plateau percé au standard Fanatec, rien ne tient.', 'JVTech l\'a montée sur un Playseat Formula, sans adaptateur ni perçage. Fanatec conseille lui aussi une plaque de métal.', 'La platine comprend un repose-talon et la visserie, sauf les écrous pour profilé d\'aluminium. Le repose-talon ne se monte pas avec les coques de talon du Formula.', 'Comptez donc 800 € pour un Sport complet, 900 € pour un Formula ou un trois pédales.'];
const PODIUMS = [['Podium Pedals, 3 pédales', '700 €', 'Accélérateur, frein, embrayage', 'Boîte en H, voitures de route, anciennes, rallye'], ['Podium Pedals Sport', '600 €', 'Accélérateur, frein', 'GT3, prototypes, palettes au volant'], ['Podium Pedals Formula', '700 €', 'Accélérateur, frein, faces en carbone', 'Formule, prototypes']];
const SRC_PEDPOD = [['Fanatec, les trois Podium comparés (en anglais)', 'https://www.fanatec.com/us/en/explorer/products/pedals/fanatec-podium-pedals-compared-3-pedal-set-vs-sport-vs-formula/'], ['The French SimRacer, la platine', 'https://thefrenchsimracer.com/products/fanatec-podium-pedals-mounting-plate-and-heel-rest'], ['Boosted Media, test (en anglais)', 'https://boostedmedia.net/sim-racing/hardware-reviews/fanatec/fanatec-podium-pedals-detailed-review/'], ['JVTech, test du Sport', 'https://www.jeuxvideo.com/high-tech/tests/test-2109585.htm'], ['Fanatec, au sol ou inversé (en anglais)', 'https://www.fanatec.com/us/en/explorer/products/pedals/difference-between-undermount-and-inverted-pedals/']];

/* Écosystèmes : une marque de bout en bout */
const ECO = {
  Fanatec: { r: 'Le plus complet pour la console', p: ['Tout existe : bases de 5 à 25 Nm, une trentaine de roues, pédaliers, boîte, frein à main, cockpits.', 'PC, PlayStation et Xbox avec le même ensemble.', 'Un seul câble vers la console : tout se branche sur la base.', 'Garantie de 3 ans.'], c: ['Souvent plus cher à qualité égale sur PC.', 'La base reste muette sans une roue ou un moyeu Fanatec.', 'SAV longtemps critiqué, en progrès.', 'Boîte ancienne dans sa conception, un seul modèle.'], k: 'Sur console, pédalier, boîte et frein à main doivent passer par la base. En pratique, il faut du Fanatec partout. Exception : SimNet, dont certains modèles se branchent sur la base avec un câble prévu pour.' },
  Moza: { r: 'Le meilleur rapport prix et choix sur PC', p: ['Gamme très large, prix serrés.', 'Un seul logiciel pour tout.', 'Accessoires rares ailleurs : clignotants, volant de camion, boîte séquentielle.'], c: ['Console limitée : deux bases PlayStation, une seule roue Xbox.', 'Renouvelle vite : un modèle récent peut être remplacé dans l\'année.'], k: 'PlayStation : bases R5S Pro et R16S Ultra seulement. Boîte et frein à main ne marchent alors que sur Gran Turismo 7. Xbox : roue ESX obligatoire.' },
  Simagic: { r: 'Une référence sur PC', p: ['Bases EVO parmi les mieux notées ici.', 'Pédaliers très évolutifs : hydraulique, vibrations, inversé.', 'Roues sans fil sur les bases EVO.'], c: ['PC seulement.', 'Les roues Zeus demandent un boîtier en plus sur une autre base.', 'Une seule boîte de vitesses.'], k: 'Aucune console. Si vous pensez en acheter une, choisissez une autre marque.' },
  Logitech: { r: 'Simple, et facile à trouver', p: ['PC, PlayStation et Xbox.', 'Vendu en grande surface et en ligne partout.', 'Boîte et frein à main dans la gamme.'], c: ['Peu de choix de bases et de pédaliers.', 'Logiciel limité.', 'Peu de possibilités pour monter en gamme.'], k: 'Tout se branche sur la base. Prenez la version PlayStation, avec un moyeu Xbox si vous jouez aussi sur Xbox.' },
  Thrustmaster: { r: 'Pour débuter, surtout sur PlayStation', p: ['Prix d\'entrée bas, beaucoup d\'occasion.', 'PlayStation et Xbox.', 'Nouvelle gamme modulaire EVO.'], c: ['Finition plastique sur l\'entrée de gamme.', 'Deux systèmes d\'attache : une ancienne roue demande un adaptateur sur T598 et T818.', 'Gamme courte en puissance.'], k: 'Choisissez la bonne version de la base, PlayStation ou Xbox. Boîte et pédalier Thrustmaster passent par la base.' },
  Asetek: { r: 'Le frein avant tout, sur PC', p: ['Pédaliers très réputés.', 'Attache rapide sans jeu ni câble.', 'Grosses promotions en fin d\'année.'], c: ['PC seulement.', 'Trous de fixation propres à la marque.', 'Prix affichés hors taxes : ajoutez la TVA.'], k: 'Aucune console.' },
  Conspit: { r: 'Beaucoup d\'écrans pour le prix', p: ['Volants avec écran dès 359 €.', 'Pédaliers hydrauliques abordables.', 'Volants utilisables sur d\'autres marques.'], c: ['PC seulement.', 'Peu de recul sur la fiabilité.', 'Attache parfois vendue à part.', 'Pas de boîte de vitesses.'], k: 'Aucune console.' },
  Simucube: { r: 'Le haut de gamme, sans se presser', p: ['Garantie de 3 ans et suivi long.', 'Pédale active de référence.', 'Accepte les volants USB d\'autres marques.'], c: ['Cher, et souvent en pièces séparées : attache et Link Hub en plus.', 'Ni boîte ni frein à main.', 'PC seulement.'], k: 'Aucune console.' },
};
const ECO_MIX = ['Sur PC, rien n\'oblige à rester chez une marque : chaque appareil se branche en USB. Beaucoup prennent la base d\'une marque et le pédalier d\'une autre.', 'Rester chez une marque simplifie : un seul logiciel, un seul SAV, les bons câbles et les bonnes attaches.', 'Mélanger permet de prendre le meilleur de chacun, mais il faut plusieurs logiciels et assez de ports USB.', 'Sur console, c\'est l\'inverse : partez de la base, et n\'achetez que ce qui se branche dessus.'];
const SRC_ECO = [['Fanatec, quels câbles (en anglais)', 'https://www.fanatec.com/eu/et/explorer/products/racing-wheels-wheel-bases/cables-for-fanatec-hardware/'], ['Fanatec, pédales d\'une autre marque (en anglais)', 'https://fanatec.com/us/en/explorer/products/pedals/using-third-party-pedals-and-fanatec-hardware'], ['Fanatec et la Xbox (en anglais)', 'https://www.fanatec.com/explorer/products/racing-wheels-wheel-bases/understanding-fanatec-xbox-compatibility/']];

/* Annuaire : [nom, familles, ce qu'elle fait, collection chez The French SimRacer ou site] */
const FAM = { b: 'Bases', r: 'Volants', p: 'Pédaliers', f: 'Freins à main et boîtes', d: 'Écrans et boutons', c: 'Cockpits et sièges', m: 'Mouvement et vibrations', a: 'Accessoires', y: 'À fabriquer' };
const MQS = [
  ['Ascher Racing', 'r d', 'Volants haut de gamme, dont les McLaren Artura, et tableaux de bord.', 'ascher-racing'],
  ['AWIN Racing', 'f', 'Frein à main TAU à capteur de pression, 340 €.', 'another-way-sim-racing-hardware'],
  ['BavarianSimTec', 'r d', 'Volants allemands en aluminium, écrans et boîtiers de boutons.', 'bavarian-simtec'],
  ['BDH Race Sim Hardware', 'f', 'Boîtes de vitesses mécaniques britanniques, de 770 à 1 260 €. Un levier actif à 2 570 €.', 'bdh-race-sim-hardware'],
  ['Circuit One', 'm', 'Vérins et vibreurs.', 'circuit-one-dynamic-actuators-haptic-sim-racing-hardware'],
  ['Conspit', 'b r p f d', 'Gamme complète sur PC, hors boîte de vitesses.', 'conspit'],
  ['Cube Controls', 'r', 'Volants italiens haut de gamme.', 'cube-controls'],
  ['Fanatec', 'b r p f c a', 'Gamme complète, PC et consoles.', 'fanatec'],
  ['Grid Engineering', 'd', 'Tableaux de bord et rampes de LED, avec Sim-Lab.', 'grid-engineering'],
  ['GSI, Gomez Sim Industries', 'r a', 'Volants américains haut de gamme, rallonge AH100.', 'gsi-gomez-sim-industries'],
  ['GT2i', 'c a', 'Harnais et équipement issus de la vraie compétition.', 'gt2i'],
  ['Heusinkveld', 'p f d', 'Pédaliers de référence, frein à main, boîte séquentielle.', 'heusinkveld-sim-racing-pedals-shifters-accessories'],
  ['Lebois Racing', 'p f y', 'Pédalier et boîte SRT à imprimer soi-même, guides en français.', 'https://lebois-racing.fr/'],
  ['LeoXZ', 'r a', 'Volants plus abordables que les marques spécialisées, attaches rapides.', 'leoxz'],
  ['Lovely Sim Racing', 'a', 'Gants, et autocollants pour boutons et molettes.', 'lovely-sim-racing'],
  ['Moradness', 'a', 'Gants et chaussettes, marque du pilote Daniel Morad.', 'moradness'],
  ['Moza Racing', 'b r p f d a', 'Gamme complète, surtout pour PC.', 'moza-racing'],
  ['Naga Racing', 'c', 'Pas une marque de matériel : la configuration du créateur français, vendue pièce par pièce.', 'naga-racing-setup'],
  ['Nitro Concepts', 'c', 'Connue pour ses sièges de bureau.', 'nitro-concepts'],
  ['Oplite', 'c', 'Cockpits français, du pliable à l\'aluminium.', 'oplite'],
  ['P1Sim', 'p', 'Pédalier Mistral, capteur de 200 kg.', 'p1sim'],
  ['Pokornyi Engineering', 'r d y', 'Plans, plaques en carbone et volants à monter ou montés.', 'pokornyi-engineering-diy-parts'],
  ['Qubic System', 'm', 'Vérins et tendeurs de harnais.', 'qubic-system'],
  ['Res-Tech', 'c', 'Habillages et cockpits de style GT.', 'res-tech'],
  ['Sabelt Simracing', 'c', 'Baquets de 300 à 850 € et cockpits, dont un de karting.', 'sabelt-simracing'],
  ['Sabrent', 'a', 'Répartiteurs USB alimentés, 60 à 70 €. Utile dès que vous branchez cinq appareils.', 'sabrent'],
  ['Sector17', 'm', 'Simulateur de vent WindSim V2, dès 250 €, avec SimHub. Marque belge.', 'sector17'],
  ['Sensit', 'm', 'Mousses de siège à 14 vibreurs, dès 605 €.', 'sensit'],
  ['Sim-Lab', 'b r p f d c', 'Cockpits en aluminium, et désormais bases, volants et pédaliers.', 'sim-lab'],
  ['Simagic', 'b r p f d', 'Gamme complète sur PC.', 'simagic'],
  ['Simgrade', 'p', 'Pédaliers VX-PRO et R7.', 'simgrade'],
  ['SimNet Racing', 'p f', 'Pédaliers et freins à main évolutifs, avec câbles pour consoles.', 'simnet-racing'],
  ['SimRacing-Pro (SRP)', 'p f m', 'Pédaliers et frein à main pneumatiques, kits de vibration.', 'https://simracing-pro.com/'],
  ['Simrig', 'm', 'Vérins, avec une longue liste de cockpits compatibles.', 'simrig'],
  ['Simube', 'a d', 'Attaches avec passage USB, rallonges, petit écran SimHub.', 'simube'],
  ['Simucube', 'b r p a', 'Bases et pédales actives finlandaises, très haut de gamme.', 'simucube'],
  ['Soelpec', 'r d', 'Volants Spectra et Terra, écran XR-5.', 'soelpec'],
  ['Sparco', 'c a', 'Sièges, gants et chaussures.', 'sparco-seats'],
  ['SRM, SimRacingMachines', 'a y', 'Émulateurs et adaptateurs pour marier les marques, surtout Fanatec.', 'srm-simracingmachines'],
  ['The French SimRacer Originals', 'd a', 'Accessoires de la boutique : I-Flag, chronomètre, boîte de rallye au volant.', 'the-french-simracer-originals-accessories'],
  ['VNM Simulation', 'b', 'Bases de 13 à 32 Nm, marque vietnamienne.', 'vnm-simulation'],
  ['VPG Sim', 'r', 'Répliques de volants de GT3.', 'vpg-sim'],
];

/* Accessoires */
// [titre, à quoi ça sert, [[nom, prix, texte, liens]…], clé du filtre]
const TFSD = 'https://thefrenchsimracer.com/collections/dashboards', DISG = 'https://www.diysimstudio.com/2026/12/18/best-sim-racing-gloves/', DISS = 'https://www.diysimstudio.com/2026/12/19/sim-racing-shoes/', HRG = 'https://homeracing.fr/meilleurs-gants-de-simracing/', RRGS = 'https://racingrigguide.com/blog/best-sim-racing-shoes';
const HABITS = [
  ['Les gants', 'Utiles si vos mains transpirent, glissent ou s\'irritent, ou si plusieurs personnes partagent le volant. Ils protègent aussi la suédine et l\'Alcantara. Ils ne rendent pas plus rapide, et on sent un peu moins le volant.', [
    ['Sparco Hypergrip, Hypergrip+ et Meca 3', '≈ 38 à 68 €', 'Hypergrip : légers, paume en caoutchouc, la référence selon Sim-racing.fr. Meca 3 : le moins cher.', [['Sim-racing.fr, gants', 'https://sim-racing.fr/gants-sim-racing/'], ['HomeRacing, le comparatif', HRG], ['Discussion entre pilotes, GTrs', 'https://gtrs-theracingspirit.com/forum/discussion/1601/gants-sparco-hypergrip']]],
    ['Moradness', '≈ 70 €', 'Très bonne coupe et bonne adhérence, dessins voyants, selon SuperChicane.', [['SuperChicane, le test', 'https://superchicane.fr/test-des-gants-simracing-moradness/']]],
    ['Alpinestars Sim Graphic', '≈ 45 €', 'Un grand nom de la course, avec des gants pensés pour le jeu.', [['Alpinestars, la gamme', 'https://be.alpinestars.com/collections/sim-gloves']]],
    ['Abruzzi, FreeM, OMP, F33L', '≈ 25 à 50 €', 'Le milieu de gamme : OMP KS-4, F33L SR2, Abruzzi, FreeM SIM21.', [['HomeRacing, le comparatif', HRG], ['Sam et Flo, les gants', 'https://lesmeilleursvolants.fr/gants-simracing/']]],
    ['GCOM, Syncmesh, Lovely, Simagic', '≈ 56 à 75 €', 'Des marques nées avec le simracing. Lovely : modèle Long V2, en trois couleurs.', [['Lovely, chez The French SimRacer', 'https://thefrenchsimracer.com/collections/lovely-sim-racing'], ['DIY Sim Studio, comparatif (en anglais)', DISG]]],
    ['Pour essayer sans se ruiner', 'Selon le magasin', 'De simples gants de karting suffisent pour savoir si vous aimez rouler ganté.', [['DIY Sim Studio, comparatif (en anglais)', DISG]]]], 'mains'],
  ['Les chaussures', 'Une semelle fine laisse sentir la pédale et évite d\'avoir mal sous un frein dur. Vraiment utile au-delà de 30 kg de freinage. Sur un petit pédalier, des chaussettes suffisent.', [
    ['Alpinestars Tech Gaming', '≈ 70 à 75 €', 'Faites pour le simracing, selon la marque : tissu extensible, comme une chaussette, et semelle très fine.', [['Alpinestars, la fiche (en anglais)', 'https://eu.alpinestars.com/products/tech-gaming-shoes']]],
    ['Sparco Hyperdrive, K-Pole et K-Run', 'Hyperdrive ≈ 108 €, converti du dollar', 'Hyperdrive pour le simulateur, K-Pole et K-Run venues du karting. Conseillées avec un capteur de pression.', [['Racing Rig Guide, comparatif, guide d’achat sans essai (en anglais)', RRGS], ['Simulateur-racing, chaussures', 'https://www.simulateur-racing.com/les-6-meilleures-chaussures-de-simracing/']]],
    ['OMP KS-3', '≈ 120 €', 'Une chaussure de karting, solide et fine.', [['Sim Racing Nerd, chaussures', 'https://simracingnerd.com/chaussures-sim-racing/']]],
    ['Alpinestars Tech-1 et PUMA Speedcat', 'Tech-1 T ≈ 250 €', 'Tech-1 : de vraies chaussures de piste, un luxe au salon. Speedcat : un modèle de ville à semelle fine.', [['DIY Sim Studio, chaussures (en anglais)', DISS]]],
    ['Le petit budget', 'Selon le magasin', 'Des chaussons d\'eau à semelle fine : cités comme dépannage à petit prix.', [['Racing Rig Guide, comparatif, guide d’achat sans essai (en anglais)', RRGS]]]], 'pieds'],
  ['Les chaussettes', 'Le compromis à la maison : le pied sent tout, et la semelle à picots ne glisse pas.', [
    ['Moradness', '≈ 21 €', 'SuperChicane s\'attendait à peu, et a été surpris : elles tiennent même sur un frein très dur.', [['SuperChicane, le test', 'https://superchicane.fr/test-des-gants-simracing-moradness/']]],
    ['Sparco Hyperspeed', 'Prix à vérifier', 'Bandes de silicone sous le pied.', [['Stealth Gamer', 'https://www.stealth-gamer.com/fr/sparco-chaussettes-hyperspeed.html']]],
    ['Cube Controls G+ et Sim Hound', 'G+ ≈ 34 € hors TVA, converti du dollar', 'Deux autres modèles à semelle accrocheuse, plus rares en France.', [['Murray Motorsport, le rayon (en anglais)', 'https://www.murraymotorsport.com/simracing/clothing/boots']]]], 'pieds'],
  ['Les touches à écran', 'Des touches avec une image, pour ce que le volant ne sait pas faire : essence, pneus, pluie, lancer SimHub ou Discord. Sur PC seulement. Il faut les regarder : en VR, préférez de vrais boutons.', [
    ['Elgato Stream Deck', '≈ 56 à 234 € hors TVA, convertis du dollar', 'La référence, avec le plus de modules pour le simracing. Mini 6 touches, Neo 8, MK.2 15, XL 32. Le modèle + ajoute 4 molettes, pratiques pour l\'ABS ou la répartition de freinage.', [['SimRacingCockpit, le guide (en anglais)', 'https://simracingcockpit.gg/stream-deck-for-simracers/'], ['Fanatec, cinq usages (en anglais)', 'https://www.fanatec.com/eu/bg/explorer/products/cockpit/top-5-reasons-for-stream-deck-with-fanatec/'], ['iRaceDeck, pour iRacing', 'https://marketplace.elgato.com/product/iracedeck-042a0efb-58aa-428c-b1de-8b6169edd21d']]],
    ['Corsair Galleon 100 SD', '≈ 350 €', 'Un clavier complet avec 12 touches à écran et 2 molettes intégrées. Corsair possède Elgato : c\'est le même logiciel. JVTech lui donne 4,5 sur 5.', [['JVTech, le test', 'https://www.jeuxvideo.com/high-tech/tests/test-2059712.htm'], ['Corsair, la fiche', 'https://www.corsair.com/fr/fr/p/keyboards/ch-912a31i-fr/galleon-100-sd-stream-deck-integrated-mechanical-keyboard-fr-ch-912a31i-fr']]],
    ['Razer Stream Controller et Loupedeck', '≈ 140 à 150 € hors TVA, convertis du dollar', 'Des touches et des molettes, avec le logiciel Loupedeck. Le modèle X a 15 touches et pas de molette.', [['Streamer Guide, comparatif (en anglais)', 'https://streamer.guide/gears/decks'], ['Deskup, les alternatives', 'https://deskup.io/blog/alternatives-stream-deck']]],
    ['Ulanzi D200 et D200X', '≈ 80 à 94 €', '13 touches pour le D200. Le D200X ajoute 3 molettes.', [['Deskup, les alternatives', 'https://deskup.io/blog/alternatives-stream-deck']]],
    ['Ajazz, VSDinside, Fifine, Soomfon', '≈ 51 à 84 € hors TVA, convertis du dollar', '15 touches pour deux fois moins cher. Chacun a son logiciel : les modules d\'Elgato n\'y marchent pas toujours, les raccourcis clavier si.', [['Budget Loadout, comparatif (en anglais)', 'https://budgetloadout.com/best-stream-deck-alternative/'], ['Taurilanzi, comparatif d\'un éditeur concurrent (en anglais)', 'https://taurilanzi.com/en/blog/cheap-stream-deck-alternatives']]]], 'touches'],
  ['Les boîtiers de boutons', 'De vrais interrupteurs, que l\'on trouve sans regarder : mieux en course et en VR.', [
    ['PXN CB1', '≈ 100 €', 'Pour commencer.', [['Le choix chez The French SimRacer', TFSD]]],
    ['Sim-Lab DBX et les modèles artisanaux', '≈ 250 à 400 €', 'Interrupteurs métalliques, molettes, finition de voiture de course.', [['Le choix chez The French SimRacer', TFSD]]],
    ['Comment choisir', '', 'Combien de boutons, quelles molettes, où le fixer : deux guides pour ne pas se tromper.', [['SimRaceBench, le guide', 'https://simracebench.com/fr/comparatifs/button-box-sim-racing/'], ['Sim Racing Manual (en anglais)', 'https://simracingmanual.com/hardware/button-boxes/']]]], 'touches'],
  ['À fabriquer ou à recycler', 'Presque tout ce qui précède a sa version maison. Du gratuit au plus ambitieux.', [
    ['Un vieux téléphone en Stream Deck', 'Gratuit · Facile · 15 minutes', 'Macro Deck est gratuit et libre, Touch Portal est gratuit au départ, Deckboard aussi. L\'application officielle Stream Deck Mobile donne 6 touches sans payer.', [['Dashpadd, recycler sa tablette (en anglais)', 'https://dashpadd.com/old-tablet-stream-deck/']]],
    ['FreeTouchDeck, l\'écran tactile maison', '≈ 20 € · Moyen · une soirée', 'Une carte ESP32 et un petit écran tactile. Il faut charger un programme déjà écrit.', [['Le projet, Hackaday (en anglais)', 'https://hackaday.io/project/175827-freetouchdeck']]],
    ['Un boîtier de boutons', '≈ 30 à 100 € · Moyen · un week-end', 'Prenez une carte Pro Micro ou Leonardo : une Uno ou une Nano n\'est pas reconnue comme une manette. Vous ne voulez pas programmer ? La carte Leo Bodnar BBI-32 s\'en passe.', [['Le tutoriel complet, Dealabs', 'https://www.dealabs.com/discussions/tuto-diy-fabriquer-sa-propre-button-box-pour-la-simulation-automobile-ou-autre-2560791'], ['Huit étapes, Sim Racing Hub', 'https://www.simracinghub.nl/fr/creez-votre-propre-boite-a-boutons-diy-en-suivant-ces-8-etapes-simples/'], ['Les autres projets de l\'atelier', '#diy']]]], 'maison'],
  ['Les écrans de tableau de bord', 'Régime, rapport et carburant devant vous, sans charger l\'image du jeu. Inutile si votre volant a déjà un écran, ou en VR.', [
    ['Conspit CSD Lite et Simube SDD', '≈ 160 à 190 €', 'Écran de 5 pouces, avec SimHub.', [['The French SimRacer', TFSD]]],
    ['Moza CM2', '≈ 220 €', '5 pouces tactile, pour les bases Moza.', [['The French SimRacer', TFSD]]],
    ['Corsair Xeneon Edge', '≈ 260 €', 'Écran tactile de 14,5 pouces, support prévu pour les cockpits Fanatec.', [['The French SimRacer', TFSD]]],
    ['Un ancien téléphone dans un boîtier imprimé', 'Presque gratuit · Facile', 'Le même service, avec ce que vous avez déjà dans un tiroir.', [['Voir comment faire', '#diy']]]], 'ecrans'],
];

/* Budget réaliste */
const VRAIBUDGET = [
  ['Essayer sans se ruiner', '250 à 500 €', 'Un pack volant et pédales, sur un bureau solide. D\'occasion, c\'est encore mieux.', 'On s\'amuse vraiment. Le frein est simple et la table bouge : c\'est normal à ce prix.'],
  ['Un ensemble qui tient la route', '1 000 à 1 500 €', 'Base de 8 à 12 Nm, une roue, un pédalier à capteur de pression et un cockpit rigide.', 'Le palier que nous conseillons si vous avez la place : on peut le garder des années.'],
  ['Se faire plaisir', '2 000 à 3 000 €', 'Base de 12 à 18 Nm, cockpit en aluminium, meilleur pédalier, frein à main ou boîte.', 'Chaque pièce se remplace une par une, sans tout racheter.'],
  ['Aller au bout', '5 000 € et plus', 'Trois écrans ou VR, pédale active, vérins.', 'Le plaisir augmente, mais beaucoup moins vite que le prix.'],
];
const OUBLIS = [['Le PC ou la console', 'Le plus gros oubli. Voir plus bas.'], ['Le cockpit', '150 à 700 €. Un bon frein est inutilisable sur une chaise à roulettes.'], ['L\'écran', 'Un téléviseur suffit pour commencer.'], ['Les jeux', 'Certains demandent un abonnement ou des voitures en plus.'], ['Les petites pièces', 'Attaches, plaques, vis, câbles : gardez 50 à 200 €.'], ['La place', 'Un cockpit fixe occupe environ 1,60 m sur 70 cm, plus l\'écran.']];
const CONFIGS = [
  ['iRacing', '6 cœurs', '16 Go (32 Go selon Phildecaracing)', '8 Go de mémoire vidéo', '225 Go avec tout le contenu'],
  ['Assetto Corsa Competizione', 'Core i5-8600K ou Ryzen 5 2600X', '16 Go', 'GTX 1070 ou RX 580, 8 Go', '50 Go'],
  ['Le Mans Ultimate', 'Core i5-10600 ou Ryzen 5 5600X', '16 Go', 'Classe RTX 2070 ou RX 6600, 8 Go', '45 Go'],
  ['Assetto Corsa EVO', 'Core i5-10500 ou Ryzen 5 2600X', '16 Go', 'RTX 2070, RX 6650 XT ou Arc A750', '100 Go, SSD obligatoire'],
  ['EA SPORTS WRC', 'Core i5-10600K ou Ryzen 7 3700X', '16 Go', 'RTX 2070 ou RX 5700 XT', '110 Go, SSD conseillé'],
  ['Forza Motorsport', 'Core i5-11600K ou Ryzen 5 5600X', '16 Go', 'RTX 2080 Ti, RX 6800 XT ou Arc A770', '130 Go, SSD obligatoire'],
];
const PALPC = [['Un écran en 1080p', 'Core i3-13100 ou Ryzen 5 5500', 'RTX 3050 8 Go ou RX 6600', '16 Go'], ['1440p, trois écrans 1080p, VR pour débuter', 'Core i5-14600K ou Ryzen 5 7600', 'RTX 4060 Ti 16 Go ou RX 7700 XT', '32 Go'], ['Trois écrans 1440p, VR haut de gamme', 'Core i7-14700K ou Ryzen 7 7800X3D', 'RTX 4080 Super ou RX 7900 XTX', '32 Go, 64 en VR']];
const SRC_PC = [['Jsem Racing, configurations par jeu', 'https://jsemracing.com/guides/config-pc-simracing/'], ['Phildecaracing, quel PC en 2026', 'https://phildecaracing.com/fr/actualites/pc-sim-racing-2026-config-budget/'], ['Top Achat, Assetto Corsa EVO', 'https://www.topachat.com/p/content/configuration-jeux-pc/assetto-corsa-evo']];
DEPARTS.splice(1, 0, ['Combien ça coûte vraiment ?', 'cout', 'Quatre paliers honnêtes, les oublis et le PC']);
DEPARTS.push(['Je veux tout chez une seule marque', 'marques', 'Avantages, inconvénients et ensemble complet'], ['Gants, chaussures, Stream Deck : utile ?', 'accessoires', 'Ce que ça apporte vraiment']);
{
  const HB = 'https://thefrenchsimracer.com/collections/handbrakes', TM = 'https://shop.thrustmaster.com/fr_fr/', BD = 'https://thefrenchsimracer.com/collections/bdh-race-sim-hardware';
  AUTRES.push(
    ['b', 'Thrustmaster', 'T818, 10 Nm', null, 'PC', 'La base au-dessus de la T598. Prix de la base seule non relevé.', TM],
    ['b', 'Asetek', 'Invicta, 27 Nm', null, 'PC', 'Le haut de gamme de la marque. Prix non relevé.', 'https://www.asetek.com/simsports/'],
    ['b', 'Logitech', 'PRO Racing Wheel, 11 Nm', null, 'PC, et PlayStation ou Xbox selon la version', 'La base au-dessus du RS50, volant compris. Prix non relevé.', 'https://www.logitechg.com/fr-fr'],
    ['p', 'Simucube', 'ActivePedal Pro, une pédale', 1680, 'PC', 'Pédale active, 110 kg.', TP], ['p', 'Simucube', 'ActivePedal Ultimate, une pédale', 2160, 'PC', 'Pédale active, 170 kg.', TP],
    ['p', 'Moza', 'mBooster, une pédale', 800, 'PC', 'Pédale active : voir « Les pédales actives ».', TP], ['p', 'Simagic', 'P-Active, une pédale', 1200, 'PC', 'Pédale active.', TP],
    ['f', 'Conspit', 'H Apex, hydraulique', 150, 'PC', '', HB], ['f', 'Conspit', 'H3, hydraulique', 270, 'PC', '', HB], ['f', 'Simagic', 'TB-1', 119, 'PC', 'En rupture lors du relevé.', HB], ['f', 'Simagic', 'TB-Neo', 165, 'PC', 'Modulaire.', HB],
    ['f', 'Sim-Lab', 'XB1, capteur de pression', 200, 'PC', '', HB], ['f', 'Heusinkveld', 'Sim Handbrake, capteur de pression', 340, 'PC', '', HB], ['f', 'AWIN Racing', 'TAU V2, capteur de pression', 340, 'PC', '', HB],
    ['f', 'Thrustmaster', 'TSS Handbrake Sparco Mod', null, 'À vérifier selon la base', 'Frein à main qui se transforme en boîte séquentielle. Prix non relevé.', TM],
    ['s', 'BDH', 'H1, en H', 770, 'PC', 'Fabriquée au Royaume-Uni.', BD], ['s', 'BDH', 'S1, séquentielle', 980, 'PC', '', BD], ['s', 'BDH', 'H2SQ, en H et séquentielle', 1260, 'PC', '', BD], ['s', 'BDH', 'Active Shifter, à retour de force', 2570, 'PC', 'Le levier résiste comme dans la vraie voiture.', BD]);
}
const SRC_CON = [['OESimRacing, Control Mapper (en anglais)', 'https://oesimracing.com/simhub/control-mapper/'], ['Gaga Racing, Control Mapper', 'https://gagaracing.com/articles/simhub-control-mapper'], ['OESimRacing, SimHub sur console (en anglais)', 'https://oesimracing.com/simhub/console/'], ['Gaga Racing, SimHub', 'https://gagaracing.com/articles/simhub-presentation-logiciel-sim-racing'], ['Sim Racing Manual, console et adaptateurs (en anglais)', 'https://simracingmanual.com/sims/console-sim-racing/'], ['Drive Hub, fin du suivi (en anglais)', 'https://collectiveminds.gitbook.io/drivehub']];
// Adaptateurs console : [matériel, console, ce qu'il faut, prix, PC, à savoir, lien]
const ADAPT = [
  ['Frein à main SimNet SHB-100', 'PlayStation, Xbox', 'Son câble RJ12, fourni, sur une base Fanatec', 'Compris', 'Non', 'Le plus simple. Il suit la console de la base.', 'https://superchicane.fr/meilleur-frein-a-main-simracing/'],
  ['Pédalier SimNet SP Pro ou SP Evo', 'PlayStation, Xbox selon la base', 'Le câble RJ12 SimNet, version Fanatec ou Thrustmaster', '≈ 6 à 7 € pour la version Thrustmaster', 'Non, sauf pour le réglage de départ', 'Le SP Evo exige un câble à part, dit Enhanced RJ12.', 'https://superchicane.fr/meilleur-pedalier-simracing/'],
  ['Base Moza R3 à R21, avec pédalier, frein HBP et boîte HGP', 'PS4 et PS5', 'Brook Ras1ution 2', '≈ 121 €, converti du dollar', 'Non', 'Le frein, la boîte et certains pédaliers vont sur le second port. Les versions récentes ne sont pas toutes dans la liste.', 'https://store.brookgaming.com/products/ras1ution-2'],
  ['Base Simagic Alpha, Alpha Mini ou Alpha Ultimate, avec P1000, DS-8X ou TB-1', 'PS4 et PS5', 'Brook Ras1ution 2', '≈ 121 €, converti du dollar', 'Non', 'Tout doit être branché sur la base Simagic, pas sur le boîtier. Les bases Alpha EVO ne sont pas dans la liste lue.', 'https://store.brookgaming.com/products/ras1ution-2'],
  ['Volant Logitech, Thrustmaster ou Fanatec CSL Elite en version Xbox', 'PS4 et PS5', 'Brook Ras1ution 2', '≈ 121 €, converti du dollar', 'Non', 'Utile pour garder un volant Xbox sur PlayStation.', 'https://simufy.com/en/products/convertidor-para-consola-raslution-2'],
  ['Les mêmes, vers une Xbox', 'Xbox Series, Xbox One', 'Brook Ras1ution X', '≈ 121 €, converti du dollar', 'Non en général', 'Prenez bien le X : le Ras1ution 2 ne marche plus sur Xbox.', 'https://www.simracingnation.com/articles/running-simucube-and-pc-wheels-on-ps5-and-xbox'],
  ['Simucube, ou un mélange de marques en USB', 'PS5', 'GIMX (adaptateur USB et logiciel), puis Brook Ras1ution 2', '≈ 121 €, plus l\'adaptateur GIMX', 'Oui, tout le temps', 'Le montage le plus bricolé. Commencez avec très peu de force : le volant peut osciller violemment à l\'arrêt.', 'https://www.simracingnation.com/articles/running-simucube-and-pc-wheels-on-ps5-and-xbox'],
  ['Si vous en trouvez un d\'occasion', 'PlayStation, Xbox', 'Drive Hub, de Collective Minds', 'Selon l\'annonce', 'Non', 'À éviter pour un achat : plus vendu, plus mis à jour. Demande une manette filaire en plus.', 'https://collectiveminds.gitbook.io/drivehub'],
];
/* Notes des jeux. Relevé en décembre 2026.
   st : Steam [% d'avis positifs, nombre], mc : Metacritic presse [note, version], mu : Metacritic joueurs [note, version],
   sc : SensCritique, igdb, ign, gs : GameSpot, eg : Eurogamer, jv : Jeuxvideo.com, gk : Gamekult, ag : ActuGaming, gr : GameRankings.
   w : page Wikipédia qui donne les notes de la presse. */
const NOTES = {
  'iRacing': [{ st: [81, 3512], mc: [79, 'PC'], mu: [6.5, 'PC'], sc: 7.9 }, 'La référence pour courir en ligne, si vous acceptez d\'en payer le prix.', ['Des sensations parmi les plus réalistes', 'Des courses bien organisées et du monde à toute heure'], ['L\'abonnement, puis les voitures et circuits à payer', 'Des graphismes datés'], 'iracing'],
  'Assetto Corsa': [{ st: [93, 61808], mc: [85, 'PC'], mu: [6.8, 'PS4'], sc: 7.9, igdb: 7.8, ign: 9.5, eg: 9, ag: 7, w: 'Assetto_Corsa' }, 'Plus de dix ans et toujours conseillé pour débuter : peu cher, léger, enrichi par sa communauté.', ['La physique et les ajouts gratuits de la communauté', 'Tourne sur un PC modeste, souvent en promotion'], ['Assez vide sans ces ajouts', 'Pas de vraie carrière, courses en ligne difficiles à trouver'], 'assetto-corsa'],
  'Assetto Corsa Competizione': [{ st: [92, 14973], mc: [77, 'PC'], sc: 7.6, igdb: 7.3, ign: 6, w: 'Assetto_Corsa_Competizione' }, 'Le GT très bien fait, et rien que le GT. Les joueurs l\'aiment plus que la presse.', ['La conduite, la nuit et la pluie', 'Le son et la finition des voitures'], ['Peu de circuits et de voitures sans les DLC', 'Une carrière jugée légère'], 'assetto-corsa-competizione'],
  'Assetto Corsa EVO': [{ st: [54, 9252], sc: 5.3 }, 'De très bonnes sensations dans un jeu pas fini. Les avis récents remontent.', ['Le grip des pneus, le retour de force et le son', 'De belles voitures'], ['Mode carrière retiré, serveurs payants', 'Adversaires et stabilité à revoir'], 'assetto-corsa-evo'],
  'Assetto Corsa Rally': [{ st: [85, 4739], sc: 8.1 }, 'Un accès anticipé très bien reçu, déjà prenant au volant.', ['Une physique réaliste et des spéciales superbes', 'Le retour de force et le son'], ['Mal optimisé pour l\'instant', 'Difficile, surtout à la manette'], 'assetto-corsa-rally'],
  'Automobilista 2': [{ st: [90, 5828], mu: [8.4, 'PC'] }, 'Un des plus variés, et il tourne bien. À prendre surtout pour rouler seul.', ['Énormément de voitures et de circuits', 'Fluide, réaliste sans être punitif'], ['Peu de monde en ligne', 'Des bugs de menus'], 'automobilista-2'],
  'Le Mans Ultimate': [{ st: [77, 7209], mc: [76, 'PC'], mu: [7.4, 'PC'], sc: 6.9, igdb: 7.9 }, 'Excellent en ligne et au volant, plus maigre pour qui joue seul.', ['La physique et le retour de force', 'Des courses en ligne disputées'], ['Pas de carrière', 'Des pénalités jugées injustes, et des DLC'], 'le-mans-ultimate'],
  'rFactor 2': [{ st: [76, 3603], mu: [7.3, 'PC'], sc: 8.5, igdb: 7.8 }, 'De grandes sensations derrière une interface pénible.', ['Les pneus et le retour de force', 'Les ajouts de la communauté'], ['Des menus et des images d\'un autre âge', 'Beaucoup de réglages, contenu payant'], 'rfactor-2'],
  'RaceRoom': [{ st: [74, 12181], mu: [5.5, 'PC'], sc: 6 }, 'Gratuit pour essayer, mais le reste s\'achète pièce par pièce.', ['Le son, la physique et le retour de force', 'De quoi rouler sans payer'], ['Les achats dans le jeu et la monnaie virtuelle', 'Une interface confuse'], 'raceroom-racing-experience'],
  'RENNSPORT': [{ st: [49, 119], mc: [53, 'PS5'], mu: [4.3, 'PS5'] }, 'Une bonne base de conduite, mais trop peu à faire.', ['Une conduite solide et accessible', 'Une version de base gratuite sur PC'], ['Peu de voitures et de circuits', 'Adversaires et graphismes décevants'], 'rennsport'],
  'Project Motor Racing': [{ st: [47, 1258], mc: [63, 'PC'], mu: [4.6, 'PS5'], ign: 5, w: 'Project_Motor_Racing' }, 'Lancé trop tôt. Les avis récents sont bien meilleurs, mais encore peu nombreux.', ['Le choix de voitures et de circuits', 'Une carrière libre, et un retour de force amélioré'], ['Plantages et saccades à la sortie', 'Des adversaires au comportement étrange'], 'project-motor-racing'],
  'F1 25': [{ st: [87, 11183], mc: [81, 'PC'], mu: [7.3, 'PS5'], sc: 6.6, ign: 8, ag: 7, w: 'F1_25' }, 'Un bon cru, nettement plus agréable que le précédent.', ['Une conduite en progrès', 'Le mode Mon Écurie et l\'histoire'], ['Peu de nouveautés d\'une année à l\'autre', 'Des bugs et des achats dans le jeu'], 'f1-25'],
  'Forza Motorsport': [{ st: [47, 6136], mc: [83, 'PC'], mu: [6.9, 'Xbox'], sc: 6.1, ign: 8, gs: 9, ag: 8.5, w: 'Forza_Motorsport_(2023_video_game)' }, 'La presse a adoré, les joueurs beaucoup moins. Un écart rare.', ['Les sensations et le nombre de voitures', 'Très accessible, y compris en cas de handicap'], ['Une progression longue et répétitive', 'Des adversaires et des pénalités incohérents'], 'forza-motorsport'],
  'GRID Legends': [{ st: [76, 1318], mc: [75, 'PC'], mu: [6.3, 'PS5'], sc: 6.2, igdb: 6.7, ign: 7, ag: 8, w: 'Grid_Legends' }, 'Un jeu de course amusant et varié, plus arcade que simulation.', ['Des courses animées, facile à prendre en main', 'Beaucoup de véhicules'], ['Une histoire vite oubliée', 'Des épreuves qui se répètent'], 'grid-legends'],
  'DiRT Rally 2.0': [{ st: [89, 19112], mc: [84, 'PC'], mu: [6.7, 'PS4'], sc: 7.3, igdb: 7.6, ign: 8.5, ag: 8.5, w: 'Dirt_Rally_2.0' }, 'Exigeant et prenant : la valeur sûre du rallye.', ['Une conduite intense et réaliste', 'La météo change vraiment la spéciale'], ['Très difficile au début', 'Une carrière et un contenu un peu courts'], 'dirt-rally-20'],
  'EA SPORTS WRC': [{ st: [58, 5744], mc: [80, 'PC'], mu: [6.3, 'PC'], sc: 6.3, igdb: 7.2, eg: 8, w: 'EA_Sports_WRC' }, 'Un très bon rallye, gâché chez beaucoup par des saccades.', ['Une conduite proche de DiRT Rally 2.0', 'Beaucoup de voitures et de spéciales'], ['Des saccades sur PC', 'Une carrière un peu fade'], 'ea-sports-wrc'],
  'Richard Burns Rally': [{ sc: 7.6, gr: 8, w: 'Richard_Burns_Rally' }, 'Un jeu de 2004 toujours cité comme une référence, grâce à sa communauté.', ['Une physique admirée depuis vingt ans', 'Voitures et spéciales ajoutées gratuitement'], ['Très difficile', 'Une installation technique'], null],
  'WRC Generations': [{ st: [65, 1152], mc: [77, 'PC'], mu: [6.9, 'PS5'], sc: 7.1, ag: 7 }, 'Le plus complet de la série, sans grande surprise.', ['Énormément de voitures et de rallyes', 'Les voitures hybrides'], ['Un air de déjà-vu', 'Une image datée'], 'wrc-generations'],
  'WRC 10': [{ st: [75, 888], mc: [74, 'PC'], mu: [6.9, 'PS5'], sc: 7.1, ign: 8, jv: 8, w: 'WRC_10' }, 'Un bon épisode, riche pour qui aime l\'histoire du rallye.', ['Une carrière plus variée', 'Des voitures et épreuves historiques'], ['Des soucis techniques', 'Peu d\'aide pour les débutants'], 'wrc-10-fia-world-rally-championship'],
  'WRC 9': [{ st: [79, 557], mc: [80, 'PC'], mu: [6, 'PS4'], sc: 6.9, ign: 7.5, jv: 8, ag: 7.5, w: 'WRC_9' }, 'Une conduite convaincante, dans un jeu qui prend peu de risques.', ['Le poids des voitures bien rendu', 'Le son et l\'impression de vitesse'], ['Très proche de l\'épisode précédent', 'Une image datée'], 'wrc-9-fia-world-rally-championship'],
  'V-Rally 4': [{ st: [72, 733], mu: [5.7, 'PS4'], sc: 5.1, ign: 6, jv: 6.5, w: 'V-Rally_4' }, 'De beaux tracés, une finition inégale.', ['Des disciplines variées', 'De jolis paysages'], ['Des adversaires et pénalités irréguliers', 'Une carrière maigre'], 'v-rally-4'],
  'Dakar Desert Rally': [{ st: [56, 1514], mc: [62, 'PC'], mu: [5.7, 'PS5'], sc: 5.9, igdb: 7.4 }, 'Le désert est superbe, la technique suit moins bien.', ['Une carte immense et de beaux paysages', 'Des motos aux camions'], ['Des bugs et des ralentissements', 'Une physique imprévisible'], 'dakar-desert-rally'],
  'DIRT 5': [{ st: [56, 1559], mc: [72, 'PC'], mu: [5.6, 'PS4'], sc: 5.6, ign: 8, gs: 7, w: 'Dirt_5' }, 'De l\'arcade pour s\'amuser vite, pas pour simuler.', ['Accessible tout de suite', 'De belles glissades'], ['Peu d\'idées neuves', 'Des ralentissements'], 'dirt-5'],
  'Forza Horizon 6': [{ st: [82, 47903], mc: [90, 'PC'], mu: [8.1, 'tous supports'], sc: 7.3, ign: 10, gs: 8, eg: 10, gk: 8, ag: 8, w: 'Forza_Horizon_6' }, 'Le Japon enchante presque tout le monde, même si la recette ne change pas.', ['Un monde magnifique', 'Une meilleure progression'], ['Trop proche des épisodes précédents', 'Une histoire mince'], 'forza-horizon-6'],
  'Forza Horizon 5': [{ st: [88, 93195], mc: [91, 'PC'], mu: [8.1, 'tous supports'], sc: 7.4, ign: 10, gs: 9, ag: 8, w: 'Forza_Horizon_5' }, 'Un sommet de la course en monde ouvert.', ['Le Mexique, superbe et varié', 'Du plaisir immédiat'], ['Peu de vraies nouveautés', 'Des achats de voitures en argent réel'], 'forza-horizon-5'],
  'The Crew Motorfest': [{ st: [78, 11063], mc: [76, 'PC'], mu: [7.2, 'PS5'], sc: 6.2, ag: 8 }, 'Un bon concurrent de Forza Horizon, au soleil d\'Hawaï.', ['Une île belle et variée', 'Des centaines de véhicules'], ['Connexion obligatoire', 'Une progression lente'], 'the-crew-motorfest'],
  'The Crew 2': [{ st: [77, 27246], mc: [66, 'PC'], mu: [5.8, 'PS4'], sc: 6.1, ign: 7, gs: 8, w: 'The_Crew_2' }, 'Immense et varié, mais superficiel.', ['Voitures, avions et bateaux', 'Une carte géante'], ['Des adversaires qui trichent sur l\'écart', 'Une physique peu soignée'], 'the-crew-2'],
  'Test Drive Unlimited Solar Crown': [{ st: [38, 2950], mc: [50, 'PC'], mu: [4, 'PS5'], sc: 4.4, ign: 5, eg: 4, ag: 5.5, w: 'Test_Drive_Unlimited_Solar_Crown' }, 'Un retour manqué. À réserver aux nostalgiques, en promotion.', ['Hong Kong, bien rendu', 'Une conduite correcte'], ['Toujours connecté, avec des pannes', 'Bugs et choix de voitures limité'], 'test-drive-unlimited-solar-crown'],
  'Tokyo Xtreme Racer': [{ st: [95, 10467], mu: [7.2, 'tous supports'], sc: 6.8 }, 'Une formule très particulière que ses joueurs adorent.', ['Des duels tendus sur autoroute', 'La préparation des voitures'], ['Répétitif à la longue', 'Gourmand pour son apparence'], 'tokyo-xtreme-racer'],
  'Need for Speed Unbound': [{ st: [63, 21481], mc: [73, 'PC'], mu: [5.9, 'PS5'], sc: 5.6, ign: 7, gs: 7, ag: 7, w: 'Need_for_Speed_Unbound' }, 'Du style et du bon arcade, une progression qui agace.', ['Un look graffiti unique', 'La personnalisation'], ['L\'argent rentre lentement', 'Une police répétitive'], 'need-for-speed-unbound'],
  'Need for Speed Heat': [{ st: [85, 54034], mc: [72, 'PC'], mu: [6.4, 'PS4'], sc: 5.5, ign: 8, gs: 7, ag: 5.5, w: 'Need_for_Speed_Heat' }, 'Un des Need for Speed récents les plus aimés des joueurs sur Steam.', ['L\'ambiance de la nuit', 'La vitesse et la personnalisation'], ['Une histoire courte', 'Peu à faire ensuite'], 'need-for-speed-heat'],
  'Need for Speed Payback': [{ st: [84, 7793], mc: [62, 'PC'], mu: [4, 'PS4'], sc: 5.4, ign: 5.9, gs: 5, ag: 6, w: 'Need_for_Speed_Payback' }, 'Mal reçu à sa sortie, bien mieux noté aujourd\'hui sur Steam.', ['Un monde ouvert agréable', 'La personnalisation'], ['Un scénario jugé inutile', 'Il faut répéter les courses pour avancer'], 'need-for-speed-payback'],
  'Need for Speed (2016)': [{ st: [65, 8119], mc: [68, 'PC'], mu: [6.1, 'PS4'], sc: 5.9, ign: 6.3, gs: 8, w: 'Need_for_Speed_(2015_video_game)' }, 'Très beau et très tuning, mais vite répétitif.', ['L\'image et l\'ambiance', 'Une préparation poussée'], ['Connexion obligatoire même seul', 'Des adversaires irréguliers'], 'need-for-speed'],
  'Need for Speed Rivals': [{ mc: [76, 'PC'], mu: [6.4, 'PS4'], sc: 5.9, ign: 8, gs: 8, eg: 9, w: 'Need_for_Speed_Rivals' }, 'Des poursuites nerveuses, un contenu un peu court.', ['L\'image et le son', 'Des rencontres imprévues en ligne'], ['Une campagne courte', 'Des poursuites parfois lassantes'], 'need-for-speed-rivals'],
  'Need for Speed Most Wanted (2012)': [{ st: [75, 9245], mc: [78, 'PC'], sc: 6.1, ign: 9, gs: 7.5, eg: 8, w: 'Need_for_Speed:_Most_Wanted_(2012_video_game)' }, 'Un excellent Burnout avec des voitures réelles.', ['Une ville agréable à explorer', 'Une conduite avec du poids'], ['Un mode solo plus faible', 'Une finition imparfaite'], null],
  'Need for Speed Hot Pursuit Remastered': [{ st: [79, 6154], mc: [74, 'PC'], mu: [6.3, 'PS4'], sc: 6.4 }, 'Toujours amusant, mais la rénovation est légère.', ['Des poursuites explosives', 'La vitesse'], ['Peu de différences avec l\'original', 'Des rivaux parfois injustes'], 'need-for-speed-hot-pursuit-remastered'],
  'Burnout Paradise Remastered': [{ st: [61, 4280], mc: [82, 'PS4'], mu: [7.1, 'PS4'], sc: 6.8 }, 'Un classique de l\'arcade. La note de la presse vient de la PS4.', ['Des accidents et une vitesse grisants', 'Tous les ajouts d\'époque inclus'], ['Il fait son âge', 'Une difficulté mal dosée'], 'burnout-paradise-remastered'],
  'Ridge Racer Unbounded': [{ st: [64, 1175], mc: [72, 'PC'], mu: [7.5, 'Xbox 360'], sc: 5, ign: 8.5, gs: 8, eg: 8, w: 'Ridge_Racer_Unbounded' }, 'Un bon défouloir, qui n\'a de Ridge Racer que le nom.', ['Des décors qui explosent', 'Un éditeur de circuits'], ['Une conduite lourde', 'Une erreur se paie cher'], 'ridge-racer-unbounded'],
  'STAR WARS: Galactic Racer': [{ st: [87, 8075], mc: [85, 'PC'], mu: [8.2, 'PS5'], sc: 7.6, ign: 8, gs: 9, eg: 10, ag: 7.5, w: 'Star_Wars:_Galactic_Racer' }, 'Une des bonnes surprises de 2026, à la manette.', ['La vitesse et les collisions', 'Des engins vraiment différents'], ['Une campagne solo qui se répète', 'Des écarts parfois artificiels'], 'star-wars-galactic-racer'],
  'RiMS Racing': [{ st: [65, 412], mc: [69, 'PC'], mu: [5.9, 'PS5'] }, 'La moto vue par la mécanique : original, mais étroit.', ['Une physique convaincante', 'L\'entretien pièce par pièce'], ['Peu de motos et de circuits', 'Des manipulations longues à l\'atelier'], 'rims-racing'],
  'Wreckfest': [{ st: [87, 19034], mc: [81, 'PC'], mu: [7.4, 'PC'], sc: 6.9, igdb: 7.3, ign: 9, gs: 9, ag: 6.5, w: 'Wreckfest' }, 'Le stock-car joyeux et destructeur, excellent entre amis.', ['Les dégâts, bluffants', 'Drôle et généreux'], ['Un solo un peu plat', 'Des bugs et une image datée'], 'wreckfest'],
  'Wreckfest 2': [{ st: [72, 3754], sc: 7.3 }, 'Prometteur, mais encore trop vide pour certains.', ['Les dégâts et le son progressent', 'Une conduite plus accrocheuse'], ['Peu de contenu pour le prix', 'Un retour de force encore instable'], null],
  'CarX Drift Racing Online': [{ st: [95, 40382], mu: [8.3, 'Xbox'] }, 'Le chouchou du drift, à petit prix.', ['Une glisse très agréable', 'Les réglages et le jeu entre amis'], ['Il faut répéter pour débloquer les circuits', 'La fumée des adversaires gêne'], 'carx-drift-racing-online'],
  'CarX Drift Racing Online 2': [{ st: [76, 1729] }, 'Une suite qui s\'améliore : les avis récents sont bien meilleurs.', ['La glisse et la personnalisation', 'Des circuits soignés'], ['Des notes de drift jugées injustes', 'Plus de décorations personnelles'], null],
  'CarX Street': [{ st: [70, 9716], mu: [7.3, 'tous supports'] }, 'De la course de rue en monde ouvert, encore mal dégrossie.', ['Une préparation poussée', 'Ville, autoroutes et montagne'], ['L\'image, son point faible', 'La circulation qui vous percute'], 'carx-street'],
  'JDM: Japanese Drift Master': [{ st: [74, 2071], mc: [68, 'PC'], mu: [6.2, 'PC'] }, 'Beaucoup de charme japonais, un manque de finition.', ['L\'ambiance et les voitures', 'Une conduite agréable'], ['Un monde assez vide', 'Des bugs et des missions répétitives'], 'jdm-japanese-drift-master'],
  'DRIFT CE': [{ st: [73, 1830] }, 'Pour préparer sa voiture autant que pour glisser.', ['Un moteur à monter en détail', 'De beaux sons et une bonne fluidité'], ['Un retour de force à régler longuement', 'Un équilibre de conduite discuté'], null],
  'BeamNG.drive': [{ st: [97, 218852], sc: 7.7 }, 'Presque tout le monde l\'aime. Un bac à sable plus qu\'un jeu de course.', ['Une physique et des dégâts uniques', 'Des mises à jour et des ajouts sans fin'], ['Certains ajouts font ramer ou planter', 'Peu de but précis'], null],
  'Euro Truck Simulator 2': [{ st: [97, 149162], mc: [79, 'PC'], mu: [8.5, 'PC'], sc: 7.1 }, 'Reposant et étonnamment prenant. Parfait avec un volant.', ['La détente au volant', 'Le plaisir de traverser l\'Europe'], ['Des villes petites', 'Beaucoup de cartes en DLC'], 'euro-truck-simulator-2'],
  'SnowRunner': [{ st: [88, 19633], mc: [82, 'PC'], mu: [7.2, 'PS4'], sc: 6.9, ign: 8, jv: 8, ag: 7, w: 'SnowRunner' }, 'La boue comme casse-tête. Lent, et c\'est voulu.', ['Une boue et des camions très réalistes', 'Le jeu à plusieurs'], ['Un rythme très lent', 'Des commandes parfois pénibles'], 'snowrunner'],
  'iRacing Arcade': [{ st: [73, 1374], mc: [72, 'PC'], mu: [7.8, 'PC'] }, 'Une porte d\'entrée sympathique, un peu courte.', ['Simple et mignon', 'Une carrière accrocheuse'], ['Des courses trop courtes', 'Peu à faire à plusieurs'], 'iracing-arcade'],
  'Gear.Club Unlimited 2': [{ st: [68, 420], mc: [64, 'Switch'], w: 'Gear.Club_Unlimited_2' }, 'Correct, sans éclat.', ['De jolies voitures', 'Pas d\'achats dans le jeu'], ['Des courses courtes et répétitives', 'Des adversaires faibles'], null],
  'Gear.Club Unlimited 3': [{ st: [50, 56] }, 'Trop peu d\'avis pour juger. Nous n\'avons pas pu lire les commentaires.', [], [], null],
  'PISTA Motorsport': [{ st: [77, 162] }, 'Bon accueil pour un jeu encore jeune, avec un accent argentin rare.', ['Des voitures vraiment différentes', 'Des circuits absents ailleurs'], ['Un retour de force faible', 'Peu de contenu, un son à revoir'], null],
  'Initial Drift Online': [{ st: [78, 805] }, 'Un petit jeu gratuit pour les amoureux du drift de montagne.', ['L\'ambiance des cols japonais', 'Une communauté accueillante'], ['Moins de serveurs qu\'avant', 'Une erreur vous arrête net'], null],
  'Torque Drift': [{ st: [76, 4335] }, 'Plutôt apprécié. Nous n\'avons pas pu lire les commentaires.', [], [], null],
  'Split/Second': [{ st: [80, 1717], mc: [79, 'PC'], mu: [8, 'Xbox 360'], sc: 6.7, ign: 8.5, gs: 7.5, eg: 8, w: 'Split/Second' }, 'Des circuits qui explosent : toujours spectaculaire.', ['Des décors que l\'on fait s\'écrouler', 'Rapide et facile d\'accès'], ['Des rivaux qui reviennent toujours', 'Une conduite un peu molle'], 'splitsecond'],
};
// Pages où les notes ont été lues, quand il n'y a pas de fiche directe
const NOTES_AG = { 'Assetto Corsa': 'test-assetto-corsa-simulation-a-litalienne-48099', 'F1 25': 'test-f1-25-730959', 'Forza Motorsport': 'test-forza-motorsport-pc-588543', 'GRID Legends': 'test-grid-legends-review-478754', 'DiRT Rally 2.0': 'test-dirt-rally-2-0-191932', 'WRC Generations': 'test-wrc-generations-review-533769', 'WRC 9': 'test-wrc-9-356805', 'Forza Horizon 6': 'test-forza-horizon-6-review-800875', 'Forza Horizon 5': 'test-forza-horizon-5-456002', 'The Crew Motorfest': 'test-the-crew-motorfest-review-585443', 'Test Drive Unlimited Solar Crown': 'test-de-test-drive-unlimited-solar-crown-depart-loupe-pour-le-retour-de-la-licence-673462', 'Need for Speed Unbound': 'test-need-for-speed-unbound-review-536675', 'Need for Speed Heat': 'test-need-for-speed-heat-playstation-4-281049', 'Need for Speed Payback': 'test-need-for-speed-payback-retour-roi-117618', 'STAR WARS: Galactic Racer': 'test-star-wars-galactic-racer-827463', 'Wreckfest': 'test-wreckfest-de-la-boue-et-de-la-taule-153942', 'SnowRunner': 'test-snowrunner-326152' };
const SC_L = 'https://www.senscritique.com/', NOTES_SC = (() => { const o = {}, m = (u, l) => l.forEach(n => o[n] = SC_L + u);
  m('liste/4_wheels/3543331', ['WRC 10', 'Assetto Corsa Competizione', 'Forza Horizon 5', 'Forza Horizon 6', 'The Crew Motorfest', 'F1 25', 'Forza Motorsport', 'GRID Legends', 'Need for Speed Unbound', 'DIRT 5', 'Test Drive Unlimited Solar Crown']);
  m('top/les_meilleurs_jeux_need_for_speed/3263008', ['Need for Speed (2016)', 'Need for Speed Payback', 'Need for Speed Heat', 'Need for Speed Rivals']);
  m('top/les_meilleurs_jeux_need_for_speed/4051782', ['Need for Speed Most Wanted (2012)', 'Need for Speed Hot Pursuit Remastered']);
  m('top/les_meilleurs_jeux_qui_utilisent_un_volant/481135', ['Assetto Corsa', 'Richard Burns Rally', 'DiRT Rally 2.0', 'EA SPORTS WRC', 'RaceRoom']);
  m('liste/mon_top_10_des_simulations_de_courses_sur_pc/798506', ['iRacing', 'rFactor 2']); m('groupe/Assetto_Corsa/39453', ['Assetto Corsa EVO', 'Assetto Corsa Rally']);
  m('liste/les_meilleurs_jeux_pc_de_course_automobile_en_ecran_scinde/3450867', ['WRC Generations', 'V-Rally 4']); m('liste/top_jeux_de_course/3007976', ['WRC 9']); m('jeuvideo/le_mans_ultimate/78660661', ['Le Mans Ultimate']); m('groupe/ParisDakar/48951', ['Dakar Desert Rally']);
  m('liste/top_10_jeux_de_course_auto_ps4/1832920', ['The Crew 2', 'Burnout Paradise Remastered']); m('groupe/ridge_racer/167', ['Ridge Racer Unbounded']); m('liste/game_awards_2026/4429902', ['STAR WARS: Galactic Racer']); m('liste/retrospective_2026_jeux_video_ps5/4170960', ['Tokyo Xtreme Racer']);
  m('liste/best_arcade_racing_games/4105610', ['Wreckfest', 'Wreckfest 2']); m('jeuvideo/Beam_NG_drive/critique/58081092', ['BeamNG.drive']); m('liste/2021_jouons_pour_oublier_2020/2913113', ['Euro Truck Simulator 2', 'SnowRunner']); m('top/les_meilleurs_jeux_de_course/2416827', ['Split/Second']); return o; })();
const NOTES_IGDB = { 'Assetto Corsa': 'assetto-corsa', 'Assetto Corsa Competizione': 'assetto-corsa-competizione', 'Le Mans Ultimate': 'le-mans-ultimate', 'rFactor 2': 'rfactor-2', 'GRID Legends': 'grid-legends', 'DiRT Rally 2.0': 'dirt-rally-2-dot-0', 'EA SPORTS WRC': 'ea-sports-wrc', 'Dakar Desert Rally': 'dakar-desert-rally', 'Wreckfest': 'wreckfest' };
const SRC_NOTES = [['Steam', 'https://store.steampowered.com/'], ['Metacritic', 'https://www.metacritic.com/game/'], ['SensCritique', 'https://www.senscritique.com/jeuxvideo'], ['IGDB', 'https://www.igdb.com/'], ['ActuGaming', 'https://www.actugaming.net/'], ['Wikipédia', 'https://en.wikipedia.org/']];
const VID_BOX = [];
// Dans SimHub, la version maison de chaque objectif : [phrase, projets de l'atelier]
const HUB_MAISON = {
  tel: ['Donnez-lui l\'allure d\'un vrai tableau de bord.', ['Un ancien téléphone en vrai tableau de bord', 'Un support de téléphone']],
  ped: ['Le petit vibreur Dayton TT25 (≈ 16 €) se visse sous la platine des pédales. Il lui faut un ampli et une carte son, comme pour le siège.', ['Des vibrations dans le siège', 'Des moteurs dans les pédales']],
  siege: ['C\'est même la façon la plus courante de faire : un vibreur, un petit ampli, une planche.', ['Des vibrations dans le siège']],
  console: ['Tout ce que vous fabriquez se branche sur le PC, et marche donc aussi avec ces jeux de console.', ['Un ancien téléphone en vrai tableau de bord', 'Un iFlag']],
  flag: ['Environ trois fils à souder et une boîte à imprimer.', ['Un iFlag', 'Des GRID Brows maison', 'Un afficheur de rapport et de drapeaux', 'Un témoin de passage de vitesse', 'Les témoins de voiture à côté']],
  vent: ['Il n\'existe presque que fait maison, pour moins de 100 €.', ['Un générateur de vent']],
};

/* Moto : une seule rubrique pour tout ce qui existe. Relevé le 27 décembre 2026 */
// [nom, prix, étape, phrase, [[titre, texte]…], liens]
const MOTO = [
  ['Votre manette', 'Rien à acheter', 'Pour commencer', 'Le stick incline la moto, les gâchettes dosent le gaz et le frein. Tous les jeux de moto sont pensés pour elle.',
    [['Vous dirigez', 'Avec le pouce'], ['Marche sur', 'PC, PlayStation, Xbox'], ['On aime moins', 'Aucune sensation de guidon']], []],
  ['Un guidon fait maison', '≈ 50 € et du temps', 'Petit budget', 'Des poignées de moto, une carte Arduino Pro Micro et quatre potentiomètres pour le gaz, les freins et l\'embrayage.',
    [['Vous dirigez', 'Selon votre montage : au guidon ou en vous penchant'], ['Marche sur', 'PC. Un bricoleur a contourné le problème sur PlayStation : son guidon actionne une vraie manette.'], ['Il faut savoir', 'Souder, et recopier un programme Arduino'], ['On aime moins', 'Pas de retour de force']],
    [['Un guidon USB à 50 €, Instructables (en anglais)', 'https://www.instructables.com/50-Bucks-USB-Bike-Controller'], ['Poignées, freins et embrayage pour GP Bikes, XSimulator (en anglais)', 'https://www.xsimulator.net/community/goto/post?id=251358'], ['La moto en acier de The Q, Hackaday (en anglais)', 'https://hackaday.com/2021/09/04/motorcycle-simulation-rig-is-off-to-the-races']]],
  ['Moza, guidon MotoGP', 'Prix pas encore annoncé', 'Annoncé pour décembre 2026', 'Un guidon de 62 cm qui remplace le volant sur votre base Moza, de la R3 à la R25. Gaz, frein avant, embrayage et frein arrière au pouce.',
    [['Vous dirigez', 'Au guidon, avec retour de force. Deux modes : incliner la moto directement, ou contre-braquer comme en vrai.'], ['Marche sur', 'PC. Aucune console annoncée.'], ['Il faut déjà', 'Une base Moza. Les autres marques sont exclues.'], ['On aime moins', 'Rien pour s\'asseoir : le châssis est à faire ou à acheter ailleurs. SuperChicane attend un essai avant de juger le retour de force.']],
    [['SuperChicane, ce qu\'on sait', 'https://superchicane.fr/moza-motogp-guidon/'], ['Moza, la page officielle (en anglais)', 'https://mozaracing.com/pages/moto-gp'], ['BoxThisLap, la date (en anglais)', 'https://boxthislap.org/moza-motogp-handlebar-december-2026-launch/']]],
  ['LeanGP Home', '1 899 €', 'En vente', 'Une moto réduite à l\'essentiel : cadre, réservoir, selle et guidon. Vous vous penchez, elle s\'incline. Marque espagnole.',
    [['Vous dirigez', 'Avec le corps. À son lancement, elle ne lisait que l\'inclinaison, pas le contre-braquage.'], ['Marche sur', 'PC, PlayStation 4, Xbox et d\'autres consoles, sans réglage selon la marque. Pour la PS5, demandez avant d\'acheter.'], ['Place', 'Moins de 1 m², et elle se plie'], ['On aime moins', 'Réservée à la maison. Nous n\'avons trouvé aucun test récent.']],
    [['LeanGP, le site officiel', 'https://leangp.com/fr/'], ['Road to VR, la présentation de 2018 (en anglais)', 'https://www.roadtovr.com/?p=75892']]],
  ['Trak Racer TRZ', '1 999 €', 'En précommande', 'Une moto sans moteur : des ressorts et des amortisseurs vous redressent. Elle penche jusqu\'à 40° environ.',
    [['Vous dirigez', 'Avec le corps et le guidon. Le contre-braquage se désactive.'], ['Marche sur', 'PC. Pas de prise en charge officielle des consoles : il faut un adaptateur vendu à part.'], ['Place', 'Environ 96 × 107 cm, 55 kg. Pilote jusqu\'à 136 kg.'], ['On aime moins', 'La date de livraison a déjà changé plusieurs fois : demandez-la avant de payer.']],
    [['SuperChicane, au salon de Francfort', 'https://superchicane.fr/trak-racer-motos-truck-et-trois-cockpits-licensies/'], ['Trak Racer, la fiche (en anglais)', 'https://trakracer.eu/products/trz-motorbike-racing-simulator']]],
  ['Moto Trainer', 'Sur devis', 'Pour les écoles et les salles', 'Vous montez sur une vraie moto, la vôtre par exemple. La machine l\'incline jusqu\'à 60°. C\'est le simulateur sous licence MotoGP.',
    [['Vous dirigez', 'Avec les vraies commandes de la moto'], ['Marche avec', 'Son logiciel d\'entraînement, et un jeu dans la version MotoGP'], ['Place', '2,70 × 2,40 m'], ['Où essayer', 'Florence, Monza et Saint-Marin. Aucun centre français trouvé.']],
    [['Moto Trainer, le site officiel', 'https://motorbikesimulator.com/fr/simulateur-de-moto/'], ['RacingGames, la présentation (en anglais)', 'https://racinggames.gg/motogp/bikers-finally-take-the-lead-in-sim-racing-motorbike-bike-motorcycle-moto-gp-rig']]],
];
// [vous, notre conseil]
const MOTO_CAS = [
  ['Vous voulez juste essayer', 'Gardez votre manette, et prenez un jeu en promotion.'],
  ['Vous avez une base Moza et un PC', 'Attendez le prix et les premiers essais du guidon. C\'est la piste la plus simple pour vous.'],
  ['Vous jouez sur console', 'LeanGP est la seule moto d\'ici annoncée pour les consoles. Faites confirmer la vôtre par écrit.'],
  ['Vous cherchez les sensations sur PC', 'TRZ ou LeanGP. La TRZ ajoute le guidon et le contre-braquage, LeanGP se range plus facilement.'],
  ['Vous aimez bricoler', 'Commencez par le guidon à 50 €. Vous ferez la moto autour ensuite.'],
];
// [jeu, pour quoi, Moza, TRZ, lien]
const MOTO_JEUX = [
  ['MotoGP 26', 'Le championnat officiel', 'Oui, retour de force prévu', 'Oui', ['Wikipédia (en anglais)', 'https://en.wikipedia.org/wiki/MotoGP_26']],
  ['RIDE 6', 'Le plus de motos de route', 'En préparation', 'Oui', ['Steam', 'https://store.steampowered.com/app/2815070/RIDE_6/']],
  ['GP Bikes', 'La simulation pure. PC seulement, compatible VR', 'Oui', 'Oui', ['Steam', 'https://store.steampowered.com/app/848050/GP_Bikes/']],
  ['TrackDayR', 'Piste, moto-cross, scooters, side-cars. PC, compatible VR', 'Oui', 'Non cité', ['Steam', 'https://store.steampowered.com/app/1511630/TrackDayR/']],
  ['TT Isle of Man 3', 'La course sur route de l\'île de Man', 'En préparation', 'Oui', ['Steam', 'https://store.steampowered.com/app/1924170/']],
];
DEPARTS.push(['Et si je préférais la moto ?', 'moto', 'Guidons, motos qui penchent et jeux']);

/* SimHub, le complément Track Thirty Two (anciennement Daniel Newman Racing, DNR). Relevé le 28 décembre 2026 */
const COMPL_T32 = {
  bloc: [
    ['Gratuit', ['Le complément à installer dans SimHub.', 'Tous leurs tableaux de bord, à télécharger.', 'Les lumières de régime de base.']],
    ['Payant, ≈ 4 à 12 € par mois', ['Régler les couleurs, les lumières et les affichages à son goût.', 'Les affichages par-dessus le jeu, le classement virage par virage, l\'analyse des tours et la radio d\'équipe, disponible en français.', 'Essai de 7 jours, sans carte bancaire.']],
  ],
  faire: ['Installez d\'abord SimHub, puis fermez-le.', 'Créez un compte gratuit sur leur site et téléchargez le complément.', 'Installez-le, ouvrez SimHub et connectez-vous une fois.', 'Choisissez un tableau de bord, puis déclarez votre matériel dans le complément.'],
  l: [['Track Thirty Two, le site', 'https://www.trackthirtytwo.com/fr'], ['Track Thirty Two, les prix', 'https://www.trackthirtytwo.com/fr/pricing'], ['Track Thirty Two, bien démarrer (en anglais)', 'https://www.trackthirtytwo.com/getting-started']],
};
