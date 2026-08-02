import { eq } from "drizzle-orm";
import QRCode from "qrcode";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, QrCode } from "lucide-react";
import { db } from "@/db";
import { certificates } from "@/db/schema";
import AdminHeader from "@/components/admin/admin-header";
import CopyLinkButton from "@/components/admin/copy-link-button";
import { certificateSerial } from "@/lib/clinic";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function CertificateViewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [certificate] = await db.select().from(certificates).where(eq(certificates.id, id));

  if (!certificate) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const verifyUrl = `${baseUrl}/verify/${id}`;
  const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
    margin: 1,
    width: 320,
    color: { dark: "#1f2937", light: "#ffffff" },
  });

  const isFit = certificate.result === "FIT";

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <AdminHeader />
      <div className="container mx-auto max-w-2xl py-8 md:py-10">
        <Link
          href="/admin"
          className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#2f56b5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to dashboard
        </Link>

        <div className="rounded-3xl bg-white p-6 text-center shadow-xl sm:p-8">
          <p className="font-mono text-xs font-semibold text-[#2f56b5]">
            {certificateSerial(certificate.id, certificate.createdAt)}
          </p>
          <h1 className="mt-1 text-xl font-extrabold text-[#1f2937] sm:text-2xl">{certificate.fullName}</h1>
          <p className="mt-1 text-sm text-[#5b6472]">
            {certificate.postAppliedFor} · {certificate.country}
          </p>
          <span
            className={`mt-3 inline-block rounded-full px-4 py-1.5 text-sm font-extrabold ${
              isFit ? "bg-[#f1f7ec] text-[#4da028]" : "bg-[#fdeceb] text-[#e5352a]"
            }`}
          >
            {certificate.result}
          </span>

          <div className="mx-auto mt-6 w-fit rounded-2xl border-4 border-[#eef3fd] bg-white p-3 shadow-inner">
            <Image
              src={qrDataUrl}
              alt="Verification QR code"
              width={208}
              height={208}
              unoptimized
              className="h-44 w-44 sm:h-52 sm:w-52"
            />
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#5b6472]">
            <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
            Scan this QR code to open the verification page
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`/api/certificates/${id}/pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2f56b5] px-6 py-3.5 font-bold text-white shadow-lg transition hover:bg-[#1e3f92] hover:no-underline sm:w-auto"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              Download / Print PDF
            </a>
            <CopyLinkButton link={verifyUrl} />
          </div>

          <div className="mt-5 rounded-xl bg-[#f8fafc] px-4 py-3">
            <p className="break-all text-xs text-[#5b6472]">{verifyUrl}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
