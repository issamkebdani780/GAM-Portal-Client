import { BellIcon } from "@phosphor-icons/react/ssr";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { LanguageToggle } from "./language-toggle";
import { MobileNav } from "./mobile-nav";
import { SidebarNav } from "./sidebar-nav";
import { UserMenu } from "./user-menu";
import { Wordmark } from "./wordmark";
import type { Area } from "./nav";

// Sidebar + top bar shell shared by the espace client, agent and admin areas.
export function AppShell({ area, children }: { area: Area; children: React.ReactNode }) {
  const t = useTranslations();

  return (
    <div className="flex min-h-dvh bg-canvas">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:shadow-md"
      >
        {t("common.skipToContent")}
      </a>

      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col overflow-y-auto bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex h-14 shrink-0 items-center border-b border-sidebar-border px-5">
          <Link href="/" className="rounded-sm">
            <Wordmark tone="onDark" />
          </Link>
        </div>
        <SidebarNav area={area} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background px-3 sm:px-5">
          <MobileNav area={area} />
          <span className="truncate text-sm font-semibold text-brand-dark">{t(`areas.${area}`)}</span>
          <div className="ms-auto flex items-center gap-1 sm:gap-2">
            <LanguageToggle />
            {area === "espace" && (
              <Link
                href="/espace/notifications"
                aria-label={t("topbar.notifications")}
                className={buttonVariants({ variant: "ghost", size: "icon" })}
              >
                <BellIcon className="size-5" />
              </Link>
            )}
            <UserMenu area={area} />
          </div>
        </header>

        <main id="main" className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
