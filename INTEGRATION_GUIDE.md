# 🔗 Intégration Backend-Frontend

Guide pour intégrer le backend Node.js/Express avec votre application React SpaceAce Admin.

## 📌 Résumé

- **Backend** : Node.js + Express + MongoDB (http://localhost:5000)
- **Frontend** : React + Vite (http://localhost:5173)
- **Communication** : HTTP API REST

## 🚀 Étapes d'intégration

### Étape 1 : Créer un service API

Créez un fichier pour gérer les appels API vers le backend :

**Fichier** : `src/services/parkingApi.ts`

```typescript
const API_BASE_URL =
  process.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export interface ParkingResponse {
  success: boolean;
  count?: number;
  data: any;
  error?: string;
}

// GET - Obtenir tous les parkings
export const getAllParkings = async (): Promise<any[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/parkings`);
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    const result: ParkingResponse = await response.json();
    if (result.success) {
      return result.data;
    } else {
      throw new Error(result.error || "Failed to fetch parkings");
    }
  } catch (error) {
    console.error("Error fetching parkings:", error);
    throw error;
  }
};

// GET - Obtenir un parking par ID
export const getParkingById = async (id: number): Promise<any> => {
  try {
    const response = await fetch(`${API_BASE_URL}/parkings/${id}`);
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    const result: ParkingResponse = await response.json();
    if (result.success) {
      return result.data;
    } else {
      throw new Error(result.error || "Parking not found");
    }
  } catch (error) {
    console.error("Error fetching parking:", error);
    throw error;
  }
};

// POST - Créer un nouveau parking
export const createParking = async (parkingData: any): Promise<any> => {
  try {
    const response = await fetch(`${API_BASE_URL}/parkings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(parkingData),
    });
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    const result: ParkingResponse = await response.json();
    if (result.success) {
      return result.data;
    } else {
      throw new Error(result.error || "Failed to create parking");
    }
  } catch (error) {
    console.error("Error creating parking:", error);
    throw error;
  }
};

// PUT - Mettre à jour un parking
export const updateParking = async (
  id: number,
  parkingData: any
): Promise<any> => {
  try {
    const response = await fetch(`${API_BASE_URL}/parkings/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(parkingData),
    });
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    const result: ParkingResponse = await response.json();
    if (result.success) {
      return result.data;
    } else {
      throw new Error(result.error || "Failed to update parking");
    }
  } catch (error) {
    console.error("Error updating parking:", error);
    throw error;
  }
};

// DELETE - Supprimer un parking
export const deleteParking = async (id: number): Promise<void> => {
  try {
    const response = await fetch(`${API_BASE_URL}/parkings/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    const result: ParkingResponse = await response.json();
    if (!result.success) {
      throw new Error(result.error || "Failed to delete parking");
    }
  } catch (error) {
    console.error("Error deleting parking:", error);
    throw error;
  }
};
```

### Étape 2 : Configurer les variables d'environnement

**Fichier** : `.env.local` (dans le dossier frontend)

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

**Fichier** : `.env.production` (optionnel, pour la production)

```env
VITE_API_BASE_URL=https://votre-api-backend.com/api
```

### Étape 3 : Utiliser le service dans vos composants

#### Exemple 1 : Page de liste des parkings

**Fichier** : `src/pages/ParkingList.tsx`

```typescript
import { useEffect, useState } from "react";
import { getAllParkings } from "@/services/parkingApi";

interface Parking {
  _id: string;
  id: number;
  name: string;
  address: string;
  // ... autres propriétés
}

export default function ParkingList() {
  const [parkings, setParkings] = useState<Parking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchParkings = async () => {
      try {
        setLoading(true);
        const data = await getAllParkings();
        setParkings(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load parkings"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchParkings();
  }, []);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <div>
      <h1>Liste des parkings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {parkings.map((parking) => (
          <div key={parking._id} className="border rounded-lg p-4">
            <h2 className="font-bold">{parking.name}</h2>
            <p>{parking.address}</p>
            <p>
              Places disponibles: {parking.availablePlaces}/
              {parking.totalPlaces}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

#### Exemple 2 : Créer un parking

**Fichier** : `src/pages/ParkingForm.tsx`

```typescript
import { useNavigate } from "react-router-dom";
import { createParking } from "@/services/parkingApi";
import { useToast } from "@/hooks/use-toast";

export default function ParkingForm() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (formData: any) => {
    try {
      const newParking = await createParking(formData);
      toast({
        title: "Succès",
        description: "Parking créé avec succès",
      });
      navigate(`/parkings/${newParking.id}`);
    } catch (error) {
      toast({
        title: "Erreur",
        description:
          error instanceof Error ? error.message : "Erreur lors de la création",
        variant: "destructive",
      });
    }
  };

  return (
    <div>
      <h1>Créer un nouveau parking</h1>
      {/* Formulaire */}
    </div>
  );
}
```

#### Exemple 3 : Modifier un parking

**Fichier** : `src/pages/ParkingDetail.tsx`

```typescript
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getParkingById, updateParking } from "@/services/parkingApi";

export default function ParkingDetail() {
  const { id } = useParams<{ id: string }>();
  const [parking, setParking] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchParking = async () => {
      try {
        if (id) {
          const data = await getParkingById(parseInt(id));
          setParking(data);
        }
      } catch (error) {
        console.error("Error fetching parking:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchParking();
  }, [id]);

  const handleUpdate = async (updatedData: any) => {
    try {
      if (id) {
        const updated = await updateParking(parseInt(id), updatedData);
        setParking(updated);
      }
    } catch (error) {
      console.error("Error updating parking:", error);
    }
  };

  if (loading) return <div>Chargement...</div>;
  if (!parking) return <div>Parking non trouvé</div>;

  return (
    <div>
      <h1>{parking.name}</h1>
      {/* Affichage et édition du parking */}
    </div>
  );
}
```

#### Exemple 4 : Supprimer un parking

```typescript
import { deleteParking } from "@/services/parkingApi";

const handleDelete = async (parkingId: number) => {
  if (confirm("Êtes-vous sûr de vouloir supprimer ce parking ?")) {
    try {
      await deleteParking(parkingId);
      toast({
        title: "Succès",
        description: "Parking supprimé avec succès",
      });
      navigate("/parkings");
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Erreur lors de la suppression",
        variant: "destructive",
      });
    }
  }
};
```

### Étape 4 : Configurer CORS (important !)

Le backend Express a déjà CORS configuré, mais assurez-vous que le frontend peut communiquer avec le backend.

**Dans le backend** : [Déjà configuré dans `src/server.ts`]

```typescript
app.use(cors());
```

## 🔄 Workflow complet de développement

### Terminal 1 : Backend

```bash
cd C:\Users\simed\Desktop\backend-spaceace-admin-main
npm run dev
# → Serveur accessible sur http://localhost:5000
```

### Terminal 2 : Frontend

```bash
cd C:\Users\simed\Desktop\spaceace-admin-main
npm run dev
# → Application accessible sur http://localhost:5173
```

Les deux serveurs communiquent via les API REST 🎉

## 🧪 Tester l'intégration

### Avec le navigateur

1. Ouvrez DevTools (F12)
2. Allez à l'onglet **Network**
3. Déclenchez une action (GET, POST, etc.)
4. Vérifiez que la requête est envoyée à `http://localhost:5000/api/...`
5. Vérifiez la réponse JSON

