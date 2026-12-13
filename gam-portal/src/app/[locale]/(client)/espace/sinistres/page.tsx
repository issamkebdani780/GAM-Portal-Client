import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function SinistresPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.claims")} description={t("pages.espace.claims")} sprint={4} />;
}
