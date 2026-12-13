import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AdminUtilisateursPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.admin.users")} description={t("pages.admin.users")} sprint={9} />;
}
