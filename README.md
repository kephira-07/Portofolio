# Arielle Kouassi — Portfolio

Portfolio personnel présentant mon parcours et mes réalisations en développement Full-Stack, IoT et UI/UX Design.

**[Voir le site en ligne](#)** <!-- remplace par l'URL une fois déployé -->

## À propos

Étudiante en Informatique à l'ESGIS (Lomé, Togo), je développe des applications web et desktop, je conçois des maquettes UI/UX, et je navigue entre systèmes embarqués/IoT et modélisation 3D.

Ce site présente :
- **Accueil** — présentation et liens sociaux
- **À propos** — parcours et chiffres clés
- **Compétences** — langages, frameworks, outils par domaine
- **Projets** — réalisations majeures (web, desktop, IoT, 3D)
- **Certifications** — engagements et communautés (Microsoft Learn, GitHub Education, AWS, Azure)
- **Contact** — formulaire de contact

## Design

Le site adopte une identité visuelle façon **cahier de notes** :
- Palette café/crème (marron, caramel, beige)
- Lignes de cahier, reliure spirale et filet de marge rouge en arrière-plan
- Photo présentée comme scotchée sur la page, avec une petite note manuscrite
- Polices : [Sora](https://fonts.google.com/specimen/Sora) & [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) pour le texte, [Sacramento](https://fonts.google.com/specimen/Sacramento) pour les touches manuscrites, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) pour les étiquettes
- Icônes en illustrations SVG (pas d'emoji)
- Animation de révélation au scroll façon "effet d'encre" (fondu + flou + découpe progressive)
- Navigation sous forme de petits onglets en papier, avec un accent façon ruban adhésif sur l'onglet actif
- Barre de progression verticale sur le bord droit, façon marque-page

## Stack technique

- **HTML5 / CSS3** — pas de framework, CSS custom properties pour les thèmes
- **JavaScript vanilla** — animations, scroll reveal, curseur personnalisé, formulaire
- **[Three.js](https://threejs.org/)** (via CDN) — arrière-plan 3D animé sur la section d'accueil
- **Google Fonts** — polices web

Aucune étape de build n'est nécessaire : le site est entièrement statique.

## Structure du projet

```
Portofolio/
├── index.html          # Page unique, toutes les sections
├── css/
│   └── style.css        # Styles, variables de thème, animations
├── js/
│   └── script.js         # Interactions, scroll reveal, arrière-plan 3D
└── assets/
    └── profile.png       # Photo de profil
```

## Lancer en local

Aucune dépendance à installer. Ouvre simplement `index.html` dans un navigateur, ou sers le dossier avec un petit serveur local pour éviter les restrictions liées à `file://` :

```bash
# avec Python
python -m http.server 8000

# ou avec Node
npx serve .
```

Puis ouvre `http://localhost:8000`.

## Personnalisation

- **Couleurs** : variables CSS dans `:root` en haut de `css/style.css`
- **Contenu** : sections directement dans `index.html`
- **Projets** : chaque carte dans `#projects` a un lien `.project-link` à mettre à jour avec l'URL réelle (démo ou dépôt) du projet

## Contact

- Lomé, Togo
- ESGIS — École Supérieure de Gestion, d'Informatique et des Sciences

---

Conçu & codé avec passion à Lomé, Togo.
