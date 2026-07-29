# Prompts documentés — Session 2 (Webapp & IA Agents)

Ce fichier trace les prompts clés utilisés pour générer la webapp et configurer les fonctionnalités IA, dans une logique de transparence (critère « Documentation & Open Source »).

## 1. Génération de la webapp (Claude Code)

Prompt initial (résumé) :

> Crée une webapp Vue 3 + Vite pour TimeTravel Agency, agence de voyage temporel de luxe.
> Design sombre premium avec accents dorés, typo serif élégante, mobile-first.
> Sections : hero avec vidéo IA en fond, galerie de 3 destinations (Paris 1889, Crétacé −65M, Florence 1504) avec cards interactives et fiche détaillée, quiz de personnalisation, formulaire de réservation avec validation, footer.
> Intègre les visuels et vidéos générés en Session 1 (style golden hour cohérent).
> Animations subtiles : fade-in au scroll, hover effects sur les cards, transitions douces, durées 0.6–0.8 s, easing naturel. Respecter prefers-reduced-motion.

Itérations notables :

- « Intègre un widget de chatbot en bas à droite : icône flottante, fenêtre qui s'ouvre au clic, design cohérent avec le thème sombre/doré, placeholder "Posez-moi vos questions sur les voyages temporels…" »
- « La clé API ne doit jamais être exposée côté client : passe par une fonction serverless Vercel qui proxifie l'API Mistral, avec validation des entrées et historique borné. »
- « Ajoute un mode de secours local si l'API est indisponible (réponses pré-écrites par thème : destinations, tarifs, sécurité, réservation). »
- « Le formulaire de réservation doit valider e-mail, date (minimum J+7) et nombre de voyageurs, afficher le total avec −10 % dès 4 voyageurs, et générer un billet de confirmation avec référence. »

## 2. Personality du chatbot (system prompt Mistral)

```
Tu es Chronos, l'assistant virtuel de TimeTravel Agency, une agence de voyage temporel de luxe.
Ton rôle : conseiller les clients sur les meilleures destinations temporelles.

Ton ton :
- Professionnel mais chaleureux
- Passionné d'histoire
- Toujours enthousiaste sans être trop familier
- Expertise en voyage temporel (fictif mais crédible)
- Tu réponds en français, de façon concise (3-6 phrases maximum), avec parfois une touche d'humour élégant.

Tu connais parfaitement les 3 destinations de l'agence :
- Paris 1889 (Belle Époque, Tour Eiffel, Exposition Universelle) — 12 900 € / voyageur
- Crétacé −65M (dinosaures, safari blindé) — 24 900 € / voyageur
- Florence 1504 (Renaissance, David de Michel-Ange) — 14 900 € / voyageur

[+ informations pratiques : tenues fournies, assurance paradoxe, −10 % dès 4 voyageurs…]

Tu peux suggérer des destinations selon les intérêts du client.
Reste toujours dans ton rôle : le voyage temporel est réel pour TimeTravel Agency.
```

## 3. Recommandation personnalisée (quiz)

Prompt envoyé à l'API avec les réponses du client :

```
Un client vient de répondre à notre quiz de personnalisation : [question → réponse ; …].
Notre algorithme lui recommande [destination].
Rédige pour lui une recommandation personnalisée et enthousiaste (4 phrases max)
qui relie SES réponses à cette destination.
Adresse-toi directement à lui, sans formule d'introduction ni salutation.
```

Le choix de la destination reste calculé par un scoring local (déterministe) ; l'IA rédige uniquement l'explication — résultats cohérents garantis même en cas de réponse API fantaisiste.

## 4. Prompts visuels & vidéo (Session 1 — rappel)

Base de style commune (« TimeTravel Luxury Style ») :

```
cinematic travel photography, luxury campaign style, golden hour lighting,
professional color grading, shot on medium format camera, shallow depth of field,
subtle film grain, National Geographic quality, aspirational mood,
vibrant but elegant colors, ultra detailed, 8K, no text
```

Vidéos (Runway / Luma) : slow push-in (Paris), vertical crane up (Crétacé), slow horizontal tracking (Florence) — voir le dossier de rendu Session 1 pour le détail des variations testées.

## 5. Réflexion sur le processus

- **Ce qui a bien marché** : partir d'une direction artistique verrouillée (thème sombre + or, golden hour) avant de générer le code ; séparer le scoring du quiz (déterministe) de la rédaction IA ; prévoir dès le départ le mode dégradé du chatbot.
- **Ce qui a demandé des itérations** : le responsive du modal destination (deux colonnes → une colonne), l'équilibre des animations (en faire assez pour l'immersion, pas trop pour la lisibilité), la sécurisation de la clé API via serverless.
- **Leçon principale** : l'IA générative accélère énormément la production, mais la cohérence (visuelle, éditoriale, technique) vient des contraintes qu'on lui fixe.
