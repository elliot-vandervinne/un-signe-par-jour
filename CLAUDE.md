# Un signe par jour

Adresse en ligne : https://oeuvre-elliot.techniques-graphiques.be/

## Lancer en local

Je démarre Apache et MySQL dans XAMPP, puis j'ouvre http://localhost/un-signe-par-jour/

## Les fichiers et leur rôle

- `js/app.js` : va chercher la liste dans Google Sheets et l'article sur Wikipédia, puis affiche le signe du jour.
- `sw.js` : garde les fichiers et les données en cache pour que l'appli s'ouvre sans internet.
- `api/carnet.php` : permet à tout le monde de lire les signes, et seulement avec la clé d'en enregistrer.
- `index.html` : contient les trois écrans : Aujourd'hui, Carnet et Réglages.
- `manifest.webmanifest` : donne au téléphone le nom, l'icône et la couleur pour installer l'appli.
- `api/connexion.php` : relie `carnet.php` à la base de données.
- `api/identifiants.php` : contient les identifiants de la base de données et la clé, et ne va jamais sur GitHub.
- `base/carnet.sql` : sert à recréer la table `carnet` dans la base de données.

## Les règles du projet

- Ne jamais mettre la clé dans GitHub, parce que sinon des bots vont la prendre.
- Ne jamais modifier `css/style.css` à la main, parce que Live Sass refait `style.css`. J'écris dans `scss/` à la place.
- Avant un envoi en ligne, changer la version dans `sw.js` et supprimer la version précédente, sinon les téléphones ne sont pas mis à jour.
