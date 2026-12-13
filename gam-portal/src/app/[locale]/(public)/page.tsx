import {
  CalculatorIcon,
  ChatsCircleIcon,
  FileTextIcon,
  IdentificationCardIcon,
  MapPinIcon,
  NotebookIcon,
  NotePencilIcon,
  TruckIcon,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { PolicyCard } from "@/features/contracts/components/policy-card";
import { Link } from "@/i18n/navigation";

const SERVICES = [
  { key: "contracts", icon: IdentificationCardIcon },
  { key: "claims", icon: FileTextIcon },
  { key: "preDeclaration", icon: NotePencilIcon },
  { key: "complaints", icon: ChatsCircleIcon },
  { key: "quotes", icon: CalculatorIcon },
  { key: "agencies", icon: MapPinIcon },
  { key: "assistance", icon: TruckIcon },
  { key: "logbook", icon: NotebookIcon },
] as const satisfies { key: string; icon: Icon }[];

export default function LandingPage() {
  const t = useTranslations();

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] md:py-14">
          <div className="max-w-xl">
            <h1 className="text-3xl leading-tight font-semibold text-brand-dark sm:text-4xl">{t("landing.title")}</h1>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">{t("landing.intro")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/connexion" className={buttonVariants({ size: "lg" })}>
                {t("public.login")}
              </Link>
              <Link href="/inscription" className={buttonVariants({ variant: "outline", size: "lg" })}>
                {t("public.signup")}
              </Link>
            </div>
          </div>

          <figure className="w-full max-w-[25rem] justify-self-center md:w-[25rem]">
            <PolicyCard
              policyNumber="POL-2024-000005"
              holder="Mohamed Ait Ali"
              type={t("contractTypes.auto")}
              pack="Pack Réparation Directe"
              endDate={new Date("2027-09-12T00:00:00Z")}
              status="ACTIF"
            />
            <figcaption className="mt-2 text-xs text-muted-foreground">{t("landing.sampleCard")}</figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12">
        <h2 className="text-lg font-semibold text-brand-dark">{t("landing.servicesTitle")}</h2>
        <ul className="mt-4 grid overflow-hidden rounded-lg border border-border bg-background sm:grid-cols-2">
          {SERVICES.map(({ key, icon: ServiceIcon }) => (
            <li
              key={key}
              className="flex gap-3 border-b border-border p-4 last:border-b-0 sm:nth-last-[2]:odd:border-b-0 sm:odd:border-e"
            >
              <ServiceIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
              <div>
                <p className="text-sm font-semibold">{t(`landing.services.${key}.title`)}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{t(`landing.services.${key}.text`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
