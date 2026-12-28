// Photos libres (Wikimedia Commons) : fichier, auteur, licence, page. Formes 3D : une par pistolet.
const BY = {'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/deed.fr', 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr', 'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/deed.fr', 'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/deed.fr', 'CC BY 2.5': 'https://creativecommons.org/licenses/by/2.5/deed.fr', 'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/deed.fr', 'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr', 'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/deed.fr'};
const EA = 'Evan-Amos', DP = 'domaine public';
const PHOTO = {
  g8: ['justifier-snes', 'Starflyer', DP, 'Sfc-gun-controller1.jpg'],
  g9: ['macs', 'Garde nationale du Minnesota', DP, 'SNES_MACS.jpg', 'À l\'entraînement, avec la console, visage flouté'],
  g12: ['virtua-gun', 'BugWarp', 'CC BY-SA 4.0', 'Stockholms_Spelmuseum_by_BugWarp_(10).jpg', 'Au musée du jeu vidéo de Stockholm, photo recadrée'],
  g33: ['odyssey', 'BelgianBiscuit4', 'CC BY-SA 4.0', 'Magnavox_Odyssey_Shooting_Gallery_controller.jpg'],
  g35: ['telstar-arcade', EA, DP, 'Coleco-Telstar-Arcade-Pongside-L.jpg', 'Dans son étui, sur la console'],
  g13: ['hyperblaster', 'MakuProject3D', '', '', 'La version verte, gravée 1995'],
  g39: ['fearmaster', 'MakuProject3D', '', '', 'Les plaques en métal sont les capteurs cardiaques'],
  g21: ['silent-scope', 'MakuProject3D', '', '', 'Le visuel de la boîte'],
  g25: ['top-shot-elite', 'MakuProject3D', '', '', 'Le Top Shot Elite, visuel de la boîte'],
  g27: ['mars-lightcon', 'MakuProject3D', '', '', 'Une paire'],
  g0: ['zapper', EA, DP, 'Nintendo-Entertainment-System-NES-Zapper-Gray-R.jpg'],
  g3: ['light-phaser', EA, DP, 'SMS-Light-Phaser.jpg'],
  g4: ['menacer', 'David Quach, recadrée par czar', 'CC BY 3.0', 'Sega_Menacer_cropped.jpg', 'Avec sa crosse et ses lunettes'],
  g10: ['xg-1', 'Bilby', 'CC BY 3.0', 'Atari_XG-1_light_gun.jpg'],
  g23: ['g-con-3', 'Chinpokomon5', 'CC BY-SA 3.0', 'Guncon-3.jpg', 'Version japonaise, photo recadrée'],
  g28: ['aim-ps-vr', 'ArlindoPereira', 'CC BY 4.0', 'PlayStation_VR_Aim_Controller_facing_left,_turned_on.jpg', 'Photo recadrée'],
  // Pistolets modernes : OpenFIRE (photo CC0), Sinden, Retro Shooter et Blamcon (avec leur accord).
  m0: ['m-sinden', 'Sinden', '', '', 'La version bleue', 'https://sindenlightgun.com/'],
  m2: ['m-openfire', 'theo.minuspoint.com, CC0', '', '', 'Un G-Con 2 équipé d\'OpenFIRE par un particulier, photo recadrée'],
  m3: ['m-rs3', 'Retro Shooter', '', '', '', 'https://retroshooter.com/rs3-reaper/'],
  m4: ['m-blamcon', 'Blamcon', '', '', 'Un des nombreux modèles de Blamcon', 'https://blamcon.com/'],
  m10: ['m-rs4', 'Retro Shooter', '', '', '', 'https://retroshooter.com/product/rs4-battle-rifle-1-gun/'],
  m8: ['manette-wii', EA, DP, 'Nintendo-Wii-Remote-wNunchuk.jpg', 'Avec le Nunchuk'],
  m9: ['g-con-2', 'MakuProject3D', '', '', 'La version bleue'],
  g5: ['justifier', EA, DP, 'Konami-Justifiers-Genesis-Light-Gun.jpg'],
  g7: ['super-scope', EA, DP, 'Nintendo-SNES-Super-Scope-R.jpg'],
  g14: ['g-con-45', EA, DP, 'Namco-GunCon-PS1.jpg'],
  g16: ['dreamcast', EA, DP, 'Sega-Dreamcast-Lightgun-FL.jpg'],
  g18: ['g-con-2', 'MakuProject3D', '', '', 'La version bleue'],
  g22: ['wii-zapper', 'Michael Greiner', 'CC BY-SA 3.0', 'Wii_Zapper.jpg', 'Avec la manette Wii et le Nunchuk'],
  g24: ['sharp-shooter', EA, DP, 'Sony-PlayStation-3-PS-Move-Sharp-Shooter.jpg', 'Le Sharp Shooter, manettes Move montées'],
  g26: ['kinect', EA, DP, 'Xbox-360-Kinect-Standalone.png', 'Le modèle Xbox 360'],
  g30: ['magnum', 'Boffy b', 'CC BY 2.5', 'Sinclair_magnum_light_phaser.jpg', 'La version Spectrum'],
  g34: ['apf', EA, DP, 'APF-TV-Fun-402C-Light-Gun.jpg', 'Un exemple : celui de l\'APF TV Fun, 1976'],
  g36: ['action-max', EA, 'CC BY-SA 3.0', 'Action-Max-System.jpg', 'Avec la console et le capteur rouge'],
};
const FORME = {
  g: 'pistolet mitraillette casque pistolet mitraillette revolver revolver epaule revolver fusil pistolet revolver pistolet revolver pistolet pistolet pistolet pistolet pistolet pistolet pistolet fusil coque mitraillette sphere fusil camera pistolet sphere epaule pistolet pistolet pistolet fusil pistolet pistolet pistolet revolver pistolet fusil fusil fusil'.split(' '),
  m: 'pistolet pistolet pistolet mitraillette pistolet pistolet pistolet pistolet manette pistolet mitraillette pistolet telephone pistolet'.split(' '),
};
const TECH_M = ['cadre', 'ir4', 'ir4', 'ir4', 'ir4', 'rien', 'ir4', 'ir', 'ir', 'video', 'ir4', 'cadre', 'rien', 'ir4'];
const POSE = {
  lumiere: 'Rien à poser. L\'image clignote un court instant, et le pistolet voit si la cible est claire.',
  tube: 'Rien à poser. Un trait balaie le tube de haut en bas, et le pistolet repère l\'instant où il passe. Un écran plat n\'a pas ce trait.',
  video: 'Un second câble se branche sur le signal vidéo de la télé. Le pistolet compare le balayage du tube avec ce signal.',
  capteur: 'Un boîtier récepteur se pose sur la télé à tube. Le pistolet lui parle sans fil.',
  ir: 'Une barre ou un boîtier à lumières infrarouges se pose près de l\'écran. La petite caméra du pistolet s\'en sert de repère.',
  ir4: 'Des lumières infrarouges se collent autour de l\'écran. La petite caméra du pistolet s\'en sert de repère. Leur nombre dépend du modèle.',
  camera: 'Une caméra se pose sur la télé et suit le pistolet.',
  gyro: 'Rien à poser. Le pistolet mesure ses propres mouvements.',
  cadre: 'Rien à poser. Le programme affiche un cadre blanc, et la caméra du pistolet s\'en sert de repère.',
  rien: 'Rien à poser. La caméra du pistolet reconnaît l\'écran toute seule.',
  kinect: 'La caméra se pose devant ou sur la télé, et suit vos gestes. Il n\'y a pas de pistolet.',
};
const PIECES = {
  capteur: k => ({camera: 'Boule lumineuse ou repère suivi par la caméra', kinect: 'Caméras et capteurs de distance', gyro: 'Bout du canon', cadre: 'Petite caméra', rien: 'Petite caméra', ir: 'Petite caméra infrarouge', ir4: 'Petite caméra infrarouge'}[k] || 'Capteur de lumière'),
  gachette: () => 'Gâchette', bouton: () => 'Bouton en plus : recharge, grenade ou option', mire: () => 'Mire ou lunette',
};

// Photos des clones, par nom
const PHOTO2 = {
  'StarFire LightBlaster': ['starfire', 'MakuProject3D', '', '', 'Le visuel de la boîte'],
  'Sniper Rifle & Arcade Shotgun': ['vga-sniper', 'MakuProject3D', '', '', 'Le visuel de la boîte'],
  'Fusil Hunter\'s Trophy': ['fusil-hunter', 'MakuProject3D', '', '', 'Le visuel de la boîte'],
  'Pistolet Chicken Riot': ['pistolet-chicken', 'MakuProject3D', '', '', 'Le visuel de la boîte'],
  'Squad Gun': ['squad-gun', 'MakuProject3D', '', '', 'Le visuel de la boîte'],
  'Gunstation 2': ['gunstation-2', 'MakuProject3D', '', ''],
  'Blaster': ['mad-catz-ps2', 'MakuProject3D', '', ''],
  'Dream Blaster': ['dream-blaster', 'MakuProject3D', '', ''],
  'Pistolet Cocoto': ['cocoto-ps2', 'MakuProject3D', '', ''],
  'Atomic': ['atomic', 'MakuProject3D', '', ''],
  'Beretta 92FS': ['beretta-xbox', 'MakuProject3D', '', ''],
  'Xbox Light Gun': ['maxplay-xbox', 'MakuProject3D', '', ''],
  'Predator': ['predator', 'MakuProject3D', '', ''],
  'Predator 2': ['predator-2', 'MakuProject3D', '', ''],
  'Wiigun 094208': ['wiigun', 'MakuProject3D', '', ''],
  'Video Shooting Series, le revolver Famicom': ['revolver-famicom', 'Bro3256', DP, 'Family-Computer-Kousenjuu-Series-Gun-L.jpg'],
  'GunZ': ['gunz', 'Ominae', 'CC BY-SA 4.0', 'Act_Labs_GunZ_white_left_side.jpg'],
  'Bio Gun': ['bio-gun', 'KinkyM3, modifiée par Gunnar.offel', 'CC BY-SA 3.0', 'Dreamcast_SRC_Bio_Gun.png'],
  'Hand Cannon': ['hand-cannon', 'Adomatto', DP, 'House_of_the_dead_cannon.jpg'],
};
// Photos de bornes, par nom de jeu
const PHOTO_A = {
  'Gunblade NY': ['borne-gunblade', '空練', 'CC BY-SA 3.0', 'Gunbladeny.jpg'],
  'Time Crisis 4': ['borne-time-crisis-4', 'Artistosteles', 'CC BY-SA 4.0', 'Time_Crisis_4.jpg', 'Photo recadrée, personne floutée'],
  'Rail Chase 2': ['borne-rail-chase-2', 'Applestage', 'CC BY-SA 3.0', 'Rail_Chase_2.jpg'],
  'Shoot the Bear': ['borne-shoot-the-bear', 'vonguard', 'CC BY-SA 2.0', 'Shoot_the_Bear_Arcade_Game.jpg', 'Photo recadrée, personne floutée'],
  'Time Crisis 5': ['borne-time-crisis-5', 'Ominae', 'CC BY-SA 4.0', 'Time_Crisis_5_Arcade_Cabinet.JPG', 'Personne floutée'],
  'Time Crisis II': ['borne-time-crisis-2', 'Tiia Monto', 'CC BY-SA 4.0', 'Time_Crisis_II.jpg', 'Photo recadrée, personne floutée'],
  "Let's Go Island": ['borne-lets-go-island', 'Qa003qa003', 'CC BY-SA 4.0', "Let's_GO_ISLAND_20170415_121042.jpg", 'Écran en erreur sur la photo'],
  'The House of the Dead 4': ['borne-hotd4', 'Anonimohombre', 'CC BY-SA 4.0', 'Máquina_HOTD4_(Ocupada).jpg', 'Photo recadrée, personne floutée'],
  'Silent Scope 2': ['borne-silent-scope-2', 'Piotrus', 'CC BY-SA 3.0', 'Musée_Mécanique_186.JPG'],
  'Area 51 / Maximum Force Duo': ['borne-area-51-max', 'Piotrus', 'CC BY-SA 3.0', 'Musée_Mécanique_209.JPG'],
  'Carnival King': ['borne-carnival-king', 'Piotrus', 'CC BY-SA 3.0', 'Musée_Mécanique_018.JPG'],
  'Terminator Salvation': ['borne-terminator-salvation', 'FR', 'CC BY-SA 4.0', 'Terminator_Salvation_Arcade.jpg', 'Photo recadrée'],
  'Halo: Fireteam Raven': ['borne-halo', 'Stormy clouds', 'CC BY-SA 4.0', 'Halo_Fireteam_Raven.jpg'],
  'The Walking Dead': ['borne-walking-dead', 'FR', 'CC BY-SA 4.0', 'The_Walking_Dead_Arcade_Game.jpg', 'Personne floutée'],
  'Alien 3: The Gun': ['borne-alien-3', 'Bryankreutz 77', 'CC BY-SA 3.0', 'Alien3_thegun.jpg'],
  'Gunslinger Stratos 2': ['borne-gunslinger-stratos', 'ほくほく線', 'CC BY-SA 3.0', 'GunslingerStratos2.jpg'],
  'Chiller': ['borne-chiller', 'GuiltyGearFan37', 'CC0', 'Man_playing_Chiller_(1986)_2026-08-14.jpg', 'Photo recadrée, personne floutée'],
};
// Boîtes des packs, par nom de jeu
const PHOTO_P = {
  'Cabela\'s Survival: Shadows of Katmai': ['boite-survival', 'MakuProject3D', '', ''],
  'Hunter\'s Trophy': ['boite-hunter', 'MakuProject3D', '', ''],
  'Chicken Riot': ['boite-chicken', 'MakuProject3D', '', ''],
  'Ghost Squad': ['boite-ghost', 'MakuProject3D', '', ''],
  'Cabela\'s Big Game Hunter 2010': ['boite-bgh2010', 'MakuProject3D', '', ''],
};
// Cartes d'arcade, par nom
const PHOTO_C = {
  'Atomiswave': ['carte-atomiswave', 'Black Squirrel', 'CC BY 4.0', 'Atomiswave.jpg'],
  'System 10, 11 et 12': ['carte-system-11', 'II...Richard...II', 'CC BY 3.0', 'System_11_PCB.gif', 'Une System 11, avec Tekken 2'],
};
// Interfaces et émulateurs : nom -> [logo, site officiel, précision]. Adresses vérifiées le 27 décembre 2026.
const PROG = {
  'Batocera': ['batocera', 'https://batocera.org/'], 'RetroBat': ['retrobat', 'https://www.retrobat.org/'], 'Recalbox': ['recalbox', 'https://www.recalbox.com/fr'],
  'LaunchBox et Big Box': ['launchbox', 'https://www.launchbox-app.com/'], 'HyperSpin 2': ['hyperspin', 'https://hyperspin-fe.com/'], 'RetroFE': ['retrofe', 'https://github.com/CoinOPS-Official/RetroFE'], 'MiSTer': ['mister', 'https://mister-devel.github.io/MkDocs_MiSTer/'],
  'TeknoParrot': ['teknoparrot', 'https://teknoparrot.com/'], 'DemulShooter, devenu U-Shoot': ['demulshooter', 'https://github.com/argonlefou/U-Shoot'], 'Logiciel Sinden': ['sinden', 'https://sindenlightgun.com/drivers/'],
  'RetroArch': ['retroarch', 'https://www.retroarch.com/'], 'Mesen': ['mesen', 'https://www.mesen.ca/'], 'FCEUmm': ['', 'https://github.com/libretro/libretro-fceumm'], 'Genesis Plus GX': ['', 'https://github.com/ekeeke/Genesis-Plus-GX'], 'Beetle Saturn': ['', 'https://github.com/libretro/beetle-saturn-libretro'],
  'Snes9x': ['snes9x', 'https://www.snes9x.com/'], 'DuckStation': ['duckstation', 'https://github.com/stenzek/duckstation'], 'Flycast': ['flycast', 'https://github.com/flyinghead/flycast'], 'PCSX2': ['pcsx2', 'https://pcsx2.net/'], 'RPCS3': ['rpcs3', 'https://rpcs3.net/'], 'Dolphin': ['dolphin', 'https://dolphin-emu.org/'], 'MAME': ['mame', 'https://www.mamedev.org/'],
  'Model 2 Emulator': ['model2', '', 'Son site officiel ne répond plus (27 décembre 2026).'], 'Supermodel': ['supermodel', 'https://github.com/trzy/Supermodel'], 'Hypseus Singe': ['hypseus', 'https://github.com/DirtBagXon/hypseus-singe'],
  'Demul': ['demul', '', 'Son site officiel ne répond plus (27 décembre 2026).'], 'Cxbx-Reloaded': ['cxbx', 'https://cxbx-reloaded.co.uk/'], 'Play!': ['play', 'https://purei.org/']
};
