import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function ReclamationsPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.complaints")} description={t("pages.espace.complaints")} sprint={5} />;
}
