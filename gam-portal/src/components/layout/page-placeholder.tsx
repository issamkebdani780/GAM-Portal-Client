import { useTranslations } from "next-intl";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "./page-header";

// Empty page skeleton until the feature's sprint.
export function PagePlaceholder({
  title,
  description,
  sprint,
}: {
  title: string;
  description: string;
  sprint: number;
}) {
  const t = useTranslations("common");
  return (
    <>
      <PageHeader title={title} description={description} />
      <div className="rounded-lg border border-dashed border-input/60 bg-background p-5">
        <p className="text-sm text-muted-foreground">{t("comingInSprint", { sprint })}</p>
        <div aria-hidden className="mt-5 grid gap-2.5">
          <Skeleton className="h-4 w-2/3 animate-none" />
          <Skeleton className="h-4 w-1/2 animate-none" />
          <Skeleton className="h-4 w-3/5 animate-none" />
        </div>
      </div>
    </>
  );
}
