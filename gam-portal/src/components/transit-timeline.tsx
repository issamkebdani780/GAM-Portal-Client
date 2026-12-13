import { CheckIcon } from "@phosphor-icons/react/ssr";
import { useTranslations } from "next-intl";
import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/utils";

export type TimelineStep = { label: string; date?: Date };

type StepState = "done" | "current" | "upcoming";

// Progress drawn as a transit line: each step is a station.
// currentIndex = steps.length means every step is done.
// orientation "auto": vertical on phones, horizontal from the sm breakpoint.
export function TransitTimeline({
  steps,
  currentIndex,
  orientation = "auto",
  className,
}: {
  steps: TimelineStep[];
  currentIndex: number;
  orientation?: "auto" | "vertical";
  className?: string;
}) {
  const t = useTranslations("timeline");
  const auto = orientation === "auto";

  return (
    <ol aria-label={t("label")} className={cn("flex flex-col", auto && "sm:flex-row", className)}>
      {steps.map((step, i) => {
        const state: StepState = i < currentIndex ? "done" : i === currentIndex ? "current" : "upcoming";
        const isNext = i === currentIndex + 1;
        const isLast = i === steps.length - 1;
        const segmentDone = i < currentIndex;

        return (
          <li
            key={`${i}-${step.label}`}
            aria-current={state === "current" ? "step" : undefined}
            className={cn("relative flex gap-3", auto && "sm:flex-1 sm:flex-col sm:items-center sm:gap-2 sm:text-center")}
          >
            {!isLast && (
              <span
                aria-hidden
                className={cn(
                  "absolute top-3 -bottom-3",
                  segmentDone ? "start-2.5 w-1 bg-brand" : "start-[11px] w-0.5 bg-border",
                  auto && "sm:start-1/2 sm:bottom-auto sm:w-full",
                  auto && (segmentDone ? "sm:top-2.5 sm:h-1" : "sm:top-[11px] sm:h-0.5")
                )}
              />
            )}

            <Station state={state} />

            <div className={cn("min-w-0 pb-6", auto && "sm:px-1 sm:pb-0")}>
              <p
                className={cn(
                  "text-sm leading-snug",
                  state === "done" && "text-foreground",
                  state === "current" && "font-semibold text-brand-dark",
                  state === "upcoming" && "text-muted-foreground"
                )}
              >
                {step.label}
                {state !== "current" && <span className="sr-only"> ({t(state)})</span>}
              </p>
              {state === "current" && (
                <span className="mt-1 inline-flex rounded-sm bg-brand-accent px-1.5 py-0.5 text-xs leading-none font-medium text-brand-accent-foreground">
                  {t("current")}
                </span>
              )}
              {isNext && <p className="mt-0.5 text-xs text-muted-foreground">{t("next")}</p>}
              {step.date && (
                <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                  <span dir="ltr">{formatDate(step.date)}</span>
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function Station({ state }: { state: StepState }) {
  return (
    <span aria-hidden className="relative z-10 flex size-6 shrink-0 items-center justify-center">
      {state === "done" && (
        <span className="flex size-5 items-center justify-center rounded-full bg-brand text-white">
          <CheckIcon weight="bold" className="size-3" />
        </span>
      )}
      {state === "current" && (
        <span className="size-6 rounded-full border-[3px] border-brand-dark bg-brand-accent ring-4 ring-brand-accent/30" />
      )}
      {state === "upcoming" && <span className="size-3.5 rounded-full border-2 border-input bg-background" />}
    </span>
  );
}
