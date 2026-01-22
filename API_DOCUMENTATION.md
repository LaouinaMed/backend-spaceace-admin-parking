# 📚 API Documentation - SpaceAce Admin Backend

Documentation complète de tous les endpoints API disponibles.

## 🌐 URL de base

```
http://localhost:5000/api
```

---

## 📡 Endpoints

### 1. GET /parkings - Obtenir tous les parkings

Récupère la liste complète de tous les parkings.

**Requête** :

```http
GET /parkings
```

**Paramètres** :
Aucun

**Réponse** (200 OK) :

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "id": 41,
      "name": "Parking Maarif Central",
      "address": "Rue Ahmed Chawki, Casablanca",
      "latitude": 33.586,
      "longitude": -7.6178,
      "type": "PUBLIC",
      "status": "A",
      "is_open": "N",
      "base_price": "5 DHS/H",
      "description": "Parking moderne au cœur du quartier Maarif avec services premium",
      "access_hours": {
        "is24_7": true,
        "description": "Parking fermé temporairement",
        "access_range": []
      },
      "total_spots": {
        "floors": 2,
        "vehicles": {
          "car": { "capacity": 120, "available": 61, "electric": 14, "shadow": 80 },
          "moto": { "capacity": 14, "available": 9, "electric": 20, "shadow": 80 },
          "truck": { "capacity": 6, "available": 2, "shadow": 80 }
        }
      },
      "rating": { "average_rating": 4.5, "total_reviews": 256 },
      "tariff": { ... },
      "supported_categories": [ ... ],
      "services_by_vehicle": [ ... ],
      "multimedia": { ... },
      "features": [ ... ],
      "contacts": { ... },
      "special_offers": [ ... ],
      "totalPlaces": 140,
      "availablePlaces": 72,
      "rules_and_policies": "https://www.otoparking.com/Terms-and-conditions/ParkingMaarifCentral",
      "createdAt": "2024-01-09T12:00:00.000Z",
      "updatedAt": "2024-01-09T12:00:00.000Z"
    },
    // ... autres parkings ...
  ]
}
```

**Exemple cURL** :

```bash
curl http://localhost:5000/api/parkings
```

**Exemple JavaScript** :

```javascript
const response = await fetch("http://localhost:5000/api/parkings");
const data = await response.json();
console.log(data.data); // Array of parkings
```

---

### 2. GET /parkings/:id - Obtenir un parking par ID

Récupère les détails d'un parking spécifique.

**Requête** :

```http
GET /parkings/41
```

**Paramètres** :

- `id` (URL param, number) : ID du parking

**Réponse** (200 OK) :

```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "id": 41,
    "name": "Parking Maarif Central",
    ...
  }
}
```

**Erreurs possibles** :

404 Not Found :

```json
{
  "success": false,
  "error": "Parking not found"
}
```

**Exemple cURL** :

```bash
curl http://localhost:5000/api/parkings/41
```

**Exemple JavaScript** :

```javascript
const response = await fetch("http://localhost:5000/api/parkings/41");
const data = await response.json();
if (data.success) {
  console.log(data.data); // Parking details
} else {
  console.error(data.error);
}
```

---

### 3. POST /parkings - Créer un nouveau parking

Crée un nouveau parking dans la base de données.

**Requête** :

```http
POST /parkings
Content-Type: application/json

