import { Suspense } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { requireRole } from "@/lib/session";

async function AgentGuard({ children }: { children: React.ReactNode }) {
  await requireRole(["AGENT", "ADMIN"]);
  return <AppShell area="agent">{children}</AppShell>;
}

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-canvas" />}>
      <AgentGuard>{children}</AgentGuard>
    </Suspense>
  );
}
