// Événements d'audience envoyés par le navigateur à /api/mesure.
export const MEASURE_EVENTS = [
  "banner:shown", // bandeau « Installer l'app Android » affiché
  "banner:install",
  "banner:dismiss",
  "ios-banner:shown", // conseil « Sur l'écran d'accueil » (iPhone, iPad)
  "ios-banner:dismiss",
  "pwa:open", // site ouvert depuis l'icône de l'écran d'accueil
] as const;

export type MeasureEvent = (typeof MEASURE_EVENTS)[number];
