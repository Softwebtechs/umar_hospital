import Link from "next/link";
import { desc } from "drizzle-orm";
import { FilePlus2, FileText, Eye } from "lucide-react";
import { db } from "@/db";
import { certificates } from "@/db/schema";
import AdminHeader from "@/components/admin/admin-header";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const rows = await db.select().from(certificates).orderBy(desc(certificates.createdAt));

  const fitCount = rows.filter((r) => r.result === "FIT").length;

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <AdminHeader />
      <div className="container mx-auto py-8 md:py-10">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1f2937]">Medical Certificates</h1>
            <p className="mt-1 text-sm text-[#5b6472]">
              {rows.length} total · {fitCount} fit · {rows.length - fitCount} unfit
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

        <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
          {rows.length === 0 ? (
            <div className="p-10 text-center sm:p-14">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#eef3fd]">
                <FileText className="h-7 w-7 text-[#2f56b5]" aria-hidden="true" />
              </div>
              <p className="font-semibold text-[#1f2937]">No certificates yet</p>
              <p className="mt-1 text-sm text-[#5b6472]">
                Click &quot;New Certificate&quot; to create the first one.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile: cards */}
              <ul className="divide-y divide-gray-100 md:hidden">
                {rows.map((row) => (
                  <li key={row.id}>
                    <Link
                      href={`/admin/certificates/${row.id}`}
                      className="flex items-start justify-between gap-3 p-4 transition hover:bg-gray-50 hover:no-underline"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-bold text-[#1f2937]">{row.fullName}</p>
                        <p className="mt-0.5 truncate text-sm text-[#5b6472]">
                          {row.postAppliedFor} · {row.country}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-400">Exam: {row.examinationDate}</p>
                      </div>
                      <span
                        className={`flex-shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
                          row.result === "FIT"
                            ? "bg-[#f1f7ec] text-[#4da028]"
                            : "bg-[#fdeceb] text-[#e5352a]"
                        }`}
                      >
                        {row.result}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Desktop: table */}
              <div className="hidden scroll-x md:block">
                <table className="w-full min-w-[720px] text-sm">
                  <thead className="bg-[#2f56b5] text-white">
                    <tr>
                      <th className="px-4 py-3.5 text-left font-semibold">Name</th>
                      <th className="px-4 py-3.5 text-left font-semibold">Post Applied For</th>
                      <th className="px-4 py-3.5 text-left font-semibold">Country</th>
                      <th className="px-4 py-3.5 text-left font-semibold">Exam Date</th>
                      <th className="px-4 py-3.5 text-left font-semibold">Result</th>
                      <th className="px-4 py-3.5 text-left font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.id} className="border-b border-gray-100 transition hover:bg-[#f8fafc]">
                        <td className="px-4 py-3.5 font-semibold text-[#1f2937]">{row.fullName}</td>
                        <td className="px-4 py-3.5 text-[#5b6472]">{row.postAppliedFor}</td>
                        <td className="px-4 py-3.5 text-[#5b6472]">{row.country}</td>
                        <td className="px-4 py-3.5 text-[#5b6472]">{row.examinationDate}</td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                              row.result === "FIT"
                                ? "bg-[#f1f7ec] text-[#4da028]"
                                : "bg-[#fdeceb] text-[#e5352a]"
                            }`}
                          >
                            {row.result}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <Link
                            href={`/admin/certificates/${row.id}`}
                            className="inline-flex items-center gap-1.5 font-semibold text-[#2f56b5]"
                          >
                            <Eye className="h-4 w-4" aria-hidden="true" />
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
