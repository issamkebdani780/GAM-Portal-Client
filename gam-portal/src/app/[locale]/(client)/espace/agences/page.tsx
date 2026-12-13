import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AgencesPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.agencies")} description={t("pages.espace.agencies")} sprint={6} />;
}
