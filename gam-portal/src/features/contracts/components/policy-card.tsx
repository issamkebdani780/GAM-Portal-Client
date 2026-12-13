import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Wordmark } from "@/components/layout/wordmark";
import { formatDate } from "@/lib/dates";
import { cn } from "@/lib/utils";

// Status shown to users. Computed from dates + stored status (Sprint 3), never trusted blindly.
export type PolicyStatus = "ACTIF" | "A_RENOUVELER" | "EXPIRE" | "SUSPENDU" | "RESILIE";

// Badge variant for each status (also used in tables).
export const STATUS_BADGE = {
  ACTIF: "default",
  A_RENOUVELER: "highlight",
  EXPIRE: "destructive",
  SUSPENDU: "secondary",
  RESILIE: "outline",
} as const satisfies Record<PolicyStatus, string>;

export type PolicyCardProps = {
  policyNumber: string;
  holder: string;
  /** Contract type, already translated (e.g. "Automobile"). */
  type: string;
  pack: string;
  endDate: Date;
  status: PolicyStatus;
  className?: string;
};

// The contract drawn as a physical insurance card (ID-card proportions).
export function PolicyCard({ policyNumber, holder, type, pack, endDate, status, className }: PolicyCardProps) {
  const t = useTranslations("policyCard");
  // The échéance is the deadline: red once renewal is due or the contract has expired.
  const deadline = status === "A_RENOUVELER" || status === "EXPIRE";

  return (
    <article
      aria-label={`${type} · ${policyNumber}`}
      className={cn(
        "relative isolate flex aspect-[1.586] w-full max-w-[25rem] min-w-[17.5rem] flex-col rounded-xl border border-border bg-card text-card-foreground shadow-xs",
        className
      )}
    >
      <header className="flex items-center justify-between gap-3 rounded-t-[7px] bg-brand-dark px-4 py-2.5">
        <Wordmark tone="onDark" className="text-[13px]" />
        <span className="truncate text-xs font-medium text-white/85">{type}</span>
      </header>
      <div aria-hidden className="h-0.5 bg-brand-accent" />

      <div className="relative flex flex-1 flex-col justify-between gap-3 overflow-hidden rounded-b-[7px] px-4 pt-3 pb-3.5">
        <SecurityPrint />

        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{t("policyNumber")}</p>
            <p className="mt-0.5 text-lg leading-tight font-semibold tabular-nums sm:text-xl">
              <span dir="ltr" className="tracking-wide">
                {policyNumber}
              </span>
            </p>
          </div>
          <Badge variant={STATUS_BADGE[status]}>{t(`status.${status}`)}</Badge>
        </div>

        <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2">
          <div className="col-span-2 min-w-0">
            <dt className="text-xs text-muted-foreground">{t("holder")}</dt>
            <dd className="truncate text-sm font-medium">{holder}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs text-muted-foreground">{t("pack")}</dt>
            <dd className="truncate text-sm">{pack}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">{t("expiry")}</dt>
            <dd className={cn("text-sm font-semibold tabular-nums", deadline && "text-danger")}>
              <span dir="ltr">{formatDate(endDate)}</span>
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

// Fine concentric lines in the corner, like the security print of a real card.
function SecurityPrint() {
  const radii = Array.from({ length: 14 }, (_, i) => 14 + i * 9);
  return (
    <svg
      aria-hidden
      viewBox="0 0 280 280"
      className="pointer-events-none absolute -end-16 -bottom-24 -z-10 size-64 text-brand opacity-[0.13]"
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.6">
        {radii.map((r) => (
          <circle key={`a${r}`} cx="140" cy="140" r={r} />
        ))}
        {radii.map((r) => (
          <circle key={`b${r}`} cx="152" cy="128" r={r} />
        ))}
      </g>
    </svg>
  );
}
