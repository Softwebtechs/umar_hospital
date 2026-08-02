"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Eye, Download, FileText, ChevronLeft, ChevronRight } from "lucide-react";
import {
  expiryState,
  toneClasses,
  resultClasses,
  type LogRow,
} from "@/lib/certificate-log";

type Filter = "ALL" | "FIT" | "UNFIT" | "EXPIRED";

const PAGE_SIZE = 5;

export default function CertificateLog({ rows }: { rows: LogRow[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("ALL");
  const [page, setPage] = useState(1);

  const counts = useMemo(
    () => ({
      all: rows.length,
      fit: rows.filter((r) => r.result === "FIT").length,
      unfit: rows.filter((r) => r.result !== "FIT").length,
      expired: rows.filter((r) => expiryState(r.expiryDate).tone === "danger").length,
    }),
    [rows]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter === "FIT" && r.result !== "FIT") return false;
      if (filter === "UNFIT" && r.result === "FIT") return false;
      if (filter === "EXPIRED" && expiryState(r.expiryDate).tone !== "danger") return false;
      if (!q) return true;
      return [r.fullName, r.passportNo, r.country, r.postAppliedFor, r.serial, r.doctor]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [rows, query, filter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  // Snap back into range whenever the result set shrinks under the current page.
  useEffect(() => {
    setPage((p) => Math.min(p, pageCount));
  }, [pageCount]);

  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  const changeFilter = (key: Filter) => {
    setFilter(key);
    setPage(1);
  };

  const changeQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const filters: { key: Filter; label: string }[] = [
    { key: "ALL", label: `All (${counts.all})` },
    { key: "FIT", label: `Fit (${counts.fit})` },
    { key: "UNFIT", label: `Unfit (${counts.unfit})` },
    { key: "EXPIRED", label: `Expired (${counts.expired})` },
  ];

  // Compact page numbers: always show first, last, current and its neighbours.
  const pageNumbers = useMemo(() => {
    const pages = new Set<number>([1, pageCount, currentPage, currentPage - 1, currentPage + 1]);
    return [...pages].filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);
  }, [pageCount, currentPage]);

  return (
    <div className="space-y-5">
      {/* Search + filters */}
      <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-md lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => changeQuery(e.target.value)}
            placeholder="Search name, passport, country, certificate no…"
            className="w-full rounded-xl border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#4066c9] focus:ring-2 focus:ring-[#4066c9]/20"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => changeFilter(f.key)}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                filter === f.key
                  ? "bg-[#2f56b5] text-white shadow"
                  : "bg-gray-100 text-[#5b6472] hover:bg-gray-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Log */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
        {filtered.length === 0 ? (
          <div className="p-10 text-center sm:p-14">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#eef3fd]">
              <FileText className="h-7 w-7 text-[#2f56b5]" aria-hidden="true" />
            </div>
            <p className="font-semibold text-[#1f2937]">
              {rows.length === 0 ? "No certificates yet" : "No matching records"}
            </p>
            <p className="mt-1 text-sm text-[#5b6472]">
              {rows.length === 0
                ? 'Click "New Certificate" to create the first one.'
                : "Try a different search term or filter."}
            </p>
          </div>
        ) : (
          <>
            {/* Mobile cards */}
            <ul className="divide-y divide-gray-100 lg:hidden">
              {visible.map((row) => {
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
                      <dl className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                        <div className="col-span-2 flex gap-1.5">
                          <dt className="text-gray-400">Post:</dt>
                          <dd className="truncate text-[#5b6472]">
                            {row.postAppliedFor} · {row.country}
                          </dd>
                        </div>
                        <div className="flex gap-1.5">
                          <dt className="text-gray-400">Passport:</dt>
                          <dd className="truncate text-[#5b6472]">{row.passportNo}</dd>
                        </div>
                        <div className="flex gap-1.5">
                          <dt className="text-gray-400">Exam:</dt>
                          <dd className="text-[#5b6472]">{row.examinationDate}</dd>
                        </div>
                      </dl>
                      <div className="mt-2 flex items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${toneClasses[exp.tone]}`}>
                          {exp.label}
                        </span>
                        <span className="text-[11px] text-gray-400">Expires {row.expiryDate}</span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Desktop table */}
            <div className="hidden scroll-x lg:block">
              <table className="w-full min-w-[1040px] text-sm">
                <thead className="bg-[#2f56b5] text-white">
                  <tr>
                    <th className="px-4 py-3.5 text-left font-semibold">Certificate No.</th>
                    <th className="px-4 py-3.5 text-left font-semibold">Issued</th>
                    <th className="px-4 py-3.5 text-left font-semibold">Name</th>
                    <th className="px-4 py-3.5 text-left font-semibold">Passport</th>
                    <th className="px-4 py-3.5 text-left font-semibold">Post / Country</th>
                    <th className="px-4 py-3.5 text-left font-semibold">Exam Date</th>
                    <th className="px-4 py-3.5 text-left font-semibold">Validity</th>
                    <th className="px-4 py-3.5 text-left font-semibold">Doctor</th>
                    <th className="px-4 py-3.5 text-left font-semibold">Result</th>
                    <th className="px-4 py-3.5 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((row) => {
                    const exp = expiryState(row.expiryDate);
                    return (
                      <tr key={row.id} className="border-b border-gray-100 transition hover:bg-[#f8fafc]">
                        <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-semibold text-[#2f56b5]">
                          {row.serial}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-[#5b6472]">{row.createdAt}</td>
                        <td className="px-4 py-3.5 font-semibold text-[#1f2937]">{row.fullName}</td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-[#5b6472]">{row.passportNo}</td>
                        <td className="px-4 py-3.5 text-[#5b6472]">
                          {row.postAppliedFor}
                          <span className="block text-xs text-gray-400">{row.country}</span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-[#5b6472]">{row.examinationDate}</td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${toneClasses[exp.tone]}`}>
                            {exp.label}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-gray-400">{row.expiryDate}</span>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#5b6472]">{row.doctor}</td>
                        <td className="px-4 py-3.5">
                          <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${resultClasses(row.result)}`}>
                            {row.result}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <Link
                              href={`/admin/certificates/${row.id}`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2f56b5]"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              View
                            </Link>
                            <a
                              href={`/api/certificates/${row.id}/pdf`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#4da028]"
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                              PDF
                            </a>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-4 py-3.5 sm:flex-row">
              <p className="text-xs text-[#5b6472]">
                Showing <span className="font-bold text-[#1f2937]">{start + 1}</span>–
                <span className="font-bold text-[#1f2937]">{start + visible.length}</span> of{" "}
                <span className="font-bold text-[#1f2937]">{filtered.length}</span>
              </p>

              {pageCount > 1 && (
                <nav className="flex items-center gap-1.5" aria-label="Pagination">
                  <button
                    onClick={() => setPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-[#5b6472] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Prev
                  </button>

                  {pageNumbers.map((p, i) => {
                    const gap = i > 0 && p - pageNumbers[i - 1] > 1;
                    return (
                      <span key={p} className="flex items-center gap-1.5">
                        {gap && <span className="px-1 text-xs text-gray-400">…</span>}
                        <button
                          onClick={() => setPage(p)}
                          aria-current={p === currentPage ? "page" : undefined}
                          className={`h-8 min-w-8 rounded-lg px-2.5 text-xs font-bold transition ${
                            p === currentPage
                              ? "bg-[#2f56b5] text-white shadow"
                              : "border border-gray-200 text-[#5b6472] hover:bg-gray-50"
                          }`}
                        >
                          {p}
                        </button>
                      </span>
                    );
                  })}

                  <button
                    onClick={() => setPage(currentPage + 1)}
                    disabled={currentPage === pageCount}
                    className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-[#5b6472] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </nav>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
