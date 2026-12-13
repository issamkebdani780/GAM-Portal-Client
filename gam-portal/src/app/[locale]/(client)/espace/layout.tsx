import { AppShell } from "@/components/layout/app-shell";

export default function EspaceLayout({ children }: { children: React.ReactNode }) {
  return <AppShell area="espace">{children}</AppShell>;
}
