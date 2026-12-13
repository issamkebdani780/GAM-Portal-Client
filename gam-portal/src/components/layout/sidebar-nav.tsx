"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { NAV, isActive, type Area } from "./nav";

// Used by the desktop sidebar and the mobile sheet (both on brand-dark).
export function SidebarNav({ area, onNavigate }: { area: Area; onNavigate?: () => void }) {
  const t = useTranslations();
  const pathname = usePathname();

  return (
    <nav aria-label={t("topbar.mainNav")} className="flex flex-col gap-4 px-3 py-4">
      {NAV[area].map((section, i) => (
        <div key={section.title ?? i}>
          {section.title && (
            <p className="px-3 pb-1.5 text-xs font-medium text-white/60">{t(section.title)}</p>
          )}
          <ul className="flex flex-col gap-0.5">
            {section.items.map((item) => {
              const active = isActive(pathname, item);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex h-9 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-accent",
                      active
                        ? "bg-sidebar-primary text-white before:absolute before:inset-y-1.5 before:start-0 before:w-[3px] before:rounded-full before:bg-brand-accent"
                        : "text-white/80 hover:bg-sidebar-accent hover:text-white"
                    )}
                  >
                    <Icon aria-hidden className="size-[18px] shrink-0" weight={active ? "fill" : "regular"} />
                    <span className="truncate">{t(item.label)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
