# 🐍 Snake Game — V1

Snake moderne en **HTML / CSS / JavaScript vanilla**.
Projet statique, rapide, mobile-friendly, déployé sur **Vercel**.

## 🌍 Live
**https://snake-game-olive-zeta.vercel.app**

## ✨ Fonctionnalités
- Gameplay Snake classique (fluide, Canvas)
- Contrôles clavier (desktop) + boutons tactiles (mobile)
- Score + meilleur score local
- Leaderboard Top 10 local (`localStorage`)
- Thèmes visuels (clair / sombre / contraste)
- Animations + audio
- PWA (manifest + service worker)

## 🧱 Stack
- HTML5
- CSS3
- JavaScript ES6
- Canvas API
- Vercel
- GitHub

## 🚀 Lancer en local
```bash
cd projects/web-apps/snake
python3 -m http.server 3000
# Ouvrir http://localhost:3000
```

## 🧪 Vérification rapide
- Ouvrir `tests/browser.test.html` (avec le serveur local actif)
- Vérifier : start / pause / reset / collisions / score / responsive

## 📁 Structure
```text
snake/
├── index.html
├── manifest.json
├── sw.js
├── src/
│   ├── game.js
│   ├── leaderboard.js
│   ├── audio.js
│   ├── styles.css
│   ├── themes.css
│   └── animations.css
├── tests/
│   └── browser.test.html
└── package.json
```

## 📌 Notes
- **Aucune base de données** (choix volontaire)
- Leaderboard 100% local navigateur

---
Développé par **KlawDevz** 🜂
