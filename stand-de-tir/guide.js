// Guides : comparer les pistolets, monter sa borne, configurer. Chaque partie porte ses sources.
const S_ = {
  bat: ['Guide Batocera des pistolets (en anglais)', 'https://wiki.batocera.org/emulators:lightgun_games'],
  lgg: ['Quatre pistolets comparés, Light Gun Game (en anglais)', 'https://lightgungame.com/light-gun-for-pc/'],
  fan: ['Guide des débutants, Light Gun Fanatics (en anglais)', 'https://www.lightgunfanatics.org/previewseditorials/beginners-guide-to-pc-light-guns-in-2025'],
  aus: ['Du Sinden au Reaper, un propriétaire sur Aussie Arcade (en anglais)', 'https://www.aussiearcade.com/topic/105394-retro-shooter-rs3-reaper-first-thoughts/'],
  gam: ['Quel pistolet choisir, Light Gun Gamer (en anglais)', 'https://lightgungamer.com/field-guide/which-light-gun/'],
  omn: ['Pistolets pour borne d\'arcade, OmniRetro (en français)', 'https://omniretro.com/fr/emulateurs/pistolets-lightgun-borne-arcade/'],
  car: ['Sinden ou GUN4IR, T. Carter Designs (en anglais)', 'https://www.tcarterdesigns.com/post/sinden-light-gun-vs-gun4ir-2026-comparison-guide'],
  rtl: ['Trois pistolets comparés, RetroTechLab (en anglais)', 'https://www.retrotechlab.com/best-retro-gaming-light-guns-2026-complete-compatibility-guide-for-every-console/'],
  alg: ['Tableau des pistolets modernes, Arcade Light Guns (en anglais)', 'https://arcadelightguns.com/hardware/modern/'],
  sin: ['Régler son Sinden, Light Gun Game (en anglais)', 'https://lightgungame.com/sinden-light-gun-setup/'],
  sin2: ['Sinden, Light Gun Gamer (en anglais)', 'https://lightgungamer.com/field-guide/sinden/'],
  dig: ['Sinden sous Batocera, Digitalkey (en anglais)', 'https://www.digitalkey.it/en/module/ets_blog/blog?id_post=14&url_alias=sinden-lightgun-batocera-calibration-aiming'],
  hfs: ['Tutoriel Sinden, HFS Play (en français)', 'https://forum.hfsplay.fr/tutos-logiciels-annexes-f28/tuto-sinden-light-gun-t18386.html'],
  g4: ['GUN4IR, Light Gun Gamer (en anglais)', 'https://lightgungamer.com/field-guide/gun4ir/'],
  ff: ['Fabriquer un GUN4IR, FlatFootFox (en anglais)', 'https://flatfootfox.com/a-look-at-the-gun4ir-light-gun/'],
  tin: ['Fabriquer les LED, TinkerDifferent (en anglais)', 'https://tinkerdifferent.com/threads/modern-diy-arcade-lightguns.2532/'],
  of: ['OpenFIRE, le site du projet (en anglais)', 'https://openfirelightgun.org/'],
  rs: ['Manuel du RS3 Reaper, 2026 (PDF, en anglais)', 'https://retroshooter.com/wp-content/uploads/2026/02/Retro-Shooter-Reaper-User-Manual-2026.pdf'],
  rsa: ['RS3 Reaper, version borne (en anglais)', 'https://retroshooter.com/product/reaper-arcade-edition/'],
  rb: ['Pistolets sous RetroBat (en anglais)', 'https://wiki.retrobat.org/controllers/supported-controllers/lightguns'],
  rbj: ['Pistolets par machine, RetroBat (en anglais)', 'https://wiki.retrobat.org/controllers/gun_controls'],
  byo: ['Une borne à pistolets de 43 pouces, avec ses plans, Arcade Controls (en anglais)', 'https://forum.arcadecontrols.com/index.php?topic=168180.0'],
  car2: ['Trois plans de borne cotés, RétroCartouche (en français)', 'https://retrocartouche.fr/plan-borne-arcade-diy-reussir/'],
  jc: ['Un Sinden dans une borne de 32 pouces, John\'s Custom Arcade Machines (en anglais)', 'https://www.jcamgames.com/2024/07/29/light-gun-games/'],
  sup: ['Support encastré pour Sinden et Retro Shooter, DIY Retro Arcade (en anglais)', 'https://www.diyretroarcade.com/blogs/help-desk/recessed-light-gun-holder-for-sinden-retro-shooter'],
  ped: ['La pédale Sinden (en anglais)', 'https://sindenlightgun.com/?p=867'],
  ped2: ['Une pédale à imprimer en 3D, Printables (en anglais)', 'https://www.printables.com/model/740599-perfectly-adequate-arcade-pedal'],
  vid: ['Construction d\'une borne à deux pistolets, vidéo (en français)', 'https://www.youtube.com/watch?v=hChPbRHr4mY'],
  dem: ['DemulShooter et U-Shoot, le guide (en anglais)', 'https://lightgungamer.com/the-complete-guide-to-demulshooter/'],
  ra: ['RetroArch et les pistolets (en anglais)', 'https://lightgungamer.com/the-complete-guide-to-retroarch/']
};

