import { headers } from "next/headers";
import { auth, type Session } from "@/lib/auth";
import { redirect } from "@/i18n/navigation";
import { getLocale } from "next-intl/server";

export type AppRole = "PROSPECT" | "CLIENT" | "AGENT" | "ADMIN";

export function getHomePathForRole(role: string | undefined): string {
  switch (role) {
    case "ADMIN":
      return "/admin";
    case "AGENT":
      return "/agent";
    default:
      return "/espace";
  }
}

export async function getServerSession(): Promise<Session | null> {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function requireSession(): Promise<Session> {
  const session = await getServerSession();
  if (!session) {
    const locale = await getLocale();
    redirect({ href: "/connexion", locale });
  }
  return session!;
}

export async function requireRole(allowed: AppRole[]): Promise<Session> {
  const session = await requireSession();
  const role = (session.user.role as AppRole | undefined) ?? "PROSPECT";
  if (!allowed.includes(role)) {
    const locale = await getLocale();
    redirect({ href: getHomePathForRole(role), locale });
  }
  return session;
}
