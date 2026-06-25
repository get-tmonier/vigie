export interface Feature {
  readonly title: string;
  readonly desc: string;
}

export interface WatchRow {
  readonly signal: string;
  readonly detail: string;
}

export interface GuaranteeCard {
  readonly name: string;
  readonly desc: string;
}

export interface SiteContent {
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly nav: {
    readonly watch: string;
    readonly signals: string;
    readonly local: string;
    readonly docs: string;
  };
  readonly hero: {
    readonly brand: string;
    readonly pronunciation: string;
    readonly definition: string;
    readonly titleLead: string;
    readonly titleGradient: string;
    readonly subtitle: string;
    readonly ctaPrimary: string;
    readonly ctaSecondary: string;
    readonly installNote: string;
    readonly scrollAria: string;
  };
  readonly watch: {
    readonly label: string;
    readonly title: string;
    readonly body: string;
    readonly rows: readonly WatchRow[];
    readonly caption: string;
  };
  readonly signals: {
    readonly label: string;
    readonly title: string;
    readonly items: readonly Feature[];
  };
  readonly local: {
    readonly label: string;
    readonly title: string;
    readonly body: string;
    readonly points: readonly GuaranteeCard[];
    readonly caption: string;
  };
  readonly cta: {
    readonly title: string;
    readonly body: string;
    readonly primary: string;
    readonly secondary: string;
  };
  readonly footer: {
    readonly tagline: string;
    readonly builtBy: string;
    readonly docs: string;
    readonly github: string;
    readonly legal: string;
  };
}
