import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AgentTicketsPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.agent.tickets")} description={t("pages.agent.tickets")} sprint={5} />;
}
