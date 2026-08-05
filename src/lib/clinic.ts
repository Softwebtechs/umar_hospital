/**
 * Single source of truth for clinic details shown on the website,
 * the certificate PDF and the verification page.
 */

export const clinic = {
  name: "Umar Emergency Clinic",
  subtitle: "& Diagnostic Centre",
  addressLine: "22, Front of Raymond Showroom, Jangaliya More, Janata Cinema, Gopalganj, PIN 841428, Bihar, India",
  shortAddress: "Jangaliya More, Janata Cinema, Gopalganj",
  phone: "+91 90068 84451",
  phoneHref: "tel:+919006884451",
  whatsapp: "+91 88737 34019",
  whatsappNumber: "918873734019",
  email: "umaremergencyclinic@gmail.com",
  website: "www.umaremergencyclinic.com",

  /**
   * ISO certification badge printed on the medical certificate.
   *
   * ⚠️ Only keep `enabled: true` if the clinic genuinely holds this certification.
   * The certificate is used for overseas employment, so an unearned certification
   * mark on it would be a false credential. To remove the badge entirely,
   * set `enabled` to false — nothing else needs to change.
   */
  iso: {
    enabled: true,
    standard: "ISO",
    version: "9001:2015",
    label: "CERTIFIED COMPANY",
    /** Optional registration number printed under the badge. Leave "" to hide. */
    registrationNo: "",
  },

  /** Prefix for the human-readable certificate serial number. */
  certificatePrefix: "UEC",
} as const;

/** Builds the serial number printed on the certificate, e.g. UEC/2026/CZRZSDR. */
export function certificateSerial(id: string, createdAt: Date) {
  const year = createdAt.getFullYear();
  const short = id.replace(/[^a-zA-Z0-9]/g, "").slice(0, 7).toUpperCase();
  return `${clinic.certificatePrefix}/${year}/${short}`;
}
