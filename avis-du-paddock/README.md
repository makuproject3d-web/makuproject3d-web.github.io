# Avis du paddock

Outil gratuit pour choisir son matériel de simracing à partir des avis de plusieurs testeurs, avec leurs vidéos : base, pédalier, écran, jeux VR, volants, boîte de vitesses, frein à main, vérins, neuf ou occasion.

## Mettre en ligne

**Démo.** Cette version attend l'accord des auteurs cités : bandeau affiché, page non référencée par les moteurs de recherche, aucun lien depuis le sommaire.

- Page personnelle d'un auteur : ajoutez `?qui=nom`, par exemple `?qui=superchicane`. En anglais : `?qui=boosted-media&lang=en`.
- Au lancement : `demo: false` dans `config.js`, retirez la ligne `robots` de `index.html`, puis passez le projet à `etat: 'ligne'` dans `projets.js` du sommaire.

## Modifier

- `config.js` : lien de don, adresse du dépôt, contact.
- `data.js` : matériel, avis, vis et notices, vidéos, jeux, créateurs.
- `app.js` : fonctionnement. `style.css` : habillage.

## Règles

- Un avis se résume en une phrase, avec nos mots, et renvoie vers son auteur.
- On ne résume que ce qui a été lu ou regardé. Sinon, on cite seulement le titre.
- Une taille de vis vient de la notice du fabricant ou renvoie vers elle.
- Aucune vidéo ne se lance seule, aucun clic ni aucune vue n'est simulé.
- Un créateur peut demander une correction ou un retrait à makuproject3d@gmail.com.
- Un don ne change aucun avis ni aucun classement.

Code sous licence MIT. Les vidéos, articles et marques cités appartiennent à leurs auteurs.
