# TimeTravel Agency — Webapp Interactive

> 🎓 **Projet scolaire** — Projet Supervisé IA M1/M2 (Session 2 : Webapp & IA Agents). Agence de voyage temporel **fictive**, réalisée à des fins pédagogiques, sans usage commercial.

> **Le temps est votre destination.**

🌐 **Démo en ligne : https://timetravel-agency-snowy.vercel.app**

Webapp immersive pour une agence de voyage temporel fictive, créée avec des outils d'IA générative dans le cadre du Projet Supervisé IA M1/M2 (Session 2 : Webapp & IA Agents).

Trois destinations : **Paris 1889** (Belle Époque), **Crétacé −65M** (ère des dinosaures) et **Florence 1504** (Renaissance).

## 🛠 Stack technique

- **Vue 3** + **Vite** — framework front, build ultra-rapide
- **CSS custom** (pas de framework UI) — thème sombre & or, design "luxury travel"
- **Fonctions serverless Vercel** (`/api/chat`) — proxy sécurisé vers l'API Mistral
- **Mistral AI** (`mistral-small-latest`) — agent conversationnel & personnalisation
- **Hébergement : Vercel**

## ✨ Features

- **Landing page immersive** : hero avec vidéo IA en fond, animations d'entrée, navigation fluide
- **Galerie des 3 destinations** : cards interactives, fiche détaillée par époque (galerie photos + vidéo IA, moments forts, tarifs, niveau de risque)
- **Chatbot IA "Chronos"** : conseiller temporel intégré en widget, personnalité définie par system prompt, répond aux questions destinations / tarifs / sécurité / réservation
- **Quiz de personnalisation** : 4 questions, scoring local + recommandation personnalisée rédigée par l'IA à partir des réponses du client
- **Formulaire de réservation** : validation complète, calcul du total, réduction groupe −10 %, billet de confirmation avec référence
- **Détails d'expérience** : musique d'ambiance activable, animations au scroll (IntersectionObserver), respect de `prefers-reduced-motion`, mobile-first

## 🤖 IA utilisées (transparence)

- **Code** : généré avec Claude Code (Anthropic), itéré par prompts — voir [PROMPTS.md](PROMPTS.md)
- **Chatbot & recommandations** : Mistral AI (`mistral-small-latest`) via API
- **Visuels (Session 1)** : images générées par IA (prompts structurés "TimeTravel Luxury Style" — golden hour, medium format, color grading luxe)
- **Vidéos (Session 1)** : image-to-video via Runway / Luma (push-in, crane up, tracking)
- **Voix-off & audio (Session 1)** : ElevenLabs ; montage Premiere Pro ; plan d'ouverture libre de droits (Pixabay)

## 🚀 Installation

```bash
npm install
npm run dev        # développement (le chatbot bascule en mode local sans l'API)
npm run build      # build de production
```

Pour activer le chatbot Mistral en local avec les fonctions serverless :

```bash
cp .env.example .env   # renseigner MISTRAL_API_KEY
npx vercel dev
```

En production (Vercel), définir la variable d'environnement `MISTRAL_API_KEY`.
La clé n'est **jamais exposée côté client** : les appels passent par `/api/chat`.
Si l'API est indisponible, le chatbot bascule automatiquement sur un mode de secours local.

## 📖 Crédits

- API : [Mistral AI](https://mistral.ai) (modèle `mistral-small-latest`)
- Polices : Cormorant Garamond & Outfit (Google Fonts, licence OFL)
- Visuels, vidéos et musique : générés par IA en Session 1 (projet pédagogique)

## 📝 Licence

Projet pédagogique — M1/M2 Digital & IA. Contenu fictif : TimeTravel Agency ne vend (pas encore) de vrais voyages temporels.
