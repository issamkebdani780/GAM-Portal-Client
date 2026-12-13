import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function ProfilPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.profile")} description={t("pages.espace.profile")} sprint={2} />;
}
