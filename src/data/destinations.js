export const destinations = [
  {
    id: 'paris',
    name: 'Paris 1889',
    epoch: 'Belle Époque',
    date: '6 mai 1889',
    tagline: "L'Exposition Universelle et la Tour Eiffel naissante",
    description:
      "Plongez au cœur de la Belle Époque, le jour de l'ouverture de l'Exposition Universelle. Flânez sur le Champ-de-Mars en tenue d'époque, levez les yeux vers la toute jeune Tour Eiffel — encore controversée — et laissez-vous porter par l'effervescence d'un Paris qui invente le monde moderne.",
    highlights: [
      "Ascension privée de la Tour Eiffel avant l'ouverture au public",
      "Dîner gastronomique dans un grand café des Boulevards",
      "Bal aux lampions et cabarets de Montmartre",
      "Rencontre avec les inventeurs de l'Exposition Universelle",
    ],
    duration: '3 jours / 2 nuits',
    price: 12900,
    danger: 'Faible',
    dress: 'Redingote ou robe à tournure (fournie)',
    hero: '/img/paris-P1.jpg',
    card: '/img/paris-P1C.jpg',
    gallery: ['/img/paris-P1.jpg', '/img/paris-P2.jpg', '/img/paris-P3.jpg', '/img/paris-P1V.jpg'],
    video: '/video/paris.mp4',
    accent: '#c8933b',
  },
  {
    id: 'cretace',
    name: 'Crétacé −65M',
    epoch: 'Ère des dinosaures',
    date: '−65 000 000 ans',
    tagline: 'La nature à l’état sauvage, avant la chute de l’astéroïde',
    description:
      "L'aventure ultime, pour les voyageurs qui n'ont peur de rien. Depuis notre observatoire blindé au cœur d'une vallée luxuriante, observez les derniers géants de la Terre : tyrannosaures en chasse, troupeaux de tricératops, ciels zébrés de ptérosaures. Un monde brut, somptueux, à jamais disparu.",
    highlights: [
      'Safari en véhicule temporel blindé au lever du soleil',
      "Observation d'un T-Rex en chasse (distance de sécurité garantie)",
      'Nuit sous dôme panoramique au cœur de la jungle préhistorique',
      'Baignade dans les sources chaudes du Maastrichtien',
    ],
    duration: '4 jours / 3 nuits',
    price: 24900,
    danger: 'Élevé — encadrement renforcé',
    dress: 'Combinaison exploration climatisée (fournie)',
    hero: '/img/cretace-D1.jpg',
    card: '/img/cretace-D1C.jpg',
    gallery: ['/img/cretace-D1.jpg', '/img/cretace-D2.jpg', '/img/cretace-D3.jpg', '/img/cretace-D1V.jpg'],
    video: '/video/cretace.mp4',
    accent: '#7a8f4a',
  },
  {
    id: 'florence',
    name: 'Florence 1504',
    epoch: 'Renaissance',
    date: 'Septembre 1504',
    tagline: "L'art au sommet : Michel-Ange dévoile son David",
    description:
      "Florence au zénith de la Renaissance. Le David de Michel-Ange vient d'être installé sur la Piazza della Signoria, Léonard de Vinci travaille à quelques rues de là, et les palais des Médicis bruissent d'intrigues. Un voyage pour les amoureux de l'art, de l'architecture et de la dolce vita éternelle.",
    highlights: [
      "Dévoilement du David sur la Piazza della Signoria",
      "Visite de l'atelier de Michel-Ange en petit comité",
      'Coucher de soleil sur le Duomo depuis les collines de San Miniato',
      'Banquet Renaissance au palais Médicis',
    ],
    duration: '3 jours / 2 nuits',
    price: 14900,
    danger: 'Faible',
    dress: 'Costume florentin en velours (fourni)',
    hero: '/img/florence-V1.jpg',
    card: '/img/florence-V1C.jpg',
    gallery: ['/img/florence-V1.jpg', '/img/florence-V2.jpg', '/img/florence-V3.jpg', '/img/florence-V1V.jpg'],
    video: '/video/florence.mp4',
    accent: '#b06a3f',
  },
]

export const quizQuestions = [
  {
    question: 'Quel type d’expérience recherchez-vous ?',
    options: [
      { label: 'Culturelle et artistique', scores: { florence: 3, paris: 1 } },
      { label: 'Aventure et nature', scores: { cretace: 3 } },
      { label: 'Élégance et raffinement', scores: { paris: 3, florence: 1 } },
    ],
  },
  {
    question: 'Votre période préférée ?',
    options: [
      { label: 'Histoire moderne (XIXe–XXe siècle)', scores: { paris: 3 } },
      { label: 'Temps anciens et origines', scores: { cretace: 3 } },
      { label: 'Renaissance et classicisme', scores: { florence: 3 } },
    ],
  },
  {
    question: 'Vous préférez…',
    options: [
      { label: "L'effervescence urbaine", scores: { paris: 3, florence: 1 } },
      { label: 'La nature sauvage', scores: { cretace: 3 } },
      { label: "L'art et l'architecture", scores: { florence: 3, paris: 1 } },
    ],
  },
  {
    question: 'Votre activité idéale ?',
    options: [
      { label: 'Visiter des monuments', scores: { paris: 3, florence: 2 } },
      { label: 'Observer la faune', scores: { cretace: 3 } },
      { label: 'Explorer des musées', scores: { florence: 3, paris: 1 } },
    ],
  },
]
