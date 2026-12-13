import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function DevisPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.quotes")} description={t("pages.espace.quotes")} sprint={6} />;
}
