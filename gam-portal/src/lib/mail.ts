import nodemailer from "nodemailer";

export type MailMessage = {
  to: string;
  subject: string;
  text: string;
  html?: string;
};

let cachedTransporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter | null {
  const host = process.env.SMTP_HOST;
  if (!host) return null;
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT ?? 1025),
      secure: process.env.SMTP_SECURE === "true",
      auth:
        process.env.SMTP_USER && process.env.SMTP_PASS
          ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
          : undefined,
    });
  }
  return cachedTransporter;
}

/**
 * Sends an email via SMTP when SMTP_HOST is configured (Mailpit in Docker or
 * production relay). Otherwise prints the message to the server console so
 * Sprint 2 works without running Docker.
 */
export async function sendMail(message: MailMessage): Promise<void> {
  const transporter = getTransporter();
  if (!transporter) {
    console.info(
      [
        "────────────────────────────────────────────",
        `[DEV MAIL] To: ${message.to}`,
        `[DEV MAIL] Subject: ${message.subject}`,
        message.text,
        "────────────────────────────────────────────",
      ].join("\n")
    );
    return;
  }

  await transporter.sendMail({
    from: process.env.MAIL_FROM ?? "GAM Assurances <no-reply@gam.dz>",
    to: message.to,
    subject: message.subject,
    text: message.text,
    html: message.html,
  });
}
