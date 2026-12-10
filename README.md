# Share+

Application web installable (PWA) prête à héberger sur GitHub Pages.

## Fichiers
- `index.html` : interface Share+
- `style.css` : design responsive
- `app.js` : enregistrement du Service Worker
- `manifest.webmanifest` : configuration PWA
- `service-worker.js` : mise en cache des fichiers de l'application
- `assets/` : icônes et QR code

## Mise en ligne sur GitHub Pages
1. Crée un dépôt GitHub (par exemple `SharePlus`).
2. Ajoute tous les fichiers et dossiers de ce projet à la racine du dépôt.
3. Dans **Settings > Pages**, sélectionne la branche `main` et le dossier `/ (root)`.
4. Ouvre l'adresse GitHub Pages en HTTPS.
5. Sur mobile, utilise « Installer l'application » ou « Ajouter à l'écran d'accueil ».

Le QR code et le bouton ouvrent tous deux la plateforme PairDrop dans un nouvel onglet / navigateur. Le site Share+ n'intègre pas PairDrop dans sa page.

Note : le QR code est un accès à PairDrop. Pour que deux appareils se voient, ils doivent généralement être sur le même réseau ou disposer d'une connexion compatible via le service.
