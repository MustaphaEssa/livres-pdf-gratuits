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

export interface DashboardStats {
  books: number;
  users: number;
  posts: number;
  downloadsTotal: number;
  viewsTotal: number;
  pendingReviews: number;
  recentBooks: { id: string; slug: string; title: string; author: string; isPublished: boolean }[];
  recentReviews: {
    id: string;
    bookTitle: string;
    name: string;
    rating: number;
    comment: string;
    createdAt: string;
  }[];
  days: number;
  period: { views: Metric; reads: Metric; readers: Metric; downloads: Metric; newUsers: Metric };
  series: { views: SeriesPoint[]; reads: SeriesPoint[]; downloads: SeriesPoint[] };
  /** Premier jour mesuré (null = aucune donnée encore) */
  trackedSince: { views: string | null; reads: string | null };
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
