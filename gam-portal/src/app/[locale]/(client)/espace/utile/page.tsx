import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function UtilePage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.useful")} description={t("pages.espace.useful")} sprint={7} />;
}
