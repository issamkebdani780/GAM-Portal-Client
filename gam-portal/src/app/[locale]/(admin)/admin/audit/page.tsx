import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AdminAuditPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.admin.audit")} description={t("pages.admin.audit")} sprint={9} />;
}
