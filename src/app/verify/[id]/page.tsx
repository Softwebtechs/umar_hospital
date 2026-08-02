import { eq } from "drizzle-orm";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, XCircle, ShieldCheck, Phone } from "lucide-react";
import { db } from "@/db";
import { certificates } from "@/db/schema";
import { certificateSerial } from "@/lib/clinic";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Verify Medical Certificate — Umar Emergency Clinic",
  robots: { index: false, follow: false },
};

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-gray-100 py-2 text-sm last:border-0">
      <span className="text-[#5b6472]">{label}</span>
      <span className="text-right font-semibold text-[#1f2937]">{value}</span>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-1.5 text-sm font-bold uppercase tracking-wide text-[#2f56b5]">{title}</h2>
      {children}
    </div>
  );
}

export default async function VerifyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [certificate] = await db.select().from(certificates).where(eq(certificates.id, id));

  if (!certificate) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4 py-10">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl">
          <XCircle className="mx-auto mb-4 h-14 w-14 text-[#e5352a]" aria-hidden="true" />
          <h1 className="text-xl font-extrabold text-[#1f2937]">Certificate Not Found</h1>
          <p className="mt-2 text-sm text-[#5b6472]">
            This link does not match any medical certificate issued by Umar Emergency Clinic. If you believe
            this is an error, please contact us.
          </p>
          <a
            href="tel:+919006884451"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#2f56b5] px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-[#1e3f92] hover:no-underline"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            +91 90068 84451
          </a>
        </div>
      </div>
    );
  }

  const isFit = certificate.result === "FIT";
  const med = certificate.medicalExam;
  const lab = certificate.labExam;

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-8 sm:py-10">
      <div className="mx-auto max-w-2xl">
        {/* Brand header */}
        <div className="mb-6 flex flex-col items-center text-center">
          <Image
            src="/images/umar-logo.jpg"
            alt="Umar Emergency Clinic Logo"
            width={72}
            height={72}
            className="mb-2 h-16 w-16 rounded-full object-cover shadow-md ring-2 ring-[#4066c9]/30"
          />
          <h1 className="text-lg font-extrabold text-[#2f56b5] sm:text-xl">Umar Emergency Clinic</h1>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#5b6472]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#5cb832]" aria-hidden="true" />
            Medical Certificate Verification
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
          {/* Result banner */}
          <div
            className={`flex items-center gap-4 p-5 sm:p-6 ${isFit ? "bg-[#f1f7ec]" : "bg-[#fdeceb]"}`}
          >
            {isFit ? (
              <CheckCircle2 className="h-12 w-12 flex-shrink-0 text-[#4da028]" aria-hidden="true" />
            ) : (
              <XCircle className="h-12 w-12 flex-shrink-0 text-[#e5352a]" aria-hidden="true" />
            )}
            <div className="min-w-0">
              <p className={`text-2xl font-extrabold ${isFit ? "text-[#4da028]" : "text-[#e5352a]"}`}>
                {certificate.result}
              </p>
              <p className="mt-0.5 text-sm text-[#5b6472]">
                Genuine medical certificate issued by Umar Emergency Clinic, Gopalganj.
              </p>
            </div>
          </div>

          <div className="space-y-6 p-5 sm:p-8">
            {/* Candidate */}
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
              {certificate.photo && (
                <Image
                  src={certificate.photo}
                  alt={certificate.fullName}
                  width={96}
                  height={112}
                  unoptimized
                  className="h-28 w-24 flex-shrink-0 rounded-lg border object-cover"
                />
              )}
              <div className="w-full min-w-0 flex-1">
                <Row label="Full Name" value={certificate.fullName} />
                <Row label="Gender" value={certificate.gender} />
                <Row label="Date of Birth" value={certificate.dateOfBirth} />
                <Row label="Nationality" value={certificate.nationality} />
                <Row label="Post Applied For" value={certificate.postAppliedFor} />
                <Row label="Country" value={certificate.country} />
              </div>
            </div>

            <Group title="Passport Details">
              <Row label="Passport No." value={certificate.passportNo} />
              <Row label="Place of Issue" value={certificate.passportPlaceOfIssue} />
              <Row label="Date of Expiry" value={certificate.passportDateOfExpiry} />
            </Group>

            <Group title="Report">
              <Row label="Certificate No." value={certificateSerial(certificate.id, certificate.createdAt)} />
              <Row label="Examination Date" value={certificate.examinationDate} />
              <Row label="Expiry Date" value={certificate.expiryDate} />
              <Row label="Examining Doctor" value={certificate.examiningDoctor.split(" (")[0]} />
            </Group>

            <Group title="Medical Examination">
              <Row label="Vision (Right / Left)" value={`${med.visionRightEye} / ${med.visionLeftEye}`} />
              <Row label="Blood Pressure" value={med.bloodPressure || "-"} />
              <Row label="Heart Rate" value={med.heartRate || "-"} />
              <Row label="Chest X-Ray" value={med.chestXray} />
            </Group>

            <Group title="Laboratory Summary">
              <Row label="Blood Group" value={lab.bloodGroup || "-"} />
              <Row label="Hemoglobin" value={lab.hemoglobin || "-"} />
              <Row label="HIV" value={lab.hiv} />
              <Row label="HBsAg" value={lab.hbsAg} />
              <Row label="Tuberculosis" value={lab.tuberculosis} />
              <Row label="VDRL" value={lab.vdrl} />
            </Group>

            <p className="border-t pt-4 text-xs leading-relaxed text-gray-400">
              This verification page confirms that a medical examination record with this reference exists at
              Umar Emergency Clinic. It is not linked to, and does not imply responsibility for, any
              recruitment agency or placement.
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs leading-relaxed text-[#5b6472]">
            Umar Emergency Clinic &amp; Diagnostic Centre
            <br />
            Jangaliya Mor, Janta Cinema Road, Gopalganj, Bihar
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            <a
              href="tel:+919006884451"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2f56b5] px-4 py-2 text-xs font-bold text-white hover:no-underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              +91 90068 84451
            </a>
            <Link
              href="/"
              className="inline-flex items-center rounded-lg border border-[#2f56b5] px-4 py-2 text-xs font-bold text-[#2f56b5] hover:no-underline"
            >
              Visit Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
