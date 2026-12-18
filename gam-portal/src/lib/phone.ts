// Algerian mobile phone utilities. Stored format: 0[567]XXXXXXXX (10 digits).

export const ALGERIAN_MOBILE_REGEX = /^0[567]\d{8}$/;

/** Strips spaces, dashes, dots and converts +213 / 00213 prefix to leading 0. */
export function normalizePhone(raw: string): string {
  const cleaned = raw.replace(/[\s.\-()]/g, "");
  if (cleaned.startsWith("+213")) return `0${cleaned.slice(4)}`;
  if (cleaned.startsWith("00213")) return `0${cleaned.slice(5)}`;
  return cleaned;
}

export function isValidAlgerianMobile(raw: string): boolean {
  return ALGERIAN_MOBILE_REGEX.test(normalizePhone(raw));
}
