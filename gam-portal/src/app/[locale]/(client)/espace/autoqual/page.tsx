import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AutoQualPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.autoqual")} description={t("pages.espace.autoqual")} sprint={7} />;
}
