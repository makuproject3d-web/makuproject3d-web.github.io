// Avis du paddock : toutes les données de l'outil. Pour ajouter un test, copiez une ligne.
// Un avis écrit : [source, n, résumé]   n : 1 = recommandé, 0.5 = partagé, 0 = déconseillé
// Une vidéo :     [identifiant YouTube, chaîne, titre court, langue, secondes de départ (facultatif)]
// Règle : on ne résume que ce qui a été lu. Une vidéo non regardée est citée par son titre, sans avis attribué.

const SOURCES = {
  sc:  { nom: 'SuperChicane', abo: 'https://www.youtube.com/@superchicane', b: 'https://superchicane.fr/meilleur-volant-direct-drive/', p: 'https://superchicane.fr/meilleur-pedalier-simracing/', date: 'nov. 2026' },
  lmv: { nom: 'Sam et Flo', abo: 'https://www.youtube.com/@SametFlo', date: '2026' },
  pil: { nom: 'La Piloterie', abo: 'https://www.youtube.com/@LaPiloterie', url: 'https://lapiloterie.com/test-logitech-rs50/', date: 'nov. 2026' },
  hr:  { nom: 'HomeRacing', date: 'juil. 2025' },
  bm:  { nom: 'Boosted Media', abo: 'https://www.youtube.com/@boostedmedia', url: 'https://boostedmedia.net/sim-racing/hardware-reviews/the-essential-direct-drive-sim-racing-buyers-guide/', date: 'déc. 2026', en: 1 },
  src: { nom: 'SimRacingCockpit', url: 'https://simracingcockpit.gg/direct-drive-wheels/', date: 'déc. 2026', en: 1 },
  srs: { nom: 'SimRacingSetup', url: 'https://simracingsetup.com/product-guides/best-sim-racing-pedals/', date: 'janv. 2026', en: 1 },
};

