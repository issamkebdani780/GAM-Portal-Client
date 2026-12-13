import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function CarnetPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.logbook")} description={t("pages.espace.logbook")} sprint={7} />;
}
