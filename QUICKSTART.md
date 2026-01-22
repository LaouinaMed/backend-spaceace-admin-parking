# ⚡ Démarrage rapide (5 minutes)

## 🎯 Objectif

Lancer le backend et l'intégrer avec le frontend en 5 minutes.

---

## ✅ Checklist de démarrage rapide

### 1️⃣ Configuration MongoDB Atlas (2 minutes)

- [ ] Créer compte sur [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- [ ] Créer un cluster gratuit M0
- [ ] Créer un utilisateur : `spaceace_admin` / votre mot de passe
- [ ] Autoriser l'accès réseau ("Allow access from anywhere")
- [ ] Copier la connection string

**Exemple de connection string** :

```
mongodb+srv://spaceace_admin:VOTRE_PASSWORD@cluster0.xxxxx.mongodb.net/spaceace-admin?retryWrites=true&w=majority
```

### 2️⃣ Configurer le backend (1 minute)

1. Créer `.env` à partir de `.env.example` :

```bash
copy .env.example .env
```

2. Ouvrir `.env` et remplacer :

```env
MONGODB_URI=mongodb+srv://spaceace_admin:VOTRE_PASSWORD@cluster0.xxxxx.mongodb.net/spaceace-admin?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

### 3️⃣ Installer et lancer (2 minutes)

**Terminal 1 - Backend** :

```bash
cd C:\Users\simed\Desktop\backend-spaceace-admin-main
npm install
npm run dev
```

Vous devriez voir :

```
✅ Server is running on port 5000
```

**Terminal 2 - Seed data** :

```bash
npm run seed
```

Vous devriez voir :

```
Successfully inserted 3 parkings into the database
```

---

## 🧪 Vérifier que ça marche

### Accès rapide

- **Backend Health** : http://localhost:5000/health
- **Tous les parkings** : http://localhost:5000/api/parkings
- **Un parking** : http://localhost:5000/api/parkings/41

### Avec cURL

```bash
curl http://localhost:5000/api/parkings
```

### Avec Postman

1. Importer `SpaceAce-Admin-API.postman_collection.json`
2. Tester les endpoints

---

## 🔗 Intégrer le Frontend

Créez `src/services/parkingApi.ts` dans le frontend :

```typescript
const API_BASE_URL = "http://localhost:5000/api";

export const getAllParkings = async () => {
  const res = await fetch(`${API_BASE_URL}/parkings`);
  const data = await res.json();
  return data.data;
};

// POST, PUT, DELETE... (voir INTEGRATION_GUIDE.md)
```

Utilisez dans vos composants :

```typescript
import { getAllParkings } from "@/services/parkingApi";

// Dans useEffect
const parkings = await getAllParkings();
```

---

## 🚨 Problèmes rapides et solutions

| Problème                    | Solution                                            |
| --------------------------- | --------------------------------------------------- |
| `MONGODB_URI not defined`   | Vérifiez `.env`                                     |
| `Cannot connect to MongoDB` | Vérifiez URI, IP whitelist MongoDB Atlas            |
| `Port 5000 already in use`  | Utilisez `PORT=5001` dans `.env`                    |
| `npm: command not found`    | Installez [Node.js](https://nodejs.org)             |
| CORS error                  | Backend a déjà CORS activé, vérifiez l'URI frontend |

---

## 📚 Documentation complète

- **Installation détaillée** → `INSTALLATION_GUIDE.md`
- **Intégration Frontend** → `INTEGRATION_GUIDE.md`
- **Structure du projet** → `PROJECT_STRUCTURE.md`
- **API Reference** → `README.md`

---

## 🎉 Vous êtes prêt !

**Backend** : http://localhost:5000  
**Frontend** : http://localhost:5173 (si React dev server tourne)  
**Database** : MongoDB Atlas

C'est parti ! 🚀
