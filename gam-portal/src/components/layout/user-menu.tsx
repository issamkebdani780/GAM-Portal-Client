"use client";

import { CaretDownIcon, SignOutIcon, UserCircleIcon, UserIcon } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "@/i18n/navigation";
import type { Area } from "./nav";

// Logout is wired in Sprint 2 (better-auth); until then the item is disabled.
export function UserMenu({ area }: { area: Area }) {
  const t = useTranslations("topbar");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" className="gap-1.5 px-2" aria-label={t("account")} />}>
        <UserCircleIcon className="size-5" />
        <span className="hidden sm:inline">{t("account")}</span>
        <CaretDownIcon className="size-3.5 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {area === "espace" && (
          <>
            <DropdownMenuLinkItem render={<Link href="/espace/profil" />}>
              <UserIcon />
              {t("profile")}
            </DropdownMenuLinkItem>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem disabled>
          <SignOutIcon />
          {t("logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
