import { PhoneIcon } from "@phosphor-icons/react/ssr";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/layout/page-header";
import { TransitTimeline, type TimelineStep } from "@/components/transit-timeline";
import { PolicyCard, STATUS_BADGE, type PolicyCardProps } from "@/features/contracts/components/policy-card";
import { formatDate } from "@/lib/dates";
import { OverlayDemos, WilayaSelectDemo } from "./design-demos";

// Internal preview of the design system. Not linked from the client menus.

const day = (iso: string) => new Date(`${iso}T00:00:00Z`);

const SWATCHES = [
  { key: "brand", cssVar: "--brand", value: "#177030" },
  { key: "brandDark", cssVar: "--brand-dark", value: "#093519" },
  { key: "brandAccent", cssVar: "--brand-accent", value: "#bbc914" },
  { key: "danger", cssVar: "--danger", value: "#b42318" },
  { key: "foreground", cssVar: "--foreground", value: "#1a1a1a" },
  { key: "mutedForeground", cssVar: "--muted-foreground", value: "#5c5c5c" },
  { key: "border", cssVar: "--border", value: "#e3e3e1" },
  { key: "canvas", cssVar: "--canvas", value: "#f5f5f4" },
] as const;

export default function DesignPage() {
  const t = useTranslations();

  // Test contracts from data/contrats.xlsx (one per status).
  const cards: PolicyCardProps[] = [
    { policyNumber: "POL-2024-000005", holder: "Mohamed Ait Ali", type: t("contractTypes.auto"), pack: "Pack Réparation Directe", endDate: day("2027-09-12"), status: "ACTIF" },
    { policyNumber: "POL-2025-000038", holder: "Farah Meziane", type: t("contractTypes.home"), pack: "Pack Confort", endDate: day("2026-12-20"), status: "A_RENOUVELER" },
    { policyNumber: "POL-2024-000019", holder: "Amel Djouadi", type: t("contractTypes.home"), pack: "Pack Confort", endDate: day("2025-01-30"), status: "EXPIRE" },
    { policyNumber: "POL-2024-000003", holder: "Amel Djouadi", type: t("contractTypes.auto"), pack: "Pack Tous Risques", endDate: day("2027-09-23"), status: "SUSPENDU" },
    { policyNumber: "POL-2026-000006", holder: "Yacine Merabet", type: t("contractTypes.mrp"), pack: "Pack Premium", endDate: day("2027-08-14"), status: "RESILIE" },
  ];

  const claimSteps: TimelineStep[] = [
    { label: t("claimSteps.declared"), date: day("2026-11-18") },
    { label: t("claimSteps.expertise"), date: day("2026-11-25") },
    { label: t("claimSteps.expertReport"), date: day("2026-12-04") },
    { label: t("claimSteps.validation") },
    { label: t("claimSteps.compensation") },
    { label: t("claimSteps.closed") },
  ];
  // Only steps already reached carry a date.
  const stepsAt = (current: number) => claimSteps.map((s, i) => (i <= current ? s : { label: s.label }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader title={t("design.title")} description={t("design.intro")} />

      <div className="grid gap-10">
        <Section title={t("design.sections.colors")}>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {SWATCHES.map((s) => (
              <li key={s.key} className="rounded-lg border border-border bg-background p-2">
                <div className="h-12 rounded-md border border-black/5" style={{ background: `var(${s.cssVar})` }} />
                <p className="mt-2 text-sm font-medium">{t(`design.colors.${s.key}`)}</p>
                <p className="text-xs text-muted-foreground">
                  <span dir="ltr">
                    {s.cssVar} · {s.value}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title={t("design.sections.type")}>
          <Card>
            <CardContent className="grid gap-2">
              <p className="text-2xl font-semibold text-brand-dark">{t("design.typeSample.heading")}</p>
              <p className="max-w-prose text-base">{t("design.typeSample.body")}</p>
              <p className="text-sm text-muted-foreground">{t("design.typeSample.small")}</p>
            </CardContent>
          </Card>
        </Section>

        <Section title={t("design.sections.buttons")}>
          <div className="flex flex-wrap items-center gap-3">
            <Button>{t("design.buttons.primary")}</Button>
            <Button variant="outline">{t("design.buttons.outline")}</Button>
            <Button variant="secondary">{t("design.buttons.secondary")}</Button>
            <Button variant="ghost">{t("design.buttons.ghost")}</Button>
            <Button variant="link">{t("design.buttons.link")}</Button>
            <Button variant="destructive">{t("design.buttons.destructive")}</Button>
            <Button disabled>{t("design.buttons.disabled")}</Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button size="lg">
              <PhoneIcon data-icon="inline-start" />
              {t("design.buttons.withIcon")}
            </Button>
            <Button size="sm" variant="outline">
              {t("design.buttons.outline")}
            </Button>
            <Button size="icon" variant="outline" aria-label={t("design.buttons.withIcon")}>
              <PhoneIcon />
            </Button>
          </div>
        </Section>

        <Section title={t("design.sections.forms")}>
          <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="design-policy">{t("design.form.policyLabel")}</Label>
              <Input id="design-policy" placeholder={t("design.form.policyPlaceholder")} dir="ltr" />
            </div>
            <WilayaSelectDemo />
            <div className="grid gap-1.5">
              <Label htmlFor="design-phone">{t("design.form.phoneLabel")}</Label>
              <Input
                id="design-phone"
                type="tel"
                dir="ltr"
                defaultValue="0412345678"
                aria-invalid
                aria-describedby="design-phone-error"
              />
              <p id="design-phone-error" className="text-sm text-danger">
                {t("design.form.phoneError")}
              </p>
            </div>
          </div>
        </Section>

        <Section title={t("design.sections.badges")}>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{t("policyCard.status.ACTIF")}</Badge>
            <Badge variant="highlight">{t("policyCard.status.A_RENOUVELER")}</Badge>
            <Badge variant="destructive">{t("policyCard.status.EXPIRE")}</Badge>
            <Badge variant="secondary">{t("policyCard.status.SUSPENDU")}</Badge>
            <Badge variant="outline">{t("policyCard.status.RESILIE")}</Badge>
            <Badge variant="solid">GAM-482913</Badge>
          </div>
        </Section>

        <Section title={t("design.sections.tabs")}>
          <Tabs defaultValue="contracts">
            <TabsList>
              <TabsTrigger value="contracts">{t("design.tabs.contracts")}</TabsTrigger>
              <TabsTrigger value="claims">{t("design.tabs.claims")}</TabsTrigger>
              <TabsTrigger value="documents">{t("design.tabs.documents")}</TabsTrigger>
            </TabsList>
            <TabsContent value="contracts" className="text-muted-foreground">
              {t("design.tabs.contractsText")}
            </TabsContent>
            <TabsContent value="claims" className="text-muted-foreground">
              {t("design.tabs.claimsText")}
            </TabsContent>
            <TabsContent value="documents" className="text-muted-foreground">
              {t("design.tabs.documentsText")}
            </TabsContent>
          </Tabs>
          <Tabs defaultValue="contracts" className="mt-6">
            <TabsList variant="segmented">
              <TabsTrigger value="contracts">{t("design.tabs.contracts")}</TabsTrigger>
              <TabsTrigger value="claims">{t("design.tabs.claims")}</TabsTrigger>
              <TabsTrigger value="documents">{t("design.tabs.documents")}</TabsTrigger>
            </TabsList>
          </Tabs>
        </Section>

        <Section title={t("design.sections.table")}>
          <div className="overflow-hidden rounded-lg border border-border bg-background">
            <Table>
              <TableCaption className="sr-only">{t("design.table.caption")}</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("design.table.policy")}</TableHead>
                  <TableHead>{t("design.table.holder")}</TableHead>
                  <TableHead>{t("design.table.type")}</TableHead>
                  <TableHead>{t("design.table.expiry")}</TableHead>
                  <TableHead>{t("design.table.status")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cards.map((c) => {
                  const deadline = c.status === "A_RENOUVELER" || c.status === "EXPIRE";
                  return (
                    <TableRow key={c.policyNumber}>
                      <TableCell className="font-medium">
                        <span dir="ltr">{c.policyNumber}</span>
                      </TableCell>
                      <TableCell>{c.holder}</TableCell>
                      <TableCell>{c.type}</TableCell>
                      <TableCell className={deadline ? "font-medium text-danger" : undefined}>
                        <span dir="ltr">{formatDate(c.endDate)}</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={STATUS_BADGE[c.status]}>{t(`policyCard.status.${c.status}`)}</Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </Section>

        <Section title={t("design.sections.overlays")}>
          <OverlayDemos />
        </Section>

        <Section title={t("design.sections.loading")}>
          <div className="grid max-w-md gap-3">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </Section>

        <Section title={t("design.sections.policyCard")}>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(18rem,1fr))] gap-5">
            {cards.map((c) => (
              <PolicyCard key={c.policyNumber} {...c} />
            ))}
          </div>
        </Section>

        <Section title={t("design.sections.timeline")}>
          <div className="grid gap-4">
            <TimelineCard title={t("design.timeline.start")}>
              <TransitTimeline steps={stepsAt(0)} currentIndex={0} />
            </TimelineCard>
            <TimelineCard title={t("design.timeline.middle")}>
              <TransitTimeline steps={stepsAt(2)} currentIndex={2} />
            </TimelineCard>
            <TimelineCard title={t("design.timeline.closed")}>
              <TransitTimeline steps={claimSteps} currentIndex={claimSteps.length} />
            </TimelineCard>
            <TimelineCard title={t("design.timeline.vertical")}>
              <TransitTimeline steps={stepsAt(3)} currentIndex={3} orientation="vertical" className="max-w-sm" />
            </TimelineCard>
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 border-b border-border pb-2 text-base font-semibold text-brand-dark">{title}</h2>
      {children}
    </section>
  );
}

function TimelineCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardContent>
        <p className="mb-4 text-sm font-medium text-muted-foreground">{title}</p>
        {children}
      </CardContent>
    </Card>
  );
}
