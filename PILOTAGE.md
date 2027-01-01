## Lundi 14 décembre 2026 - Démarrage
- Objectif : afficher chaque jour un signe depuis la feuille Google Sheets
- Choix du backend et pourquoi :         PHP/MySQL parce que c'est simple à mettre en place et je l'ai déjà utilisé pour Urban Eye.
- Demandes à l'assistant : créer le dépôt GitHub et le .gitignore.
- Échecs : une nouvelle session de l'assistant a perdu le contexte et a proposé de tout coder…
- Corrections : j'ai recollé la conversation précédente et repris le fil de la discussion avec l'assistant.

## Mercredi 16 décembre 2026 - L'article du jour
- Objectif : afficher le titre du jour et sa description Wikipedia
- Demandes à l'assistant : m'expliquer le message d'erreur et vérifier pourquoi la page était blanche.
- Échecs : la page était blanche parce que il manquait une accolade ouvrante dans le code JavaScript.
- Corrections : j'ai ajouté l'accolade ouvrante manquante dans le code JavaScript.
- Ce que j'ai compris : le .catch sert à gérer les erreurs lors de la récupération des données, que ce soit depuis Google Sheets ou Wikipedia.

## Dimanche 20 décembre 2026 - La clé, le carnet et l'installation
- Objectif : enregistrer nos signes préférés avec une note, et depuis le téléphone.
- Demandes à l'assistant : rappeler où j'en étais, vérifier mon code et faire les commits, recadrer ma photo pour en faire les deux icônes.
- Échecs : ma clé s'est retrouvée dans app.js. Sur GitHub, des bots ou des gens auraient été la prendre pour l'utiliser.
- Corrections : j'ai mis la clé dans identifiants.php. Dans app.js, la clé n'est plus écrite : l'appli la lit dans localStorage, parce que je la tape une fois dans Réglages.
- Refus : l'assistant a refusé d'écrire PILOTAGE.md à ma place, pour que je sache ce que j'ai fait et compris.

## Lundi 21 décembre 2026 - Hors ligne, partage et mise en ligne
- Objectif : pouvoir partager.
- Demandes à l'assistant : vérifier le code au fur et à mesure et commiter.
- Échecs : la clé dans l'app mobile, car j'ai juste mal écrit plusieurs fois.
- Corrections : j'ai été plus lentement.
- Deuxième échec : les boutons du menu ne marchaient plus parce que j'avais enlevé data-ecran, et app.js ne trouvait plus aucun bouton et les clics ne faisaient rien. Je l'ai corrigé en remplaçant ".data-ecran" par "[data-ecran]" dans app.js.
- Erreur de l'assistant : il a retiré mon icône sans me dire de corriger le manifeste.
- Ce que j'ai compris : l'appli s'ouvre sans internet parce que sw.js a gardé les fichiers dans le cache, au moment où j'ai ouvert l'app pour la première fois.

## Vendredi 1er janvier 2027 - CLAUDE.md et mise à jour de l'appli
- Objectif : finir l'examen.
- Demandes à l'assistant : expliquer un peu de code, tester sw.js, envoyer sur GitHub et en ligne.
- Échecs : dans CLAUDE.md, j'avais écrit que tout le monde peut enregistrer dans le carnet, alors que sans la clé on peut seulement lire les signes.
- Erreur de l'assistant : il m'avait dit de changer seulement le nom signe-v1, mais il fallait aussi supprimer l'ancien cache.
- Corrections : dans sw.js, j'ai changé la version et supprimé la version précédente.
- Deuxième échec : sur PC, le bouton Partager ne faisait rien, parce que Windows refusait d'ouvrir le menu de partage et que l'appli cachait l'erreur.
- Deuxième erreur de l'assistant : sa première correction ne marchait pas, on l'a vu en testant avec un vrai clic.
- Correction : sur un écran tactile, l'appli ouvre le menu de partage. Sur ordinateur, elle copie le lien tout de suite.
- Direction artistique : une fiche d'archive sur fond blanc, tout en noir, avec la police Fira Code. Je voulais Sace, mais c'est une version d'essai, interdite sur un site public.
- Troisième échec : mon CSS ne changeait pas, parce que Watch Sass n'était pas allumé.
- Quatrième échec : après une seule visite, l'appli était vide en mode avion, parce que sw.js ne garde pas encore l'article et le carnet pendant qu'il s'installe. L'assistant l'a trouvé en relisant l'énoncé.
- Correction : à la première visite, la page se recharge une fois toute seule. Et carnet.php refuse maintenant PUT et DELETE avec un code 405.
- Fait par l'assistant : les blocs Sass, JavaScript et PHP avec des trous à remplir, des phrases de PILOTAGE que j'ai relues, l'icône et la favicon (une esperluette en Fira Code) et la ligne de sw.js qui supprime signe-v3.
- Ce que j'ai compris : sans la correction de sw.js, les téléphones seraient restés sur l'ancienne version, parce que sw.js cherche d'abord dans signe-v1, y trouve l'ancienne page et s'arrête là, sans regarder dans signe-v2.
