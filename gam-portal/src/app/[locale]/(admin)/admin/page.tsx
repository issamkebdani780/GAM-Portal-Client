import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AdminHomePage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.admin.home")} description={t("pages.admin.home")} sprint={9} />;
}
