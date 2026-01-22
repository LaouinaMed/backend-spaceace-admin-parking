#!/bin/bash

# Script de démarrage rapide du backend SpaceAce Admin

echo "🚀 Démarrage du backend SpaceAce Admin..."

# Vérifier que Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez installer Node.js d'abord."
    exit 1
fi

# Vérifier que npm est installé
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé. Veuillez installer npm d'abord."
    exit 1
fi

# Installer les dépendances si le dossier node_modules n'existe pas
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
fi

# Vérifier si le fichier .env existe
if [ ! -f ".env" ]; then
    echo "⚠️  Fichier .env non trouvé"
    echo "Création du fichier .env depuis .env.example..."
    cp .env.example .env
    echo "⚠️  Veuillez modifier le fichier .env avec votre configuration MongoDB"
    echo "📝 Ouvrez .env et mettez à jour MONGODB_URI"
    exit 1
fi

echo "✅ Vérifications complètes"
echo "🌍 Démarrage du serveur..."
npm run dev
