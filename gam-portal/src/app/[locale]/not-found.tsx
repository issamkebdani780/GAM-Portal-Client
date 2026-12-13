import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { Wordmark } from "@/components/layout/wordmark";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations();
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 px-6">
      <Wordmark />
      <p className="text-sm font-medium text-muted-foreground tabular-nums">404</p>
      <h1 className="text-2xl font-semibold text-brand-dark">{t("notFound.title")}</h1>
      <p className="text-muted-foreground">{t("notFound.text")}</p>
      <Link href="/" className={buttonVariants({ variant: "outline", className: "w-fit" })}>
        {t("notFound.back")}
      </Link>
    </main>
  );
}
