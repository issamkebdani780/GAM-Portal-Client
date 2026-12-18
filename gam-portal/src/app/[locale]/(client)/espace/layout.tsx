import { Suspense } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { requireRole } from "@/lib/session";

async function EspaceGuard({ children }: { children: React.ReactNode }) {
  await requireRole(["PROSPECT", "CLIENT", "ADMIN"]);
  return <AppShell area="espace">{children}</AppShell>;
}

export default function EspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-canvas" />}>
      <EspaceGuard>{children}</EspaceGuard>
    </Suspense>
  );
}
