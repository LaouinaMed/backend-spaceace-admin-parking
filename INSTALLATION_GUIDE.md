# 🚀 Guide d'installation complet - Backend SpaceAce Admin

Ce guide vous aidera à mettre en place le backend Node.js/Express avec MongoDB pour l'application SpaceAce Admin.

## 📋 Étapes d'installation

### Étape 1 : Configuration de MongoDB Atlas

#### 1.1 Créer un compte MongoDB Atlas

1. Accédez à [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Cliquez sur "Sign Up" (ou "Sign In" si vous avez un compte)
3. Remplissez le formulaire d'inscription avec :
   - Email
   - Mot de passe
   - Acceptez les conditions d'utilisation

#### 1.2 Créer un cluster

1. Une fois connecté, cliquez sur "Create" pour créer un nouveau cluster
2. Choisissez le plan gratuit **M0 Sandbox** (toujours gratuit)
3. Sélectionnez le fournisseur de cloud et la région la plus proche
4. Cliquez sur "Create" et attendez la création (environ 10-15 minutes)

#### 1.3 Créer un utilisateur de base de données

1. Une fois le cluster créé, allez dans l'onglet **Database Access**
2. Cliquez sur "Add New Database User"
3. Remplissez :
   - **Username** : `spaceace_admin`
   - **Password** : Créez un mot de passe sécurisé (notez-le !)
   - **Authentication Method** : Password
   - **Database User Privileges** : Read and write to any database
4. Cliquez sur "Add User"

#### 1.4 Configurer l'accès réseau

1. Allez dans l'onglet **Network Access**
2. Cliquez sur "Add IP Address"
3. Sélectionnez "Allow access from anywhere" (pour le développement)
   - **Important** : En production, limitez à votre adresse IP réelle
4. Cliquez sur "Confirm"

#### 1.5 Obtenir la connection string

1. Allez à la page du cluster
2. Cliquez sur "Connect"
3. Sélectionnez "Connect your application"
4. Choisissez "Node.js" comme driver
5. Copiez la connection string (elle ressemble à) :

```
mongodb+srv://spaceace_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

6. **Remplacez `<password>` par votre mot de passe réel**

---

### Étape 2 : Installation du Backend

#### 2.1 Vérifier les prérequis

Assurez-vous que Node.js et npm sont installés :

```bash
node --version  # Devrait afficher v14 ou supérieur
npm --version
```

Si ce n'est pas le cas, téléchargez [Node.js](https://nodejs.org/)

#### 2.2 Cloner/Naviguer vers le dossier backend

```bash
cd C:\Users\simed\Desktop\backend-spaceace-admin-main
```

#### 2.3 Créer le fichier .env

1. Dupliquez le fichier `.env.example` :

```bash
# Sur Windows avec PowerShell
Copy-Item .env.example .env

# Ou avec cmd
copy .env.example .env
```

2. Ouvrez le fichier `.env` avec un éditeur de texte
3. Remplacez les valeurs :

```env
MONGODB_URI=mongodb+srv://spaceace_admin:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/spaceace-admin?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

**Exemple complet** :

```env
MONGODB_URI=mongodb+srv://spaceace_admin:MySecure123Pass@cluster0.ab1cd2e.mongodb.net/spaceace-admin?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

#### 2.4 Installer les dépendances

```bash
npm install
```

Cela instalera tous les packages nécessaires (Express, Mongoose, TypeScript, etc.)

---

### Étape 3 : Lancer le Backend

#### 3.1 Mode développement

```bash
npm run dev
```

Vous devriez voir :

```
✅ Server is running on port 5000
📡 API endpoints:
   - GET    /api/parkings        (get all parkings)
   - GET    /api/parkings/:id    (get parking by ID)
   - POST   /api/parkings        (create new parking)
   - PUT    /api/parkings/:id    (update parking)
   - DELETE /api/parkings/:id    (delete parking)
🏥 Health check: GET /health
```

#### 3.2 Insérer les données initiales (Seed)

Dans un **nouveau terminal** :

```bash
npm run seed
```

Vous devriez voir :

```
Connected to MongoDB
Cleared existing parkings
Successfully inserted 3 parkings into the database
```

---

### Étape 4 : Configuration de MongoDB Compass (Optionnel)

MongoDB Compass est une interface graphique pour visualiser vos données.

#### 4.1 Installation

1. Téléchargez [MongoDB Compass](https://www.mongodb.com/products/tools/compass)
2. Installez-le
3. Lancez Compass

#### 4.2 Connexion

1. Allez dans Compass
2. Cliquez sur "New Connection"
3. Collez votre connection string MongoDB Atlas
4. Cliquez sur "Connect"

Vous pouvez maintenant voir vos données en temps réel ! 🎉

---

### Étape 5 : Tester les API

#### Option 1 : Avec cURL

```bash
# Obtenir tous les parkings
curl http://localhost:5000/api/parkings

# Obtenir un parking spécifique
curl http://localhost:5000/api/parkings/41

# Health check
curl http://localhost:5000/health
```

#### Option 2 : Avec Postman

1. Téléchargez [Postman](https://www.postman.com/downloads/)
2. Installez-le
3. Lancez Postman
4. Cliquez sur "File" > "Import"
5. Sélectionnez le fichier `SpaceAce-Admin-API.postman_collection.json` dans le dossier backend
6. Vous pouvez maintenant tester tous les endpoints !

#### Option 3 : Avec le navigateur

Accédez simplement à :

- **Tous les parkings** : http://localhost:5000/api/parkings
- **Parking #41** : http://localhost:5000/api/parkings/41
- **Health check** : http://localhost:5000/health

---

## 📡 Exemples de requêtes API

### Créer un nouveau parking

**Requête POST** :

```http
POST http://localhost:5000/api/parkings
Content-Type: application/json

{
  "id": 44,
  "name": "Mon Parking",
  "address": "123 Rue Test, Casablanca",
  "latitude": 33.5731,
  "longitude": -7.5898,
  "type": "PUBLIC",
  "status": "A",
  "is_open": "Y",
  "base_price": "5 DHS/H",
  "description": "Un super parking",
  "access_hours": {
    "is24_7": true,
    "description": "Ouvert 24h/24",
    "access_range": []
  },
  "total_spots": {
    "floors": 1,
    "vehicles": {
      "car": {
        "capacity": 50,
        "available": 25,
        "electric": 5,
        "shadow": 40
      }
    }
  },
  "rating": {
    "average_rating": 4.5,
    "total_reviews": 50
  },
  "tariff": {
    "tariff_types": ["HOURLY"],
    "car": {
      "vehicle_type": "CAR",
      "currency_code": "MAD",
      "grace_period_minutes": 15,
      "lost_ticket_fee": 50,
      "max_stay_hours": 24,
      "hourly_rates": [
        {"from_hour": 0, "to_hour": 1, "price": 5},
        {"from_hour": 1, "to_hour": 24, "price": 3}
      ],
      "period_rates": []
    }
  },
  "supported_categories": [
    {
      "id": 79,
      "name": "Voiture",
      "icon_url": "https://www.otoparking.com/parking/icons/vehicles/car.png",
      "vehicle_type": "car"
    }
  ],
  "services_by_vehicle": [],
  "multimedia": {"images": [], "videos": []},
  "features": [],
  "contacts": {
    "phone_landline": "0522111111",
    "phone_gsm": "0612222222",
    "phone_whatsapp": "212612222222",
    "email": "contact@parking.ma",
    "office_address": "Bureau, Casablanca"
  },
  "special_offers": [],
  "totalPlaces": 50,
  "availablePlaces": 25,
  "rules_and_policies": "https://example.com/terms"
}
```

### Mettre à jour un parking

**Requête PUT** :

```http
PUT http://localhost:5000/api/parkings/41
Content-Type: application/json

{
  "name": "Parking Maarif - Mise à jour",
  "availablePlaces": 80,
  "base_price": "7 DHS/H"
}
```

### Supprimer un parking

**Requête DELETE** :

```http
DELETE http://localhost:5000/api/parkings/41
```

---

## 🛠️ Dépannage

### ❌ Erreur : "MONGODB_URI environment variable is not defined"

**Solution** :

- Vérifiez que le fichier `.env` existe dans le dossier backend
- Assurez-vous qu'il contient `MONGODB_URI=...`
- Redémarrez le serveur

### ❌ Erreur : "MongooseError: Cannot connect to MongoDB"

**Solutions** :

1. Vérifiez votre connection string :
   - Assurez-vous que le nom d'utilisateur et le mot de passe sont corrects
   - Vérifiez que vous avez remplacé `<password>` par votre mot de passe réel
2. Vérifiez l'accès réseau :

   - Allez dans MongoDB Atlas > Network Access
   - Assurez-vous que votre adresse IP est autorisée
   - Pour le développement local, utilisez "Allow access from anywhere"

3. Vérifiez le cluster :
   - Allez dans MongoDB Atlas et vérifiez que le cluster est en cours d'exécution
   - Attendez que le cluster soit complètement créé (status vert)

### ❌ Erreur : "E11000 duplicate key error"

**Solution** :

- Vous essayez de créer un parking avec un `id` qui existe déjà
- Utilisez un `id` unique pour chaque parking
- Ou exécutez `npm run seed` pour réinitialiser la base de données

### ❌ Port 5000 déjà utilisé

**Solutions** :

1. Modifiez la variable `PORT` dans `.env` :

```env
PORT=5001
```

2. Ou, trouvez le processus qui utilise le port :

```bash
# Windows
netstat -ano | findstr :5000

# Linux/Mac
lsof -i :5000
```

---

## 🔗 Prochaines étapes

### Intégrer avec le Frontend

Mettez à jour votre application React pour utiliser l'API backend :

**Exemple** :

```typescript
// src/services/api.ts
const API_BASE_URL = "http://localhost:5000/api";

export const fetchParkings = async () => {
  const response = await fetch(`${API_BASE_URL}/parkings`);
  if (!response.ok) throw new Error("Failed to fetch parkings");
  const data = await response.json();
  return data.data;
};

export const createParking = async (parking: any) => {
  const response = await fetch(`${API_BASE_URL}/parkings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parking),
  });
  if (!response.ok) throw new Error("Failed to create parking");
  const data = await response.json();
  return data.data;
};
```

### Déployer le Backend

Vous pouvez déployer le backend sur :

- **Heroku** (gratuit avec limitations)
- **Railway** (gratuit)
- **Render** (gratuit)
- **AWS**, **Google Cloud**, **Azure** (avec coûts)

---

## 📚 Ressources utiles

- [Documentation MongoDB](https://docs.mongodb.com/)
- [Documentation Express.js](https://expressjs.com/)
- [Documentation Mongoose](https://mongoosejs.com/)
- [Guide TypeScript](https://www.typescriptlang.org/docs/)

---

## ✅ Vérification finale

Avant de considérer que tout fonctionne correctement :

1. ✅ MongoDB Atlas est configuré et le cluster est en cours d'exécution
2. ✅ Le fichier `.env` existe et contient `MONGODB_URI` correct
3. ✅ `npm install` a été exécuté sans erreur
4. ✅ `npm run dev` lance le serveur sans erreur
5. ✅ `npm run seed` insère les données sans erreur
6. ✅ Vous pouvez accéder à http://localhost:5000/api/parkings
7. ✅ Postman ou cURL peuvent accéder à l'API

Si tous les points sont vérifiés, le backend est prêt ! 🎉

---

**Besoin d'aide ?** Consultez le fichier `README.md` pour plus de détails.