{
  "id": 44,
  "name": "Parking Test",
  "address": "123 Rue Test, Casablanca",
  "latitude": 33.5731,
  "longitude": -7.5898,
  "type": "PUBLIC",
  "status": "A",
  "is_open": "Y",
  "base_price": "5 DHS/H",
  "description": "Un parking de test",
  "access_hours": {
    "is24_7": true,
    "description": "Ouvert 24h/24",
    "access_range": []
  },
  "total_spots": {
    "floors": 1,
    "vehicles": {
      "car": {
        "capacity": 100,
        "available": 50,
        "electric": 10,
        "shadow": 80
      }
    }
  },
  "rating": {
    "average_rating": 4.0,
    "total_reviews": 0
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
        { "from_hour": 0, "to_hour": 1, "price": 5 },
        { "from_hour": 1, "to_hour": 24, "price": 3 }
      ],
      "period_rates": []
    }
  },
  "supported_categories": [
    {
      "id": 79,
      "name": "Voiture",
      "icon_url": "https://example.com/car.png",
      "vehicle_type": "car"
    }
  ],
  "services_by_vehicle": [],
  "multimedia": {
    "images": [],
    "videos": []
  },
  "features": [],
  "contacts": {
    "phone_landline": "0522111111",
    "phone_gsm": "0612222222",
    "phone_whatsapp": "212612222222",
    "email": "contact@parking.ma",
    "office_address": "Bureau, Casablanca"
  },
  "special_offers": [],
  "totalPlaces": 100,
  "availablePlaces": 50,
  "rules_and_policies": "https://example.com/terms"
}
```

**Réponse** (201 Created) :

```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "id": 44,
    "name": "Parking Test",
    ...
  }
}
```

**Erreurs possibles** :

400 Bad Request (ID déjà existant) :

```json
{
  "success": false,
  "error": "Parking with this ID already exists"
}
```

400 Bad Request (Validation) :

```json
{
  "success": false,
  "error": "Field validation failed"
}
```

**Exemple cURL** :

```bash
curl -X POST http://localhost:5000/api/parkings \
  -H "Content-Type: application/json" \
  -d '{
    "id": 44,
    "name": "Parking Test",
    "address": "123 Rue Test, Casablanca",
    ...
  }'
```

**Exemple JavaScript** :

```javascript
const parkingData = {
  id: 44,
  name: "Parking Test",
  // ... autres champs ...
};

const response = await fetch("http://localhost:5000/api/parkings", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(parkingData),
});

const data = await response.json();
if (data.success) {
  console.log("Parking créé :", data.data);
} else {
  console.error("Erreur :", data.error);
}
```

---

### 4. PUT /parkings/:id - Mettre à jour un parking

Met à jour un parking existant (mise à jour partielle).

**Requête** :

```http
PUT /parkings/41
Content-Type: application/json

{
  "name": "Parking Maarif Central - Mis à jour",
  "base_price": "6 DHS/H",
  "availablePlaces": 55,
  "description": "Nouvelle description du parking"
}
```

**Paramètres** :

- `id` (URL param, number) : ID du parking à mettre à jour

**Corps** :
Tous les champs sont optionnels. Seuls les champs fournis seront mis à jour.

**Réponse** (200 OK) :

```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "id": 41,
    "name": "Parking Maarif Central - Mis à jour",
    "base_price": "6 DHS/H",
    "availablePlaces": 55,
    ...
  }
}
```

**Erreurs possibles** :

404 Not Found :

```json
{
  "success": false,
  "error": "Parking not found"
}
```

400 Bad Request (Validation) :

```json
{
  "success": false,
  "error": "Validation error message"
}
```

**Exemple cURL** :

```bash
curl -X PUT http://localhost:5000/api/parkings/41 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Parking Maarif Central - Mis à jour",
    "base_price": "6 DHS/H"
  }'
```

**Exemple JavaScript** :

```javascript
const updateData = {
  name: "Parking Maarif Central - Mis à jour",
  availablePlaces: 55,
};

const response = await fetch("http://localhost:5000/api/parkings/41", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(updateData),
});

const data = await response.json();
if (data.success) {
  console.log("Parking mis à jour :", data.data);
}
```

---

### 5. DELETE /parkings/:id - Supprimer un parking

Supprime un parking de la base de données.

**Requête** :

```http
DELETE /parkings/41
```

**Paramètres** :

- `id` (URL param, number) : ID du parking à supprimer

**Réponse** (200 OK) :

```json
{
  "success": true,
  "message": "Parking deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "id": 41,
    "name": "Parking Maarif Central",
    ...
  }
}
```

**Erreurs possibles** :

404 Not Found :

```json
{
  "success": false,
  "error": "Parking not found"
}
```

**Exemple cURL** :

```bash
curl -X DELETE http://localhost:5000/api/parkings/41
```

**Exemple JavaScript** :

```javascript
const response = await fetch("http://localhost:5000/api/parkings/41", {
  method: "DELETE",
});

