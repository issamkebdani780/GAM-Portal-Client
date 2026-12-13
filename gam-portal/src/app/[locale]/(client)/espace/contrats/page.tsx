import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function ContratsPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.contracts")} description={t("pages.espace.contracts")} sprint={3} />;
}
