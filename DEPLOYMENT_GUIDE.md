# 🚀 Guide de déploiement - Backend SpaceAce Admin

Guide pour déployer votre backend Node.js/Express en production.

---

## 🌍 Plateformes de déploiement recommandées

### 1. **Railway** ⭐ (Recommandé)

- **Prix** : Gratuit + payant à l'usage
- **Facilité** : ⭐⭐⭐⭐⭐ (Très facile)
- **Performance** : Excellente
- **Support MongoDB** : Oui, intégré

### 2. **Render**

- **Prix** : Gratuit (avec limitations)
- **Facilité** : ⭐⭐⭐⭐⭐
- **Performance** : Bonne
- **Support MongoDB** : Oui

### 3. **Heroku**

- **Prix** : Payant
- **Facilité** : ⭐⭐⭐⭐
- **Performance** : Bonne
- **Support MongoDB** : Oui (Atlas)

### 4. **AWS / Google Cloud / Azure**

- **Prix** : Payant (complexe)
- **Facilité** : ⭐⭐ (Complexe)
- **Performance** : Excellente
- **Support MongoDB** : Oui

---

## 🚂 Déploiement sur Railway (Guide complet)

Railway est la solution la plus simple et la plus rapide.

### Étape 1 : Préparer le code

#### 1.1 Vérifier que tout fonctionne localement

```bash
npm run build
npm start
```

#### 1.2 Vérifier le `.env` pour la production

Le fichier `.env` ne doit **jamais** être commité. Les secrets doivent être dans les variables d'environnement de Railway.

#### 1.3 Faire un commit Git

```bash
git add .
git commit -m "Préparation pour le déploiement"
git push
```

### Étape 2 : Créer un compte Railway

