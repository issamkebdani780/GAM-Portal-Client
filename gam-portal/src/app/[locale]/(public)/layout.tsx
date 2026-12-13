import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { Wordmark } from "@/components/layout/wordmark";
import { Link } from "@/i18n/navigation";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations();

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:shadow-md"
      >
        {t("common.skipToContent")}
      </a>

      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <Link href="/" className="rounded-sm">
            <Wordmark />
          </Link>
          <div className="ms-auto flex items-center gap-2">
            <LanguageToggle />
            <Link href="/connexion" className={buttonVariants({ variant: "ghost", size: "sm" })}>
              {t("public.login")}
            </Link>
            <Link href="/inscription" className={buttonVariants({ size: "sm", className: "hidden sm:inline-flex" })}>
              {t("public.signup")}
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border bg-canvas">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground sm:px-6">
          <span>{t("public.rights")}</span>
          <a href="https://www.gam.dz" className="text-brand underline-offset-4 hover:underline" rel="noopener">
            {t("public.officialSite")}
          </a>
        </div>
      </footer>
    </div>
  );
}
