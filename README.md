# SGSS

## Traceabilite

### Bootstrap et fondations
- Laravel 11 monolithique initialise dans le workspace.
- Breeze Inertia React et Tailwind installes.
- Configuration de base preparee pour MySQL et locale FR.

### Couche donnees
- Migrations SGSS ajoutees pour les utilisateurs, profils, offres, candidatures, conventions, journaux, rapports et notifications.
- Modeles Eloquent et relations metier crees.
- Seeders FR ajoutes pour admin, encadrants, entreprises, etudiants, offres, candidatures et conventions.

### Infrastructure partagee
- Middleware Inertia enrichi avec utilisateur authentifie, notifications et flash messages.
- Middleware de role ajoute et routes web segmentees par acteur.
- Policies en place pour les principaux controles d'acces.

### Backend metier
- Controleurs role-aware crees pour etudiant, entreprise, encadrant et administrateur.
- Service de notification centralise ajoute.
- Smart matching implemente en PHP cote serveur.

### Frontend
- Layout authentifie role-aware, barre laterale, cloche de notifications et composants UI partages livres.
- Pages Inertia React generees pour etudiant, entreprise, encadrant et administrateur.

### Verification
- `php artisan route:list` execute avec succes.
- `php artisan migrate:fresh --seed` execute avec succes.
- `npm run build` execute avec succes.
- `php artisan test` execute avec succes.

## Notifications temps reel + profils etudiants

### Variables d'environnement a renseigner
- `BROADCAST_CONNECTION=pusher`
- `PUSHER_APP_ID=your_app_id`
- `PUSHER_APP_KEY=your_app_key`
- `PUSHER_APP_SECRET=your_app_secret`
- `PUSHER_APP_CLUSTER=mt1`
- `PUSHER_HOST=` (optionnel)
- `PUSHER_PORT=443`
- `PUSHER_SCHEME=https`
- `VITE_PUSHER_APP_KEY=${PUSHER_APP_KEY}`
- `VITE_PUSHER_HOST=${PUSHER_HOST}`
- `VITE_PUSHER_PORT=${PUSHER_PORT}`
- `VITE_PUSHER_SCHEME=${PUSHER_SCHEME}`
- `VITE_PUSHER_APP_CLUSTER=${PUSHER_APP_CLUSTER}`

### Commandes d'installation et de lancement
- `composer require pusher/pusher-php-server`
- `npm install laravel-echo pusher-js`
- `php artisan migrate`
- `php artisan queue:work`
- `npm run dev`

### Fonctionnalites ajoutees
- Notifications realtime WebSocket sur changement de statut de candidature.
- API JSON de notifications (`/notifications`, lecture unitaire, lecture globale).
- Page profil etudiant editable avec sections personnelles, formation, competences et experiences.
- Upload et remplacement de CV PDF (stockage prive via controller).
- Vue entreprise du profil etudiant + telechargement du CV.

## Workflow rapport et convention (sans admin)

### Prerequis package
- `composer require phpoffice/phpword`

### Template convention Word
- Creer le fichier: `storage/app/templates/convention_template.docx`
- Placeholders obligatoires:
  - `${etudiant_nom}`, `${etudiant_prenom}`, `${etudiant_email}`
  - `${entreprise_nom}`, `${entreprise_adresse}`
  - `${encadrant_nom}`, `${encadrant_prenom}`
  - `${offre_titre}`, `${stage_date_debut}`, `${stage_date_fin}`
  - `${date_generation}`

### Ordre de validation metier
1. Etudiant soumet le rapport final PDF.
2. Encadrant lit et approuve/rejette.
3. Entreprise lit et approuve/rejette.
4. Convention `.docx` auto-generee uniquement si les deux sont `approved`.

### Commandes a executer
- `php artisan migrate`
- `php artisan queue:work`
- `npm run dev`

### Changements de gouvernance
- Suppression de l'approbation admin dans le workflow rapport/convention.
- La convention est telechargeable uniquement par l'etudiant via controller securise.

## Lancer le projet avec Docker

### Prerequis
- Docker Desktop installe et actif.

### Demarrage rapide
1. Copier l'environnement:
   - `cp .env.example .env`
2. Construire et lancer les conteneurs:
   - `docker compose up --build -d`
3. Ouvrir l'application:
   - `http://localhost:8000`

### Details Docker
- Le `Dockerfile` installe automatiquement toutes les dependances PHP (Composer) et JS (NPM), puis compile les assets Vite pendant le build.
- Au demarrage du conteneur, le script `docker/entrypoint.sh`:
  - cree `.env` si absent,
  - genere la cle Laravel si necessaire,
  - execute `php artisan migrate --force`.
- Une base MySQL est fournie dans `docker-compose.yml` (service `db`).

### Commandes utiles
- Voir les logs:
  - `docker compose logs -f app`
- Arreter les services:
  - `docker compose down`
- Arreter et supprimer les volumes (reset DB):
  - `docker compose down -v`

## Publier sur GitHub (mouadslh/SGSS)

Le depot GitHub cible est: [mouadslh/SGSS](https://github.com/mouadslh/SGSS.git)

Depuis la racine du projet:

1. Initialiser git:
   - `git init`
2. Ajouter le remote:
   - `git remote add origin https://github.com/mouadslh/SGSS.git`
3. Ajouter les fichiers:
   - `git add .`
4. Creer le commit initial:
   - `git commit -m "Initialiser SGSS avec configuration Docker"`
5. Publier sur la branche principale:
   - `git branch -M main`
   - `git push -u origin main`
