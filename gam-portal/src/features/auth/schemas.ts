import { z } from "zod";
import { isValidAlgerianMobile, normalizePhone } from "@/lib/phone";

export const TERMS_DOCUMENT_VERSION = "cgu-loi-18-07-v1.0";

const phoneSchema = z
  .string()
  .trim()
  .min(1, "required")
  .refine(isValidAlgerianMobile, "invalidPhone")
  .transform(normalizePhone);

const baseSignUpObject = z.object({
  isClient: z.boolean(),
  firstName: z.string().trim().min(2, "required").max(80),
  lastName: z.string().trim().min(2, "required").max(80),
  email: z.string().trim().toLowerCase().email("invalidEmail"),
  phone: phoneSchema,
  wilaya: z.string().trim().min(1, "required"),
  commune: z.string().trim().min(1, "required"),
  birthDate: z
    .string()
    .optional()
    .transform((v) => (v && v.trim().length > 0 ? v.trim() : undefined)),
  policyNumber: z.string().trim().optional(),
  password: z.string().min(8, "passwordTooShort").max(128),
  confirmPassword: z.string().min(1, "required"),
  acceptedTerms: z.literal(true, { message: "termsRequired" }),
});

export const signUpSchema = baseSignUpObject
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "passwordMismatch",
  })
  .refine(
    (data) => !data.isClient || Boolean(data.policyNumber && data.policyNumber.trim().length >= 3),
    {
      path: ["policyNumber"],
      message: "required",
    }
  );

export type SignUpInput = z.input<typeof signUpSchema>;
export type SignUpValues = z.output<typeof signUpSchema>;

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("invalidEmail"),
  password: z.string().min(1, "required"),
});

export type LoginValues = z.infer<typeof loginSchema>;

export const verifyOtpSchema = z.object({
  email: z.string().trim().toLowerCase().email("invalidEmail"),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "invalidCode"),
});

export type VerifyOtpValues = z.infer<typeof verifyOtpSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email("invalidEmail"),
});

export const resetPasswordOtpSchema = z
  .object({
    email: z.string().trim().toLowerCase().email("invalidEmail"),
    code: z
      .string()
      .trim()
      .regex(/^\d{6}$/, "invalidCode"),
    password: z.string().min(8, "passwordTooShort").max(128),
    confirmPassword: z.string().min(1, "required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "passwordMismatch",
  });
