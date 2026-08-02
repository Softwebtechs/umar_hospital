import type { Certificate } from "@/db/schema";
import { certificateSerial } from "@/lib/clinic";

/** Flattened certificate record used by the dashboard and the full log. */
export type LogRow = {
  id: string;
  serial: string;
  createdAt: string;
  fullName: string;
  gender: string;
  passportNo: string;
  postAppliedFor: string;
  country: string;
  examinationDate: string;
  expiryDate: string;
  result: string;
  doctor: string;
};

export function toLogRow(r: Certificate): LogRow {
  return {
    id: r.id,
    serial: certificateSerial(r.id, r.createdAt),
    createdAt: r.createdAt.toISOString().slice(0, 10),
    fullName: r.fullName,
    gender: r.gender,
    passportNo: r.passportNo,
    postAppliedFor: r.postAppliedFor,
    country: r.country,
    examinationDate: r.examinationDate,
    expiryDate: r.expiryDate,
    result: r.result,
    doctor: r.examiningDoctor.split(" (")[0],
  };
}

export type Tone = "ok" | "warn" | "danger" | "muted";

/** How close a certificate is to its expiry date. */
export function expiryState(expiryDate: string): { label: string; tone: Tone } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDate);
  if (Number.isNaN(expiry.getTime())) return { label: "—", tone: "muted" };

  const days = Math.round((expiry.getTime() - today.getTime()) / 86_400_000);
  if (days < 0) return { label: "Expired", tone: "danger" };
  if (days <= 30) return { label: `${days}d left`, tone: "warn" };
  return { label: "Valid", tone: "ok" };
}

export const toneClasses: Record<Tone, string> = {
  ok: "bg-[#f1f7ec] text-[#4da028]",
  warn: "bg-amber-50 text-amber-700",
  danger: "bg-[#fdeceb] text-[#e5352a]",
  muted: "bg-gray-100 text-gray-500",
};

export const resultClasses = (result: string) =>
  result === "FIT" ? "bg-[#f1f7ec] text-[#4da028]" : "bg-[#fdeceb] text-[#e5352a]";

export function logStats(rows: LogRow[]) {
  const now = new Date();
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  return {
    total: rows.length,
    fit: rows.filter((r) => r.result === "FIT").length,
    unfit: rows.filter((r) => r.result !== "FIT").length,
    thisMonth: rows.filter((r) => r.createdAt.startsWith(monthKey)).length,
    expired: rows.filter((r) => expiryState(r.expiryDate).tone === "danger").length,
  };
}