const data = await response.json();
if (data.success) {
  console.log("Parking supprimé");
} else {
  console.error("Erreur :", data.error);
}
```

---

## 🏥 Health Check

**Endpoint** :

```http
GET /health
```

**Réponse** (200 OK) :

```json
{
  "success": true,
  "message": "Server is running"
}
```

**Utilisation** :

```bash
curl http://localhost:5000/health
```

---

## 📋 Codes de réponse HTTP

| Code    | Signification | Exemple                        |
| ------- | ------------- | ------------------------------ |
| **200** | OK            | GET successful, PUT successful |
| **201** | Created       | POST successful                |
| **400** | Bad Request   | Validation error, duplicate ID |
| **404** | Not Found     | Parking ID doesn't exist       |
| **500** | Server Error  | Database error                 |

---

## 📊 Modèle de données - Parking

```typescript
interface Parking {
  _id: string; // MongoDB ID (automatique)
  id: number; // Parking ID (unique)
  name: string; // Nom du parking
  address: string; // Adresse
  latitude: number; // Latitude
  longitude: number; // Longitude
  type: "PUBLIC" | "PRIVATE"; // Type
  status: "A" | "I"; // Actif/Inactif
  is_open: "Y" | "N"; // Ouvert/Fermé
  base_price: string; // Prix de base
  description?: string; // Description

  access_hours: {
    is24_7: boolean; // Ouvert 24h/24
    description: string; // Description des heures
    access_range: string[]; // Plages horaires
  };

  total_spots: {
    floors: number; // Nombre d'étages
    vehicles: {
      car?: VehicleCapacity;
      moto?: VehicleCapacity;
      truck?: VehicleCapacity;
    };
  };

  rating: {
    average_rating: number; // Note moyenne
    total_reviews: number; // Nombre d'avis
  };

  tariff: {
    tariff_types: ("HOURLY" | "PERIOD")[];
    car?: VehicleTariff;
    moto?: VehicleTariff;
    truck?: VehicleTariff;
  };

  supported_categories: VehicleCategory[]; // Catégories de véhicules
  services_by_vehicle: Service[]; // Services disponibles

  multimedia: {
    images: MediaItem[];
    videos: MediaItem[];
  };

  features: Feature[]; // Caractéristiques
  contacts: Contacts; // Coordonnées
  special_offers: SpecialOffer[]; // Offres spéciales

  totalPlaces: number; // Nombre total de places
  availablePlaces: number; // Places disponibles
  rules_and_policies: string; // URL des conditions

  createdAt: Date; // Date de création (auto)
  updatedAt: Date; // Date de mise à jour (auto)
}

interface VehicleCapacity {
  capacity: number; // Capacité totale
  available: number; // Places disponibles
  electric?: number; // Places électriques
  shadow?: number; // Places ombragées
}

interface VehicleTariff {
  vehicle_type: string; // Type de véhicule
  currency_code: string; // Code devise (ex: MAD)
  grace_period_minutes: number; // Période de grâce
  lost_ticket_fee: number; // Amende ticket perdu
  max_stay_hours: number; // Durée max de stationnement
  hourly_rates: HourlyRate[]; // Tarifs horaires
  period_rates: PeriodRate[]; // Tarifs par période
}
```

---

## 🔒 Authentification

Actuellement, aucune authentification n'est requise. Les futures versions pourront ajouter :

- JWT Bearer token
- API Keys
- Rate limiting

---

## 🎯 Cas d'usage courants

### Afficher tous les parkings dans le frontend

```javascript
const getParkings = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/parkings");
    const { data } = await response.json();
    return data;
  } catch (error) {
    console.error("Error:", error);
  }
};
```

### Ajouter un parking via formulaire

```javascript
const addParking = async (formData) => {
  try {
    const response = await fetch("http://localhost:5000/api/parkings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const { data, success } = await response.json();
    return { data, success };
  } catch (error) {
    console.error("Error:", error);
  }
};
```

### Mettre à jour la disponibilité

```javascript
const updateAvailability = async (parkingId, newAvailable) => {
  return fetch(`http://localhost:5000/api/parkings/${parkingId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ availablePlaces: newAvailable }),
  });
};
```

---

**Documentation complète de l'API SpaceAce Admin Backend** ✅
