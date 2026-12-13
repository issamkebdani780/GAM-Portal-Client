import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function EspaceHomePage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.home")} description={t("pages.espace.home")} sprint={3} />;
}
