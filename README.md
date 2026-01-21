# Portfolio Professionnel - Vinith Naresh

Portfolio moderne et minimaliste pour Computer Vision & AI Engineer, conçu pour être hébergé gratuitement sur GitHub Pages.

**🌐 Disponible en français et anglais** avec changement de langue instantané.

## 🎯 Objectif

Portfolio professionnel mettant en avant mes projets en Computer Vision et Intelligence Artificielle, optimisé pour convaincre recruteurs pour un stage de 6 mois à partir de juillet 2026.

## 🏗️ Architecture

```
/
├─ index.html              # Page principale
├─ assets/
│  ├─ css/
│  │  └─ style.css        # Styles complets avec variables CSS
│  ├─ js/
│  │  ├─ main.js          # Thème et initialisation
│  │  ├─ projects.js      # Rendu des projets
│  │  └─ experiences.js   # Gestion des expériences
│  └─ images/             # Vos images de projets
├─ data/
│  ├─ projects.json       # Liste de vos projets
│  ├─ experiences.json    # Votre parcours
│  ├─ skills.json         # Vos compétences
│  └─ links.json          # Vos liens sociaux
├─ projects/
│  └─ project-template.html
└─ README.md
```

## 🚀 Déploiement sur GitHub Pages

### 1. Créer un repository GitHub

```bash
# Créer un nouveau repository sur GitHub nommé : vinith-naresh.github.io
# Ou un nom personnalisé comme : portfolio
```

### 2. Initialiser et pousser le code

```bash
# Se placer dans le dossier Portfolio
cd /Users/vinith/Portfolio

# Ajouter tous les fichiers
git add .

# Commit initial
git commit -m "Initial commit - Portfolio Vinith Naresh v1.0"

# Ajouter le remote (remplacer YOUR_USERNAME avec neginow ou votre username)
git remote add origin https://github.com/neginow/portfolio.git

# Pousser vers GitHub
git branch -M main
git push -u origin main
```

### 3. Activer GitHub Pages

1. Aller sur votre repository GitHub
2. Cliquer sur **Settings**
3. Dans le menu gauche, cliquer sur **Pages**
4. Sous **Source**, sélectionner :
   - Branch: `main`
   - Folder: `/ (root)`
5. Cliquer sur **Save**

Votre site sera disponible à : `https://neginow.github.io/portfolio/`

**Si vous utilisez `neginow.github.io` comme nom de repo**, le site sera accessible directement à : `https://neginow.github.io/`

## 📝 Personnalisation

### Modifier le contenu (UNIQUEMENT les fichiers JSON)

**Ne jamais modifier les fichiers HTML, CSS ou JS pour ajouter du contenu.**

#### 1. Informations personnelles

Les informations principales sont déjà configurées :
- **Nom :** Vinith Naresh
- **Rôle :** Computer Vision & AI Engineer
- **Localisation :** Chicoutimi, QC
- **Email :** vinith627@gmail.com

Si vous souhaitez modifier, éditez `index.html` lignes 14-23.

#### 2. Projets

Le portfolio contient déjà vos projets principaux :
- Drone Geolocation System (Computer Vision)
- Interactive Curling Game (Image Processing)
- Doom-Style Action Game
- Air France eRHmob
- Hotel Data Automation

Pour ajouter/modifier, éditez `data/projects.json` :

```json
{
  "projects": [
    {
      "title": "Nom du projet",
      "category": "MACHINE LEARNING",
      "thumbnail": "assets/images/mon-projet.jpg",
      "url": "projects/mon-projet.html",
      "description": "Description courte",
      "role": "Votre rôle personnel",
      "team": ["Collaborateur 1", "Collaborateur 2"],
      "duration": "3 mois",
      "tools": ["Python", "TensorFlow"],
      "results": [
        "Résultat chiffré 1",
        "Résultat chiffré 2"
      ]
    }
  ]
}
```

#### 3. About / Teams

Éditez `data/experiences.json` :

```json
{
  "about": "Votre pitch en 3-4 phrases max",
  "teams": [
    {
      "name": "Nom de l'organisation",
      "url": "https://site-web.com"
    }
  ]
}
```

#### 4. Liens sociaux

