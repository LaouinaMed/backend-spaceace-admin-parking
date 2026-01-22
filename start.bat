@echo off
REM Script de démarrage rapide du backend SpaceAce Admin pour Windows

echo 🚀 Demarrage du backend SpaceAce Admin...

REM Vérifier que Node.js est installé
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js n'est pas installé. Veuillez installer Node.js d'abord.
    exit /b 1
)

REM Vérifier que npm est installé
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm n'est pas installé. Veuillez installer npm d'abord.
    exit /b 1
)

REM Installer les dépendances si le dossier node_modules n'existe pas
if not exist "node_modules" (
    echo 📦 Installation des dependances...
    call npm install
)

REM Vérifier si le fichier .env existe
if not exist ".env" (
    echo ⚠️  Fichier .env non trouve
    echo Creation du fichier .env depuis .env.example...
    copy .env.example .env
    echo ⚠️  Veuillez modifier le fichier .env avec votre configuration MongoDB
    echo 📝 Ouvrez .env et mettez a jour MONGODB_URI
    exit /b 1
)

echo ✅ Verifications completes
echo 🌍 Demarrage du serveur...
call npm run dev
