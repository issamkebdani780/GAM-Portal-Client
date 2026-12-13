"use client";

import { useState } from "react";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SidebarNav } from "./sidebar-nav";
import { Wordmark } from "./wordmark";
import type { Area } from "./nav";

export function MobileNav({ area }: { area: Area }) {
  const t = useTranslations();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="-ms-1.5 lg:hidden" aria-label={t("topbar.openMenu")} />}
      >
        <ListIcon className="size-5" />
      </SheetTrigger>
      <SheetContent
        side="start"
        showCloseButton={false}
        className="w-72 overflow-y-auto border-sidebar-border bg-sidebar text-sidebar-foreground"
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-sidebar-border ps-5 pe-3">
          <SheetTitle render={<div />}>
            <Wordmark tone="onDark" />
          </SheetTitle>
          <SheetClose
            render={<Button variant="ghost" size="icon-sm" className="text-white hover:bg-white/10" />}
          >
            <XIcon />
            <span className="sr-only">{t("common.close")}</span>
          </SheetClose>
        </div>
        <SidebarNav area={area} onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
