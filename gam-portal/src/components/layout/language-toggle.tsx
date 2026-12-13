"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

// Plain links: keeps the current page, works without JavaScript.
export function LanguageToggle({ className }: { className?: string }) {
  const t = useTranslations("language");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav
      aria-label={t("label")}
      className={cn("inline-flex h-8 items-center rounded-md border border-input p-0.5 text-xs", className)}
    >
      {routing.locales.map((l) => {
        const current = l === locale;
        return (
          <Link
            key={l}
            href={pathname}
            locale={l}
            lang={l}
            hrefLang={l}
            aria-current={current ? "true" : undefined}
            className={cn(
              "flex h-full items-center rounded-sm px-2 font-medium transition-colors",
              current ? "bg-brand-dark text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            {t(l)}
          </Link>
        );
      })}
    </nav>
  );
}
