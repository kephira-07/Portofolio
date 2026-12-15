# Arielle Kouassi — Portfolio Data Analyst Junior

Portfolio personnel présentant mon parcours et mes réalisations en **Data Analysis**, **suivi territorial**, **visualisation de données** et **développement analytique** (Licence 3 Intelligence Artificielle & Big Data à l'ESGIS).

**[Voir le site en ligne](https://kephira-07.github.io/Portofolio/)**

## À propos

Étudiante en 3ème année de Licence Intelligence Artificielle & Big Data (IA-BD) à l'ESGIS (Lomé, Togo), je construis mon profil de **Data Analyst** en combinant analyse statistique, nettoyage et éthique des données, suivi territorial, tableaux de bord (Power BI, Chart.js, GA4) et documentation technique.

Ce site présente :
- **Accueil** — présentation Data Analyst et liens (GitHub, e-mail)
- **À propos** — parcours L3 IA-BD et chiffres clés
- **Compétences** — analyse & statistiques, visualisation, bases de données, documentation, dev web & cloud
- **Projets** — 4 réalisations Data & Analytics (Disparités Territoriales, Aridona, Lumina GA4, Planning PostgreSQL)
- **Certifications** — attestations (D-CLIC / OIF, Nufia AI Camp) et communautés (MLSA, GitHub Education, AWS, Azure, COTIA)
- **Contact** — coordonnées réelles et formulaire de contact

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

- Bè-Kpéhénou, Lomé, Togo
- ESGIS — Licence 3 Intelligence Artificielle & Big Data (IA-BD)
- E-mail : arielleahlonkoba@gmail.com
- GitHub : https://github.com/kephira-07

---

Conçu & codé avec passion à Lomé, Togo.