### Exemple de vérification

```typescript
// Dans votre composant React
import { getAllParkings } from "@/services/parkingApi";

// ...
const parkings = await getAllParkings();
console.log("Parkings reçus :", parkings);
// Vérifiez dans la console du navigateur
```

## 🚨 Erreurs courantes et solutions

### ❌ Erreur CORS

**Message** : `Access to XMLHttpRequest blocked by CORS`

**Solution** :

- Vérifiez que `cors()` est activé dans le backend
- Vérifiez que le URL API est correct dans `.env.local`

### ❌ Erreur 404

**Message** : `GET http://localhost:5000/api/parkings 404`

**Solution** :

- Vérifiez que le backend est en cours d'exécution (`npm run dev`)
- Vérifiez que le port est 5000 (pas 5001 ou autre)
- Vérifiez que la route existe dans `src/routes/parkings.ts`

### ❌ Erreur de connexion MongoDB

**Message** : `Cannot connect to MongoDB`

**Solution** :

- Vérifiez votre `MONGODB_URI` dans le fichier `.env` du backend
- Vérifiez votre accès réseau MongoDB Atlas
- Vérifiez que le cluster est en cours d'exécution

## 📊 Schéma d'architecture

```
┌─────────────────────────────────────────┐
│        Frontend (React + Vite)          │
│      http://localhost:5173              │
└──────────────┬──────────────────────────┘
               │ HTTP Requests (JSON)
               ▼
┌─────────────────────────────────────────┐
│      Backend (Express + TypeScript)     │
│      http://localhost:5000/api          │
└──────────────┬──────────────────────────┘
               │ Mongoose ODM
               ▼
┌─────────────────────────────────────────┐
│   MongoDB Atlas (Cloud Database)        │
└─────────────────────────────────────────┘
```

## 🔐 Production (Déploiement)

### Backend

Pour déployer le backend en production :

1. Utilisez une plateforme comme **Railway**, **Render**, ou **Heroku**
2. Mettez à jour `MONGODB_URI` avec votre cluster MongoDB
3. Changez `NODE_ENV=production`
4. Limitez CORS à votre domaine frontend

### Frontend

1. Mettez à jour `.env.production` avec l'URL réelle du backend
2. Déployez sur **Vercel**, **Netlify**, ou **GitHub Pages**

## 📚 Ressources

- [Fetch API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [React Hooks Best Practices](https://react.dev/reference/react)
- [TypeScript in React](https://www.typescriptlang.org/docs/handbook/react.html)

---

**Vous êtes prêt à intégrer le backend !** 🚀
