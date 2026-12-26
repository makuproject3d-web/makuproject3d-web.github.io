// Sommaire MakuProject3D. Pour ajouter un projet, copiez un bloc. Chaque texte existe en français (fr) et en anglais (en).
// etat : 'ligne' = le bouton est actif, 'bientot' = le projet est annoncé sans lien
const PROJETS = [
  { nom: 'FlexKey', style: 'lilas', image: 'flexkey.webp', etat: 'ligne', lien: 'https://makuproject3d-web.github.io/flexkey/', code: 'https://github.com/makuproject3d-web/flexkey',
    fr: { t: 'Vos supports sur mesure, prêts à imprimer', d: 'Consoles, manettes, pistolets, casques VR, câbles de cockpit : entrez vos tailles, regardez la pièce en 3D et téléchargez-la. Le grip souple est imprimé en même temps que le reste.', b: 'Ouvrir FlexKey' },
    en: { t: 'Made-to-measure stands, ready to print', d: 'Consoles, controllers, light guns, VR headsets, rig cables: enter your sizes, check the part in 3D and download it. The soft grip is printed along with the rest.', b: 'Open FlexKey' },
    // Bandeau affiché jusqu'à la date de fin
    vote: { fin: '2027-01-03T23:59:00Z', lien: 'https://app.easypromosapp.com/gallery/3056330/428320/810631068', fr: 'FlexKey est au vote du concours Snapmaker jusqu\'au 3 janvier. Voir le projet et voter', en: 'FlexKey is up for the Snapmaker community vote until January 3. See the project and vote' } },
  { nom: 'Avis du paddock', style: 'jaune', image: 'cockpit.svg', etat: 'bientot', lien: 'https://makuproject3d-web.github.io/avis-du-paddock/', code: 'https://github.com/makuproject3d-web/makuproject3d-web.github.io/tree/main/avis-du-paddock',
    fr: { t: 'Bien choisir son matériel de simracing', d: 'Base, pédalier, écran, VR, frein à main : ce qu\'en disent les testeurs, réuni au même endroit, avec leurs vidéos.', b: 'Ouvrir l\'outil' },
    en: { t: 'Choosing the right sim racing gear', d: 'Wheel bases, pedals, screens, VR, handbrakes: what reviewers say, in one place, with their videos. In French for now.', b: 'Open the tool' } },
  { nom: 'FlexKey simracing', style: 'orange', image: 'simracing.webp', etat: 'bientot', lien: 'https://makuproject3d-web.github.io/flexkey-next/', code: 'https://github.com/makuproject3d-web/makuproject3d-web.github.io/tree/main/flexkey-next',
    fr: { t: 'La prochaine version, à tester', d: 'Clips de câbles pour tube et profilé, support d\'alimentation, support de volant et support de téléphone réglable. Prototype : rien n\'est encore imprimé.', b: 'Tester l\'aperçu' },
    en: { t: 'The next version, open for testing', d: 'Cable clips for tubes and profiles, power supply bracket, wheel hanger and adjustable phone holder. Prototype: nothing has been printed yet.', b: 'Try the preview' } },
];
const LIENS = [['YouTube', 'https://www.youtube.com/@MakuProject3D'], ['Instagram', 'https://www.instagram.com/makuproject3d/'], ['TikTok', 'https://www.tiktok.com/@makuproject3d'], ['Discord', 'https://discord.gg/Cmv5tASKg'], ['GitHub', 'https://github.com/makuproject3d-web']];
const DON = 'https://ko-fi.com/makuproject3d', MAIL = 'makuproject3d@gmail.com';
