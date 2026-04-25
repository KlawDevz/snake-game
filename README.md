# 🐍 Snake Game

Un jeu Snake classique et moderne développé en HTML5, CSS3 et JavaScript vanilla. Design responsive avec contrôles tactiles et au clavier.

![Snake Game](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## 🎮 Fonctionnalités

- ✅ **Jeu classique Snake** avec mécaniques traditionnelles
- ✅ **Design moderne et responsive** qui s'adapte à tous les écrans
- ✅ **Contrôles tactiles** pour mobile + **controles clavier** pour desktop
- ✅ **Sauvegarde du meilleur score** dans le localStorage
- ✅ **Augmentation de la difficulté** progressive
- ✅ **Animation fluide** avec Canvas API
- ✅ **Interface intuitive** avec boutons de contrôle

## 🚀 Démo en Ligne

Le jeu est déployé et accessible à l'adresse :  
**[https://snake-game-klawdevz.vercel.app](https://snake-game-klawdevz.vercel.app)**

## 📦 Installation Locale

```bash
# Cloner le repository
git clone https://github.com/KlawDevz/snake-game.git
cd snake-game

# Ouvrir avec un serveur local
# Option 1: Python
python3 -m http.server 3000

# Option 2: Live Server (si installé)
npm run dev

# Option 3: Ouvrir directement index.html dans le navigateur
```

## 🎯 Comment Jouer

### 🖥️ Sur Ordinateur
- **Flèches directionnelles** : Déplacer le serpent
- **Espace** : Démarrer/Reprendre le jeu
- **Boutons** : Contrôles visuels

### 📱 Sur Mobile
- **Boutons tactiles** : Contrôles directionnels
- **Boutons Start/Pause/Reset** : Gestion du jeu

### 🎮 Règles du Jeu
1. Mangez la nourriture (points rouges) pour grandir
2. Évitez les murs et votre propre corps
3. Le score augmente de 10 points par nourriture
4. La vitesse augmente tous les 50 points
5. Battez votre meilleur score !

## 🛠️ Technologies Utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Design moderne avec Flexbox/Grid
- **JavaScript (ES6+)** - Logique de jeu avec classes
- **Canvas API** - Rendu graphique fluide
- **LocalStorage** - Sauvegarde des scores
- **Vercel** - Déploiement automatique

## 📁 Structure du Projet

```
snake-game/
├── index.html          # Page principale
├── src/
│   ├── game.js         # Logique du jeu
│   └── styles.css      # Styles CSS
├── assets/             # Ressources (icônes, images)
├── docs/               # Documentation
├── package.json        # Configuration npm
└── README.md          # Ce fichier
```

## 🎨 Caractéristiques Techniques

- **Responsive Design** : S'adapte du mobile au desktop
- **Performance** : 60 FPS garanti avec Canvas
- **Accessibilité** : Contrôles multiples et labels ARIA
- **Progressive Web App** : Fonctionne hors-ligne
- **Cross-browser** : Compatible tous navigateurs modernes

## 🔧 Développement

```bash
# Installation des dépendances (optionnel)
npm install

# Lancer le serveur de développement
npm run dev

# Build pour production
# (Le jeu est static, aucun build nécessaire)
```

## 📈 Statistiques

- **Taille totale** : < 50KB
- **Temps de chargement** : < 1s
- **Compatibilité** : Chrome, Firefox, Safari, Edge
- **Performance** : 60 FPS sur mobile et desktop

## 🤝 Contribution

Les contributions sont les bienvenues ! 

1. Fork le projet
2. Créez votre branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push sur la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📝 License

Distribué sous licence MIT. Voir `LICENSE` pour plus d'informations.

## 👨💻 Auteur

**KlawDevz** 
- GitHub: [@KlawDevz](https://github.com/KlawDevz)
- Email: edith.klaw.k@gmail.com

## 🙏 Remerciements

- Inspiration : Jeu Snake classique de Nokia
- Icônes : Material Design Icons
- Hébergement : Vercel

---

⭐ N'hésitez pas à mettre une star sur GitHub si vous aimez le projet !