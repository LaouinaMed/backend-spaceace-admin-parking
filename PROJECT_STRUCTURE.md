# 📁 Structure du projet backend

Voici une explication détaillée de la structure du projet backend SpaceAce Admin.

## 🏗️ Structure complète

```
backend-spaceace-admin-main/
│
├── src/
│   ├── config/
│   │   └── database.ts              # Configuration de connexion MongoDB
│   │
│   ├── models/
│   │   └── Parking.ts               # Schéma Mongoose pour les parkings
│   │
│   ├── routes/
│   │   └── parkings.ts              # Routes API CRUD pour les parkings
│   │
│   ├── scripts/
│   │   └── seedDatabase.ts          # Script pour insérer les données initiales
│   │
│   └── server.ts                    # Point d'entrée principal du serveur
│
├── dist/                            # Code compilé (généré par TypeScript)
│
├── node_modules/                    # Dépendances npm (généré par npm install)
│
├── package.json                     # Dépendances et scripts npm
├── tsconfig.json                    # Configuration TypeScript
│
├── .env.example                     # Template des variables d'environnement
├── .env                             # Variables d'environnement (À NE PAS COMMITER)
├── .gitignore                       # Fichiers à ignorer par Git
│
├── README.md                        # Documentation principale
├── INSTALLATION_GUIDE.md            # Guide d'installation détaillé
├── INTEGRATION_GUIDE.md             # Guide d'intégration avec le frontend
│
├── start.sh                         # Script de démarrage (Linux/Mac)
├── start.bat                        # Script de démarrage (Windows)
│
└── SpaceAce-Admin-API.postman_collection.json  # Collection Postman pour tester
```

## 📄 Description des fichiers principaux

### 1. `src/server.ts` (Point d'entrée)

```typescript
// Initialise le serveur Express
// - Configure les middlewares (CORS, Morgan, JSON parsing)
// - Connecte MongoDB
// - Définit les routes
// - Lance le serveur sur le port 5000
```

**Responsabilités** :

- Créer l'application Express
- Configurer les middlewares
- Monter les routes
- Gérer les erreurs globales
- Lancer le serveur

### 2. `src/config/database.ts` (Connexion MongoDB)

```typescript
// Établit la connexion avec MongoDB Atlas
// Utilise la connection string de .env
// Gère les erreurs de connexion
```

**Responsabilités** :

- Connecter à MongoDB
- Gérer les erreurs de connexion
- Logger l'état de la connexion

### 3. `src/models/Parking.ts` (Schéma de données)

```typescript
// Définit le schéma MongoDB pour les parkings
// Inclut tous les types et validations
// Exporte le modèle Mongoose
```

**Responsabilités** :

- Définir la structure des documents Parking
- Ajouter les validations
- Exporter le modèle pour utilisation dans les routes

**Contient les interfaces TypeScript** :

- `IParking` (parking complet)
- `IVehicleCapacity` (capacité des véhicules)
- `IVehicleTariff` (tarifs des véhicules)
- Et d'autres interfaces pour les sous-documents

### 4. `src/routes/parkings.ts` (API endpoints)

```typescript
// Définit les 5 endpoints CRUD :
// GET    /parkings       - Obtenir tous les parkings
// GET    /parkings/:id   - Obtenir un parking
// POST   /parkings       - Créer un parking
// PUT    /parkings/:id   - Mettre à jour un parking
// DELETE /parkings/:id   - Supprimer un parking
```

**Responsabilités** :

- Gérer les requêtes HTTP
- Valider les données
- Appeler les méthodes Mongoose
- Retourner les réponses JSON

### 5. `src/scripts/seedDatabase.ts` (Données initiales)

```typescript
// Script pour insérer les données initiales
// Exécuté avec : npm run seed
// Insère les 3 parkings d'exemple
```

**Responsabilités** :

- Connecter à MongoDB
- Vider la collection existante
- Insérer les données du mockData
- Logger le résultat

## 🔄 Flux de données

```
Client HTTP (Frontend/Postman)
        ↓
   Express Router
        ↓
  Route Handler (parkings.ts)
        ↓
  Mongoose Model (Parking.ts)
        ↓
  MongoDB Database
        ↓
   Réponse JSON
```

