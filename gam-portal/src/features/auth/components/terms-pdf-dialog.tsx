"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

export function TermsPdfDialog({
  open,
  onOpenChange,
  onAccept,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAccept: () => void;
}) {
  const t = useTranslations("auth.terms");
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [hasScrolledToEnd, setHasScrolledToEnd] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [pageWidth, setPageWidth] = useState(520);

  const checkScrollPosition = useCallback(() => {
    const el = scrollRef.current;
    if (!el || numPages === 0) return;
    if (el.scrollHeight <= el.clientHeight + 8) {
      setHasScrolledToEnd(true);
      return;
    }
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) {
      setHasScrolledToEnd(true);
    }
  }, [numPages]);

  useEffect(() => {
    if (!open) return;
    const updateWidth = () => {
      const container = scrollRef.current;
      if (container) {
        setPageWidth(Math.max(260, Math.min(560, container.clientWidth - 28)));
      }
    };
    const timer = window.setTimeout(updateWidth, 50);
    window.addEventListener("resize", updateWidth);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", updateWidth);
    };
  }, [open, numPages]);

  useEffect(() => {
    if (open && numPages > 0) {
      const timer = window.setTimeout(checkScrollPosition, 120);
      return () => window.clearTimeout(timer);
    }
  }, [open, numPages, checkScrollPosition]);

  const handleAccept = () => {
    onAccept();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[88dvh] flex-col gap-4 sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>

        <div
          ref={scrollRef}
          onScroll={checkScrollPosition}
          tabIndex={0}
          aria-label={t("title")}
          className="h-[52dvh] min-h-64 overflow-y-auto rounded-md border border-border bg-canvas p-3 focus-visible:outline-brand"
        >
          {loadError ? (
            <div className="space-y-2 p-4 text-sm text-danger">
              <p>{t("loadError")}</p>
              <a
                href="/legal/cgu-loi-18-07.pdf"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                {t("openLink")}
              </a>
            </div>
          ) : (
            <Document
              file="/legal/cgu-loi-18-07.pdf"
              onLoadSuccess={({ numPages: total }) => {
                setNumPages(total);
                setLoadError(false);
              }}
              onLoadError={() => setLoadError(true)}
              loading={<p className="p-4 text-sm text-muted-foreground">{t("loading")}</p>}
              className="flex flex-col items-center gap-4"
            >
              {Array.from({ length: numPages }, (_, index) => (
                <div
                  key={`page_${index + 1}`}
                  className="overflow-hidden rounded-sm border border-border bg-white shadow-xs"
                >
                  <Page
                    pageNumber={index + 1}
                    width={pageWidth}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                  />
                </div>
              ))}
            </Document>
          )}
        </div>

        <DialogFooter className="items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            {hasScrolledToEnd ? t("readyToAccept") : t("scrollHint")}
          </p>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t("cancel")}
            </Button>
            <Button type="button" disabled={!hasScrolledToEnd} onClick={handleAccept}>
              {t("accept")}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
