import {
  ArrowsClockwiseIcon,
  ArticleIcon,
  BuildingsIcon,
  CalculatorIcon,
  ChartBarIcon,
  ChatsCircleIcon,
  ClockCounterClockwiseIcon,
  FileTextIcon,
  GarageIcon,
  HouseIcon,
  IdentificationCardIcon,
  InfoIcon,
  MapPinIcon,
  NotebookIcon,
  NotePencilIcon,
  SquaresFourIcon,
  TrayIcon,
  TruckIcon,
  UsersIcon,
  WrenchIcon,
  type Icon,
} from "@phosphor-icons/react";
import type messages from "../../../messages/fr.json";

export type Area = "espace" | "agent" | "admin";

type NavMessages = (typeof messages)["nav"];
type NavLabel = { [A in Area]: `nav.${A}.${keyof NavMessages[A] & string}` }[Area];
type SectionLabel = `nav.sections.${keyof NavMessages["sections"] & string}`;

export type NavItem = {
  href: string;
  label: NavLabel;
  icon: Icon;
  /** Active only on this exact path (area home pages). */
  exact?: boolean;
};

export type NavSection = { title?: SectionLabel; items: NavItem[] };

export const NAV: Record<Area, NavSection[]> = {
  espace: [
    { items: [{ href: "/espace", label: "nav.espace.home", icon: HouseIcon, exact: true }] },
    {
      title: "nav.sections.contracts",
      items: [
        { href: "/espace/contrats", label: "nav.espace.contracts", icon: IdentificationCardIcon },
        { href: "/espace/renouvellement", label: "nav.espace.renewal", icon: ArrowsClockwiseIcon },
      ],
    },
    {
      title: "nav.sections.claims",
      items: [
        { href: "/espace/sinistres", label: "nav.espace.claims", icon: FileTextIcon },
        { href: "/espace/pre-declaration", label: "nav.espace.preDeclaration", icon: NotePencilIcon },
      ],
    },
    {
      title: "nav.sections.requests",
      items: [
        { href: "/espace/reclamations", label: "nav.espace.complaints", icon: ChatsCircleIcon },
        { href: "/espace/devis", label: "nav.espace.quotes", icon: CalculatorIcon },
      ],
    },
    {
      title: "nav.sections.assistance",
      items: [
        { href: "/espace/assistance-routiere", label: "nav.espace.roadAssistance", icon: TruckIcon },
        { href: "/espace/assistance-domicile", label: "nav.espace.homeAssistance", icon: WrenchIcon },
        { href: "/espace/agences", label: "nav.espace.agencies", icon: MapPinIcon },
        { href: "/espace/autoqual", label: "nav.espace.autoqual", icon: GarageIcon },
      ],
    },
    {
      title: "nav.sections.vehicle",
      items: [{ href: "/espace/carnet", label: "nav.espace.logbook", icon: NotebookIcon }],
    },
    { items: [{ href: "/espace/utile", label: "nav.espace.useful", icon: InfoIcon }] },
  ],
  agent: [
    {
      items: [
        { href: "/agent", label: "nav.agent.home", icon: SquaresFourIcon, exact: true },
        { href: "/agent/tickets", label: "nav.agent.tickets", icon: TrayIcon },
        { href: "/agent/devis", label: "nav.agent.quotes", icon: CalculatorIcon },
      ],
    },
  ],
  admin: [
    { items: [{ href: "/admin", label: "nav.admin.home", icon: ChartBarIcon, exact: true }] },
    {
      title: "nav.sections.management",
      items: [
        { href: "/admin/agences", label: "nav.admin.agencies", icon: BuildingsIcon },
        { href: "/admin/contenus", label: "nav.admin.contents", icon: ArticleIcon },
        { href: "/admin/utilisateurs", label: "nav.admin.users", icon: UsersIcon },
        { href: "/admin/audit", label: "nav.admin.audit", icon: ClockCounterClockwiseIcon },
      ],
    },
  ],
};

export function isActive(pathname: string, item: NavItem): boolean {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}
