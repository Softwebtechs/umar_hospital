import { FileText, CheckCircle2, XCircle, CalendarClock, AlertTriangle } from "lucide-react";
import { logStats, type LogRow } from "@/lib/certificate-log";

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  accent: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-md">
      <span className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full ${accent}`}>
        <Icon className="h-5 w-5 text-white" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-2xl font-extrabold leading-none text-[#1f2937]">{value}</span>
        <span className="mt-1 block truncate text-xs font-semibold text-[#5b6472]">{label}</span>
      </span>
    </div>
  );
}

export default function CertificateStats({ rows }: { rows: LogRow[] }) {
  const stats = logStats(rows);

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
      <StatCard icon={FileText} label="Total Issued" value={stats.total} accent="bg-[#2f56b5]" />
      <StatCard icon={CheckCircle2} label="Fit" value={stats.fit} accent="bg-[#5cb832]" />
      <StatCard icon={XCircle} label="Unfit" value={stats.unfit} accent="bg-[#e5352a]" />
      <StatCard icon={CalendarClock} label="This Month" value={stats.thisMonth} accent="bg-[#1e3f92]" />
      <StatCard icon={AlertTriangle} label="Expired" value={stats.expired} accent="bg-amber-500" />
    </div>
  );
}
