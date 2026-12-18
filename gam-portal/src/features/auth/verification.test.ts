import { describe, expect, it } from "vitest";
import { isValidAlgerianMobile, normalizePhone } from "@/lib/phone";
import { normalizeName, verifyClientMatch, type ClientCandidate } from "./verification";

const sampleClient: ClientCandidate = {
  clientId: 42,
  policyNumber: "POL-2025-000001",
  firstName: "Amélie",
  lastName: "Aït Ali",
  phone: "0550123456",
};

describe("normalizePhone / isValidAlgerianMobile", () => {
  it("accepts valid 05/06/07 Algerian mobiles", () => {
    expect(isValidAlgerianMobile("0550123456")).toBe(true);
    expect(isValidAlgerianMobile("0661 23 45 67")).toBe(true);
    expect(isValidAlgerianMobile("+213 770 12 34 56")).toBe(true);
    expect(isValidAlgerianMobile("00213550123456")).toBe(true);
  });

  it("normalizes international prefix to 0XXXXXXXXX", () => {
    expect(normalizePhone("+213 550-12.34.56")).toBe("0550123456");
  });

  it("rejects invalid numbers", () => {
    expect(isValidAlgerianMobile("021123456")).toBe(false);
    expect(isValidAlgerianMobile("05501234")).toBe(false);
    expect(isValidAlgerianMobile("0850123456")).toBe(false);
  });
});

describe("normalizeName", () => {
  it("strips accents, lowercases, and collapses spaces", () => {
    expect(normalizeName("  Aït   Éli  ")).toBe("ait eli");
  });
});

describe("verifyClientMatch", () => {
  it("succeeds when policy, phone and name match ignoring case and accents", () => {
    const result = verifyClientMatch(sampleClient, {
      policyNumber: "pol-2025-000001",
      phone: "+213 550 12 34 56",
      firstName: "amelie",
      lastName: "ait ali",
    });
    expect(result).toEqual({
      ok: true,
      clientId: 42,
      policyNumber: "POL-2025-000001",
    });
  });

  it("succeeds when firstName and lastName are entered reversed", () => {
    const result = verifyClientMatch(sampleClient, {
      policyNumber: "POL-2025-000001",
      phone: "0550123456",
      firstName: "Ait Ali",
      lastName: "Amelie",
    });
    expect(result.ok).toBe(true);
  });

  it("refuses when policy is not found", () => {
    const result = verifyClientMatch(null, {
      policyNumber: "POL-9999-999999",
      phone: "0550123456",
      firstName: "Amélie",
      lastName: "Aït Ali",
    });
    expect(result).toEqual({ ok: false, code: "POLICY_NOT_FOUND" });
  });

  it("refuses homonym with wrong phone number", () => {
    const result = verifyClientMatch(sampleClient, {
      policyNumber: "POL-2025-000001",
      phone: "0661999888",
      firstName: "Amélie",
      lastName: "Aït Ali",
    });
    expect(result).toEqual({ ok: false, code: "PHONE_MISMATCH" });
  });

  it("refuses when phone matches but name does not", () => {
    const result = verifyClientMatch(sampleClient, {
      policyNumber: "POL-2025-000001",
      phone: "0550123456",
      firstName: "Mohamed",
      lastName: "Benali",
    });
    expect(result).toEqual({ ok: false, code: "NAME_MISMATCH" });
  });
});
