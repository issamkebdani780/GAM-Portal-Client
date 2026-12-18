import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { emailOTP } from "better-auth/plugins";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mail";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  baseURL: process.env.BETTER_AUTH_URL ?? process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    requireEmailVerification: true,
    async sendResetPassword({ user, url }) {
      await sendMail({
        to: user.email,
        subject: "Réinitialisation de votre mot de passe · GAM Assurances",
        text: [
          `Bonjour ${user.name},`,
          "",
          "Vous avez demandé la réinitialisation de votre mot de passe.",
          `Ouvrez ce lien pour choisir un nouveau mot de passe : ${url}`,
          "",
          "Si vous n'êtes pas à l'origine de cette demande, ignorez ce message.",
        ].join("\n"),
      });
    },
  },
  user: {
    additionalFields: {
      firstName: { type: "string", required: false },
      lastName: { type: "string", required: false },
      phone: { type: "string", required: false },
      wilaya: { type: "string", required: false },
      commune: { type: "string", required: false },
      birthDate: { type: "date", required: false },
      role: {
        type: "string",
        required: false,
        defaultValue: "PROSPECT",
        input: false, // role is only assigned server-side
      },
      clientId: {
        type: "number",
        required: false,
        input: false, // client link is only assigned server-side after verification
      },
    },
  },
  plugins: [
    emailOTP({
      otpLength: 6,
      expiresIn: 600, // 10 minutes
      sendVerificationOnSignUp: true,
      overrideDefaultEmailVerification: true,
      async sendVerificationOTP({ email, otp, type }) {
        const subject =
          type === "forget-password"
            ? "Code de réinitialisation · GAM Assurances"
            : "Votre code de vérification · GAM Assurances";
        const body =
          type === "forget-password"
            ? `Bonjour,\n\nVoici votre code pour réinitialiser votre mot de passe : ${otp}\n\nCe code est valable 10 minutes.`
            : `Bonjour,\n\nVoici votre code de confirmation pour activer votre espace client GAM Assurances : ${otp}\n\nCe code est valable 10 minutes.`;
        await sendMail({ to: email, subject, text: body });
      },
    }),
    nextCookies(),
  ],
});

export type Session = typeof auth.$Infer.Session;
