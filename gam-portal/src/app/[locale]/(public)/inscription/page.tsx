import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function InscriptionPage() {
  const t = useTranslations();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PagePlaceholder title={t("public.signup")} description={t("pages.inscription")} sprint={2} />
    </div>
  );
}
