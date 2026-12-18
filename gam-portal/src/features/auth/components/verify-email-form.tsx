"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useRouter } from "@/i18n/navigation";
import { resendVerificationCodeAction, verifyEmailCodeAction } from "../actions";

export function VerifyEmailForm({ initialEmail }: { initialEmail: string }) {
  const t = useTranslations("auth");
  const router = useRouter();
  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const result = await verifyEmailCodeAction({ email, code });
    setSubmitting(false);

    if (!result.ok) {
      const msg = t("errors.INVALID_OR_EXPIRED_CODE");
      setError(msg);
      toast.error(msg);
      return;
    }

    toast.success(t("verify.successToast"));
    router.push("/connexion");
  };

  const handleResend = async () => {
    if (!email) {
      setError(t("errors.invalidEmail"));
      return;
    }
    setError(null);
    setResending(true);
    const result = await resendVerificationCodeAction(email);
    setResending(false);

    if (!result.ok) {
      toast.error(t("errors.resendFailed"));
      return;
    }
    toast.success(t("verify.resentToast"));
  };

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <div className="mb-2 flex size-10 items-center justify-center rounded-md bg-brand text-brand-foreground">
          <EnvelopeSimpleIcon className="size-5" />
        </div>
        <CardTitle className="text-xl text-brand-dark">{t("verify.title")}</CardTitle>
        <CardDescription>{t("verify.description")}</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div role="alert" className="rounded-md border border-danger/40 bg-danger/5 px-3 py-2.5 text-sm text-danger">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="verify-email">{t("fields.email")}</Label>
            <Input
              id="verify-email"
              type="email"
              dir="ltr"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="verify-code">{t("verify.codeLabel")}</Label>
            <Input
              id="verify-code"
              dir="ltr"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="123456"
              required
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="text-center font-mono text-lg tracking-[0.4em]"
            />
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={submitting || code.length !== 6}>
            {submitting ? t("verify.submitting") : t("verify.submit")}
          </Button>

          <div className="flex flex-col items-center gap-2 pt-2 text-sm text-muted-foreground">
            <Button type="button" variant="link" onClick={handleResend} disabled={resending}>
              {resending ? t("verify.resending") : t("verify.resend")}
            </Button>
            <Link href="/connexion" className="underline underline-offset-4 hover:text-brand-dark">
              {t("verify.backToLogin")}
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
