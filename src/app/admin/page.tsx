import Link from "next/link";
import { desc } from "drizzle-orm";
import { FilePlus2, ListChecks } from "lucide-react";
import { db } from "@/db";
import { certificates } from "@/db/schema";
import AdminHeader from "@/components/admin/admin-header";
import CertificateStats from "@/components/admin/certificate-stats";
import RecentCertificates from "@/components/admin/recent-certificates";
import { toLogRow } from "@/lib/certificate-log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RECENT_COUNT = 5;

export default async function AdminDashboardPage() {
  const records = await db.select().from(certificates).orderBy(desc(certificates.createdAt));
  const rows = records.map(toLogRow);
  const recent = rows.slice(0, RECENT_COUNT);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <AdminHeader />
      <div className="container mx-auto py-8 md:py-10">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1f2937]">Dashboard</h1>
            <p className="mt-1 text-sm text-[#5b6472]">
              Overview of medical fitness certificates issued by the clinic.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Link
              href="/admin/certificates"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#2f56b5] px-5 py-3 text-sm font-bold text-[#2f56b5] transition hover:bg-[#eef3fd] hover:no-underline"
            >
              <ListChecks className="h-4 w-4" aria-hidden="true" />
              All Certificates
            </Link>
            <Link
              href="/admin/certificates/new"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#5cb832] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#4da028] hover:no-underline"
            >
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              New Certificate
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <CertificateStats rows={rows} />
          <RecentCertificates rows={recent} totalCount={rows.length} />
        </div>
      </div>
    </div>
  );
}