Éditez `data/links.json` :

```json
{
  "links": [
    {
      "name": "LinkedIn",
      "url": "https://linkedin.com/in/votreprofil"
    }
  ]
}
```

### Ajouter des images de projets

1. Placez vos images dans `assets/images/`
2. Nommez-les de manière descriptive : `project-ml-recommendation.jpg`
3. Référencez-les dans `projects.json` : `"thumbnail": "assets/images/project-ml-recommendation.jpg"`

**Format recommandé :**
- Ratio 16:9 ou 4:3
- Résolution : 1200x675px minimum
- Format : JPG ou PNG
- Poids : < 500 Ko par image

## 🎨 Thèmes

Le portfolio supporte Dark Mode (par défaut) et Light Mode :
- Switch manuel via le bouton en haut à droite
- Sauvegarde de la préférence dans `localStorage`
- Respect de `prefers-color-scheme`

## ✅ Checklist avant publication

- [x] Nom et informations personnelles configurés (Vinith Naresh)
- [x] Email de contact ajouté (vinith627@gmail.com)
- [x] Projets réels du CV intégrés dans `projects.json`
- [x] Pitch personnalisé dans `experiences.json`
- [x] Liens sociaux ajoutés (LinkedIn, GitHub)
- [ ] Uploader les images de vos projets dans `assets/images/`
- [ ] Tester le site en local (ouvrir `index.html` dans un navigateur)
- [ ] Vérifier responsive (desktop, laptop, mobile)
- [ ] Tester dark mode et light mode
- [ ] Pousser sur GitHub et activer Pages

## 🔧 Développement local

Pour tester en local avec un serveur :

```bash
# Option 1 : Python
python3 -m http.server 8000

# Option 2 : Node.js
npx serve

# Puis ouvrir : http://localhost:8000
```

**Important :** Le système de traduction nécessite un serveur HTTP. N'ouvrez pas directement `index.html` dans le navigateur.

### Test du système multilingue

```bash
# Ouvrir la page de test
http://localhost:8000/test-multilingual.html
```

Pour plus de détails sur le système de traduction, voir [`README_MULTILINGUAL.md`](README_MULTILINGUAL.md).

## 🌐 Fonctionnalités

- ✅ **Multilingue FR/EN** avec détection automatique et sauvegarde de préférence
- ✅ **Dark/Light mode** avec sauvegarde localStorage
- ✅ **Responsive** desktop/laptop/mobile
- ✅ **Chargement dynamique** depuis fichiers JSON
- ✅ **SEO basique** (meta, alt, aria)
- ✅ **Accessibilité** (focus states, aria-label)
- ✅ **Performance** (loading lazy, transitions fluides)

## 📊 SEO basique

Le site inclut :
- Meta description
- Titre de page approprié
- Attributs `alt` sur images
- Liens avec `rel="noopener"` pour la sécurité

Pour améliorer le SEO :
1. Créer un fichier `robots.txt` à la racine
2. Ajouter un `sitemap.xml`
3. Vérifier avec Google Search Console

## 🐛 Troubleshooting

**Les images ne s'affichent pas sur GitHub Pages**
- Vérifiez que les chemins sont relatifs : `assets/images/...`
- Pas de `/` au début du chemin

**Le site ne se met pas à jour**
- Videz le cache du navigateur (Cmd+Shift+R sur Mac)
- GitHub Pages peut prendre 2-5 minutes pour se mettre à jour

**Les données JSON ne se chargent pas**
- Vérifiez la syntaxe JSON avec [jsonlint.com](https://jsonlint.com)
- Pas de virgule après le dernier élément d'un tableau/objet

## 📄 Licence

Code libre d'utilisation pour votre portfolio personnel.

## 🎓 Conseils recruteur

1. **Projets** : Mettez 4-6 projets max, vos meilleurs uniquement
2. **Rôle personnel** : Soyez spécifique sur ce que VOUS avez fait
3. **Résultats** : Chiffrez l'impact (performance, temps, utilisateurs)
4. **Ton** : Sobre, factuel, professionnel
5. **Mise à jour** : Actualisez tous les 2-3 mois minimum

---

**Version:** 1.0.0  
**Dernière mise à jour:** Janvier 2026
