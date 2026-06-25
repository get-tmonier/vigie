import type { SiteContent } from './types';

const fr: SiteContent = {
  meta: {
    title: 'vigie — supervision local-first pour agents de code IA',
    description:
      'vigie est un superviseur local-first pour agents de code IA. Visibilité en temps réel, détection des boucles et des dérives, garde-fous de coût et points de restauration — sur votre machine, sans cloud.',
  },
  nav: {
    watch: 'Surveiller',
    signals: 'Signaux',
    local: 'Local-first',
    docs: 'Docs',
  },
  hero: {
    brand: 'vigie',
    pronunciation: '/vi.ʒi/',
    definition: 'la vigie dans la hune',
    titleLead: 'Les yeux sur',
    titleGradient: 'l’horizon.',
    subtitle:
      'Supervision local-first pour agents de code IA. Voyez [[chaque fichier, commande et euro dépensé]] en temps réel — détection des dérives, garde-fous de coût et points de restauration. Sur votre machine, sans cloud.',
    ctaPrimary: 'Voir sur GitHub',
    ctaSecondary: 'Lire la doc',
    installNote: 'Bêta privée · macOS & Linux · MIT',
    scrollAria: 'Défiler pour voir vigie en action',
  },
  watch: {
    label: 'Visibilité totale',
    title: 'Surveillez chaque geste de votre agent',
    body: 'vigie lance votre agent dans un PTY et diffuse [[chaque événement]] vers un tableau de bord en direct — lectures et modifications de fichiers, commandes shell, tokens, contexte et coût. Dès qu’il boucle ou dérive, vous le voyez.',
    rows: [
      { signal: 'modifs & commandes', detail: 'un flux d’activité en direct' },
      { signal: 'tokens & contexte %', detail: 'une jauge, avant l’oubli' },
      { signal: 'coût en cours', detail: 'un compteur, et des stops budget' },
      { signal: 'boucles édition → test → échec', detail: 'une alerte, et une sortie' },
    ],
    caption: 'Une vraie session supervisée — événements, alerte et facture, [[en temps réel]].',
  },
  signals: {
    label: 'Pourquoi vigie',
    title: 'Tout pour garder un agent honnête',
    items: [
      {
        title: 'Activité en temps réel',
        desc: 'Chaque lecture, modification et commande shell — [[diffusée en direct]] pendant que l’agent travaille.',
      },
      {
        title: 'Détection de boucles',
        desc: 'vigie repère les cycles édition → test → échec et [[suggère un prompt]] pour en sortir.',
      },
      {
        title: 'Dérive de périmètre',
        desc: 'Soyez alerté dès que l’agent touche des fichiers [[hors de la tâche]] que vous avez définie.',
      },
      {
        title: 'Garde-fous contexte & coût',
        desc: 'Une jauge de contexte, un compteur de coût et des budgets qui [[suspendent la session]].',
      },
      {
        title: 'Points de restauration',
        desc: 'Des points d’approbation figent votre projet. Revenez à un [[état propre]] en un geste.',
      },
      {
        title: 'Multi-agent',
        desc: 'Supervisez plusieurs [[sessions simultanées]], chacune avec son propre flux d’activité.',
      },
      {
        title: 'Votre propre IA',
        desc: 'Aucune marge sur les tokens. Payez votre fournisseur directement — vigie [[ne s’interpose jamais]].',
      },
      {
        title: 'Local-first',
        desc: 'Un daemon Bun, un fichier SQLite dans ~/.vigie. [[Pas de serveur, pas de télémétrie]], pas de cloud.',
      },
    ],
  },
  local: {
    label: 'Local-first',
    title: 'Votre machine. Vos données. Vos règles.',
    body: 'vigie est un unique processus Bun. Il sert le tableau de bord en localhost, dialogue avec le CLI via un socket Unix et stocke tout dans [[SQLite, dans ~/.vigie]]. Rien ne quitte votre machine — aucune télémétrie, aucune synchro, aucun serveur distant.',
    points: [
      { name: 'localhost:19191', desc: 'Le tableau de bord, servi par le daemon — jamais exposé.' },
      {
        name: '~/.vigie/data.db',
        desc: 'Sessions, sorties et historique dans un seul fichier SQLite local.',
      },
      {
        name: 'BYOA',
        desc: 'Votre abonnement IA, facturé par votre fournisseur. Zéro intermédiaire.',
      },
      {
        name: 'MIT',
        desc: 'Utilisez-le, forkez-le, livrez-le. À l’ère des agents, toute licence est MIT.',
      },
    ],
    caption: 'Démarrez le daemon, ouvrez le tableau de bord — c’est toute l’installation.',
  },
  cta: {
    title: 'Gardez un œil sur chaque agent.',
    body: 'vigie est open source et local-first. Mettez une étoile sur GitHub, ou lisez la doc pour lancer le daemon en moins d’une minute.',
    primary: 'Voir sur GitHub',
    secondary: 'Lire la doc',
  },
  footer: {
    tagline: 'Les yeux sur l’horizon.',
    builtBy: 'Conçu par Damien Meur',
    docs: 'Docs',
    github: 'GitHub',
    legal: 'MIT',
  },
};

export default fr;
