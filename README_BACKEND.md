# SpaceAce Admin - Backend API

## Architecture Clean Architecture Implémentée

### Structure des dossiers

```
src/
├── controllers/       # Contrôleurs HTTP (gestion requêtes/réponses)
├── middleware/        # Middlewares (authentification, gestion erreurs)
├── models/           # Modèles MongoDB
├── routes/           # Définition des routes
├── services/         # Services métier
├── validators/       # Validateurs des règles métier
├── types/            # Types TypeScript
└── scripts/          # Scripts utilitaires
```

### Flux de traitement d'une requête

```
HTTP Request
    ↓
Route → Controller
    ↓
ValidationService (orchestre)
    ↓
Validateurs spécialisés (exécution)
    ↓
Logique métier / Base de données
    ↓
Error Handler Middleware
    ↓
HTTP Response (JSON)
```

## Validateurs Implémentés

### 1. GeneralValidator (`src/validators/generalValidator.ts`)
Valide les infos générales du parking:
- **Nom**: 3-100 caractères (obligatoire)
- **Adresse**: 5-200 caractères (obligatoire)
- **Latitude**: -90 à +90 (optionnel, dépend de longitude)
- **Longitude**: -180 à +180 (optionnel, dépend de latitude)
- **Description**: 10-200 caractères si remplie (optionnel)

### 2. CapacityValidator (`src/validators/capacityValidator.ts`)
Valide les étages et capacités:
- **Étages**: Minimum 1 requis
- **Véhicules par étage**: Minimum 1 type requis
- **Capacité**: Doit être > 0
- **Places disponibles**: <= Capacité
- **Places spéciales**: (électriques + ombragées) <= Capacité

### 3. ContactsValidator (`src/validators/contactsValidator.ts`)
Valide les contacts:
- **Email** (obligatoire): Format valide
- **Téléphone fixe** (optionnel): Formats Maroc (05XX XXXXXX ou 2125XXXXXXXX)
- **Téléphone mobile** (optionnel): Formats Maroc (06/07XX XXXXXX ou 212(6|7)XXXXXXXX)
- **WhatsApp** (optionnel): Même format que mobile
- **Adresse bureau** (obligatoire): 5+ caractères
- **Règle métier**: Au moins 1 téléphone obligatoire

### 4. OffersValidator (`src/validators/offersValidator.ts`)
Valide les offres spéciales (optionnel):
- **Code**: 3+ caractères
- **Titre**: 5+ caractères
- **Réduction**: 1-100%
- **Date début**: >= aujourd'hui
- **Date fin**: >= demain ET > date début
- **Statut**: Booléen

### 5. ValidationService (`src/validators/validationService.ts`)
Orchestre tous les validateurs:
- `validateParkingCreation(data)`: Valide tout
- `validateParkingUpdate(data)`: Valide tout (identique à création)
- `validateGeneralOnly(data)`: Valide seulement Général
- `validateCapacityOnly(data)`: Valide seulement Capacité
- `validateContactsOnly(data)`: Valide seulement Contacts
- `validateOffersOnly(data)`: Valide seulement Offres

## Endpoints API

### CRUD Parkings

#### GET /api/parkings
Récupère tous les parkings
```bash
curl http://localhost:5000/api/parkings
```

#### GET /api/parkings/:id
Récupère un parking par ID
```bash
curl http://localhost:5000/api/parkings/{id}
```

#### POST /api/parkings
Crée un nouveau parking (avec validation complète)
```bash
curl -X POST http://localhost:5000/api/parkings \
  -H "Content-Type: application/json" \
  -d @parking.json
```

#### PUT /api/parkings/:id
Met à jour un parking (avec validation complète)
```bash
curl -X PUT http://localhost:5000/api/parkings/{id} \
  -H "Content-Type: application/json" \
  -d @parking.json
```

#### DELETE /api/parkings/:id
Supprime un parking
```bash
curl -X DELETE http://localhost:5000/api/parkings/{id}
```

### Validation

#### POST /api/parkings/validate/all
Valide tous les champs (sans créer)
```bash
curl -X POST http://localhost:5000/api/parkings/validate/all \
  -H "Content-Type: application/json" \
  -d @parking.json
```

#### POST /api/parkings/validate/:section
Valide une section spécifique (general, capacity, contacts, offers)
```bash
curl -X POST http://localhost:5000/api/parkings/validate/general \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","address":"Rue Test"}'
```

## Format des Erreurs

### Erreur de Validation
```json
{
  "success": false,
  "error": "Validation failed",
  "errors": {
    "general.name": "Le nom doit contenir au minimum 3 caractères",
    "capacity.floor_0": "Étage 0: Tous les véhicules doivent avoir une capacité > 0",
    "contacts.email": "Un email est obligatoire"
  }
}
```

### Erreur Non Trouvée
```json
{
  "success": false,
  "error": "Parking not found"
}
```

### Succès
```json
{
  "success": true,
  "data": { ... },
  "count": 5
}
```

## Middleware d'Erreurs

Fichier: `src/middleware/errorHandler.ts`

Gère tous les types d'erreurs:
- `ValidationErrorResponse`: Erreurs de validation (400)
- `NotFoundError`: Ressource non trouvée (404)
- `ConflictError`: Conflit (409)
- `AppError`: Erreur générique (statut personnalisé)
- Erreurs MongoDB
- Erreurs non gérées (500)

## Configuration

### Fichier `.env`
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/spaceace-admin
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
```

Copier `.env.example` en `.env` et configurer

## Installation & Exécution

### Installation
```bash
cd backend-spaceace-admin-main
npm install
```

### Développement
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Production
```bash
npm start
```

### Tests de Validation
```bash
npm run validate
```

## Collection Postman

Une collection Postman complète est fournie: `SpaceAce-Admin-API.postman_collection.json`

Import dans Postman:
1. Ouvrir Postman
2. File → Import
3. Sélectionner `SpaceAce-Admin-API.postman_collection.json`
4. Configurer `{{base_url}}` = `http://localhost:5000`

## Cohérence Frontend-Backend

### Validation identique
Toutes les règles du frontend sont dupliquées au backend:
- ✅ Messages d'erreur identiques
- ✅ Formats acceptés identiques
- ✅ Plages de valeurs identiques
- ✅ Contraintes croisées identiques

### Exemple: Validation Email
**Frontend**: `contactsFormValidation.ts` ligne 68
```typescript
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```

**Backend**: `contactsValidator.ts` ligne 6
```typescript
private static readonly EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```

## Bonnes Pratiques Implémentées

### 1. Clean Architecture
- ✅ Séparation des concerns (contrôleur ≠ validation ≠ métier)
- ✅ Validateurs réutilisables
- ✅ Service d'orchestration

### 2. Gestion des Erreurs
- ✅ Middleware centralisé
- ✅ Types d'erreurs spécialisés
- ✅ Format uniforme de réponse

### 3. Sécurité
- ✅ Validation stricte des entrées
- ✅ CORS configuré
- ✅ Normalisation des données (email minuscules, téléphones)

### 4. Maintenabilité
- ✅ Code typé TypeScript
- ✅ Commentaires JSDoc
- ✅ Nommage explicite

### 5. Tests
- ✅ Script de test de validation inclus
- ✅ Collection Postman pour tests manuels
