# STRUCTURA BTP - Site Vitrine Premium en React 18

Ce site vitrine complet pour **STRUCTURA BTP** (Bâtiment & Travaux Publics) a été développé avec React 18, React Router DOM v6, Framer Motion et Three.js (via React Three Fiber & Drei) pour offrir une expérience immersive, performante et hautement animée.

---

## 🚀 Installation et Démarrage

### Prérequis
- [Node.js](https://nodejs.org/) (version 18 ou supérieure recommandée)
- npm ou yarn

### Étape 1 : Installer les dépendances
Dans le répertoire du projet, exécutez la commande suivante pour installer les modules requis :
```bash
npm install --legacy-peer-deps
```
*Note : Le drapeau `--legacy-peer-deps` est recommandé pour résoudre les contraintes de dépendances de React 18 exigées par les packages R3F récents.*

### Étape 2 : Lancer le serveur de développement
Démarrez le serveur local pour visualiser le site :
```bash
npm run dev
```
Ouvrez votre navigateur sur l'adresse locale affichée dans la console (généralement `http://localhost:5173`).

### Étape 3 : Compiler pour la production
Pour générer les fichiers optimisés prêts à être déployés :
```bash
npm run build
```
Les fichiers compilés seront placés dans le dossier `/dist`.

---

## 🛠️ Dépendances Clés

Voici la liste des bibliothèques principales utilisées dans le projet :

| Dépendance | Version | Utilisation |
| :--- | :---: | :--- |
| `react` | `^18.3.1` | Moteur UI Core |
| `react-dom` | `^18.3.1` | Rendu DOM |
| `react-router-dom` | `^6.28.0` | Routage des 4 pages principales |
| `framer-motion` | `^12.39.0` | Animations UI, Staggers, LayoutId, Modales, Défilements |
| `three` | `^0.184.0` | Scène 3D Hero et icônes 3D |
| `@react-three/fiber` | `^9.6.1` | Intégration de Three.js dans React |
| `@react-three/drei` | `^10.7.7` | Assistants et géométries R3F |
| `tailwindcss` | `^4.3.0` | Framework utilitaire CSS (Styling) |
| `@tailwindcss/vite` | `^4.3.0` | Plugin d'intégration Tailwind pour Vite |
| `react-helmet-async` | `^3.0.0` | Gestion dynamique des balises SEO par page |
| `lucide-react` | `^1.16.0` | Pack d'icônes vectorielles légères |

---

## 🎨 Guide de Personnalisation

### 1. Palette de Couleurs (Variables CSS)
Le site utilise la version v4 de Tailwind CSS. La configuration des couleurs et typographies se trouve directement dans [src/index.css](file:///c:/Users/Nelson/Desktop/btp/src/index.css) sous la directive `@theme` :
```css
@theme {
  --color-bg:         #FBFBFA;   /* Ivoire - Fond principal */
  --color-bg-alt:     #F5F2EB;   /* Crème - Sections alternées */
  --color-surface:    #EAECEA;   /* Gris clair - Cartes */
  --color-charcoal:   #4A4E51;   /* Charbon - Texte & Footer */
  --color-earth:      #B68A6B;   /* Terre - Accents secondaires */
  --color-copper:     #C87D55;   /* Cuivre - Boutons & Hovers */
  --color-gold:       #CFB53B;   /* Or - Boutons principaux, indicateurs */
  --color-text-muted: #8A8E91;   /* Gris - Sous-titres */
  --color-border:     #DDD9D0;   /* Gris clair - Bordures */
}
```
Vous pouvez modifier ces valeurs hexadécimales directement pour adapter l'identité visuelle de l'entreprise.

### 2. Textes et Slogan
- Les informations de contact globales, réseaux sociaux et métadonnées d'ouverture sont configurables dans le [Footer](file:///c:/Users/Nelson/Desktop/btp/src/components/Footer.jsx), le composant [Contact](file:///c:/Users/Nelson/Desktop/btp/src/pages/Contact.jsx) et le [HeroContent](file:///c:/Users/Nelson/Desktop/btp/src/components/HeroContent.jsx).
- Le slogan `"Nous bâtissons vos ambitions"` et le nom de l'entreprise `STRUCTURA BTP` peuvent être changés globalement dans ces fichiers.

### 3. Numéro WhatsApp
Le bouton WhatsApp flottant est configuré pour renvoyer vers un numéro au Bénin (`+229 00 00 00 00`). Pour modifier le numéro et le message par défaut, éditez le lien d'action `href` dans :
- [src/components/WhatsAppButton.jsx](file:///c:/Users/Nelson/Desktop/btp/src/components/WhatsAppButton.jsx)
- Les boutons CTA de contact sur les pages d'accueil, services et réalisations.

### 4. Images Unsplash
Toutes les photos proviennent d'Unsplash et utilisent des URLs de résolution optimisée (`?w=800`). Vous pouvez les remplacer par des photos réelles de vos chantiers en écrasant les URLs dans :
- La liste des projets de [src/pages/Realisations.jsx](file:///c:/Users/Nelson/Desktop/btp/src/pages/Realisations.jsx)
- Les sections détaillées de [src/pages/Services.jsx](file:///c:/Users/Nelson/Desktop/btp/src/pages/Services.jsx)

---

## ☁️ Instructions de Déploiement

### Déploiement sur Vercel
1. Installez le CLI Vercel (`npm install -g vercel`) ou connectez votre dépôt GitHub sur le dashboard Vercel.
2. Créez un nouveau projet et liez-le au dossier racine.
3. Paramètres recommandés :
   - **Framework Preset** : `Vite`
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`

### Déploiement sur Netlify
1. Créez un compte sur Netlify et importez votre projet depuis GitHub/GitLab, ou glissez-déposez le dossier `/dist` généré après le build.
2. Paramètres recommandés :
   - **Base directory** : `/`
   - **Build command** : `npm run build`
   - **Publish directory** : `dist`
3. Si vous utilisez React Router avec des URLs directes (ex: `/realisations`), configurez les redirections Single Page App en créant un fichier `public/_redirects` contenant :
   ```text
   /*    /index.html   200
   ```
