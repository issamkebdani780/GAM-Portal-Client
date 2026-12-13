import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AssistanceRoutierePage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.roadAssistance")} description={t("pages.espace.roadAssistance")} sprint={7} />;
}
