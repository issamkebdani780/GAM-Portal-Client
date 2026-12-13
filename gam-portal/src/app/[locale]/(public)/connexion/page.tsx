import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function ConnexionPage() {
  const t = useTranslations();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PagePlaceholder title={t("public.login")} description={t("pages.connexion")} sprint={2} />
    </div>
  );
}
