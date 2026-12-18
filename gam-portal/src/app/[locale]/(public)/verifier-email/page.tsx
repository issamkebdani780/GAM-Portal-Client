import { Suspense } from "react";
import { VerifyEmailForm } from "@/features/auth/components/verify-email-form";

async function VerifyEmailContent({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;
  return <VerifyEmailForm initialEmail={email ?? ""} />;
}

export default function VerifierEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Suspense fallback={<VerifyEmailForm initialEmail="" />}>
        <VerifyEmailContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