1. Accédez à [railway.app](https://railway.app)
2. Cliquez sur "Start New Project"
3. Connectez-vous avec GitHub
4. Autorisez Railway à accéder à vos repos

### Étape 3 : Déployer le backend

1. Sur Railway, cliquez "New Project"
2. Sélectionnez "Deploy from GitHub"
3. Choisissez le repository `backend-spaceace-admin-main`
4. Railway auto-détecte Node.js et commence le déploiement

### Étape 4 : Configurer les variables d'environnement

1. Dans le dashboard Railway, allez à "Variables"
2. Ajoutez :

```env
MONGODB_URI=mongodb+srv://spaceace_admin:PASSWORD@cluster.mongodb.net/spaceace-admin?retryWrites=true&w=majority
PORT=3000
NODE_ENV=production
```

3. Cliquez "Save"

### Étape 5 : Obtenir l'URL publique

1. Dans le dashboard, trouvez "Domains"
2. Railway génère une URL comme : `https://backend-xxxxx.railway.app`
3. C'est votre **API URL en production**

### Étape 6 : Mettre à jour le frontend

Dans votre React app, mettez à jour `.env.production` :

```env
VITE_API_BASE_URL=https://backend-xxxxx.railway.app/api
```

### Étape 7 : Exécuter le seed en production (optionnel)

Vous pouvez ajouter une commande de déploiement dans Railway :

```bash
npm run seed
```

---

## 🎯 Déploiement sur Render

Render offre également une solution gratuite simple.

### Étape 1 : Préparation

Même préparation que Railway (commit Git, `.env` configuré)

### Étape 2 : Créer un compte Render

1. Accédez à [render.com](https://render.com)
2. Inscrivez-vous
3. Connectez votre compte GitHub

### Étape 3 : Créer un nouveau service

1. Cliquez "New +"
2. Sélectionnez "Web Service"
3. Connectez votre repository
4. Remplissez les infos :
   - **Name** : `spaceace-admin-backend`
   - **Runtime** : Node
   - **Build Command** : `npm install && npm run build`
   - **Start Command** : `npm start`

### Étape 4 : Ajouter les variables d'environnement

1. Allez à "Environment"
2. Ajoutez les variables :

```
MONGODB_URI=...
PORT=3000
NODE_ENV=production
```

### Étape 5 : Déployer

Cliquez "Create Web Service" et Render commence le déploiement.

L'URL sera : `https://spaceace-admin-backend.onrender.com`

---

## 📝 Checklist de déploiement

### Avant de déployer

- [ ] Tous les tests passent localement
- [ ] Code committé sur GitHub
- [ ] `.env` n'est **pas** commité
- [ ] `npm run build` fonctionne
- [ ] `npm start` démarre sans erreur
- [ ] Seed data testée localement

### Configuration de la plateforme

- [ ] Variables d'environnement définies
  - [ ] `MONGODB_URI` correcte
  - [ ] `NODE_ENV=production`
  - [ ] `PORT` défini (3000 généralement)
- [ ] Domaine/URL publique accessible

### Test de production

- [ ] Health check fonctionne : `GET /health`
- [ ] GET `/api/parkings` retourne les données
- [ ] POST/PUT/DELETE fonctionnent
- [ ] Frontend peut appeler les endpoints

### Monitoring

- [ ] Logs visibles sur la plateforme
- [ ] Pas d'erreurs 500 dans les logs
- [ ] Performance acceptable

---

## 🔐 Sécurité en production

### 1. Limiter CORS au frontend uniquement

**Dans `src/server.ts`** :

```typescript
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);
```

**Variable d'environnement** :

```env
FRONTEND_URL=https://votre-frontend.vercel.app
```

### 2. Ajouter un rate limiter

```bash
npm install express-rate-limit
```

**Dans `src/server.ts`** :

```typescript
import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
});

app.use(limiter);
```

### 3. Valider et sanitizer les inputs

```bash
npm install express-validator
```

### 4. Utiliser HTTPS (automatique sur Railway/Render)

Les plateformes incluent HTTPS par défaut.

---

## 📊 Monitoring et logs

### Voir les logs en production

**Railway** :

```
Dashboard → Logs (en temps réel)
```

**Render** :

```
Dashboard → Logs (en temps réel)
```

### Ajouter un monitoring avancé (optionnel)

Services recommandés :

- **Sentry** (Error tracking)
- **New Relic** (Performance monitoring)
- **Datadog** (Observabilité complète)

**Exemple avec Sentry** :

```bash
npm install @sentry/node @sentry/tracing
```

```typescript
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});

app.use(Sentry.Handlers.requestHandler());
// ... routes ...
app.use(Sentry.Handlers.errorHandler());
```

---

## 🔄 CI/CD avec GitHub Actions (Optionnel)

Déploiement automatique à chaque push.

**Fichier** : `.github/workflows/deploy.yml`

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: "18"

      - run: npm install
      - run: npm run build
      - run: npm test # Si vous avez des tests

      # Déployer sur Railway/Render/autre
      - name: Deploy to Railway
        run: |
          npm i -g @railway/cli
          railway deploy
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

---

## 🆘 Dépannage du déploiement

### ❌ Erreur : "Cannot connect to MongoDB"

**Solutions** :

1. Vérifiez que `MONGODB_URI` est correct
2. Vérifiez que l'IP de la plateforme est whitelist dans MongoDB Atlas
   - Allez à MongoDB Atlas > Network Access
   - Ajoutez "0.0.0.0/0" (allow all) pour le développement
   - Ou whitelist l'IP de la plateforme

### ❌ Erreur : "Port already in use"

Railway/Render assignent automatiquement un port. Utilisez :

```typescript
const PORT = process.env.PORT || 3000;
```

### ❌ Erreur : "Build failed"

**Causes courantes** :

1. Dépendances manquantes : Vérifiez `package.json`
2. Scripts incorrects : Vérifiez `package.json` scripts
3. Version Node : Spécifiez dans `package.json` :

```json
{
  "engines": {
    "node": "18.x"
  }
}
```

### ❌ Application démarre mais ne répond pas

1. Vérifiez les logs
2. Vérifiez que l'app écoute sur le port assigné
3. Testez health check : `GET /health`

---

## 📈 Scaler en production

Quand le trafic augmente :

1. **Ajouter du cache** :

   ```bash
   npm install redis
   ```

2. **Ajouter des indexes BD** :

   ```typescript
   parkingSchema.index({ id: 1 });
   parkingSchema.index({ name: "text" });
   ```

3. **Optimiser les requêtes** :

   - Limiter les champs retournés
   - Ajouter de la pagination
   - Ajouter des filtres

4. **Ajouter un CDN** :
   - Cloudflare
   - AWS CloudFront
   - Vercel Edge

---

## 💰 Coûts estimés

### Services gratuits

- **Railway** : 5$ crédit/mois gratuit
- **Render** : Gratuit avec limitations
- **MongoDB Atlas M0** : Toujours gratuit

### Coûts moyens (petit projet)

- Backend : 5-10$/mois
- Base de données : 0-5$/mois
- **Total** : 5-15$/mois

---

## 🎯 Résumé

### Quick Deploy (10 minutes)

1. Push code sur GitHub
2. Connecter Railway/Render
3. Configurer variables
4. Déployer
5. Tester

### Résultat

- URL publique : `https://backend-xxxxx.railway.app`
- API accessible 24/7
- Auto-redeploiement à chaque push
- Monitoring inclus

---

**Votre backend est maintenant prêt pour la production ! 🚀**

Prochaine étape : Déployer le **frontend React** sur Vercel ou Netlify.
