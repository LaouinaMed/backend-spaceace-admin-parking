# SpaceAce Admin Backend API

Backend API pour l'application de gestion de stationnement SpaceAce Admin. Construit avec Node.js, Express, TypeScript et MongoDB.

## 📋 Table des matières

- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Démarrage](#démarrage)
- [Endpoints API](#endpoints-api)
- [Seed Data](#seed-data)

## 🔧 Prérequis

- Node.js (v14 ou supérieur)
- npm ou yarn
- MongoDB Atlas (compte gratuit disponible)
- MongoDB Compass (optionnel, pour visualiser les données)

## 📦 Installation

1. **Clonez le repository ou créez le dossier backend** :

```bash
cd C:\Users\simed\Desktop\backend-spaceace-admin-main
```

2. **Installez les dépendances** :

```bash
npm install
```

## ⚙️ Configuration

### 1. Configuration MongoDB Atlas

1. Accédez à [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Créez un compte gratuit
3. Créez un cluster (M0 Free Tier suffira)
4. Créez un utilisateur avec les droits d'accès
5. Récupérez la connection string (elle ressemblera à : `mongodb+srv://username:password@cluster.mongodb.net/spaceace-admin?retryWrites=true&w=majority`)

### 2. Configuration des variables d'environnement

1. Dupliquez le fichier `.env.example` et renommez-le en `.env` :

```bash
copy .env.example .env
```

2. Modifiez le fichier `.env` avec votre configuration :

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/spaceace-admin?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

### 3. Configuration MongoDB Compass (Optionnel)

1. Téléchargez [MongoDB Compass](https://www.mongodb.com/products/tools/compass)
2. Lancez Compass et connectez-vous avec le même URI que dans `.env`
3. Vous pourrez visualiser et gérer les données en temps réel

## 🚀 Démarrage

### Mode développement

```bash
npm run dev
```

Le serveur démarrera sur `http://localhost:5000`

### Mode production

```bash
npm run build
npm start
```

### Insérer les données initiales (Seed)

```bash
npm run seed
```

Cette commande insertira les 3 parkings d'exemple dans la base de données MongoDB.

## 📡 Endpoints API

### Base URL

```
http://localhost:5000/api
```

### 1. Obtenir tous les parkings

**Requête** :

```http
GET /parkings
```

**Réponse** (200 OK):

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "...",
      "id": 41,
      "name": "Parking Maarif Central",
      "address": "Rue Ahmed Chawki, Casablanca",
      ...
    }
  ]
}
```

### 2. Obtenir un parking par ID

**Requête** :

```http
GET /parkings/41
```

**Réponse** (200 OK):

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "id": 41,
    "name": "Parking Maarif Central",
    ...
  }
}
```

**Réponse** (404 Not Found):

```json
{
  "success": false,
  "error": "Parking not found"
}
```

### 3. Créer un nouveau parking

**Requête** :

```http
POST /parkings
Content-Type: application/json

{
  "id": 44,
  "name": "Nouveau Parking",
  "address": "Rue Example, Casablanca",
  "latitude": 33.5731,
  "longitude": -7.5898,
  "type": "PUBLIC",
  "status": "A",
  "is_open": "Y",
  "base_price": "7 DHS/H",
  "description": "Description du parking",
  "access_hours": {
    "is24_7": true,
    "description": "Ouvert 24h/24",
    "access_range": []
  },
  "total_spots": {
    "floors": 1,
    "vehicles": {
      "car": { "capacity": 100, "available": 50, "electric": 10, "shadow": 80 }
    }
  },
  "rating": {
    "average_rating": 4.0,
    "total_reviews": 100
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
        { "from_hour": 0, "to_hour": 1, "price": 7 },
        { "from_hour": 1, "to_hour": 24, "price": 5 }
      ],
      "period_rates": []
    }
  },
  "supported_categories": [
    { "id": 79, "name": "Voiture", "icon_url": "...", "vehicle_type": "car" }
  ],
  "services_by_vehicle": [],
  "multimedia": {
    "images": [],
    "videos": []
  },
  "features": [],
  "contacts": {
    "phone_landline": "05223344",
    "phone_gsm": "0612345678",
    "phone_whatsapp": "212612345678",
    "email": "contact@parking.ma",
    "office_address": "Bureau, Casablanca"
  },
  "special_offers": [],
  "totalPlaces": 100,
  "availablePlaces": 50,
  "rules_and_policies": "https://example.com/terms"
}
```

**Réponse** (201 Created):

```json
{
  "success": true,
  "data": { ... parking complet ... }
}
```

### 4. Modifier un parking

**Requête** :

```http
PUT /parkings/41
Content-Type: application/json

{
  "name": "Parking Maarif Central - Mis à jour",
  "base_price": "6 DHS/H",
  "availablePlaces": 50
}
```

**Réponse** (200 OK):

```json
{
  "success": true,
  "data": { ... parking mis à jour ... }
}
```

### 5. Supprimer un parking

**Requête** :

```http
DELETE /parkings/41
```

**Réponse** (200 OK):

```json
{
  "success": true,
  "message": "Parking deleted successfully",
  "data": { ... parking supprimé ... }
}
```

## 🧪 Tester avec cURL

### Obtenir tous les parkings

```bash
curl http://localhost:5000/api/parkings
```

### Obtenir un parking spécifique

```bash
curl http://localhost:5000/api/parkings/41
```

### Créer un parking (exemple simplifié)

```bash
curl -X POST http://localhost:5000/api/parkings \
  -H "Content-Type: application/json" \
  -d '{"id":44,"name":"Test Parking","address":"Test","latitude":33.5,"longitude":-7.6,"type":"PUBLIC","status":"A","is_open":"Y","base_price":"5 DHS/H",...}'
```

## 📁 Structure du projet

```
backend-spaceace-admin-main/
├── src/
│   ├── config/
│   │   └── database.ts          # Configuration MongoDB
│   ├── models/
│   │   └── Parking.ts           # Schéma Mongoose pour Parking
│   ├── routes/
│   │   └── parkings.ts          # Routes API CRUD
│   ├── scripts/
│   │   └── seedDatabase.ts      # Script pour insérer les données
│   └── server.ts                # Point d'entrée du serveur
├── package.json
├── tsconfig.json
├── .env.example
└── .gitignore
```

## 🔗 Intégration avec le Frontend

Une fois le serveur backend en cours d'exécution, vous pouvez mettre à jour votre application React pour utiliser les endpoints de l'API au lieu des données fictives :

```typescript
// Exemple d'appel API
const fetchParkings = async () => {
  const response = await fetch("http://localhost:5000/api/parkings");
  const data = await response.json();
  return data.data;
};
```

## 📝 Notes

- Les données par défaut sont insérées lors de l'exécution de `npm run seed`
- Chaque parking doit avoir un `id` unique
- Les modifications apportées via l'API sont persistées dans MongoDB
- Les timestamps (`createdAt`, `updatedAt`) sont automatiquement gérés par Mongoose

## 🛠️ Dépannage

**Erreur: "MONGODB_URI environment variable is not defined"**

- Assurez-vous d'avoir créé un fichier `.env` avec la clé `MONGODB_URI`

**Erreur: "Connection refused"**

- Vérifiez que votre connection string MongoDB est correcte
- Assurez-vous que votre adresse IP est blanchie dans MongoDB Atlas (Network Access)

**Port 5000 déjà utilisé**

- Modifiez la variable `PORT` dans le fichier `.env`

---

**Développé pour SpaceAce Admin** 🚀
