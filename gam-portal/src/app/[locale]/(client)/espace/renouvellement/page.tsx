import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function RenouvellementPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.renewal")} description={t("pages.espace.renewal")} sprint={6} />;
}
