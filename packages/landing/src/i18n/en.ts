import type { SiteContent } from './types';

const en: SiteContent = {
  meta: {
    title: 'vigie — local-first supervision for AI coding agents',
    description:
      'vigie is a local-first supervisor for AI coding agents. Real-time visibility, loop and scope-drift detection, cost guardrails, and checkpoints — on your machine, no cloud.',
  },
  nav: {
    watch: 'Watch',
    signals: 'Signals',
    local: 'Local-first',
    docs: 'Docs',
  },
  hero: {
    brand: 'vigie',
    pronunciation: '/vi.ʒi/',
    definition: 'the lookout in the crow’s nest',
    titleLead: 'Eyes on the',
    titleGradient: 'horizon.',
    subtitle:
      'Local-first supervision for AI coding agents. See [[every file, command, and dollar]] in real time — with drift detection, cost guardrails, and checkpoints. On your machine, no cloud.',
    ctaPrimary: 'View on GitHub',
    ctaSecondary: 'Read the docs',
    installNote: 'Private beta · macOS & Linux · MIT',
    scrollAria: 'Scroll to see vigie watching',
  },
  watch: {
    label: 'Total visibility',
    title: 'Watch every move your agent makes',
    body: 'vigie spawns your agent in a PTY and streams [[every event]] to a live dashboard — file reads and edits, shell commands, tokens, context, and cost. The moment it loops or drifts off scope, you see it.',
    rows: [
      { signal: 'file edits & commands', detail: 'a live activity feed' },
      { signal: 'tokens & context %', detail: 'a gauge, before it forgets' },
      { signal: 'running cost', detail: 'a counter, and budget stops' },
      { signal: 'edit → test → fail loops', detail: 'a flag, and a way out' },
    ],
    caption: 'A real supervised session — events, an alert, and the bill, [[as it happens]].',
  },
  signals: {
    label: 'Why vigie',
    title: 'Everything you need to keep an agent honest',
    items: [
      {
        title: 'Real-time activity',
        desc: 'Every file read, edit, and shell command — [[streamed live]] as your agent works.',
      },
      {
        title: 'Loop detection',
        desc: 'vigie spots edit → test → fail cycles and [[suggests a prompt]] to break out.',
      },
      {
        title: 'Scope drift',
        desc: 'Get flagged the moment the agent touches files [[outside the task]] you declared.',
      },
      {
        title: 'Context & cost guardrails',
        desc: 'A live context gauge, a running cost counter, and budgets that [[pause the session]].',
      },
      {
        title: 'Checkpoints & rollback',
        desc: 'Approval gates snapshot your project. Roll back to a [[clean state]] in one move.',
      },
      {
        title: 'Multi-agent',
        desc: 'Supervise many [[concurrent sessions]], each with its own activity stream.',
      },
      {
        title: 'Bring your own AI',
        desc: 'No token markup, ever. Pay your provider directly — vigie [[never sits in the middle]].',
      },
      {
        title: 'Local-first',
        desc: 'One Bun daemon, a SQLite file at ~/.vigie. [[No servers, no telemetry]], no cloud.',
      },
    ],
  },
  local: {
    label: 'Local-first',
    title: 'Your machine. Your data. Your rules.',
    body: 'vigie is a single Bun process. It serves the dashboard on localhost, talks to the CLI over a Unix socket, and stores everything in [[SQLite at ~/.vigie]]. Nothing leaves your machine — no telemetry, no sync, no remote servers.',
    points: [
      { name: 'localhost:19191', desc: 'The dashboard, served by the daemon — never exposed.' },
      { name: '~/.vigie/data.db', desc: 'Sessions, output, and history in one local SQLite file.' },
      { name: 'BYOA', desc: 'Your AI subscription, billed by your provider. Zero middlemen.' },
      { name: 'MIT', desc: 'Use it, fork it, ship it. In the agent era, every license is MIT.' },
    ],
    caption: 'Start the daemon and open the board — that’s the whole setup.',
  },
  cta: {
    title: 'Put eyes on every agent.',
    body: 'vigie is open source and local-first. Star it on GitHub, or read the docs to get the daemon running in under a minute.',
    primary: 'View on GitHub',
    secondary: 'Read the docs',
  },
  footer: {
    tagline: 'Eyes on the horizon.',
    builtBy: 'Built by Damien Meur',
    docs: 'Docs',
    github: 'GitHub',
    legal: 'MIT',
  },
};

export default en;
