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
  // true : le lecteur YouTube s'affiche dans la page (GitHub Pages). false : la vidéo s'ouvre sur YouTube.
  lecteur: /(^|\.)github\.io$|^localhost$/.test(location.hostname),
};
