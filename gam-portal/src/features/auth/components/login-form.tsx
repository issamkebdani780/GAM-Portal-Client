"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useRouter } from "@/i18n/navigation";
import { authClient, signIn } from "@/lib/auth-client";
import { loginSchema, type LoginValues } from "../schemas";

function homeForRole(role?: string): string {
  if (role === "ADMIN") return "/admin";
  if (role === "AGENT") return "/agent";
  return "/espace";
}

export function LoginForm() {
  const t = useTranslations("auth");
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setError(null);
    setUnverifiedEmail(null);

    const res = await signIn.email({
      email: values.email,
      password: values.password,
    });

    if (res.error) {
      const code = (res.error.code ?? "").toUpperCase();
      if (code.includes("EMAIL_NOT_VERIFIED")) {
        setUnverifiedEmail(values.email);
        setError(t("errors.EMAIL_NOT_VERIFIED"));
        return;
      }
      const msg = t("errors.INVALID_CREDENTIALS");
      setError(msg);
      toast.error(msg);
      return;
    }

    const sessionRes = await authClient.getSession();
    const role = (sessionRes.data?.user as { role?: string } | undefined)?.role;
    router.push(homeForRole(role));
    router.refresh();
  });

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-xl text-brand-dark">{t("login.title")}</CardTitle>
        <CardDescription>{t("login.description")}</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {error && (
            <div role="alert" className="space-y-2 rounded-md border border-danger/40 bg-danger/5 px-3 py-2.5 text-sm text-danger">
              <p>{error}</p>
              {unverifiedEmail && (
                <Link
                  href={`/verifier-email?email=${encodeURIComponent(unverifiedEmail)}`}
                  className="inline-block font-medium underline underline-offset-4"
                >
                  {t("login.verifyNow")}
                </Link>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="login-email">{t("fields.email")}</Label>
            <Input
              id="login-email"
              type="email"
              dir="ltr"
              autoComplete="email"
              aria-invalid={Boolean(form.formState.errors.email)}
              {...form.register("email")}
            />
            {form.formState.errors.email && (
              <p className="text-xs text-danger">
                {t(`errors.${form.formState.errors.email.message ?? "invalidEmail"}`)}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="login-password">{t("fields.password")}</Label>
              <Link
                href="/mot-de-passe-oublie"
                className="text-xs text-brand underline-offset-4 hover:text-brand-dark hover:underline"
              >
                {t("login.forgotPassword")}
              </Link>
            </div>
            <Input
              id="login-password"
              type="password"
              autoComplete="current-password"
              aria-invalid={Boolean(form.formState.errors.password)}
              {...form.register("password")}
            />
            {form.formState.errors.password && (
              <p className="text-xs text-danger">
                {t(`errors.${form.formState.errors.password.message ?? "required"}`)}
              </p>
            )}
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? t("login.submitting") : t("login.submit")}
          </Button>

          <p className="pt-2 text-center text-sm text-muted-foreground">
            {t("login.noAccount")}{" "}
            <Link href="/inscription" className="font-medium text-brand underline underline-offset-4 hover:text-brand-dark">
              {t("login.signupLink")}
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
