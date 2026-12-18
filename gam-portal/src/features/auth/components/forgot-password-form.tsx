"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useRouter } from "@/i18n/navigation";
import { requestPasswordResetAction, resetPasswordAction } from "../actions";

export function ForgotPasswordForm() {
  const t = useTranslations("auth");
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const result = await requestPasswordResetAction(email);
    setSubmitting(false);

    if (!result.ok) {
      setError(t("errors.invalidEmail"));
      return;
    }
    toast.success(t("forgot.codeSentToast"));
    setStep(2);
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const result = await resetPasswordAction({ email, code, password, confirmPassword });
    setSubmitting(false);

    if (!result.ok) {
      const msg =
        result.error === "passwordTooShort" ||
        result.error === "passwordMismatch" ||
        result.error === "INVALID_OR_EXPIRED_CODE" ||
        result.error === "invalidCode"
          ? t(`errors.${result.error}`)
          : t("errors.resetFailed");
      setError(msg);
      toast.error(msg);
      return;
    }

    toast.success(t("forgot.successToast"));
    router.push("/connexion");
  };

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-xl text-brand-dark">{t("forgot.title")}</CardTitle>
        <CardDescription>
          {step === 1 ? t("forgot.step1Description") : t("forgot.step2Description")}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {step === 1 ? (
          <form onSubmit={handleRequest} className="space-y-4">
            {error && (
              <div role="alert" className="rounded-md border border-danger/40 bg-danger/5 px-3 py-2.5 text-sm text-danger">
                {error}
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="forgot-email">{t("fields.email")}</Label>
              <Input
                id="forgot-email"
                type="email"
                dir="ltr"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? t("forgot.sending") : t("forgot.sendCode")}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            {error && (
              <div role="alert" className="rounded-md border border-danger/40 bg-danger/5 px-3 py-2.5 text-sm text-danger">
                {error}
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="reset-code">{t("verify.codeLabel")}</Label>
              <Input
                id="reset-code"
                dir="ltr"
                inputMode="numeric"
                maxLength={6}
                placeholder="123456"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                className="text-center font-mono text-lg tracking-[0.4em]"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="reset-password">{t("forgot.newPassword")}</Label>
              <Input
                id="reset-password"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="reset-confirm">{t("fields.confirmPassword")}</Label>
              <Input
                id="reset-confirm"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? t("forgot.resetting") : t("forgot.resetSubmit")}
            </Button>
          </form>
        )}

        <p className="mt-4 text-center text-sm text-muted-foreground">
          <Link href="/connexion" className="underline underline-offset-4 hover:text-brand-dark">
            {t("verify.backToLogin")}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