/* ---- 1. Comparer les pistolets ---- */
const DUELP = [
  [{html: '<img class="mini" src="img/m-sinden.webp" alt="" loading="lazy">Sinden'}, 'Rien', 'Un cadre blanc autour du jeu', '4 sur 5', '1,5 fois la diagonale', 'En option, alimenté par le port USB', 'Un logiciel à régler. Il reste ouvert pendant le jeu.', 'Le plus simple à poser : aucun capteur à fixer. Il faut laisser tout le cadre visible.'],
  [{html: 'GUN4IR'}, 'Quatre groupes de LED, au milieu de chaque côté', 'Entière', '5 sur 5', '2 fois la diagonale, ou 1,2 avec une lentille large', 'Selon le montage, avec sa propre alimentation', 'Soudure, ou pistolet acheté monté. Réglage une fois sous Windows.', 'Le plus proche d\'une vraie borne : il se monte dans une coque d\'arcade.'],
  [{html: '<img class="mini" src="img/m-openfire.webp" alt="" loading="lazy">OpenFIRE'}, 'Quatre LED, en losange ou en rectangle', 'Entière', 'Pas encore noté', 'Dépend de la lentille et des LED', 'Selon le montage, 12 ou 24 V', 'Soudure. Programme libre et gratuit.', 'Comme le GUN4IR, sans licence à payer.'],
  [{html: '<img class="mini" src="img/m-rs3.webp" alt="" loading="lazy">Retro Shooter RS3'}, 'Quatre capteurs, près des coins', 'Entière', '3 sur 5', '2 fois la diagonale', 'La culasse recule vraiment. Alimentation 24 V à part.', 'Aucun pilote. Un calibrage en quatre tirs.', 'Une version pour borne existe, avec câble gainé et platine à fixer.'],
  [{html: 'AimTrak'}, 'Une barre au-dessus de l\'écran', 'Entière', '2 sur 5', '2 à 2,5 fois la diagonale', 'En option, avec une alimentation à part', 'Reconnu comme une souris. Le calibrage est parfois à refaire.', 'Une seule barre à fixer, mais la note de précision la plus basse.']
];
const AVISC = [
  ['Aussie Arcade, Yogo', 'aus', 'Oui, les deux', 'Non', 'Il a remplacé ses Sinden par des RS3 dans sa borne. Il juge la précision proche. Il préfère le recul du RS3 et l\'image sans cadre.'],
  ['Light Gun Fanatics', 'fan', 'En partie : il parle de matériel possédé au fil des ans', 'Non', 'Il classe le Retro Shooter parmi les meilleurs pour la précision et la simplicité. Le Sinden vise bien sans capteur, mais demande de la place. Il a du mal à conseiller l\'AimTrak.'],
  ['Batocera', 'bat', 'Des notes sur 5, données par l\'équipe du système', 'Non', 'GUN4IR : 5. Sinden : 4. Blamcon : 3,5. Retro Shooter : 3. AimTrak : 2.'],
  ['Light Gun Game', 'lgg', 'Non, il réunit des avis et des chiffres de fabricants', 'Non précisé', 'GUN4IR : le meilleur résultat, et le plus de travail. Sinden : le moins de matériel. RS3 : le recul sans bricoler. AimTrak : le moins cher. Entre les trois premiers, l\'écart de précision se voit peu en jeu.'],
  ['Light Gun Gamer', 'gam', 'Non, il le dit', 'Non précisé', 'Sinden si le cadre ne vous gêne pas. GUN4IR, RS3 ou Blamcon pour une image entière. OpenFIRE pour souder soi-même. G\'AIM\'E sans ordinateur.'],
  ['OmniRetro', 'omn', 'Non précisé', 'Oui, des supports et des pièces', 'Pour une borne : le Sinden est le plus simple, le GUN4IR le plus précis.'],
  ['T. Carter Designs', 'car', 'Non précisé', 'Oui, des coques pour Retro Shooter', 'Sinden pour un produit fini. GUN4IR pour choisir sa coque et son recul.'],
  ['RetroTechLab', 'rtl', 'Non, il le dit', 'Des liens vers des boutiques', 'Sinden pour la plupart des gens, GUN4IR pour la précision, RS3 pour le recul.'],
  ['Arcade Light Guns', 'alg', 'Non', 'Non précisé', 'Il refuse de classer les pistolets par retard ou par précision : il manque des mesures indépendantes.']
];
const LEQUEL = [
  ['Je veux jouer ce soir, sans rien coller sur la télé', 'Sinden, ou G\'AIM\'E si vous n\'avez pas de PC.'],
  ['Je ne supporte pas un cadre blanc à l\'écran', 'Retro Shooter RS3, ou GUN4IR acheté monté.'],
  ['Je veux sentir le tir', 'Retro Shooter RS3 : sa culasse bouge vraiment. Le Sinden avec recul est plus simple à brancher.'],
  ['Je monte une borne et je sais souder', 'GUN4IR ou OpenFIRE, dans une coque de borne ou de G-Con.'],
  ['J\'ai peu de place devant l\'écran', 'GUN4IR avec une lentille large : 1,2 fois la diagonale. Sinon le Sinden : 1,5 fois.'],
  ['J\'ai une imprimante 3D', 'Blamcon ou OpenFIRE : la coque s\'imprime.']
];

