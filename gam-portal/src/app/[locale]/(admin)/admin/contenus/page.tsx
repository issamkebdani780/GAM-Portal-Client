import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function AdminContenusPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.admin.contents")} description={t("pages.admin.contents")} sprint={9} />;
}
