import Link from "next/link";
import { desc } from "drizzle-orm";
import { FilePlus2, ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { certificates } from "@/db/schema";
import AdminHeader from "@/components/admin/admin-header";
import CertificateStats from "@/components/admin/certificate-stats";
import CertificateLog from "@/components/admin/certificate-log";
import { toLogRow } from "@/lib/certificate-log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AllCertificatesPage() {
  const records = await db.select().from(certificates).orderBy(desc(certificates.createdAt));
  const rows = records.map(toLogRow);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <AdminHeader />
      <div className="container mx-auto py-8 md:py-10">
        <Link
          href="/admin"
          className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#2f56b5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to dashboard
        </Link>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1f2937]">All Certificates</h1>
            <p className="mt-1 text-sm text-[#5b6472]">
              Complete record of every medical fitness certificate issued by the clinic.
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

        <div className="space-y-6">
          <CertificateStats rows={rows} />
          <CertificateLog rows={rows} />
        </div>
      </div>
    </div>
  );
}
