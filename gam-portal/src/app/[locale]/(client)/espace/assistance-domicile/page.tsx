import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AssistanceDomicilePage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.homeAssistance")} description={t("pages.espace.homeAssistance")} sprint={7} />;
}
