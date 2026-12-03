// Formes de données partagées entre les API de statistiques et l'administration.
import type { Device } from "@/lib/device";

export type DeviceCounts = Record<Device, number>;

export interface SeriesPoint extends DeviceCounts {
  date: string; // AAAA-MM-JJ (UTC)
}

export interface Metric {
  total: number;
  /** null = pas de période précédente comparable (mesure trop récente) */
  previous: number | null;
}

export interface Share {
  name: string;
  count: number;
}

export type MobileSystem = "android" | "app" | "ios" | "other";

/** Une ligne du détail mobile : système, et téléphone ou tablette quand on le sait. */
export interface MobileRow {
  system: MobileSystem;
  form: "phone" | "tablet" | null;
  views: number;
  reads: number;
  downloads: number;
}

export interface FileErrorRow {
  id: string;
  bookId: string;
  title: string;
  slug: string;
  kind: "download" | "read";
  reason: "missing" | "source" | "corrupt";
  count: number;
  lastAt: string;
}

/** Totaux d'une même mesure pour chaque période, afin de les comparer d'un coup d'œil */
export interface PeriodTotals {
  today: number;
  d7: number;
  d30: number;
  d90: number;
  d365: number;
  all: number;
}

export interface DashboardStats {
  books: number;
  users: number;
  posts: number;
  downloadsTotal: number;
  viewsTotal: number;
  pendingReviews: number;
  days: number;
  period: { views: Metric; reads: Metric; readers: Metric; downloads: Metric; newUsers: Metric };
  series: { views: SeriesPoint[]; reads: SeriesPoint[]; downloads: SeriesPoint[] };
  comparison: { views: PeriodTotals; reads: PeriodTotals; downloads: PeriodTotals };
  /** Premier jour mesuré (null = aucune donnée encore) */
  trackedSince: { views: string | null; reads: string | null; downloads: string | null };
  /** Android et iOS ; `viewsSince` = premier jour où les vues sont détaillées par système */
  mobile: { rows: MobileRow[]; viewsSince: string | null };
  /** Bandeau « Installer l'app Android » ; `enabled` = affiché sur le site */
  banner: { enabled: boolean; since: string | null; shown: number; install: number; dismiss: number };
  /** Site ajouté à l'écran d'accueil : ouvertures depuis l'icône et conseil affiché sur iOS */
  homeScreen: {
    since: string | null;
    iosOpens: number;
    androidOpens: number;
    hintShown: number;
    hintDismissed: number;
  };
  /** Filtre anti-robots : premier jour où il a écarté une demande, et nombre écarté sur la période */
  downloadFilter: { since: string | null; ignored: number };
  /** Fichiers en échec (les plus récents) et nombre total */
  fileErrors: { total: number; rows: FileErrorRow[] };
  systems: Share[];
  browsers: Share[];
  languages: Share[];
  topBooks: { id: string; slug: string; title: string; author: string; count: number }[];
}

export interface ReaderStats {
  days: number;
  trackedSince: string | null;
  now: number;
  live: { id: string; title: string; slug: string; page: number; total: number; device: Device; lastSeenAt: string }[];
  period: {
    reads: Metric;
    readers: Metric;
    seconds: number;
    pages: number;
    finished: number;
    signedIn: number; // comptes différents ayant lu sur la période
    anonymousReads: number;
  };
  series: SeriesPoint[];
  progress: Share[];
  systems: Share[];
  languages: Share[];
  topBooks: {
    id: string;
    slug: string;
    title: string;
    author: string;
    reads: number;
    seconds: number;
    avgProgress: number | null; // %
  }[];
  accounts: {
    id: string;
    name: string;
    email: string;
    inProgress: number;
    finished: number;
    lastReadAt: string;
    lastBook: string;
    lastPage: number;
    lastTotal: number;
  }[];
}