/* ---- 2. Monter sa borne ---- */
const BG = {
  sinden: { n: 'Sinden', k: 1.5, m: 0, led: '', cab: '4,8 m',
    pose: ['Aucun capteur à fixer. Le pistolet cherche le cadre blanc affiché par l\'ordinateur.', 'Laissez les quatre bords de l\'image visibles. Le cache autour de l\'écran ne doit pas mordre dessus.', 'N\'installez pas de vitre fumée. Une vitre claire peut faire des reflets : essayez le pistolet avant de la fixer.', 'Évitez une lampe ou une décoration blanche et carrée près de l\'écran : la caméra peut la prendre pour le cadre.', 'Coupez le zoom, l\'« overscan » et le mode économie de l\'écran. Montez sa luminosité.'],
    elec: 'Rien de plus : le recul est alimenté par le port USB.', usb: 'Deux pistolets : une prise USB 2.0 (noire) et une USB 3.0 (bleue), directement sur le PC, sans multiprise.', src: ['sin', 'dig', 'jc'] },
  ir4: { n: 'GUN4IR ou OpenFIRE', k: 2, k2: 1.2, m: 4, led: 'losange', cab: 'Selon votre montage',
    pose: ['Fixez un groupe de LED au milieu exact de chaque côté de l\'écran : haut, bas, gauche, droite.', 'Comptez deux ou trois LED serrées par groupe. Exemple publié : douze LED SFH 4547 en tout.', 'Orientez-les vers le joueur, pas à plat contre l\'écran : elles éclairent dans un angle étroit.', 'Dans une borne, prenez une lentille grand angle pour le pistolet : on joue de près.', 'OpenFIRE : dans son logiciel, « Help », puis « IR Alignment Assistant » affiche les emplacements. Le montage en rectangle marche aussi.', 'Vérifiez avec un téléphone : ses LED paraissent allumées dans l\'appareil photo.'],
    elec: 'Les LED : 5 V, par un port USB ou un chargeur de 2 A. Le recul : sa propre alimentation, selon votre montage.', usb: 'Un port USB par pistolet.', src: ['g4', 'ff', 'tin', 'of'] },
  rs: { n: 'Retro Shooter RS3', k: 2, m: 4, led: 'coins', cab: '3,5 m',
    pose: ['Fixez les quatre capteurs sur le bois, près des coins de l\'écran, les flèches tournées vers l\'écran.', 'Regardez-les depuis la place de chaque joueur : un rebord peut en cacher un.', 'Calibrez à la distance de jeu la plus grande. Jusqu\'à 27 pouces : 2 m au plus. Au-delà : 3,5 m environ.', 'Fermez les rideaux : le soleil gêne les capteurs.'],
    elec: 'Un bloc 24 V et 3 A pour deux pistolets, conseillé par le fabricant. Prévoyez sa prise dans le meuble.', usb: 'Le boîtier fourni reçoit pistolets et pédales, puis un seul câble va au PC.', src: ['rs', 'rsa', 'aus'] },
  aim: { n: 'AimTrak', k: 2.5, m: 0, led: 'barre', cab: 'Voir le vendeur',
    pose: ['Fixez la barre au centre, juste au-dessus de l\'image.', 'Serrez-la bien : si elle bouge, il faut recalibrer.', 'Prenez la grande barre à partir de 50 pouces.'],
    elec: 'Avec le recul : une alimentation à part, de 24 à 36 V.', usb: 'Un port USB par pistolet.', src: ['bat', 'alg'] }
};
const FORMES = [
  ['Le socle devant une télé', 'Une télé au mur ou sur un meuble, et un petit socle à hauteur de main pour poser les pistolets, les boutons et la pédale.', 'Le meilleur choix pour des pistolets : vous réglez la distance en déplaçant le socle. Peu de bois.', 'Moins beau qu\'un vrai meuble.', 'De 32 à 55 pouces'],
  ['La borne droite', 'Le meuble de salle d\'arcade, écran et boutons ensemble.', 'La plus belle. Tout est rangé dedans.', 'On joue un pas en arrière du meuble. Au-delà de 27 pouces, il faut élargir les plans courants.', 'De 24 à 43 pouces'],
  ['Le bartop', 'Une petite borne à poser sur une table.', 'Un seul panneau de bois, facile à ranger.', 'L\'image est petite et le cadre du Sinden s\'y voit plus.', 'De 19 à 24 pouces']
];
const PIECES_B = [
  ['Bois', 'MDF de 18 mm. Un panneau de 1220 × 2440 mm pour un bartop, deux pour une borne droite. Tasseaux, colle, vis.', '≈ 65 € pour un bartop, vis comprises. Environ le double pour une borne droite.'],
  ['Écran', 'Une télé ou un moniteur plat, avec un mode jeu et des trous de fixation au dos (norme VESA).', 'Selon l\'annonce : une télé d\'occasion suffit.'],
  ['Pistolets', 'Un ou deux, du même modèle.', 'Voir la page « Pistolets modernes ».'],
  ['Supports', 'Un par pistolet : encastré dans le socle, ou fixé en biais sur le côté.', 'À imprimer en 3D, ou ≈ 30 à 40 € pièce.'],
  ['Boutons', 'Par joueur : Start et Crédit. En plus : un bouton Quitter et un bouton Service, dans un coin. Une carte USB pour les relier.', '≈ 37 € pour un kit complet avec manettes.'],
  ['Pédale', 'Une ou deux, en USB. Elle envoie une touche de clavier.', 'De quelques euros en impression 3D à plus de 200 € pour la pédale Sinden.'],
  ['Son', 'Deux haut-parleurs et un petit ampli, ou une barre de son sous l\'écran.', 'Des enceintes de PC font l\'affaire.'],
  ['PC', 'Celui de la partie « Le PC : quoi acheter », plus bas.', '≈ 80 à 800 €, selon les jeux.'],
  ['Électricité', 'Une multiprise avec interrupteur, une prise arrière avec fusible, des colliers et de la gaine.', 'Petit matériel de bricolage.'],
  ['Air', 'Une grille en bas, une en haut, et un ventilateur de 120 mm.', 'Indispensable avec un PC enfermé.'],
  ['Finition', 'Sous-couche pour MDF, peinture mate, bande de chant (« T-molding »), autocollants.', 'Selon vos goûts.']
];
const ETAPES = [
  ['Essayez tout sur une table', ['Branchez le PC, l\'écran et un pistolet, sans meuble.', 'Lancez trois jeux. Jouez dix minutes debout.', 'Changez de distance. Notez la plus courte où la visée reste juste dans les quatre coins.']],
  ['Choisissez l\'écran avec le calculateur', ['Entrez votre taille d\'écran ci-dessus : il donne le recul et la largeur du meuble.', 'Mesurez aussi votre écran réel, cadre compris : les modèles varient.', 'Vérifiez que le meuble passe dans vos portes.']],
  ['Faites une maquette en carton', ['Découpez un flanc en carton à la taille réelle et tenez-le contre un mur.', 'Vérifiez la hauteur des boutons : 86 à 90 cm du sol pour une borne droite.', 'Vérifiez l\'écran : son centre un peu sous vos yeux, penché d\'environ 12 degrés.']],
  ['Découpez le bois', ['Tracez le premier flanc, coupez-le, poncez-le.', 'Servez-vous-en de modèle pour le second : ils seront identiques.', 'Portez un masque et des lunettes : la poussière de MDF est nocive. Coupez dehors ou aspirez.']],
  ['Assemblez sans colle', ['Vissez les tasseaux à l\'intérieur des flancs, après avoir percé un petit trou pour chaque vis.', 'Montez tout une fois sans coller. Contrôlez les angles à l\'équerre.', 'Démontez, puis recollez et revissez.']],
  ['Posez l\'écran', ['Fixez-le sur une traverse solide avec ses trous VESA.', 'Placez-le près du bord avant, pas au fond du meuble. Dans une borne de 43 pouces, un écran enfoncé de 10 cm faisait que les flancs cachaient des LED au joueur de côté.', 'Gardez l\'accès à ses boutons et à ses prises.']],
  ['Posez les repères du pistolet', ['Suivez la partie « Avec votre pistolet », ci-dessous.', 'Fixez-les d\'abord avec un adhésif. Jouez, puis vissez ou collez.']],
  ['Installez supports, boutons et pédale', ['Pour un support encastré courant, le trou fait 51 × 122 mm. Vérifiez le vôtre avant de couper.', 'Placez les supports à l\'extérieur, un par côté : les câbles ne se croisent pas.', 'Vissez la pédale sur une planche antidérapante, ou au pied du meuble. Batocera 40 et suivants la reconnaît sans réglage.']],
  ['Câblez', ['Fixez la multiprise contre le bois. Séparez les câbles électriques des câbles USB et vidéo.', 'Étiquetez chaque prise USB : pistolet 1, pistolet 2, pédale.', 'Attachez chaque câble de pistolet à l\'intérieur, près de sa sortie : si l\'on tire dessus, la prise ne souffre pas.']],
  ['Faites démarrer la borne toute seule', ['Dans le BIOS du PC, cherchez « Restore on AC power loss » et mettez « On » : il démarre avec la multiprise.', 'Batocera s\'ouvre directement sur les jeux. Sous Windows, mettez RetroBat au démarrage.', 'Éteignez toujours par le menu avant de couper le courant.']],
  ['Contrôlez avant de fermer', ['Jouez une heure, panneau arrière posé. Touchez le PC et l\'alimentation du recul : ils doivent rester tièdes.', 'Testez les deux pistolets ensemble, chacun à sa place.', 'Tirez doucement sur chaque câble.']],
  ['Décorez en dernier', ['Sous-couche, ponçage fin, deux couches de peinture mate.', 'Évitez le brillant et le blanc autour de l\'écran : les reflets gênent la visée.', 'Posez la bande de chant et les autocollants.']]
];
const RATES = [
  ['Un écran trop grand', 'C\'est l\'erreur la plus courante. Avec un 43 pouces, il faut reculer de 1,6 m pour un Sinden et de 2,2 m pour un RS3.'],
  ['Un écran au fond du meuble', 'Les flancs cachent les LED ou le cadre à celui qui joue sur le côté.'],
  ['Une multiprise USB pour deux Sinden', 'L\'un des deux peut ne pas répondre.'],
  ['Aucun accès à l\'arrière', 'Prévoyez une porte : vous rouvrirez souvent le meuble la première semaine.'],
  ['Des câbles trop courts', 'Le câble du Sinden fait 4,8 m, celui du RS3 3,5 m. Retirez la partie cachée dans le meuble.']
];
const SRC_B = ['car2', 'byo', 'omn', 'jc', 'sup', 'ped', 'ped2', 'vid'];

