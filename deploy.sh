#!/bin/bash

# =============================================================================
# Script de déploiement du portfolio sur GitHub Pages
# Usage: ./deploy.sh
# =============================================================================

set -e  # Arrêter en cas d'erreur

echo "🚀 Déploiement du portfolio Vinith Naresh"
echo "=========================================="
echo ""

# Vérifier si Git est installé
if ! command -v git &> /dev/null; then
    echo "❌ Git n'est pas installé. Installez-le avec: brew install git"
    exit 1
fi

# Vérifier si on est dans le bon dossier
if [ ! -f "index.html" ]; then
    echo "❌ Erreur: Exécutez ce script depuis le dossier Portfolio"
    echo "   cd /Users/vinith/Portfolio"
    echo "   ./deploy.sh"
    exit 1
fi

echo "📁 Dossier de travail: $(pwd)"
echo ""

# Vérifier l'état Git
if [ ! -d ".git" ]; then
    echo "📦 Initialisation du repository Git..."
    git init
    git branch -M main
    echo "✅ Repository Git initialisé"
else
    echo "✅ Repository Git déjà initialisé"
fi

# Afficher les fichiers modifiés
echo ""
echo "📝 Fichiers à commiter:"
git status --short

echo ""
read -p "Continuer le déploiement? (y/n) " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Déploiement annulé"
    exit 1
fi

# Ajouter tous les fichiers
echo ""
echo "➕ Ajout des fichiers..."
git add .

# Demander un message de commit
echo ""
read -p "Message de commit (ou Entrée pour message par défaut): " commit_msg
if [ -z "$commit_msg" ]; then
    commit_msg="Update portfolio - $(date +'%Y-%m-%d %H:%M')"
fi

# Commit
echo ""
echo "💾 Commit des changements..."
git commit -m "$commit_msg" || echo "⚠️  Aucun changement à commiter"

# Vérifier si le remote existe
if ! git remote get-url origin &> /dev/null; then
    echo ""
    echo "🔗 Configuration du remote GitHub..."
    echo ""
    echo "Options:"
    echo "  1. neginow/portfolio"
    echo "  2. neginow/neginow.github.io (recommandé pour URL directe)"
    echo "  3. Autre repository"
    echo ""
    read -p "Choisir une option (1/2/3): " -n 1 -r repo_choice
    echo ""
    
    case $repo_choice in
        1)
            remote_url="https://github.com/neginow/portfolio.git"
            echo "📍 URL: $remote_url"
            ;;
        2)
            remote_url="https://github.com/neginow/neginow.github.io.git"
            echo "📍 URL: $remote_url"
            ;;
        3)
            read -p "Entrez l'URL du repository (format: username/repo): " custom_repo
            remote_url="https://github.com/$custom_repo.git"
            echo "📍 URL: $remote_url"
            ;;
        *)
            echo "❌ Option invalide"
            exit 1
            ;;
    esac
    
    git remote add origin "$remote_url"
    echo "✅ Remote configuré: $remote_url"
else
    remote_url=$(git remote get-url origin)
    echo "✅ Remote existant: $remote_url"
fi

# Push vers GitHub
echo ""
echo "🌐 Push vers GitHub..."
read -p "Continuer? (y/n) " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Push annulé"
    exit 1
fi

git push -u origin main

echo ""
echo "✅ Déploiement réussi!"
echo ""
echo "📋 Prochaines étapes:"
echo "   1. Aller sur: https://github.com/$(echo $remote_url | sed 's/https:\/\/github.com\///' | sed 's/.git$//')"
echo "   2. Cliquer sur Settings > Pages"
echo "   3. Sélectionner: Branch: main, Folder: / (root)"
echo "   4. Cliquer Save"
echo "   5. Attendre 2-5 minutes"
echo ""

# Essayer de détecter l'URL finale
repo_name=$(echo $remote_url | sed 's/.*\///' | sed 's/.git$//')
if [[ $repo_name == *.github.io ]]; then
    site_url="https://$repo_name/"
else
    username=$(echo $remote_url | sed 's/https:\/\/github.com\///' | sed 's/\/.*//')
    site_url="https://$username.github.io/$repo_name/"
fi

echo "🌍 Votre site sera disponible à:"
echo "   $site_url"
echo ""
echo "🎉 Terminé!"
