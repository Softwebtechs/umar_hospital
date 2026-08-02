import Link from "next/link";
import { desc } from "drizzle-orm";
import { FilePlus2 } from "lucide-react";
import { db } from "@/db";
import { certificates } from "@/db/schema";
import AdminHeader from "@/components/admin/admin-header";
import CertificateLog, { type LogRow } from "@/components/admin/certificate-log";
import { certificateSerial } from "@/lib/clinic";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const records = await db.select().from(certificates).orderBy(desc(certificates.createdAt));

  const rows: LogRow[] = records.map((r) => ({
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
  }));

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <AdminHeader />
      <div className="container mx-auto py-8 md:py-10">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1f2937]">Certificate Log</h1>
            <p className="mt-1 text-sm text-[#5b6472]">
              Every medical fitness certificate issued by the clinic.
            </p>
          </div>
          <Link
            href="/admin/certificates/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#5cb832] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#4da028] hover:no-underline"
          >
            <FilePlus2 className="h-4 w-4" aria-hidden="true" />
            New Certificate
          </Link>
        </div>

        <CertificateLog rows={rows} />
      </div>
    </div>
  );
}