/* ---- 3. Configurer ---- */
const REGL = {
  sinden: {
    v: [['Contraste de la caméra', '60', 'Point de départ. Changez une seule valeur à la fois.'], ['Luminosité de la caméra', '120', 'Baissez-la si le cadre n\'est plus reconnu dans un jeu très clair.'], ['Exposition', 'De -7 à -9', 'Plus la valeur est basse, plus l\'image de la caméra est sombre.'], ['« Anti-jitter »', 'Coupé', 'Il peut aggraver les tremblements.'], ['Largeur du cadre', '4 %, puis essayez 2 %', 'Descendez tant que la visée tient.'], ['Couleur du cadre', 'Blanc (255-255-255)', 'La plus facile à reconnaître.'], ['Gâchette', 'Clic gauche', 'Et clic droit hors de l\'écran, pour recharger.'], ['« Start automatically »', 'Coché', 'Le pistolet marche dès l\'ouverture du logiciel.']],
    d: ['Prenez la version 2.07 du logiciel ou une plus récente : elle gère les deux pistolets dans une seule fenêtre.', 'Branchez-les sur deux prises éloignées, par exemple une devant et une derrière. Jamais sur la même multiprise.', 'Ouvrez le Gestionnaire de périphériques : chaque pistolet doit avoir son propre port COM.', 'Donnez d\'autres touches aux boutons du pistolet 2. Gardez la gâchette et la recharge identiques.'],
    k: ['Il faut le modèle avec recul. Aucune alimentation à ajouter.', 'Deux modes : un coup par tir, ou en rafale. En rafale, des propriétaires disent que la force baisse après une seconde environ.', 'Pour un recul qui suit vraiment les tirs du jeu, voyez « Le recul au bon moment » plus bas.'],
    p: [['Le curseur ne bouge pas', ['Vérifiez que le logiciel est ouvert et que « Start » est enfoncé.', 'Appuyez sur Alt+B : le cadre blanc doit apparaître.', 'Dans Windows, autorisez les applications à utiliser la caméra.', 'Fermez les autres programmes qui utilisent une webcam.', 'Branchez-le directement sur le PC.']], ['Le curseur tremble', ['Agrandissez le cadre et montez la luminosité de l\'écran.', 'Baissez la lumière de la pièce. Pas de fenêtre ni de lampe derrière l\'écran.', 'Reprenez les valeurs du tableau, une par une.', 'Retirez les objets blancs et carrés autour de l\'écran, comme des cadres de photos.']], ['Juste au centre, faux sur les bords', ['L\'écran coupe un bout de l\'image : coupez zoom et « overscan », choisissez « 1:1 » ou « Just Scan ».', 'Reculez : la caméra doit voir les quatre coins.', 'Vérifiez que le jeu garde son format d\'image d\'origine.']], ['Toujours décalé de la même distance', ['Refaites le calibrage. Sous Batocera, faites-le dans le menu, jamais dans un jeu.', 'Sous Windows, corrigez dans « Alignment ».']], ['Le cadre disparaît dans le jeu', ['Passez le jeu en fenêtre sans bord.', 'Sous RetroBat, choisissez le shader « sindenborder ».']], ['Le logiciel plante au réveil du PC', ['Dans les options d\'alimentation de Windows, coupez la « suspension sélective USB ».', 'Relancez le logiciel après chaque veille.']]],
    s: ['sin', 'sin2', 'hfs', 'dig']
  },
  ir4: {
    v: [['Position des LED', 'Au milieu de chaque côté', 'C\'est la forme en losange du GUN4IR. OpenFIRE accepte aussi un rectangle.'], ['Mode de sortie', 'Souris', 'Pas manette : presque tous les émulateurs attendent une souris.'], ['Forme de l\'image', 'Plein écran', 'Ne corrigez le format 4:3 qu\'à un seul endroit : le pistolet ou l\'émulateur.'], ['Gâchette', 'Clic gauche', 'Et clic droit pour recharger.'], ['Lentille', 'Grand angle si vous jouez de près', 'Le pistolet doit voir les LED même quand vous visez un bord.'], ['Numéro du joueur', 'OpenFIRE : « PID » de 1 à 4', 'Un numéro différent par pistolet. Ne changez pas l\'autre identifiant.']],
    d: ['Un port USB par pistolet.', 'Réglez-les un par un dans leur logiciel, l\'autre débranché.', 'OpenFIRE : donnez le PID 1 au premier et 2 au second.', 'Les quatre LED servent aux deux pistolets : rien à ajouter.'],
    k: ['Il dépend de votre montage : électroaimant, moteur de vibration, ou les deux.', 'L\'électroaimant a sa propre alimentation. Ne le branchez jamais sur le port USB.', 'Dans le logiciel, gardez des impulsions courtes : trop longues, elles font chauffer la bobine.'],
    p: [['Rien ne bouge', ['Regardez les LED avec l\'appareil photo d\'un téléphone.', 'Ouvrez le logiciel : les quatre points doivent apparaître.', 'Vérifiez que la sortie est en mode souris.']], ['La visée se perd d\'un côté', ['Une LED est cachée, éteinte ou mal placée de ce côté.', 'Reculez, ou montez une lentille plus large.', 'Tournez les LED vers le joueur.']], ['La visée se bloque près des bords', ['Le pistolet et l\'émulateur corrigent tous les deux le format 4:3. Remettez le pistolet en plein écran.']], ['Ça saute par moments', ['Fermez les rideaux : le soleil contient de l\'infrarouge.', 'Cherchez un reflet des LED sur une vitre ou un meuble brillant.']], ['Tout est décalé', ['Refaites le calibrage, à votre distance de jeu.', 'Il est à refaire si vous changez d\'écran.']]],
    s: ['g4', 'ff', 'of', 'rb']
  },
  rs: {
    v: [['Capteurs', 'Quatre, flèches vers l\'écran', 'Près des coins, aucun caché.'], ['Calibrage', 'Quatre tirs', 'Ouvrez « Crosshair Setting », appuyez sur Start, puis visez : centre, haut gauche, bas droite, haut droite.'], ['Distance du calibrage', '2 m au plus, ou 3,5 m', 'Moins de 27 pouces : 2 m au plus. Au-delà : environ 3,5 m.'], ['Format de l\'image', 'Start et stick à gauche, 3 secondes', 'Passe en 4:3.'], ['Souris ou manette', 'Start et stick à droite, 3 secondes', 'Gardez le mode souris et clavier.'], ['Numéro du joueur', 'Petits interrupteurs 1 et 2', 'De 1 à 4. Un numéro différent par pistolet.'], ['Force et cadence du recul', 'Interrupteurs 3 et 4', '3 pour la cadence, 4 pour la force.'], ['Touches', 'Clavier 1 : Start. Clavier 5 : crédit.', 'À associer dans chaque émulateur.']],
    d: ['Changez les interrupteurs 1 et 2 pour donner un numéro à chacun.', 'Branchez les deux sur le boîtier fourni.', 'Calibrez-les l\'un après l\'autre.'],
    k: ['Branchez le bloc 24 V. Le fabricant conseille 24 V et 3 A pour deux pistolets.', 'Interrupteur 5 : recul, ou seulement vibration. Interrupteur 6 : coupe la vibration.', 'Un bouton du pistolet passe du coup par coup à la rafale.'],
    p: [['La visée saute', ['Fermez les rideaux.', 'Vérifiez qu\'aucun capteur n\'est caché, depuis la place de chaque joueur.']], ['La visée est fausse au bord', ['Refaites le calibrage plus loin de l\'écran.', 'Vérifiez le mode 4:3 ou 16:9 du pistolet.']], ['Pas de recul', ['Vérifiez le bloc 24 V et l\'interrupteur 5.']], ['Les deux joueurs ont le même viseur', ['Les deux pistolets ont le même numéro : changez les interrupteurs, puis rebranchez.']]],
    s: ['rs', 'aus', 'rb']
  },
  wii: {
    v: [['Barre', 'Alimentée, au centre', 'Au-dessus ou au-dessous de l\'écran, près de l\'image.'], ['DolphinBar, visée simple', 'Mode 1 ou 2', 'Une barre par manette.'], ['DolphinBar, jeux Wii', 'Mode 4', 'Pour l\'émulateur Dolphin.'], ['Distance', '2,5 fois la diagonale', 'De trop près, la manette ne voit plus la barre.']],
    d: ['Sous RetroBat : Wiimote4Guns, avec la barre en mode 4. Jusqu\'à quatre joueurs.', 'Ne lancez pas WiimoteGun et Wiimote4Guns en même temps.', 'Sous Batocera : deux manettes en Bluetooth.'],
    k: ['La manette vibre, elle ne recule pas.'],
    p: [['Le curseur saute', ['Éloignez bougies, lampes chaudes et soleil.', 'Sous Batocera, cachez une des deux LED de la barre.']], ['La manette n\'est pas vue', ['Vérifiez le mode de la barre.', 'Sous Windows, retirez la manette des appareils Bluetooth et associez-la de nouveau.']]],
    s: ['rb', 'bat']
  },
  aim: {
    v: [['Barre', 'Au centre, au-dessus de l\'écran', 'Elle ne doit plus bouger après le calibrage.'], ['Distance', '2 à 2,5 fois la diagonale', ''], ['Mode', 'Souris', 'Reconnu sans pilote.']],
    d: ['Donnez un numéro différent à chaque pistolet dans l\'outil du fabricant.', 'Une seule barre suffit pour deux.'],
    k: ['Seulement sur le modèle avec recul, avec une alimentation à part, de 24 à 36 V.'],
    p: [['La visée dérive', ['Refaites le calibrage : il faut parfois plusieurs essais.', 'Vérifiez que la barre est bien fixée.']]],
    s: ['bat', 'alg']
  }
};
const NBJ = [
  ['NES et Famicom', 'RetroArch', '1', 'Pistolet sur le port 2'],
  ['Super Nintendo', 'RetroArch, Snes9x', '1, ou 2 avec Justifier', 'Port 2. Choisissez Super Scope ou Justifier selon le jeu.'],
  ['Master System', 'RetroArch, Genesis Plus GX', 'Jusqu\'à 4', ''],
  ['Mega Drive et Mega-CD', 'RetroArch, Genesis Plus GX', '1', 'Menacer ou Justifier, selon le jeu'],
  ['PlayStation', 'RetroArch ou DuckStation', '2 et plus', 'G-Con ou Justifier, selon le jeu'],
  ['Saturn', 'RetroArch, Beetle Saturn', '2 et plus', ''],
  ['3DO', 'RetroArch, Opera', 'Jusqu\'à 4', 'Les jeux de borne demandent un BIOS particulier.'],
  ['Dreamcast, Naomi, Atomiswave', 'Flycast', '2', 'Quatre dans RetroArch'],
  ['PlayStation 2', 'PCSX2', '1', 'Deux pistolets séparés ne sont pas encore possibles.'],
  ['PlayStation 3', 'RPCS3', '2 avec G-Con 3, 1 avec Move', ''],
  ['Wii', 'Dolphin', '1', 'Plus avec de vraies manettes Wii'],
  ['Bornes Sega Model 2', 'Model 2 Emulator', '2', 'RetroBat lance DemulShooter tout seul.'],
  ['Bornes Sega Model 3', 'Supermodel', '2', 'Activez « Raw Input ».'],
  ['Bornes récentes', 'TeknoParrot', 'Jusqu\'à 4', 'Time Crisis 3, 4 et 5 n\'ont qu\'une place.'],
  ['Autres bornes', 'MAME, FinalBurn Neo', 'Jusqu\'à 4', '']
];
const rem = (n, e, c, l) => { const i = STEP.findIndex(s => s[0] === n); const v = [n, e, c || '', l]; if (i < 0) STEP.push(v); else STEP[i] = v; };
const lk = (...k) => k.map(x => Array.isArray(x) ? x : S_[x]);
const vieux = n => (STEP.find(s => s[0] === n) || [, , , []])[3];
STEP.unshift(['RetroArch : NES, Super Nintendo, Mega Drive, Saturn et autres', [
  'Réglages, « Pilotes », « Entrée » : choisissez « raw » sous Windows ou « udev » sous Linux. Fermez et rouvrez RetroArch.',
  'Lancez un jeu, puis ouvrez le menu rapide, « Touches ». Choisissez le pistolet sur le bon port, d\'après la liste sous ces étapes.',
  'Réglages, « Entrée », puis les touches du même port : dans « Mouse Index », choisissez votre pistolet.',
  '« Gun Trigger » tire, « Gun Reload » recharge. Par défaut : clic gauche et clic droit.',
  'Menu rapide, « Touches » : enregistrez le réglage pour le cœur entier. Tous les jeux de la console l\'utiliseront.',
  'Avec un Sinden, activez « Overlays » et choisissez un cadre blanc, opacité 1.',
  'Deux pistolets : réglez les deux ports, avec un « Mouse Index » différent pour chacun.',
  'Les deux viseurs bougent ensemble ? « raw » n\'est pas actif : redémarrez RetroArch.'],
  'NES, FCEUmm ou Nestopia ....... port 2, Zapper\nSuper Nintendo, Snes9x ........ port 2, SuperScope ou Justifier\nMaster System, Genesis Plus GX  port 1, Light Phaser\nMega Drive, Genesis Plus GX ... port 2, Menacer ou Justifiers\nPlayStation, Beetle PSX ....... port 1, Guncon ou Justifier\nSaturn, Beetle Saturn ......... port 1, Virtua Gun (pas Kronos)\nDreamcast, Flycast ............ port 1, Light Gun\n3DO, Opera .................... port 1, 3DO Light Gun\nMAME .......................... « Lightgun Mode » sur Lightgun', lk('ra', ['RetroArch, wiki Sinden (en anglais)', 'https://www.sindenwiki.org/wiki/Retroarch'])]);
{ const m = STEP.find(s => s[0] === 'MAME'); m[1] = [...m[1], '« offscreen_reload 1 » est utile pour Area 51, Lethal Enforcers et Under Fire, par exemple.', 'Certains jeux ont leur propre calibrage, dans le menu de service (touche F2) : Operation Wolf 3 ou Turkey Hunting USA.', 'CarnEvil : dans les « DIP switches », activez « Screen Pump » pour recharger.', 'Branchez toujours les pistolets avant d\'ouvrir MAME, sur les mêmes prises : sinon les joueurs s\'inversent.']; m[3] = [...m[3], S_.hfs]; }
rem('TeknoParrot', [
  'Mettez l\'échelle de Windows à 100 %. Calibrez d\'abord le pistolet sur le bureau.',
  'Installez les composants DirectX de juin 2010 et Visual C++.',
  '« Add Game », puis « Game Settings » : choisissez le programme de votre jeu, et « RawInput » dans « Input API ». Enregistrez.',
  '« Controller Setup » : choisissez votre pistolet dans « Player 1 Light Gun ». C\'est cette ligne qui donne la visée : la gâchette seule ne suffit pas.',
  'Associez une par une : gâchette, recharge, Start, crédit, Test et Service. Enregistrez.',
  'Joueur 2 : même chose avec « Player 2 Light Gun ». Certains jeux n\'ont qu\'une place, comme Time Crisis 3, 4 et 5.',
  'Time Crisis : associez la pédale à une touche, ou à un bouton du pistolet.',
  'Avec un Sinden : Time Crisis 5 et House of the Dead: Scarlet Dawn ont une option « Border ». Pour les autres, gardez le cadre du logiciel Sinden.',
  'Le pointeur de Windows reste affiché ? Activez « HideCursor » quand l\'option existe.',
  'Plus rien après avoir changé de prise USB ou après une mise à jour ? Choisissez de nouveau le pistolet, puis enregistrez.'], '', [...vieux('TeknoParrot'), ['TeknoParrot, Light Gun Gamer (en anglais)', 'https://lightgungamer.com/teknoparrot/'], ['TeknoParrot avec un Sinden, Arcade Systems (en anglais)', 'https://arcadesystems.co.uk/blog/post/teknoparrot-sinden-light-gun-setup']]);
