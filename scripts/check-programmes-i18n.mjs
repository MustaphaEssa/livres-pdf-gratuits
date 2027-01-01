// Contrôle des traductions de la page /preparer : chaque programme, source et note en anglais, en portugais et en espagnol.
//   npx tsx scripts/check-programmes-i18n.mjs
import * as content from "../src/content/study-programmes-i18n.ts";

const { missingTranslations } = content.default ?? content; // module TypeScript chargé par tsx
const missing = missingTranslations();
console.log(missing.length ? missing.join("\n") : "Toutes les traductions sont là.");
process.exit(missing.length ? 1 : 0);
