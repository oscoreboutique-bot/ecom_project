# Déploiement sur Vercel

Ce document décrit les étapes pour déployer l'application (frontend Vite + API Express en serverless) sur Vercel.

## Fichiers importants
- `vercel.json` — configuration des builds et des routes (frontend static + fonctions `api/*`).
- `api/[...slug].js` — wrapper serverless qui expose l'app Express.
- `server/app.js` — l'application Express (réutilisée localement et pour serverless).

## Variables d'environnement requises (Vercel Project → Settings → Environment Variables)
- `DATABASE_URL` : URL PostgreSQL (ex: `postgres://user:pass@host:5432/dbname`).
- `JWT_SECRET` : secret JWT (valeur aléatoire et sûre).
- `VITE_API_BASE_URL` : URL publique de l'API (ex: `https://your-vercel-app.vercel.app/api`).

Conseils : utilisez `DATABASE_URL` pour la connexion Postgres. Assurez-vous que la DB est accessible depuis Vercel (cloud DB ou tunnel sécurisé).

## Préparer le projet localement
1. Installer dépendances :
```bash
# à la racine du projet
npm install
cd server
npm install
```
2. Lancer en développement (frontend + serveur local) :
```bash
# terminal 1 - frontend
npm run dev

# terminal 2 - serveur local
cd server
node index.js
```
3. Construire le frontend :
```bash
npm run build
```

## Déploiement via Git (recommandé)
1. Commit & push sur le dépôt connecté à Vercel.
2. Créer le projet sur Vercel et connecter le repo (ou importer le repo existant).
3. Dans Project Settings → Environment Variables, ajouter `DATABASE_URL`, `JWT_SECRET`, `VITE_API_BASE_URL` (et autres éventuelles).
4. Vercel détecte `vercel.json` et utilisera :
   - Build command : `npm run build`
   - Output directory : `dist`

## Déploiement via Vercel CLI (optionnel)
```bash
npm i -g vercel
vercel login
vercel --prod
```

## Vérifications post-déploiement
- Ouvrir `https://<your-vercel-app>.vercel.app/api/` → doit répondre `{ "ok": true }`.
- Tester admin login : `POST /api/admin/login`.
- Depuis le frontend, `VITE_API_BASE_URL` doit pointer sur `https://<your-vercel-app>.vercel.app/api`.

## Résolution des problèmes courants
- 401 Unauthorized : vérifier que `JWT_SECRET` est bien défini sur Vercel et identique à celui utilisé lors des connexions.
- Erreurs de connexion DB : vérifier que `DATABASE_URL` est correcte et autorise les connexions depuis Vercel.
- Erreurs de build : consulter les logs Vercel (Build & Function logs) pour la stack trace.

---
Si vous voulez, j'ajoute également un petit script `vercel-build` dans le `package.json` racine ou je peux configurer des règles de routage plus fines dans `vercel.json`.