rem('PlayStation : DuckStation', [
  '« Settings », « Controllers », « Global Settings » : cochez « Enable Mouse Mapping ». Sans cela, la gâchette ne peut pas être associée.',
  '« Controller Port 1 » : choisissez « GunCon » pour les jeux Namco, « Justifier » pour les jeux Konami.',
  'Associez « Fire » à la gâchette, puis A et B aux boutons de côté. Laissez « Aiming » vide avec un seul pistolet.',
  'Recharge : visez hors de l\'écran et tirez. Ou associez « Fire Offscreen » à un bouton.',
  'Deux pistolets, sous Windows : activez « Use Raw Input », puis associez « Aiming » et « Fire » sur chaque port avec le pistolet du joueur. Gardez l\'autre immobile.',
  'Dans le jeu, faites le calibrage. Coupez l\'affichage écran large.',
  'Juste au centre et faux au bord : changez « X Scale ». Toujours décalé : « Tick Offset » pour la largeur, « Line Offset » pour la hauteur.'], '', [...vieux('PlayStation : DuckStation'), ['DuckStation, Light Gun Gamer (en anglais)', 'https://lightgungamer.com/duckstation-setup-guide/']]);
rem('PlayStation 2 : PCSX2', [
  'Réglages, « Controllers », « USB Port 1 » : choisissez « GunCon 2 ».',
  'Associez « Trigger », « Shoot Offscreen » pour recharger, « Calibration Shot », « Start » et « Select ».',
  '« Calibration Shot » est à part : la gâchette ne fait rien pendant le calibrage.',
  'Laissez vides les lignes « Relative » : en associer une seule change la façon de viser.',
  'Restez en 4:3 et coupez les patchs écran large pour Time Crisis 2 et 3.',
  'Virtua Cop reste noir au calibrage ? Tirez hors de l\'écran.',
  'Endgame européen : utilisez le port USB 2.',
  'Deux joueurs : PCSX2 ne suit qu\'un seul pistolet. Pour Time Crisis 2 ou 3 à deux, jouez les versions de borne.'], '', vieux('PlayStation 2 : PCSX2'));
