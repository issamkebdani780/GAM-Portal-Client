import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AgentDevisPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.agent.quotes")} description={t("pages.agent.quotes")} sprint={6} />;
}
