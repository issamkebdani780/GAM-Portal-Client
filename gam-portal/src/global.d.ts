import type { routing } from "@/i18n/routing";
import type messages from "../messages/fr.json";

// Typed next-intl: a missing or misspelled translation key is a type error.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
