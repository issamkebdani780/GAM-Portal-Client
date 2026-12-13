"use client";

import { DotsThreeIcon, DownloadSimpleIcon, EyeIcon, ArrowsClockwiseIcon, TrashIcon } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const WILAYAS = ["Alger", "Oran", "Constantine", "Chlef", "Sétif", "Tizi Ouzou"];

// Interactive pieces of the /design page (they need client-side state).
export function WilayaSelectDemo() {
  const t = useTranslations("design.form");
  return (
    <div className="grid gap-1.5">
      <Label htmlFor="design-wilaya">{t("wilayaLabel")}</Label>
      <Select items={WILAYAS.map((w) => ({ value: w, label: w }))}>
        <SelectTrigger id="design-wilaya" className="w-full">
          <SelectValue placeholder={t("wilayaPlaceholder")} />
        </SelectTrigger>
        <SelectContent>
          {WILAYAS.map((w) => (
            <SelectItem key={w} value={w}>
              {w}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function OverlayDemos() {
  const t = useTranslations("design");
  return (
    <div className="flex flex-wrap gap-3">
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>{t("dialog.open")}</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("dialog.title")}</DialogTitle>
            <DialogDescription>{t("dialog.text")}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>{t("dialog.cancel")}</DialogClose>
            <DialogClose render={<Button />}>{t("dialog.confirm")}</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>{t("sheet.open")}</SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{t("sheet.title")}</SheetTitle>
            <SheetDescription>{t("sheet.text")}</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>

      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          {t("menu.open")}
          <DotsThreeIcon weight="bold" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("menu.label")}</DropdownMenuLabel>
            <DropdownMenuItem>
              <EyeIcon />
              {t("menu.view")}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <DownloadSimpleIcon />
              {t("menu.download")}
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ArrowsClockwiseIcon />
              {t("menu.renew")}
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <TrashIcon />
            {t("menu.remove")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button variant="outline" onClick={() => toast.success(t("toast.successText"))}>
        {t("toast.success")}
      </Button>
      <Button variant="outline" onClick={() => toast.error(t("toast.errorText"))}>
        {t("toast.error")}
      </Button>
    </div>
  );
}
