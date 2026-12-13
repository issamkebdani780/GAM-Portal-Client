import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AdminAgencesPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.admin.agencies")} description={t("pages.admin.agencies")} sprint={9} />;
}
