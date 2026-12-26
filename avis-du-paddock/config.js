// Réglages du site
const CONFIG = {
  // true : démo en attente de l'accord des auteurs, avec un bandeau. Au lancement : false, et retirez la ligne « robots » de index.html.
  demo: true,
  // Collez ici votre lien de don (Ko-fi, PayPal.me, Liberapay...). Vide : aucun bouton n'est affiché.
  don: 'https://ko-fi.com/makuproject3d',
  // Page qui regroupe tous les projets. Vide : lien masqué.
  projets: 'https://makuproject3d-web.github.io/',
  // Adresse du dépôt GitHub, pour le lien « code source ». Vide : lien masqué.
  depot: '',
  contact: 'makuproject3d@gmail.com',
  // Vos réseaux, dans l'ordre d'affichage. Retirez une ligne pour la masquer.
  reseaux: [
    ['Discord', 'https://discord.gg/Cmv5tASKg'],
    ['YouTube', 'https://www.youtube.com/@MakuProject3D'],
    ['Instagram', 'https://www.instagram.com/makuproject3d/'],
    ['TikTok', 'https://www.tiktok.com/@makuproject3d'],
  ],
  // Le projet d'accessoires 3D et son vote. Après la date de fin, la demande de vote disparaît toute seule.
  soutien: {
    fin: '2027-01-03T23:59:00Z',
    vote: 'https://app.easypromosapp.com/gallery/3056330/428320/810631068',
    consoles: 'https://makuproject3d-web.github.io/flexkey/',
    simracing: 'https://makuproject3d-web.github.io/flexkey-simracing/',
  },
  // true : le lecteur YouTube s'affiche dans la page (GitHub Pages). false : la vidéo s'ouvre sur YouTube.
  lecteur: /(^|\.)github\.io$|^localhost$/.test(location.hostname),
};
