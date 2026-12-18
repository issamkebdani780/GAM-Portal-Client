"use server";

import { headers } from "next/headers";
import { APIError } from "better-auth/api";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  forgotPasswordSchema,
  resetPasswordOtpSchema,
  signUpSchema,
  TERMS_DOCUMENT_VERSION,
  verifyOtpSchema,
  type SignUpInput,
} from "./schemas";
import { verifyClientByPolicy } from "./verification";

export type ActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string; field?: string };

async function getClientIp(): Promise<string | null> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? null;
  return h.get("x-real-ip") ?? null;
}

export async function registerAction(
  rawInput: SignUpInput
): Promise<ActionResult<{ email: string }>> {
  const parsed = signUpSchema.safeParse(rawInput);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return {
      ok: false,
      error: first?.message ?? "validationError",
      field: first?.path[0]?.toString(),
    };
  }

  const data = parsed.data;
  let verifiedClientId: number | null = null;

  if (data.isClient) {
    const verification = await verifyClientByPolicy({
      policyNumber: data.policyNumber ?? "",
      phone: data.phone,
      firstName: data.firstName,
      lastName: data.lastName,
    });

    if (!verification.ok) {
      return { ok: false, error: verification.code, field: "policyNumber" };
    }
    verifiedClientId = verification.clientId;
  }

  const birthDate = data.birthDate ? new Date(`${data.birthDate}T00:00:00.000Z`) : undefined;

  try {
    const result = await auth.api.signUpEmail({
      headers: await headers(),
      body: {
        name: `${data.firstName} ${data.lastName}`.trim(),
        email: data.email,
        password: data.password,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        wilaya: data.wilaya,
        commune: data.commune,
        birthDate,
      },
    });

    if (!result?.user?.id) {
      return { ok: false, error: "signupFailed" };
    }

    // Assign verified role/clientId strictly on the server.
    if (verifiedClientId !== null) {
      await prisma.user.update({
        where: { id: result.user.id },
        data: { role: "CLIENT", clientId: verifiedClientId },
      });
    }

    // Persist Loi 18-07 consent proof.
    await prisma.consentRecord.create({
      data: {
        userId: result.user.id,
        documentVersion: TERMS_DOCUMENT_VERSION,
        ip: await getClientIp(),
      },
    });

    return { ok: true, data: { email: data.email } };
  } catch (err) {
    if (err instanceof APIError) {
      const msg = (err.body?.code ?? err.message ?? "").toLowerCase();
      if (msg.includes("exist") || msg.includes("already")) {
        return { ok: false, error: "EMAIL_EXISTS", field: "email" };
      }
      return { ok: false, error: "signupFailed" };
    }
    console.error("[registerAction]", err);
    return { ok: false, error: "signupFailed" };
  }
}

export async function verifyEmailCodeAction(rawInput: {
  email: string;
  code: string;
}): Promise<ActionResult<{ email: string }>> {
  const parsed = verifyOtpSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { ok: false, error: "invalidCode", field: "code" };
  }

  try {
    await auth.api.verifyEmailOTP({
      headers: await headers(),
      body: {
        email: parsed.data.email,
        otp: parsed.data.code,
      },
    });
    return { ok: true, data: { email: parsed.data.email } };
  } catch (err) {
    if (err instanceof APIError) {
      return { ok: false, error: "INVALID_OR_EXPIRED_CODE", field: "code" };
    }
    console.error("[verifyEmailCodeAction]", err);
    return { ok: false, error: "INVALID_OR_EXPIRED_CODE", field: "code" };
  }
}

export async function resendVerificationCodeAction(
  email: string
): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse({ email });
  if (!parsed.success) {
    return { ok: false, error: "invalidEmail", field: "email" };
  }

  try {
    await auth.api.sendVerificationOTP({
      headers: await headers(),
      body: {
        email: parsed.data.email,
        type: "email-verification",
      },
    });
    return { ok: true, data: undefined };
  } catch (err) {
    console.error("[resendVerificationCodeAction]", err);
    return { ok: false, error: "resendFailed" };
  }
}

export async function requestPasswordResetAction(
  email: string
): Promise<ActionResult> {
  const parsed = forgotPasswordSchema.safeParse({ email });
  if (!parsed.success) {
    return { ok: false, error: "invalidEmail", field: "email" };
  }

  try {
    await auth.api.sendVerificationOTP({
      headers: await headers(),
      body: {
        email: parsed.data.email,
        type: "forget-password",
      },
    });
  } catch (err) {
    // Do not leak whether the email exists.
    console.error("[requestPasswordResetAction]", err);
  }
  return { ok: true, data: undefined };
}

export async function resetPasswordAction(rawInput: {
  email: string;
  code: string;
  password: string;
  confirmPassword: string;
}): Promise<ActionResult> {
  const parsed = resetPasswordOtpSchema.safeParse(rawInput);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return {
      ok: false,
      error: first?.message ?? "validationError",
      field: first?.path[0]?.toString(),
    };
  }

  try {
    await auth.api.resetPasswordEmailOTP({
      headers: await headers(),
      body: {
        email: parsed.data.email,
        otp: parsed.data.code,
        password: parsed.data.password,
      },
    });
    return { ok: true, data: undefined };
  } catch (err) {
    if (err instanceof APIError) {
      return { ok: false, error: "INVALID_OR_EXPIRED_CODE", field: "code" };
    }
    console.error("[resetPasswordAction]", err);
    return { ok: false, error: "resetFailed" };
  }
}
