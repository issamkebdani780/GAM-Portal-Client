import { defineRouting } from "next-intl/routing";

// French has no URL prefix (/espace), Arabic lives under /ar (/ar/espace).
// localeDetection is off: French stays the default even for Arabic-language
// browsers; Arabic only appears when the user picks it with the toggle.
export const routing = defineRouting({
  locales: ["fr", "ar"],
  defaultLocale: "fr",
  localePrefix: "as-needed",
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];

export function localeDirection(locale: string): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}
