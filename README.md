# Isabelle Broise — Site Artiste Peintre

Site web personnel d'Isabelle Broise, artiste peintre à Grenoble (Isère), conçu pour un déploiement sur GitHub Pages.

## Structure du projet

```
isabelle-broise-site/
├── index.html        → Page d'accueil
├── galerie.html      → Galerie de toutes les collections avec filtres et lightbox
├── portrait.html     → Biographie et expositions
├── actualites.html   → Actualités et agenda des expositions
├── contact.html      → Formulaire de contact
├── style.css         → Feuille de style globale
├── script.js         → Interactions JS (nav, lightbox, filtres)
└── README.md         → Ce fichier
```

## Déploiement sur GitHub Pages

### Méthode 1 — Dépôt classique

1. Créer un nouveau dépôt GitHub (ex: `isabelle-broise`)
2. Uploader tous les fichiers
3. Aller dans **Settings → Pages**
4. Choisir **Source: Deploy from a branch → main → / (root)**
5. Le site sera disponible sur `https://[votre-username].github.io/isabelle-broise/`

### Méthode 2 — Dépôt utilisateur (URL plus propre)

1. Créer un dépôt nommé exactement `[votre-username].github.io`
2. Uploader tous les fichiers
3. Le site sera disponible sur `https://[votre-username].github.io`

### Via Git en ligne de commande

```bash
git init
git add .
git commit -m "Initial commit — Site Isabelle Broise"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/isabelle-broise.git
git push -u origin main
```

Puis activer GitHub Pages dans les Settings du dépôt.

## Formulaire de contact

Le formulaire de contact est statique. Pour l'activer, intégrez [Formspree](https://formspree.io) :

1. Créer un compte sur formspree.io
2. Créer un nouveau formulaire et récupérer votre endpoint (ex: `https://formspree.io/f/XXXXXXXX`)
3. Dans `contact.html`, remplacer la fonction `handleSubmit` par :

```javascript
async function handleSubmit(e) {
  e.preventDefault();
  const form = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value,
  };
  await fetch('https://formspree.io/f/VOTRE_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  });
  document.getElementById('form-success').style.display = 'block';
}
```

## Personnalisation

- **Couleurs** : modifier les variables CSS dans `:root { }` en haut de `style.css`
- **Fonts** : les polices Cormorant Garamond & Jost sont chargées depuis Google Fonts
- **Images** : les images sont directement chargées depuis `isabellebroise.com`. Pour les héberger localement, téléchargez-les et mettez à jour les URLs dans le HTML.
- **Email** : remplacer `contact@isabellebroise.com` par l'adresse réelle dans `contact.html` et `footer`

## Fonctionnalités

- ✅ Navigation fixe avec dropdown Galerie
- ✅ Hero mosaïque multi-images
- ✅ Galerie masonry avec 9 collections filtrables
- ✅ Lightbox avec navigation clavier (←→ Échap)
- ✅ Page Portrait avec layout sticky
- ✅ Timeline des expositions
- ✅ Page Contact avec formulaire
- ✅ Responsive mobile complet
- ✅ Menu burger animé
- ✅ Animations au scroll (Intersection Observer)
- ✅ Aucune dépendance externe (hormis Google Fonts)

---

*Design inspiré de rakelwajnberg.com — Architecture épurée, typographie Cormorant Garamond, palette crème et charbon.*
