import { AppShell } from "@/components/layout/app-shell";

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  return <AppShell area="agent">{children}</AppShell>;
}
