import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function PreDeclarationPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.preDeclaration")} description={t("pages.espace.preDeclaration")} sprint={4} />;
}
