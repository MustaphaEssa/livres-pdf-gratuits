// Soumissions de livres : constantes et types partagés (client et serveur).

export const STATUSES = ["PENDING", "UNDER_REVIEW", "APPROVED", "REJECTED", "PUBLISHED"] as const;
export type SubmissionStatus = (typeof STATUSES)[number];

export const STATUS_FR: Record<SubmissionStatus, string> = {
  PENDING: "En attente",
  UNDER_REVIEW: "En examen",
  APPROVED: "Acceptée",
  REJECTED: "Refusée",
  PUBLISHED: "Publiée",
};

/** L'auteur peut encore modifier ou retirer sa soumission. */
export const isEditable = (status: string) => status === "PENDING" || status === "UNDER_REVIEW";

export const DESCRIPTION_MIN = 100;
export const DESCRIPTION_MAX = 4000;
export const COVER_MAX_MB = 5;

export interface SubmissionValues {
  type: "PDF" | "LINK";
  title: string;
  authorName: string;
  publisherName: string;
  description: string;
  categorySlug: string;
  language: string;
  publishedYear: string;
  authorEmail: string;
  authorWebsite: string;
  externalUrl: string;
  purchaseUrl: string;
}
