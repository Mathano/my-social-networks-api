# My Social Networks API v2.0.0

API REST développée avec Node.js, Express et MongoDB (Mongoose) pour la gestion d'un réseau social complet (44 endpoints répartis sur 9 domaines fonctionnels).

## Documentation Postman publiée
[Consulter la documentation interactive Postman](https://documenter.getpostman.com/view/60283780/2sBYPv5ZKn)

## Modules couverts
- **Utilisateurs** : création, consultation, modification et suppression de profils
- **Groupes** : gestion des groupes publics, privés et secrets et de leurs permissions
- **Événements** : organisation d'événements publics/privés liés aux groupes
- **Discussions & Messages** : fils de discussion, messages et commentaires imbriqués
- **Albums & Photos** : galeries photo d'événements et commentaires par cliché
- **Sondages & Votes** : questions à choix unique et comptabilisation des votes
- **Billetterie** : création de types de billets avec stock limité et achats nominatifs
- **Courses (Shopping List)** : gestion collaborative des articles apportés aux événements
- **Covoiturage (Bonus)** : création d'offres de trajets et réservation de places

## Installation et lancement
1. Installer les dépendances : `npm install`
2. Configurer un fichier `.env` avec `PORT=3000` et `MONGO_URI=<votre_uri_mongodb>`
3. Lancer le serveur : `npm start`