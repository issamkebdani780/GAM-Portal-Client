import { Suspense } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { requireRole } from "@/lib/session";

async function AdminGuard({ children }: { children: React.ReactNode }) {
  await requireRole(["ADMIN"]);
  return <AppShell area="admin">{children}</AppShell>;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-canvas" />}>
      <AdminGuard>{children}</AdminGuard>
    </Suspense>
  );
}
