"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { UserRound, BookUser, ClipboardList, Stethoscope, FlaskConical } from "lucide-react";
import AdminHeader from "@/components/admin/admin-header";
import {
  CertificateFormData,
  defaultCertificateForm,
  examiningDoctors,
} from "@/lib/certificate-types";

const inputClass =
  "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#4066c9] focus:ring-2 focus:ring-[#4066c9]/20";

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-semibold text-[#5b6472] sm:text-sm">
        {label}
        {required && <span className="text-[#e5352a]"> *</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className={inputClass}
      />
    </label>
  );
}

function SectionTitle({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <h2 className="mb-4 mt-8 flex items-center gap-2 border-b-2 border-[#4066c9]/20 pb-2.5 text-base font-bold text-[#2f56b5] sm:text-lg">
      <Icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
      {children}
    </h2>
  );
}

export default function NewCertificatePage() {
  const router = useRouter();
  const [form, setForm] = useState<CertificateFormData>(defaultCertificateForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const update = <K extends keyof CertificateFormData>(key: K, value: CertificateFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateMedical = (key: keyof CertificateFormData["medicalExam"], value: string) => {
    setForm((prev) => ({ ...prev, medicalExam: { ...prev.medicalExam, [key]: value } }));
  };

  const updateLab = (key: keyof CertificateFormData["labExam"], value: string) => {
    setForm((prev) => ({ ...prev, labExam: { ...prev.labExam, [key]: value } }));
  };

  const handlePhotoUpload = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update("photo", reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create certificate");
        setSubmitting(false);
        return;
      }
      router.push(`/admin/certificates/${data.id}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <AdminHeader />
      <div className="container mx-auto max-w-4xl py-8 md:py-10">
        <div className="rounded-3xl bg-white p-5 shadow-xl sm:p-8 md:p-10">
          <h1 className="text-xl font-extrabold text-[#1f2937] sm:text-2xl">
            New Medical Fitness Certificate
          </h1>
          <p className="mt-1.5 text-sm text-[#5b6472]">
            Fill in the candidate&apos;s details exactly as examined. A PDF with a scannable verification QR
            code will be generated once saved.
          </p>

          <form onSubmit={handleSubmit}>
            <SectionTitle icon={UserRound}>Candidate Information</SectionTitle>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full Name" value={form.fullName} onChange={(v) => update("fullName", v)} required />
              <label className="block">
                <span className="text-xs font-semibold text-[#5b6472] sm:text-sm">Gender</span>
                <select
                  value={form.gender}
                  onChange={(e) => update("gender", e.target.value)}
                  className={inputClass}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </label>
              <Field label="Height (e.g. 5 ft 4 in)" value={form.height} onChange={(v) => update("height", v)} required />
              <Field label="Weight (e.g. 69 kg)" value={form.weight} onChange={(v) => update("weight", v)} required />
              <Field label="Date of Birth" type="date" value={form.dateOfBirth} onChange={(v) => update("dateOfBirth", v)} required />
              <Field label="Nationality" value={form.nationality} onChange={(v) => update("nationality", v)} required />
              <Field label="Post Applied For" value={form.postAppliedFor} onChange={(v) => update("postAppliedFor", v)} required />
              <Field label="Country" value={form.country} onChange={(v) => update("country", v)} required />

              <label className="block sm:col-span-2">
                <span className="text-xs font-semibold text-[#5b6472] sm:text-sm">Candidate Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handlePhotoUpload(e.target.files?.[0] || null)}
                  className="mt-1 w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[#eef3fd] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#2f56b5]"
                />
                {form.photo && (
                  <Image
                    src={form.photo}
                    alt="Candidate preview"
                    width={96}
                    height={112}
                    unoptimized
                    className="mt-2 h-28 w-24 rounded-lg border object-cover"
                  />
                )}
              </label>
            </div>

            <SectionTitle icon={BookUser}>Passport Details</SectionTitle>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Passport No." value={form.passportNo} onChange={(v) => update("passportNo", v)} required />
              <Field label="Place of Issue" value={form.passportPlaceOfIssue} onChange={(v) => update("passportPlaceOfIssue", v)} required />
              <Field label="Date of Expiry" type="date" value={form.passportDateOfExpiry} onChange={(v) => update("passportDateOfExpiry", v)} required />
            </div>

            <SectionTitle icon={ClipboardList}>Report</SectionTitle>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Examination Date" type="date" value={form.examinationDate} onChange={(v) => update("examinationDate", v)} required />
              <Field label="Report Expiry Date" type="date" value={form.expiryDate} onChange={(v) => update("expiryDate", v)} required />
              <Field label="Reference" value={form.reference} onChange={(v) => update("reference", v)} />
              <label className="block">
                <span className="text-xs font-semibold text-[#5b6472] sm:text-sm">Result</span>
                <select
                  value={form.result}
                  onChange={(e) => update("result", e.target.value)}
                  className={inputClass}
                >
                  <option value="FIT">FIT</option>
                  <option value="UNFIT">UNFIT</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="text-xs font-semibold text-[#5b6472] sm:text-sm">Examining Doctor</span>
                <select
                  value={form.examiningDoctor}
                  onChange={(e) => update("examiningDoctor", e.target.value)}
                  className={inputClass}
                >
                  {examiningDoctors.map((doc) => (
                    <option key={doc.value} value={doc.value}>
                      {doc.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <SectionTitle icon={Stethoscope}>Medical Examination</SectionTitle>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Vision — Right Eye" value={form.medicalExam.visionRightEye} onChange={(v) => updateMedical("visionRightEye", v)} />
              <Field label="Vision — Left Eye" value={form.medicalExam.visionLeftEye} onChange={(v) => updateMedical("visionLeftEye", v)} />
              <Field label="Right Ear" value={form.medicalExam.rightEar} onChange={(v) => updateMedical("rightEar", v)} />
              <Field label="Left Ear" value={form.medicalExam.leftEar} onChange={(v) => updateMedical("leftEar", v)} />
              <Field label="Blood Pressure" value={form.medicalExam.bloodPressure} onChange={(v) => updateMedical("bloodPressure", v)} />
              <Field label="Heart Rate" value={form.medicalExam.heartRate} onChange={(v) => updateMedical("heartRate", v)} />
              <Field label="Lungs" value={form.medicalExam.lungs} onChange={(v) => updateMedical("lungs", v)} />
              <Field label="Abdomen" value={form.medicalExam.abdomen} onChange={(v) => updateMedical("abdomen", v)} />
              <Field label="Hydrocele" value={form.medicalExam.hydrocele} onChange={(v) => updateMedical("hydrocele", v)} />
              <Field label="Chest X-Ray" value={form.medicalExam.chestXray} onChange={(v) => updateMedical("chestXray", v)} />
              <label className="block sm:col-span-2">
                <span className="text-xs font-semibold text-[#5b6472] sm:text-sm">Chest X-Ray Remark</span>
                <textarea
                  value={form.medicalExam.chestXrayRemark}
                  onChange={(e) => updateMedical("chestXrayRemark", e.target.value)}
                  rows={2}
                  className={inputClass}
                />
              </label>
            </div>

            <SectionTitle icon={FlaskConical}>Laboratory — Blood</SectionTitle>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Hemoglobin" value={form.labExam.hemoglobin} onChange={(v) => updateLab("hemoglobin", v)} />
              <Field label="Blood Group" value={form.labExam.bloodGroup} onChange={(v) => updateLab("bloodGroup", v)} />
              <Field label="Urea" value={form.labExam.urea} onChange={(v) => updateLab("urea", v)} />
              <Field label="Creatinine" value={form.labExam.creatinine} onChange={(v) => updateLab("creatinine", v)} />
              <Field label="Blood Sugar" value={form.labExam.bloodSugar} onChange={(v) => updateLab("bloodSugar", v)} />
              <Field label="CBC" value={form.labExam.cbc} onChange={(v) => updateLab("cbc", v)} />
              <Field label="L.F.T" value={form.labExam.lft} onChange={(v) => updateLab("lft", v)} />
              <Field label="K.F.T" value={form.labExam.kft} onChange={(v) => updateLab("kft", v)} />
              <Field label="M.P." value={form.labExam.mp} onChange={(v) => updateLab("mp", v)} />
              <Field label="Microfilaria" value={form.labExam.microfilaria} onChange={(v) => updateLab("microfilaria", v)} />
              <Field label="Others" value={form.labExam.otherBlood} onChange={(v) => updateLab("otherBlood", v)} />
            </div>

            <SectionTitle icon={FlaskConical}>Laboratory — Urine, Stool &amp; Serology</SectionTitle>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Urine — Sugar" value={form.labExam.urineSugar} onChange={(v) => updateLab("urineSugar", v)} />
              <Field label="Urine — Albumin" value={form.labExam.urineAlbumin} onChange={(v) => updateLab("urineAlbumin", v)} />
              <Field label="Pregnancy" value={form.labExam.pregnancy} onChange={(v) => updateLab("pregnancy", v)} />
              <Field label="Stool — Helminths" value={form.labExam.stoolHelminths} onChange={(v) => updateLab("stoolHelminths", v)} />
              <Field label="HIV" value={form.labExam.hiv} onChange={(v) => updateLab("hiv", v)} />
              <Field label="Anti HCV" value={form.labExam.antiHcv} onChange={(v) => updateLab("antiHcv", v)} />
              <Field label="HBsAg" value={form.labExam.hbsAg} onChange={(v) => updateLab("hbsAg", v)} />
              <Field label="VDRL" value={form.labExam.vdrl} onChange={(v) => updateLab("vdrl", v)} />
              <Field label="TPHA" value={form.labExam.tpha} onChange={(v) => updateLab("tpha", v)} />
              <Field label="Tuberculosis" value={form.labExam.tuberculosis} onChange={(v) => updateLab("tuberculosis", v)} />
              <Field label="Leprosy" value={form.labExam.leprosy} onChange={(v) => updateLab("leprosy", v)} />
              <Field label="V. Cholera" value={form.labExam.vCholera} onChange={(v) => updateLab("vCholera", v)} />
            </div>

            {error && (
              <p className="mt-6 rounded-lg bg-[#fdeceb] px-4 py-3 text-sm font-medium text-[#e5352a]">
                {error}
              </p>
            )}

            <div className="mt-8 text-center">
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-[#5cb832] px-10 py-4 text-base font-bold text-white shadow-lg transition hover:bg-[#4da028] disabled:opacity-60 sm:w-auto"
              >
                {submitting ? "Saving..." : "Save & Generate Certificate"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