## 📊 Exemple complet d'une requête

### Requête: GET /api/parkings

```
1. Client envoie:  GET http://localhost:5000/api/parkings

2. Express Route (parkings.ts):
   router.get('/', async (req, res) => {
     const parkings = await Parking.find();
     res.json({ success: true, data: parkings });
   });

3. Mongoose Query:
   await Parking.find()  // Récupère tous les documents

4. MongoDB:
   Retourne les documents de la collection "parkings"

5. Réponse JSON:
   {
     "success": true,
     "count": 3,
     "data": [
       { "id": 41, "name": "Parking Maarif Central", ... },
       { "id": 42, "name": "Parking Twin Center", ... },
       { "id": 43, "name": "Parking Anfa Place", ... }
     ]
   }
```

## 🛠️ Modification de la structure

### Ajouter un nouveau modèle (ex: Users)

1. Créez `src/models/User.ts` :

```typescript
import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  name: string;
  role: "admin" | "user";
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    role: { type: String, enum: ["admin", "user"], default: "user" },
  },
  { timestamps: true }
);

const User = mongoose.model<IUser>("User", userSchema);
export default User;
```

2. Créez `src/routes/users.ts` :

```typescript
import express, { Router } from "express";
import User from "../models/User";

const router: Router = express.Router();

router.get("/", async (req, res) => {
  const users = await User.find();
  res.json({ success: true, data: users });
});

// Ajoutez les autres routes...

export default router;
```

3. Montez la route dans `src/server.ts` :

```typescript
import userRoutes from "./routes/users";
app.use("/api/users", userRoutes);
```

### Ajouter un middleware

1. Créez `src/middleware/auth.ts` :

```typescript
import { Request, Response, NextFunction } from "express";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Vérifier le token JWT
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  // Valider et attacher l'utilisateur à la requête
  next();
};
```

2. Utilisez-le dans `src/server.ts` :

```typescript
import { authMiddleware } from "./middleware/auth";
app.use(authMiddleware);
```

## 📦 Dépendances

### Production

- **express** : Framework web
- **mongoose** : ORM pour MongoDB
- **cors** : Permettre les requêtes cross-origin
- **morgan** : Logger les requêtes HTTP
- **dotenv** : Charger les variables d'environnement

### Développement

- **typescript** : Typage statique
- **ts-node** : Exécuter TypeScript directement
- **nodemon** : Redémarrage automatique en développement
- **@types/** : Définitions TypeScript

## 🧪 Scripts npm

```json
{
  "dev": "ts-node src/server.ts", // Mode développement
  "build": "tsc", // Compiler TypeScript
  "start": "node dist/server.js", // Mode production
  "seed": "ts-node src/scripts/seedDatabase.ts" // Insérer les données
}
```

## 🔄 Cycle de vie d'une requête POST

```
1. Client envoie:
   POST /api/parkings
   { "id": 44, "name": "Nouveau Parking", ... }

2. Express middleware:
   - Analyse le JSON (express.json())
   - Enregistre la requête (morgan)
   - Vérifie CORS (cors)

3. Route handler:
   - Valide les données
   - Crée un nouveau document Mongoose

4. Mongoose:
   - Valide contre le schéma
   - Envoie la requête INSERT à MongoDB

5. MongoDB:
   - Insère le document
   - Retourne le document créé

6. Route handler:
   - Retourne au client le document créé

7. Client reçoit:
   { "success": true, "data": { "id": 44, "name": "Nouveau Parking", "_id": "...", ... } }
```

## 🚀 Optimisations futures

### Ajouter des fonctionnalités

1. **Authentification JWT**

   - Middleware JWT
   - Routes protégées
   - Contrôle d'accès

2. **Validation avancée**

   - Validation des entrées
   - Sanitization
   - Rate limiting

3. **Base de données avancée**

   - Indexes pour la performance
   - Agrégations complexes
   - Transactions MongoDB

4. **Caching**

   - Redis pour le caching
   - Réduire les requêtes BD

5. **Tests**
   - Jest pour les tests unitaires
   - Supertest pour les tests API

---

**Cette structure est prête pour la production et peut être étendue facilement !** 🚀
