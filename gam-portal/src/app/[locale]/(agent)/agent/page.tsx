import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AgentHomePage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.agent.home")} description={t("pages.agent.home")} sprint={5} />;
}
