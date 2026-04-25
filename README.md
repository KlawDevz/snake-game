# 🐍 Snake Game

Jeu Snake moderne en **HTML/CSS/JavaScript vanilla**, déployé sur **Vercel**.

## 🌐 Live
**https://snake-game-olive-zeta.vercel.app**

## ✅ Features
- Gameplay Snake classique
- Responsive desktop/mobile
- Contrôles clavier + boutons tactiles
- Score + meilleur score local
- Leaderboard Top 10 local (`localStorage`)
- PWA (service worker + manifest)
- Thème clair/sombre + animations + sons

## 🚀 Lancer en local
```bash
cd projects/web-apps/snake
python3 -m http.server 3000
# puis ouvrir http://localhost:3000
```

## 📦 Stack
- HTML5
- CSS3
- JavaScript (ES6)
- Canvas API
- Vercel
- GitHub

## 📁 Structure
```text
snake/
├── index.html
├── src/
│   ├── game.js
│   ├── leaderboard.js
│   ├── audio.js
│   ├── styles.css
│   ├── animations.css
│   └── themes.css
├── manifest.json
├── sw.js
├── tests/browser.test.html
└── package.json
```

## 🧪 Test rapide
Ouvrir `tests/browser.test.html` dans le navigateur avec le serveur local actif.

---
Développé par **KlawDevz** 🜂
