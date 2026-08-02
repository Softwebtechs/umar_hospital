import Link from "next/link";
import { FileText, ArrowRight, Eye } from "lucide-react";
import { expiryState, toneClasses, resultClasses, type LogRow } from "@/lib/certificate-log";

export default function RecentCertificates({
  rows,
  totalCount,
}: {
  rows: LogRow[];
  totalCount: number;
}) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
        <div>
          <h2 className="text-base font-bold text-[#1f2937]">Recent Certificates</h2>
          <p className="mt-0.5 text-xs text-[#5b6472]">
            {rows.length === 0
              ? "Nothing issued yet"
              : `Latest ${rows.length} of ${totalCount} total`}
          </p>
        </div>
        <Link
          href="/admin/certificates"
          className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-lg bg-[#eef3fd] px-3.5 py-2 text-xs font-bold text-[#2f56b5] transition hover:bg-[#dde7fb] hover:no-underline"
        >
          View All
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {rows.length === 0 ? (
        <div className="p-10 text-center">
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
          {/* Mobile cards */}
          <ul className="divide-y divide-gray-100 lg:hidden">
            {rows.map((row) => {
              const exp = expiryState(row.expiryDate);
              return (
                <li key={row.id}>
                  <Link
                    href={`/admin/certificates/${row.id}`}
                    className="block p-4 transition hover:bg-gray-50 hover:no-underline"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-bold text-[#1f2937]">{row.fullName}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#2f56b5]">{row.serial}</p>
                      </div>
                      <span
                        className={`flex-shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${resultClasses(row.result)}`}
                      >
                        {row.result}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#5b6472]">
                      <span className="truncate">
                        {row.postAppliedFor} · {row.country}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${toneClasses[exp.tone]}`}>
                        {exp.label}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop table */}
          <div className="hidden scroll-x lg:block">
            <table className="w-full min-w-[760px] text-sm">
              <thead className="bg-[#f8fafc] text-[#5b6472]">
                <tr>
                  <th className="px-5 py-3 text-left font-semibold">Certificate No.</th>
                  <th className="px-5 py-3 text-left font-semibold">Name</th>
                  <th className="px-5 py-3 text-left font-semibold">Post / Country</th>
                  <th className="px-5 py-3 text-left font-semibold">Exam Date</th>
                  <th className="px-5 py-3 text-left font-semibold">Validity</th>
                  <th className="px-5 py-3 text-left font-semibold">Result</th>
                  <th className="px-5 py-3 text-left font-semibold" />
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const exp = expiryState(row.expiryDate);
                  return (
                    <tr key={row.id} className="border-t border-gray-100 transition hover:bg-[#f8fafc]">
                      <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-semibold text-[#2f56b5]">
                        {row.serial}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-[#1f2937]">{row.fullName}</td>
                      <td className="px-5 py-3.5 text-[#5b6472]">
                        {row.postAppliedFor}
                        <span className="block text-xs text-gray-400">{row.country}</span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-[#5b6472]">{row.examinationDate}</td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${toneClasses[exp.tone]}`}>
                          {exp.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${resultClasses(row.result)}`}>
                          {row.result}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <Link
                          href={`/admin/certificates/${row.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2f56b5]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          View
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
