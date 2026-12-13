import { useTranslations } from "next-intl";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export default function NotificationsPage() {
  const t = useTranslations();
  return <PagePlaceholder title={t("nav.espace.notifications")} description={t("pages.espace.notifications")} sprint={8} />;
}