rem('PlayStation 3 : RPCS3', [
  'Décidez d\'abord : « GunCon 3 » ou « Move ». Il est difficile de changer ensuite.',
  'Configuration, « I/O » : mettez la souris sur « Raw » ou « Basic ». Si elle est sur « Null », le pistolet ne fait rien.',
  'Pour Time Crisis 4, Razing Storm et Deadstorm Pirates : ajoutez « GunCon 3 » au joueur 1.',
  'Pour House of the Dead : manette « Move » sur « Mouse ».',
  'Débranchez les manettes Wii : RPCS3 les choisit avant le pistolet.',
  'Ne reprenez pas une sauvegarde instantanée faite après le calibrage : la visée peut être perdue. Utilisez la sauvegarde du jeu.',
  'Time Crisis 4 et Razing Storm : la mitraillette tire au coup par coup. C\'est un défaut connu de l\'émulateur.'], '', vieux('PlayStation 3 : RPCS3'));
rem('Wii : Dolphin', [
  'Le plus sûr : une vraie manette Wii, et une DolphinBar en mode 4.',
  'Avec un autre pistolet : installez Dolphin en version portable, puis un paquet de profils de visée. Copiez ses dossiers « Config » et « GameSettings » dans « User ».',
  'Chargez le profil du jeu et ne changez que les boutons.',
  'Ces profils sont faits pour les jeux américains : ils ne s\'activent pas avec un jeu européen.',
  'Visée fausse au bord : corrigez « Total Yaw ». Fausse en haut : corrigez « Vertical Offset ».',
  'Exemples de valeurs : voir sous ces étapes.'],
  'Jeu                        Vertical Offset  Total Yaw  Total Pitch\nHouse of the Dead 2 & 3    15               19         19\nGhost Squad                15               18.7       19\nWii Play                   13               20.8       11.9', vieux('Wii : Dolphin'));
