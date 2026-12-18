import { prisma } from "@/lib/prisma";
import { normalizePhone } from "@/lib/phone";

export type ClientCandidate = {
  clientId: number;
  policyNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
};

export type VerificationInput = {
  policyNumber: string;
  phone: string;
  firstName: string;
  lastName: string;
};

export type VerificationErrorCode =
  | "POLICY_NOT_FOUND"
  | "PHONE_MISMATCH"
  | "NAME_MISMATCH";

export type VerificationResult =
  | { ok: true; clientId: number; policyNumber: string }
  | { ok: false; code: VerificationErrorCode };

/** Lowercases, strips diacritics (accents), and collapses whitespace. */
export function normalizeName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizePolicyNumber(value: string): string {
  return value.trim().toUpperCase();
}

/**
 * Pure client verification rule (spec + homonym protection):
 * 1) policy exists
 * 2) entered phone equals the phone on that contract's client
 * 3) entered firstName + lastName match the client's name (case/accents insensitive)
 */
export function verifyClientMatch(
  candidate: ClientCandidate | null,
  input: VerificationInput
): VerificationResult {
  if (!candidate) {
    return { ok: false, code: "POLICY_NOT_FOUND" };
  }

  if (normalizePhone(candidate.phone) !== normalizePhone(input.phone)) {
    return { ok: false, code: "PHONE_MISMATCH" };
  }

  const expectedFull = normalizeName(`${candidate.firstName} ${candidate.lastName}`);
  const expectedReversed = normalizeName(`${candidate.lastName} ${candidate.firstName}`);
  const enteredFull = normalizeName(`${input.firstName} ${input.lastName}`);

  if (enteredFull !== expectedFull && enteredFull !== expectedReversed) {
    return { ok: false, code: "NAME_MISMATCH" };
  }

  return {
    ok: true,
    clientId: candidate.clientId,
    policyNumber: candidate.policyNumber,
  };
}

/** Looks up a contract by policy number and verifies the holder's phone and name. */
export async function verifyClientByPolicy(
  input: VerificationInput
): Promise<VerificationResult> {
  const policyNumber = normalizePolicyNumber(input.policyNumber);
  const contract = await prisma.contract.findUnique({
    where: { policyNumber },
    select: {
      policyNumber: true,
      client: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          phone: true,
        },
      },
    },
  });

  const candidate: ClientCandidate | null = contract
    ? {
        clientId: contract.client.id,
        policyNumber: contract.policyNumber,
        firstName: contract.client.firstName,
        lastName: contract.client.lastName,
        phone: contract.client.phone,
      }
    : null;

  return verifyClientMatch(candidate, { ...input, policyNumber });
}