// vis : [fixation, lien vers la notice du fabricant]
// m : machines (pc, ps, xb)   nm : couple annoncé   prix : repère en euros, base seule sauf pack
const BASES = [
  { id: 't598', nom: 'Thrustmaster T598', marque: 'Thrustmaster', m: ['pc', 'ps'], nm: 5, prix: 500, pack: 1, note: 'Pack complet. La version Xbox est un modèle séparé.', avis: [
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
  { id: 'rs50', vis: ["Vis M6 avec rondelles et écrous coulissants. Deux écrous suffisent si votre châssis n'a pas les quatre trous.", "https://www.logitech.com/content/dam/support/simulation/rs50/rs50-ps-and-pc-setup-guide-ap.pdf"], nom: 'Logitech G RS50', marque: 'Logitech', m: ['pc', 'ps', 'xb'], nm: 8, prix: 400, note: 'Prenez la version de votre console. Sur Xbox, il faut aussi le moyeu RS Xbox.', avis: [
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
  { id: 'dd+', vis: ["4 vis M6, longueur = 10 mm + l'épaisseur du support, par-dessous ou par les côtés. Écrous fournis, vis non fournies. Jamais par les trous de face.", "https://www.fanatec.com/us/en/explorer/products/racing-wheels-wheel-bases/cs-dd-plus/"], nom: 'Fanatec ClubSport DD+', marque: 'Fanatec', m: ['pc', 'ps', 'xb'], nm: 18, prix: 650, note: 'Xbox avec une roue sous licence.', avis: [
      ['sc', 1, 'Rien d\'équivalent sur PlayStation parmi leurs tests. Pince de bureau chère, pas de fixation avant.'],
      ['bm', 0.5, 'Son intérêt, c\'est la PS5. Les autres n\'en ont en général pas besoin.']],
    videos: [] },
  { id: 'evop', vis: ["Par-dessous : vis M6 × 10. Équerres latérales ou avant en option : M6 × 12 côté base, M8 × 14 côté châssis.", "https://cdn.shopify.com/s/files/1/0764/6756/8943/files/Alpha_EVO-User_Guide-EN-2026.4.14.pdf?v=1776160385"], nom: 'Simagic Alpha EVO Pro', marque: 'Simagic', m: ['pc'], nm: 18, prix: 755, avis: [
      ['sc', 1, 'Leur référence sur PC, très vive en rallye. Exige un cockpit rigide.'],
      ['bm', 1, 'Même gamme EVO très recommandée, avec plus de réserve de couple.']],
    videos: [['EDOHn94-Hbo', 'Gaga Racing', 'Test complet de l\'Alpha EVO Pro 18 Nm', 'fr']] },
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
  { id: 'podium', nom: 'Fanatec Podium Pedals Formula', marque: 'Fanatec', m: ['pc', 'ps', 'xb'], via: ['Fanatec'], lie: 1, prix: 700, frein: 'Capteur de pression, 150 kg', cockpit: 1, note: 'Cockpit obligatoire. Vérifiez le stock : problème de vis reconnu par Fanatec sur certaines unités.', avis: [
      ['sc', 1, 'Le meilleur essayé sur console : freinage très répétable, réglages gardés dans le pédalier.']],
    videos: [['CoHDUFtr8y0', 'L1ftandCoast', 'Podium Pedals après deux mois d\'usage', 'fr'], ['4dw8o4QYlOM', 'Phildecaracing', 'Podium Formula : vraiment à la hauteur ?', 'fr']] },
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
// [nom, lien, ce qu'on y trouve, petite chaîne]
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
  '27': { nom: 'Un 27 pouces', l: 59.8, r: 0, n: 1, px: [2560, 1440] },
  '34': { nom: 'Ultra large 34', l: 80, r: 150, n: 1, px: [3440, 1440] },
  '49': { nom: 'Ultra large 49', l: 119.7, r: 100, n: 1, px: [5120, 1440] },
  't27': { nom: '3 × 27 pouces', l: 59.8, r: 0, n: 3, px: [7680, 1440] },
  't32': { nom: '3 × 32 pouces', l: 70.8, r: 0, n: 3, px: [7680, 1440] },
};
const BESOINS = {
  voir: ['Voir les voitures à côté', 't27', 'Trois écrans. Vous gardez dans le coin de l\'œil les voitures à votre hauteur et le point de corde des virages serrés.'],
  simple: ['Du simple à installer', '49', 'Un ultra large 49 pouces. Une seule dalle, aucune bordure au milieu, peu de réglages.'],
  mixte: ['Jouer et travailler', '34', 'Un ultra large 34 pouces. Il tient sur un bureau et reste agréable pour le reste.'],
  petit: ['Commencer à petit prix', '27', 'Un seul écran, placé le plus près possible derrière la base. C\'est la distance qui change le plus la vue.'],
};
const AVIS_ECRAN = [
  ['AD SimRacing', 'https://adsimracing.ch/triple-ecran-en-simracing-le-meilleur-choix-pour-limmersion/', 'sept. 2026', 'Roule en triple depuis des années et le défend pour l\'immersion. Conseille l\'ultra large à qui manque de place ou veut brancher et jouer.'],
  ['SimRacingCockpit', 'https://simracingcockpit.gg/triple-monitors-1080p-vs-1440p/', 'oct. 2026, en anglais', 'A eu un triple, puis un 49 pouces, puis est revenu au triple. Conseille pourtant un seul ultra large à la plupart des gens.'],
];
const VIDEOS_ECRAN = [
  ['e0hKwkhpzos', 'L1ftandCoast', 'Un écran c\'est bien, trois c\'est mieux ?', 'fr'],
  ['KV8HcrCjfAQ', 'L1ftandCoast', 'Écran ou réalité virtuelle ? (2023)', 'fr'],
  ['2AQGnuAJ9jg', 'adam NAHASH64', '49 pouces, triple écran ou VR (vidéo de 2019)', 'fr'],
];

// Neuf et occasion. neuf : repère en euros ; occ : [bas, haut] des prix demandés vus sur leboncoin en décembre 2026
// vrai : ce qu'on en retient ; verif : points à contrôler ; src : [nom, lien]
const OCCASION = [
  { nom: 'Logitech G29', neuf: 230, occ: [90, 220], vrai: 'La porte d\'entrée la moins chère.', verif: 'Capteurs de pédales qui s\'usent : l\'accélérateur ou le frein saute, ou n\'atteint plus 100 %. Le bruit d\'engrenages est normal, les à-coups ne le sont pas.', src: [['Testeur de volant en ligne', 'https://controllertest.io/steering-wheel-tester/']] },
  { nom: 'Thrustmaster T300 RS GT, avec pédales', neuf: 380, occ: [230, 250], vrai: 'Correct pour débuter sur PlayStation.', verif: 'La base chauffe et réduit sa force après 20 à 30 minutes. Faites-la tourner assez longtemps avant de payer. Demandez si l\'alimentation a déjà été changée.', src: [['Racing Rig Guide', 'https://racingrigguide.com/blog/thrustmaster-t300-rs-review']] },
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
  { nom: 'Voiture et avion dans le même cockpit', t: 'Cinq ans de travail pour un simulateur sur vérins qui passe de la course au vol en quelques minutes.', v: ['9-arZK3-RqI', 'SimEvolved', 'Mon setup course et vol', 'en'] },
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
  ['Assetto Corsa Rally', 'r', 0, 'Steam', 'VR annoncée pour fin 2026. Vérifiez la fiche Steam avant d\'acheter.'],
  ['Forza Horizon et Forza Motorsport', 'd c', 0, '', 'Aucun mode VR, ni sur PC ni sur Xbox.'],
  ['The Crew Motorfest', 'd', 0, '', 'Aucun mode VR.'],
  ['Rennsport', 'c', 0, '', 'La VR a été retirée.'],
];
const SRC_VR = [['SimRacingCockpit, les jeux en VR', 'https://simracingcockpit.gg/vr-sim-racing-games/'], ['Owl3D, liste relevée sur Steam', 'https://www.owl3d.com/guides/psvr2-sim-racing-pc'], ['The XR School, DiRT Rally 2.0', 'https://thexrschool.com/dirt-rally-2-0/']];

// Frein à main selon la discipline. a : angle du levier dessiné (90 = vertical), x : décalage avant, y : hauteur
const DISCIPLINES = {
  rallye: { nom: 'Rallye', besoin: 'Presque indispensable', lev: 'Vertical', a: 86, x: 62, y: 34, course: 'Courte et franche', place: 'Haut et près du volant. La poignée arrive vers le bas de la jante.', geste: 'On tire fort et on relâche vite pour faire pivoter la voiture en épingle.', jeux: 'EA Sports WRC, DiRT Rally 2.0, Richard Burns Rally, Assetto Corsa Rally',
    bv: 'seq', boite: 'Séquentielle', bpq: 'On braque beaucoup : le levier reste toujours au même endroit, alors que les palettes tournent avec le volant.', px: 302, py: 158 },
  drift: { nom: 'Drift', besoin: 'Presque indispensable', lev: 'Vertical, ou horizontal si vous préférez', a: 74, x: 88, y: 50, course: 'Longue, facile à doser', place: 'Un peu plus bas et plus en avant qu\'en rallye, pour l\'attraper pendant le contre-braquage.', geste: 'On dose en continu pour garder l\'angle. Un capteur de pression aide davantage ici.', jeux: 'Assetto Corsa, CarX Drift Racing Online, BeamNG.drive',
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
  { nom: 'Fanatec ClubSport Shifter SQ V1.5', prix: 260, type: 'Les deux : en H et séquentielle', m: 'PC. Consoles avec une base Fanatec', t: 'On change de mode avec un curseur, sans outil. Le choix si vous jouez à tout. Ses rails latéraux peuvent porter le frein à main ClubSport V2.', vis: ['Par-dessous : 4 vis M6, 15 mm de filetage maximum. Par les côtés : vis M5 et écrous en T fournis, 8 mm maximum.', 'https://www.fanatec.com/eu/en/explorer/products/shifters/clubsport-shifter-sq-v15/'], v: [['kPWL0G3bp9I', 'Sim-racing.fr', 'Test du ClubSport Shifter SQ V1.5', 'fr']] },
  { nom: 'Heusinkveld MagShift', prix: 399, type: 'Séquentielle', m: 'PC', t: 'Les meilleures sensations parmi les séquentiels testés par SuperChicane. Dur, bruyant et fait surtout pour le rallye.', v: [['NA3tAfP1jHw', 'SuperChicane', 'Test du Heusinkveld MagShift', 'fr']] },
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
  { nom: 'RS Round Wheel', b: 'Logitech', dm: 290, f: 'rond', d: 'rallye drift route', prix: null, m: 'PC, consoles selon le moyeu et la base', t: 'Rigide et bien construit, un peu petit pour le rallye. Se monte sur le moyeu RS Wheel Hub, avec une base RS50 ou PRO.' },
];
const ATTACHES = {
  Fanatec: ['QR1 et QR2 ne vont pas ensemble', ['Une roue QR1 ne se monte pas sur une base QR2, et inversement.', 'C\'est la seule modification à prévoir : l\'attache de la roue se remplace, une par roue. Comptez environ 60 dollars, 100 pour la version Pro.', 'Côté base, le QR2 existe pour les CSL DD et GT DD Pro (Type-C), et pour les Podium DD1 et DD2 (Type-M). ClubSport DD et DD+ l\'ont d\'origine. Rien n\'est prévu pour les anciennes bases à courroie.', 'Certaines roues anciennes ont une attache fixe, impossible à convertir : la ClubSport Formula Carbon, par exemple.', 'QR2 Lite : sur ClubSport DD, Fanatec annonce une limite de 8 Nm. Des roues récentes en sont dispensées : lisez la fiche de la roue.'], 'https://www.fanatec.com/eu/en/explorer/products/racing-wheels-wheel-bases/planning-your-upgrade-from-qr1-to-qr2/'],
  Moza: ['Une seule attache', ['Les volants Moza se montent sur toutes les bases de la marque.', 'Sur la R5, certains comme le RS V2 passent par une liaison filaire.', 'Une roue d\'une autre marque avec adaptateur garde la direction, mais perd ses boutons et ses palettes.'], 'https://simracingmanual.com/hardware/wheel-rims-and-quick-release/'],
  Simagic: ['QR50 et QR70', ['Les deux attaches diffèrent : le QR70 concerne surtout les séries GT1, P-325D et P-330R. Vérifiez celle de la roue avant d\'acheter.', 'Les Zeus et Neo X récents demandent un module Maglink sur les bases plus anciennes.'], 'https://simracingmanual.com/hardware/wheel-rims-and-quick-release/'],
  Thrustmaster: ['À visser ou à verrou', ['T300, TX, T-GT, TS-XW et TS-PC : la roue se visse.', 'T598 et T818 : attache rapide à verrou.', 'Une ancienne roue passe sur T598 ou T818 avec l\'adaptateur de la marque, environ 45 à 55 dollars.'], 'https://simracingmanual.com/hardware/wheel-rims-and-quick-release/'],
  Logitech: ['Un moyeu à part', ['Les roues RS se fixent sur le moyeu RS Wheel Hub, qui se monte sur les bases RS50 et PRO.', 'Pour la Xbox, il faut la version Xbox du moyeu.'], 'https://superchicane.fr/meilleur-volant-rallye/'],
};
const CONSOLE_ROUE = 'Sur console, la licence compte autant que l\'attache. Chez Fanatec, la licence PlayStation est dans la base et celle de la Xbox dans la roue.';
const CTL_ROUE = ['Demandez une photo de l\'arrière : c\'est là qu\'on voit l\'attache. Chez Fanatec, QR1, QR1 Lite, QR2 ou attache fixe.', 'Ajoutez le prix de la conversion au prix demandé avant de comparer avec le neuf.', 'Faites essayer chaque bouton, chaque molette et chaque palette dans le logiciel de la marque, en vidéo si vous êtes loin.', 'Un seul bouton mort : le bouton est usé. Plusieurs à la fois : souvent les contacts de l\'attache, sales ou tordus.', 'Regardez les coutures à l\'intérieur du cercle, l\'Alcantara lustré, le caoutchouc qui pèle et les vis oxydées.', 'Secouez la roue montée sur la base : elle ne doit avoir aucun jeu.', 'Vérifiez la console indiquée sur la roue, surtout pour une Xbox.', 'Modèle arrêté, comme la McLaren GT3 V2 : bonne affaire possible, mais pièces plus rares.'];
const SRC_VOLANT = [['SuperChicane, volants de rallye', 'https://superchicane.fr/meilleur-volant-rallye/'], ['Phildecaracing, quelle jante pour quel usage', 'https://phildecaracing.com/fr/actualites/jante-volant-formula-gt-rallye/'], ['HomeRacing, GT, formule ou rond', 'https://homeracing.fr/guide-comment-bien-choisir-son-volant-de-simracing/'], ['Fanatec, diamètre par discipline (en anglais)', 'https://www.fanatec.com/eu/en/explorer/products/steering-wheel/ideal-sim-racing-wheel-size/'], ['Sim Racing Manual, attaches rapides (en anglais)', 'https://simracingmanual.com/hardware/wheel-rims-and-quick-release/'], ['Fanatec, questions sur le QR2 (en anglais)', 'https://help.fanatec.com/hc/en-us/articles/48609612849425-QR2-FAQ'], ['SimRacingCockpit, volants Fanatec (en anglais)', 'https://simracingcockpit.gg/best-fanatec-wheel/'], ['Racing Rig Guide, volants Moza (en anglais)', 'https://racingrigguide.com/blog/moza-steering-wheels-guide-2026'], ['SuperChicane, gamme Simagic', 'https://superchicane.fr/quel-volant-simagic-choisir-presentation-de-la-gamme/'], ['Jsem Racing, choisir sa jante', 'https://jsemracing.com/volant-simracing/volant-seul-pour-base/'], ['Overtake, guide des volants (en anglais)', 'https://www.overtake.gg/news/the-basic-sim-racing-wheel-guide-2026.4568/'], ['Simrace-her, Fanatec d\'occasion (en anglais)', 'https://simrace-her.com/fanatec-occasion/'], ['SimStaff, boutons Fanatec en panne (en anglais)', 'https://simstaff.net/fix-your-fanatec-v2-5x-button-input-issues/'], ['SimRev, prix des attaches QR2 (en anglais)', 'https://simrev.com/news/fanatec-qr2-vs-qr1-guide']];

// Accessoires du ClubSport V3
const ACC_V3 = [['Kit amortisseur', 'Environ 80 €, un par pédale, pour l\'accélérateur ou le frein. Une molette règle la résistance. Fanatec le recommande surtout à l\'accélérateur ; au frein, les avis sont plus partagés.'], ['Moteurs de vibration', 'Montés d\'origine : celui du frein signale le blocage ou l\'ABS, celui de l\'accélérateur la perte d\'adhérence.']];
const SRC_V3 = [['Fanatec, kit amortisseur du V3 (en anglais)', 'https://www.fanatec.com/eu/en/explorer/products/pedals/v3pedals-damper-kit-advantage/'], ['Fanatec, ClubSport Pedals V3 (en anglais)', 'https://www.fanatec.com/eu/en/p/pedals/csp_v3/clubsport-pedals-v3']];
const FREINS = [
  { nom: 'Moza HBP', prix: 109, m: 'PC. Sur PS5, seulement Gran Turismo 7 avec une base Moza PlayStation', cap: 'Capteur de position', t: 'Le meilleur rapport qualité-prix sur PC selon SuperChicane. Vertical ou horizontal.', vis: ['Trous pour vis M6 : deux dans l\'axe suffisent.', 'https://image.gudsen.com/mozaracing/HBP%20Handbrake/MOZA%20HBP%20Handbrake%20User%20Manual.pdf'], v: [['ZaJRpdtHIWs', 'Phildecaracing', 'Son avis sur le frein à main Moza', 'fr'], ['ieQrOu2Pb0c', 'Olivier iRacing', 'Test du Moza HBP', 'fr']] },
  { nom: 'SimNet SHB-100', prix: 123, m: 'PC, PlayStation et Xbox avec une base Fanatec', cap: 'Capteur de pression, 100 kg', t: 'La référence de SuperChicane, y compris sur console. Rallonge et poignée souple conseillées.', v: [['zBINDoyrphA', 'Serial Driver', 'SHB-100, compatible PC et consoles', 'fr'], ['JUKOnKB9aD4', 'SuperChicane', 'Test du SimNet SHB-100', 'fr']] },
  { nom: 'Logitech G RS Shifter & Handbrake', prix: 150, m: 'PC, PlayStation et Xbox avec une base Logitech', cap: 'Levier de vitesses et frein à main en un', t: 'Le choix logique chez Logitech. Sur PlayStation, le dosage n\'a marché que dans Gran Turismo pendant leur test.', v: [['ekP2eTUX844', 'SuperChicane', 'Test du RS Shifter & Handbrake', 'fr']] },
  { nom: 'SRP HB', prix: 405, m: 'PC', cap: 'Piston à air', t: 'Leur préféré pour le drift et le rallye : très doux à doser. Châssis rigide obligatoire.', v: [['G2QjIWZ2U38', 'SuperChicane', 'Test du SRP HB', 'fr']] },
];
const SRC_FREIN = [['SuperChicane, guide des freins à main', 'https://superchicane.fr/meilleur-frein-a-main-simracing/'], ['Simgasm, hauteur de montage', 'https://simgasm.com/fr/blogs/articles/configuration-du-frein-a-main-moza-hbp-montage-hauteur-calibrage-et-zones-mortes-1'], ['SRP, vertical ou horizontal', 'https://simracing-pro.com/handbrake-mounting-horizontal-vs-vertical/']];

// Vérins. mv : mouvements reproduits
const VERINS = {
  2: { mv: ['Freinage et accélération', 'Appui en virage'], t: 'Le cockpit penche, de façon simplifiée. C\'est l\'entrée de gamme.', prix: 'Environ 1 200 € à monter soi-même, à partir de 3 800 € tout prêt.' },
  4: { mv: ['Freinage et accélération', 'Appui en virage', 'Bosses et vibreurs'], t: 'Un vérin à chaque coin : la configuration standard. Le châssis monte, descend et penche dans tous les sens.', prix: 'À partir de 5 000 € environ tout prêt.' },
  6: { mv: ['Freinage et accélération', 'Appui en virage', 'Bosses et vibreurs', 'Poussée avant et arrière', 'Perte d\'adhérence'], t: 'Le cockpit avance, recule et décroche de l\'arrière. Vous sentez la glisse avant de la voir.', prix: 'Environ 2 700 € à monter soi-même. Bien plus cher tout prêt.' },
};
const SRC_VERINS = [['V-TRAX, kit à monter', 'https://vtrax.by-latelier.com/'], ['Stealth Gamer, D-BOX et Simrig', 'https://www.stealth-gamer.com/fr/blog/guide-verins-motion-simracing.html'], ['SimKing, plateformes et prix', 'https://simking.eu/fr_fr/motion-platform.html']];
const AVANT_VERINS = [
  'Un cockpit en profilé bien rigide. Sur un châssis souple, le mouvement se perd.',
  'Une bonne base, un bon pédalier et un bon écran d\'abord : ils changent plus la conduite.',
  'Un arrêt d\'urgence à portée de main, et rien ni personne sous le châssis.',
  'Un kit à monter fonctionne en 230 V. Faites vérifier le câblage par un électricien si vous avez le moindre doute.',
  'Le sol, le bruit et les voisins : le châssis bouge pour de vrai.',
];

// Prix d'occasion : o = [bas, haut] des prix demandés sur leboncoin, n = nombre d'annonces du produit seul, q = précision, v = annonces d'une autre version
const OCC = {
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
  ['Farming Simulator 25', 'u', 2, 'Volant pris en charge.', 'moza'],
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
const DEPARTS = [
  ['Je débute, je ne sais pas quoi acheter', 'materiel', 'Trois questions, puis des ensembles compatibles'],
  ['Mon budget est serré', 'occasion', 'Occasion, reconditionné et pannes à repérer'],
  ['J\'ai un volant, marche-t-il dans mon jeu ?', 'compat', 'Jeux PC, du circuit à l\'arcade'],
  ['Je veux mon volant dans mes vieux jeux', 'emu', 'Quel émulateur, et le retour de force enfin réglé'],
  ['Quelle roue pour ma discipline ?', 'volants', 'Diamètre, forme et attaches'],
  ['Où mettre la boîte et le frein à main ?', 'frein', 'Type de levier et position, vus de dessus'],
  ['Écran large, trois écrans ou casque VR ?', 'ecran', 'Ce que l\'on voit vraiment, calculé'],
  ['Je veux aller au bout', 'verins', 'Vérins et cockpits hors normes'],
];
// Émulation. f : 2 retour de force, 1 partiel, 0 non
const EMU = {
  ps2: { nom: 'PlayStation 2', emu: 'PCSX2', f: 2, r: 'Il imite les volants Logitech de l\'époque.', faire: ['Paramètres, Contrôleurs, puis Port USB 1.', 'Choisissez un volant, par exemple Driving Force Pro.', 'Attribuez la direction, les pédales, puis la ligne « Force Feedback » : sans elle, rien ne bouge.', 'Dans le jeu, réglez le centre et calibrez si le menu existe.'], angle: '900° avec Driving Force Pro. Environ 200° avec le premier Driving Force.', jeux: 'Gran Turismo 4, Enthusia, Initial D Special Stage, Tokyo Xtreme Racer.', piege: 'Des joueurs signalent des coupures sur GT4 selon la version, et aucun effet sur GT3.', s: 'pc1 pc2 pc3 pc5 bat' },
  ps3: { nom: 'PlayStation 3', emu: 'RPCS3', f: 1, r: 'Il imite un Logitech G27. La fonction est encore en bêta.', faire: ['Configuration, USB Devices, puis Logitech G27 Wheel.', 'Attribuez le volant, les pédales et les boutons.', 'Choisissez votre volant comme appareil de retour de force.', 'Déconnectez la manette si le jeu ignore le volant.'], angle: '900°.', jeux: 'Conçu pour Gran Turismo 5 et 6. Étendu ensuite à OutRun Online Arcade, Midnight Club: Los Angeles ou Need for Speed: Undercover.', piege: 'La force est dosée pour un G27, bien moins puissant qu\'une base Direct Drive : baissez-la avant de rouler. F1 2010 ne marchait pas chez un joueur en Fanatec.', s: 'rp1 rp2 rp3 rp4' },
  dc: { nom: 'Dreamcast et Naomi', emu: 'Flycast', f: 1, r: 'Le retour de force existe pour les versions arcade, pas pour toute la Dreamcast.', faire: ['Prenez une version 2.4 ou plus récente.', 'Attribuez le volant dans les réglages des manettes.', 'Pour les bornes, calibrez dans le menu Test du jeu.', 'Rien ne bouge ? Essayez FFB Arcade Plugin.'], angle: '270°, comme les bornes.', jeux: 'F355 Challenge, 18 Wheeler, Initial D, Club Kart, King of Route 66, Maximum Speed, Faster Than Speed.', piege: 'Crazy Taxi n\'est pas dans la liste : FFB Arcade Plugin gère la version PC de Steam.', s: 'fl1 ffb' },
  gc: { nom: 'GameCube', emu: 'Dolphin', f: 2, r: 'Il imite le volant Logitech Speed Force.', faire: ['Manettes, Port 1 : choisissez Steering Wheel.', 'Attribuez la direction et les pédales.', 'Pour la vibration (Rumble), choisissez l\'effet « Constant » de votre volant.', 'Le volant tire du mauvais côté ? Passez la plage de 100 à -100.'], angle: '270° pour commencer.', jeux: 'F-Zero GX est la référence. Burnout 2, les Need for Speed et Mario Kart: Double Dash acceptent aussi le volant.', piege: 'Reconnaître le volant ne veut pas dire avoir le retour de force : cela dépend du jeu.', s: 'do1 do2 bat' },
  m2: { nom: 'Sega Model 2', emu: 'Model 2 Emulator ou Keishō', f: 2, r: 'Les premières bornes 3D de Sega, avec leurs effets d\'origine.', faire: ['Model 2 Emulator : ouvrez EMULATOR.INI et mettez EnableFF=1.', 'Keishō : cochez le retour de force et réglez sa force.', 'Attribuez le volant dans le jeu lancé.', 'Une force constante d\'un côté ? Essayez FFB Arcade Plugin.'], angle: '270°.', jeux: 'Daytona USA, Sega Rally, Sega Touring Car, Indy 500, Super GT 24h.', piege: 'Dans Sega Rally, un joueur avait un volant qui tirait toujours à gauche.', s: 'ac3 as1 ffb rb' },
  m3: { nom: 'Sega Model 3', emu: 'Supermodel', f: 1, r: 'Prévu pour trois jeux seulement, sous Windows.', faire: ['Dans la configuration, mettez ForceFeedback = 1.', 'Gardez le mode d\'entrée DirectInput.', 'Baissez DirectInputConstForceMax (100 au départ) sur une base puissante.', 'Le fichier de la carte moteur doit être présent avec le jeu, sinon rien ne bouge et aucun message ne le dit.'], angle: '270°.', jeux: 'Scud Race, Daytona USA 2, Sega Rally 2. FFB Arcade Plugin ajoute Dirt Devils, LeMans 24 et Emergency Call Ambulance.', piege: 'Avec FFB Arcade Plugin, coupez le retour de force de Supermodel : pas les deux à la fois.', s: 'sm ffb' },
  tp: { nom: 'Bornes récentes', emu: 'TeknoParrot', f: 2, r: 'Le retour de force passe par FFB Arcade Plugin, gratuit.', faire: ['Installez les fichiers Visual C++ indiqués par le module.', 'Lancez FFBPluginGUI et lisez « Setup Help » : chaque jeu a ses fichiers.', 'Coupez le retour de force de TeknoParrot lui-même.', 'Fanatec : le volant apparaît deux fois, essayez la seconde ligne.'], angle: '270°.', jeux: 'Environ 70 jeux : Initial D, Wangan Midnight, Sega Rally 3, Mario Kart Arcade GP DX, Daytona Championship USA.', piege: 'Certains jeux demandent un abonnement TeknoParrot.', s: 'ffb ac1 ac2 rbtp' },
  mame: { nom: 'Bornes anciennes', emu: 'MAME', f: 1, r: 'Avec FFB Arcade Plugin, pour une quarantaine de jeux.', faire: ['Copiez le fichier du module à côté de MAME.', 'Dans mame.ini, mettez « output windows ».', 'Vérifiez l\'option dans le menu de service du jeu.'], angle: '270°.', jeux: 'OutRun, San Francisco Rush, Daytona USA, Sega Rally, Virtua Racing.', piege: 'Rave Racer et Virtua Racing demandent un réglage dans le menu de la borne.', s: 'ffb' },
  autre: { nom: 'PS1, Saturn, N64', emu: 'Émulateur au choix', f: 0, r: 'À notre connaissance, presque aucun volant de ces consoles n\'avait de vrai retour de force.', faire: ['Le volant peut servir de manette analogique, sans effets.', 'Pour les sensations, passez à la version arcade : Model 2, Model 3 ou MAME.'], angle: 'Selon le jeu.', jeux: 'Daytona USA, Sega Rally et San Francisco Rush existent en version arcade.', piege: '', s: 'bat' },
  xb: { nom: 'Xbox, Xbox 360, Wii, Wii U', emu: 'xemu, Xenia, Dolphin, Cemu', f: 0, r: 'Pas de retour de force confirmé pour l\'instant.', faire: ['Le volant peut être vu comme une manette avec un outil de conversion.', 'Cherchez d\'abord une version PC du jeu : elle marchera presque toujours mieux.'], angle: 'Selon le jeu.', jeux: '', piege: '', s: 'bat' },
};
const EMU_MARQUE = {
  Fanatec: ['Un vieux jeu ne reconnaît pas la base ? Passez-la en mode compatibilité (voyant jaune) : elle se présente comme une ClubSport V2.5.', 'L\'angle se règle avec SEN et la force avec FF. Gardez un profil arcade et un profil simulation dans le Tuning Menu.', 'Le volant oscille ? Montez NDP, l\'amortisseur de la base.', 'PCSX2 : si « tourner à gauche » n\'est pas détecté, il faut corriger la ligne à la main (voir plus bas).', 'RetroBat reconnaît les DD1, DD2 et DD, mais seuls TeknoParrot et les bornes Lindbergh ont des réglages prêts.'],
  Moza: ['RetroBat : réglages prêts pour la R5 dans une partie des émulateurs.', 'Batocera annonce le retour de force sur les R9 et R12 V2.', 'Limitez l\'angle et la force dans Pit House avant de lancer un vieux jeu.'],
  Logitech: ['Le G29 est le volant le mieux préparé : réglages prêts dans tous les émulateurs gérés par RetroBat.', 'G29 : mettez-le en mode PS3 / PC, sinon il n\'est pas reconnu.', 'Sa force modérée convient bien aux vieux jeux : c\'est le matériel pour lequel les émulateurs sont écrits.'],
  Thrustmaster: ['T300RS : mode PS3, pédales réglées sur « séparées » dans le panneau Thrustmaster.', 'RPCS3 : un joueur en T300 a choisi Driving Force GT et baissé la force à 25 %.'],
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
  as1: ['Arcade Systems, guide Model 2 (en anglais)', 'https://arcadesystems.co.uk/blog/post/sega-model-2-emulator-guide'],
  ffb: ['FFB Arcade Plugin, jeux et installation (en anglais)', 'https://github.com/Boomslangnz/FFBArcadePlugin'],
  ac1: ['Arcade Controls, Fanatec en double (en anglais)', 'https://forum.arcadecontrols.com/index.php?topic=157734.800'],
  ac2: ['Arcade Controls, FFB Arcade Plugin (en anglais)', 'https://forum.arcadecontrols.com/index.php?topic=157734.0'],
  ac3: ['Arcade Controls, Sega Rally (en anglais)', 'https://forum.arcadecontrols.com/index.php/topic,151012.0.html'],
  ac4: ['Arcade Controls, versions du module (en anglais)', 'https://forum.arcadecontrols.com/index.php/topic,157734.960.html'],
  lb: ['LaunchBox, retour de force (en anglais)', 'https://forums.launchbox-app.com/topic/58105-force-feedback-arcade-plugin/'],
  rea: ['Oscillation en Direct Drive, cas étudié (en anglais)', 'https://github.com/akitaonrails/rea-teknoparrot-sega-series/issues/6'],
  rb: ['RetroBat, volants (en anglais)', 'https://wiki.retrobat.org/controllers/supported-controllers/wheels'],
  rbtp: ['RetroBat, TeknoParrot (en anglais)', 'https://wiki.retrobat.org/systems-and-emulators/supported-game-systems/arcade/teknoparrot'],
  bat: ['Batocera, volants (en anglais)', 'https://wiki.batocera.org/emulators:wheel_games'],
  fan: ['Fanatec, modes de la base (en anglais)', 'https://www.fanatec.com/ca/en/explorer/products/racing-wheels-wheel-bases/p-dd/'],
  fan2: ['Fanatec, réglages du Tuning Menu (en anglais)', 'https://help.fanatec.com/hc/en-us/articles/43901256649233-In-the-Tuning-Menu-of-your-wheel-base-you-can-adjust-a-variety-of-parameters'],
};