rem('Dreamcast et Naomi : Flycast', [
  '« Settings », « Controls » : dans « Physical Devices », mettez votre pistolet sur le port A.',
  'Dans « Dreamcast Devices », mettez le port A sur « Light Gun ».',
  'Associez séparément la gâchette et la recharge.',
  'Deux pistolets, sous Windows : activez « Use Raw Input », mettez le second sur le port B, puis « Light Gun » sur ce port.',
  'Retirez le viseur en décochant « Crosshair ».'], '', vieux('Dreamcast et Naomi : Flycast'));
STEP.push(['Deux pistolets dans un jeu qui n\'en accepte qu\'un : DemulShooter et U-Shoot', [
  'À quoi ça sert : ces deux programmes gratuits séparent les pistolets, cachent le viseur et envoient les signaux du recul.',
  'U-Shoot est le plus récent. Dézippez-le dans un dossier neuf et ouvrez U-Shoot.exe.',
  'Dans ses réglages d\'entrée, donnez à chaque joueur la visée (« Axes »), la gâchette, la recharge, Start et le crédit, avec son propre pistolet.',
  'Dans les options du jeu, indiquez son programme, puis lancez-le depuis U-Shoot.',
  'Avec DemulShooter : ouvrez d\'abord DemulShooter_GUI en administrateur et choisissez un pistolet pour « P1 » et un autre pour « P2 ».',
  'Lancez ensuite la ligne de commande du jeu, puis le jeu. Exemple sous ces étapes.',
  'L\'icône près de l\'horloge devient verte quand le jeu est trouvé. Rouge : vérifiez la cible et le nom du jeu.',
  'Avec RetroBat, rien à faire : il lance DemulShooter quand il voit deux pistolets.'],
  'DemulShooter.exe -target=model2 -rom=vcop2\nDemulShooter.exe -target=model2 -rom=hotd -nocrosshair', lk('dem', 'rbj', ['DemulShooter sur GitHub (en anglais)', 'https://github.com/argonlefou/DemulShooter/wiki/Usage'])]);
STEP.push(['Le recul au bon moment : suivre les tirs du jeu', [
  'Sans réglage, le pistolet recule à chaque pression sur la gâchette. Avec ces étapes, il recule seulement quand le jeu tire.',
  'Il faut un programme qui reçoit les signaux du jeu : MAMEHooker, QMamehook ou Hook Of The Reaper.',
  'Ouvrez ce programme en premier, puis DemulShooter ou U-Shoot si le jeu en a besoin, et le jeu en dernier.',
  'Dans DemulShooter, activez les sorties (« Outputs »). Choisissez « Window Message » pour MAMEHooker, « Network » pour les deux autres.',
  'Testez un seul tir. Réglez ensuite la durée : plus longue, elle est plus forte mais fait chauffer la bobine.'],
  '', lk('dem', ['MAMEHooker et les pistolets, wiki IR Light Gun Plus (en anglais)', 'https://github.com/SeongGino/ir-light-gun-plus/wiki/MAMEHOOKER-for-Light-Guns-%E2%80%90-The-Secret-Files'])]);
M.find(m => m[0] === 'Retro Shooter RS3 Reaper')[2] = 3; // quatre capteurs : 3 sur 5 chez Batocera
