import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Toaster } from "@/components/ui/sonner";
import { localeDirection, routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import "../globals.css";

// One font stack for both languages (see globals.css): Latin text, police
// numbers and dates use Plex Sans, Arabic glyphs fall through to Plex Sans Arabic.
const plexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");
  return {
    title: { default: t("title"), template: "%s · GAM Assurances" },
    description: t("description"),
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const dir = localeDirection(locale);

  return (
    <html lang={locale} dir={dir} className={cn(plexSans.variable, plexArabic.variable)}>
      <body className="min-h-dvh">
        <NextIntlClientProvider>
          <DirectionProvider direction={dir}>
            {children}
            <Toaster dir={dir} position="top-center" />
          </DirectionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
