"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeftIcon, CheckCircleIcon, IdentificationCardIcon, UserPlusIcon } from "@phosphor-icons/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link, useRouter } from "@/i18n/navigation";
import { WILAYAS, findWilaya } from "@/lib/wilayas";
import { registerAction } from "../actions";
import { signUpSchema, type SignUpInput } from "../schemas";

// react-pdf touches browser APIs (DOMMatrix) so load the dialog client-side only.
const TermsPdfDialog = dynamic(
  () => import("./terms-pdf-dialog").then((m) => m.TermsPdfDialog),
  { ssr: false }
);

export function SignupForm() {
  const t = useTranslations("auth");
  const locale = useLocale();
  const router = useRouter();

  const [step, setStep] = useState<1 | 2>(1);
  const [termsOpen, setTermsOpen] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      isClient: false,
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      wilaya: "",
      commune: "",
      birthDate: "",
      policyNumber: "",
      password: "",
      confirmPassword: "",
      acceptedTerms: false as unknown as true,
    },
  });

  const isClient = form.watch("isClient");
  const selectedWilayaName = form.watch("wilaya");
  const acceptedTerms = form.watch("acceptedTerms");
  const selectedWilaya = selectedWilayaName ? findWilaya(selectedWilayaName) : undefined;

  const chooseAccountType = (client: boolean) => {
    form.setValue("isClient", client);
    setServerError(null);
    setStep(2);
  };

  const translateError = (code?: string) => {
    if (!code) return undefined;
    switch (code) {
      case "required":
      case "invalidEmail":
      case "invalidPhone":
      case "passwordTooShort":
      case "passwordMismatch":
      case "termsRequired":
      case "POLICY_NOT_FOUND":
      case "PHONE_MISMATCH":
      case "NAME_MISMATCH":
      case "EMAIL_EXISTS":
      case "signupFailed":
        return t(`errors.${code}`);
      default:
        return t("errors.signupFailed");
    }
  };

  const onSubmit = form.handleSubmit(async (values) => {
    setServerError(null);
    const result = await registerAction(values);
    if (!result.ok) {
      const message = translateError(result.error) ?? t("errors.signupFailed");
      if (result.field) {
        form.setError(result.field as keyof SignUpInput, { message: result.error });
      }
      setServerError(message);
      toast.error(message);
      return;
    }

    toast.success(t("signup.codeSentToast"));
    router.push(`/verifier-email?email=${encodeURIComponent(result.data.email)}`);
  });

  if (step === 1) {
    return (
      <Card className="mx-auto w-full max-w-xl">
        <CardHeader>
          <CardTitle className="text-xl text-brand-dark">{t("signup.step1Title")}</CardTitle>
          <CardDescription>{t("signup.step1Description")}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => chooseAccountType(true)}
            className="flex flex-col items-start gap-2 rounded-lg border border-border bg-card p-5 text-start transition-colors hover:border-brand hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-brand"
          >
            <span className="flex size-10 items-center justify-center rounded-md bg-brand text-brand-foreground">
              <IdentificationCardIcon className="size-5" />
            </span>
            <span className="text-base font-semibold text-brand-dark">{t("signup.yesClient")}</span>
            <span className="text-xs text-muted-foreground">{t("signup.yesClientHint")}</span>
          </button>

          <button
            type="button"
            onClick={() => chooseAccountType(false)}
            className="flex flex-col items-start gap-2 rounded-lg border border-border bg-card p-5 text-start transition-colors hover:border-brand hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-brand"
          >
            <span className="flex size-10 items-center justify-center rounded-md bg-muted text-brand-dark">
              <UserPlusIcon className="size-5" />
            </span>
            <span className="text-base font-semibold text-brand-dark">{t("signup.noClient")}</span>
            <span className="text-xs text-muted-foreground">{t("signup.noClientHint")}</span>
          </button>

          <p className="pt-2 text-center text-sm text-muted-foreground sm:col-span-2">
            {t("signup.alreadyHaveAccount")}{" "}
            <Link href="/connexion" className="font-medium text-brand underline underline-offset-4 hover:text-brand-dark">
              {t("signup.loginLink")}
            </Link>
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mx-auto w-full max-w-2xl">
      <CardHeader>
        <div className="mb-1">
          <Button type="button" variant="ghost" size="sm" className="-ms-2" onClick={() => setStep(1)}>
            <ArrowLeftIcon className="size-4 rtl:rotate-180" />
            {t("signup.backStep")}
          </Button>
        </div>
        <CardTitle className="text-xl text-brand-dark">
          {isClient ? t("signup.clientFormTitle") : t("signup.prospectFormTitle")}
        </CardTitle>
        <CardDescription>{t("signup.requiredNote")}</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          {serverError && (
            <div role="alert" className="rounded-md border border-danger/40 bg-danger/5 px-3 py-2.5 text-sm text-danger">
              {serverError}
            </div>
          )}

          {isClient && (
            <div className="space-y-1.5">
              <Label htmlFor="policyNumber">{t("fields.policyNumber")} *</Label>
              <Input
                id="policyNumber"
                dir="ltr"
                placeholder="POL-2026-000001"
                aria-invalid={Boolean(form.formState.errors.policyNumber)}
                {...form.register("policyNumber")}
              />
              {form.formState.errors.policyNumber && (
                <p className="text-xs text-danger">
                  {translateError(form.formState.errors.policyNumber.message)}
                </p>
              )}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="lastName">{t("fields.lastName")} *</Label>
              <Input
                id="lastName"
                autoComplete="family-name"
                aria-invalid={Boolean(form.formState.errors.lastName)}
                {...form.register("lastName")}
              />
              {form.formState.errors.lastName && (
                <p className="text-xs text-danger">
                  {translateError(form.formState.errors.lastName.message)}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="firstName">{t("fields.firstName")} *</Label>
              <Input
                id="firstName"
                autoComplete="given-name"
                aria-invalid={Boolean(form.formState.errors.firstName)}
                {...form.register("firstName")}
              />
              {form.formState.errors.firstName && (
                <p className="text-xs text-danger">
                  {translateError(form.formState.errors.firstName.message)}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="email">{t("fields.email")} *</Label>
              <Input
                id="email"
                type="email"
                dir="ltr"
                autoComplete="email"
                aria-invalid={Boolean(form.formState.errors.email)}
                {...form.register("email")}
              />
              {form.formState.errors.email && (
                <p className="text-xs text-danger">
                  {translateError(form.formState.errors.email.message)}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone">{t("fields.phone")} *</Label>
              <Input
                id="phone"
                type="tel"
                dir="ltr"
                placeholder="0550123456"
                autoComplete="tel"
                aria-invalid={Boolean(form.formState.errors.phone)}
                {...form.register("phone")}
              />
              {form.formState.errors.phone && (
                <p className="text-xs text-danger">
                  {translateError(form.formState.errors.phone.message)}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="wilaya">{t("fields.wilaya")} *</Label>
              <Controller
                name="wilaya"
                control={form.control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value ?? "");
                      form.setValue("commune", "");
                    }}
                  >
                    <SelectTrigger
                      id="wilaya"
                      className="w-full"
                      aria-invalid={Boolean(form.formState.errors.wilaya)}
                    >
                      <SelectValue placeholder={t("fields.wilayaPlaceholder")} />
                    </SelectTrigger>
                    <SelectContent className="max-h-72">
                      {WILAYAS.map((w) => (
                        <SelectItem key={w.code} value={w.name}>
                          {w.code} — {locale === "ar" ? w.ar : w.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {form.formState.errors.wilaya && (
                <p className="text-xs text-danger">
                  {translateError(form.formState.errors.wilaya.message)}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="commune">{t("fields.commune")} *</Label>
              <Input
                id="commune"
                list="commune-options"
                disabled={!selectedWilaya}
                placeholder={t("fields.communePlaceholder")}
                aria-invalid={Boolean(form.formState.errors.commune)}
                {...form.register("commune")}
              />
              <datalist id="commune-options">
                {selectedWilaya?.communes.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
              {form.formState.errors.commune && (
                <p className="text-xs text-danger">
                  {translateError(form.formState.errors.commune.message)}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5 sm:max-w-xs">
            <Label htmlFor="birthDate">{t("fields.birthDate")}</Label>
            <Input id="birthDate" type="date" dir="ltr" {...form.register("birthDate")} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="password">{t("fields.password")} *</Label>
              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                aria-invalid={Boolean(form.formState.errors.password)}
                {...form.register("password")}
              />
              {form.formState.errors.password && (
                <p className="text-xs text-danger">
                  {translateError(form.formState.errors.password.message)}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword">{t("fields.confirmPassword")} *</Label>
              <Input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                aria-invalid={Boolean(form.formState.errors.confirmPassword)}
                {...form.register("confirmPassword")}
              />
              {form.formState.errors.confirmPassword && (
                <p className="text-xs text-danger">
                  {translateError(form.formState.errors.confirmPassword.message)}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="flex items-start gap-2.5 rounded-md border border-border bg-canvas px-3 py-2.5">
              <input
                id="acceptedTerms"
                type="checkbox"
                checked={Boolean(acceptedTerms)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setTermsOpen(true);
                  } else {
                    form.setValue("acceptedTerms", false as unknown as true, {
                      shouldValidate: true,
                    });
                  }
                }}
                className="mt-0.5 size-4 accent-brand"
              />
              <Label htmlFor="acceptedTerms" className="block cursor-pointer text-sm font-normal">
                {t("signup.termsPrefix")}{" "}
                <button
                  type="button"
                  onClick={() => setTermsOpen(true)}
                  className="font-medium text-brand underline underline-offset-4 hover:text-brand-dark"
                >
                  {t("signup.termsLink")}
                </button>{" "}
                *
                {acceptedTerms && (
                  <span className="ms-2 inline-flex items-center gap-1 text-xs font-medium text-brand">
                    <CheckCircleIcon weight="fill" className="size-3.5" />
                    {t("signup.termsAccepted")}
                  </span>
                )}
              </Label>
            </div>
            {form.formState.errors.acceptedTerms && (
              <p className="text-xs text-danger">
                {translateError(form.formState.errors.acceptedTerms.message)}
              </p>
            )}
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? t("signup.submitting") : t("signup.submit")}
          </Button>
        </form>
      </CardContent>

      <TermsPdfDialog
        open={termsOpen}
        onOpenChange={setTermsOpen}
        onAccept={() =>
          form.setValue("acceptedTerms", true, { shouldValidate: true, shouldDirty: true })
        }
      />
    </Card>
  );
}
