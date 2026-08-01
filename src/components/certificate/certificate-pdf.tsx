/* eslint-disable jsx-a11y/alt-text -- <Image> here is @react-pdf/renderer's PDF primitive, which has no alt prop */
import { Document, Page, View, Text, Image, StyleSheet } from "@react-pdf/renderer";
import type { Certificate } from "@/db/schema";

const BLUE = "#2f56b5";
const BLUE_DARK = "#1e3f92";
const GREEN = "#5cb832";
const RED = "#e5352a";
const GRAY = "#5b6472";
const DARK = "#1f2937";

const styles = StyleSheet.create({
  page: {
    paddingVertical: 14,
    paddingHorizontal: 14,
    fontSize: 8.5,
    fontFamily: "Helvetica",
    color: DARK,
  },
  border: {
    border: `2pt solid ${BLUE}`,
    borderRadius: 3,
    flexGrow: 1,
    flexDirection: "column",
  },
  spacer: { flexGrow: 1 },

  /* Header */
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#eef3fd",
    borderBottom: `2pt solid ${BLUE}`,
    paddingVertical: 7,
    paddingHorizontal: 10,
  },
  logo: { width: 46, height: 46, objectFit: "contain" },
  headerTextWrap: { flex: 1, alignItems: "center", paddingHorizontal: 6 },
  clinicName: { fontSize: 17, fontFamily: "Helvetica-Bold", color: BLUE, letterSpacing: 0.4 },
  clinicSub: { fontSize: 9.5, fontFamily: "Helvetica-Bold", color: RED, marginTop: 2 },
  clinicAddr: { fontSize: 7, color: GRAY, marginTop: 2, textAlign: "center" },

  /* Section bars */
  bar: { backgroundColor: BLUE, paddingVertical: 3.5, paddingHorizontal: 8 },
  barGreen: { backgroundColor: GREEN, paddingVertical: 3.5, paddingHorizontal: 8 },
  barText: {
    color: "#ffffff",
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    textAlign: "center",
    letterSpacing: 0.5,
  },

  section: { paddingVertical: 7, paddingHorizontal: 10 },
  row: { flexDirection: "row" },

  /* Candidate info */
  infoLeft: { flex: 3, paddingRight: 8 },
  infoRight: { width: 86, alignItems: "center" },
  photo: { width: 78, height: 92, objectFit: "cover", border: `1pt solid ${BLUE}` },
  photoPlaceholder: {
    width: 78,
    height: 92,
    border: `1pt solid #cccccc`,
    alignItems: "center",
    justifyContent: "center",
  },

  fieldRow: { flexDirection: "row", marginBottom: 3.5 },
  fieldLabel: { width: 96, fontFamily: "Helvetica-Bold", color: GRAY, fontSize: 8 },
  fieldValue: { flex: 1, fontFamily: "Helvetica-Bold", color: DARK, fontSize: 8.5 },

  /* Exam tables */
  examCol: { flex: 1, paddingVertical: 5, paddingHorizontal: 7 },
  examSubCol: { flex: 1, paddingHorizontal: 3 },
  examDivider: { width: 1, backgroundColor: "#e2e8f0" },
  examRow: {
    flexDirection: "row",
    paddingVertical: 1.6,
    borderBottom: "0.5pt solid #eef2f7",
  },
  examLabel: { flex: 1.2, color: GRAY, fontSize: 7 },
  examValue: { flex: 1, fontFamily: "Helvetica-Bold", color: DARK, fontSize: 7 },
  subHead: {
    fontFamily: "Helvetica-Bold",
    fontSize: 7.4,
    color: BLUE,
    marginTop: 4,
    marginBottom: 1.5,
    letterSpacing: 0.3,
  },

  paragraph: { fontSize: 7.8, lineHeight: 1.45, marginTop: 5, textAlign: "justify", color: DARK },
  note: {
    fontSize: 6.8,
    lineHeight: 1.35,
    marginTop: 6,
    color: GRAY,
    textAlign: "justify",
    borderTop: "0.5pt solid #e2e8f0",
    paddingTop: 4,
  },

  /* Bottom */
  bottomRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingBottom: 8,
    paddingTop: 4,
  },
  qrWrap: { alignItems: "center", width: 92 },
  qr: { width: 68, height: 68 },
  qrCaption: { fontSize: 5.8, color: GRAY, marginTop: 2, textAlign: "center" },

  stampWrap: { alignItems: "center", justifyContent: "center", paddingBottom: 10 },
  stamp: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    color: "#ffffff",
    paddingVertical: 5,
    paddingHorizontal: 16,
    borderRadius: 3,
    letterSpacing: 1.5,
  },

  signatureBlock: { alignItems: "center", width: 150 },
  signatureRule: { borderTop: `1pt solid ${DARK}`, width: 140, marginBottom: 3, marginTop: 26 },
  signatureName: { fontSize: 8.5, fontFamily: "Helvetica-Bold", color: DARK, textAlign: "center" },
  signatureRole: { fontSize: 6.8, color: GRAY, marginTop: 1, textAlign: "center" },

  footer: { backgroundColor: BLUE_DARK, paddingVertical: 6, paddingHorizontal: 8, alignItems: "center" },
  footerText: { color: "#ffffff", fontSize: 7, textAlign: "center" },
  footerAccent: { color: "#a8e37f", fontSize: 7, textAlign: "center", marginTop: 1.5 },
});

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>: {value}</Text>
    </View>
  );
}

function ExamRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.examRow}>
      <Text style={styles.examLabel}>{label}</Text>
      <Text style={styles.examValue}>{value || "-"}</Text>
    </View>
  );
}

export function CertificatePDF({
  certificate,
  qrDataUrl,
  logoDataUrl,
}: {
  certificate: Certificate;
  qrDataUrl: string;
  logoDataUrl: string;
}) {
  const med = certificate.medicalExam;
  const lab = certificate.labExam;
  const isFit = certificate.result === "FIT";

  const doctorName = certificate.examiningDoctor.split(" (")[0];
  const doctorRole = certificate.examiningDoctor.includes("(")
    ? certificate.examiningDoctor.split("(")[1].replace(")", "")
    : "";

  return (
    <Document
      title={`Medical Fitness Certificate — ${certificate.fullName}`}
      author="Umar Emergency Clinic"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.border}>
          {/* Header */}
          <View style={styles.headerRow}>
            <Image src={logoDataUrl} style={styles.logo} />
            <View style={styles.headerTextWrap}>
              <Text style={styles.clinicName}>UMAR EMERGENCY CLINIC</Text>
              <Text style={styles.clinicSub}>&amp; Diagnostic Centre</Text>
              <Text style={styles.clinicAddr}>
                Jangaliya Mor, Janta Cinema Road, Opposite Raymond Showroom, Gopalganj, Bihar - 841428
              </Text>
            </View>
            <View style={{ width: 46 }} />
          </View>

          {/* Candidate Information */}
          <View style={styles.bar}>
            <Text style={styles.barText}>CANDIDATE INFORMATION</Text>
          </View>
          <View style={[styles.section, styles.row]}>
            <View style={styles.infoLeft}>
              <Field label="Full Name" value={certificate.fullName} />
              <Field label="Gender" value={certificate.gender} />
              <Field label="Height" value={certificate.height} />
              <Field label="Weight" value={certificate.weight} />
              <Field label="Date of Birth" value={certificate.dateOfBirth} />
              <Field label="Nationality" value={certificate.nationality} />
              <Field label="Post Applied For" value={certificate.postAppliedFor} />
              <Field label="Country" value={certificate.country} />
              <Field label="Passport No." value={certificate.passportNo} />
              <Field label="Place of Issue" value={certificate.passportPlaceOfIssue} />
              <Field label="Passport Expiry" value={certificate.passportDateOfExpiry} />
            </View>
            <View style={styles.infoRight}>
              {certificate.photo ? (
                <Image src={certificate.photo} style={styles.photo} />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <Text style={{ fontSize: 6, color: "#999999" }}>No Photo</Text>
                </View>
              )}
            </View>
          </View>

          {/* Report meta */}
          <View style={styles.bar}>
            <Text style={styles.barText}>REPORT</Text>
          </View>
          <View style={[styles.section, styles.row, { paddingVertical: 5 }]}>
            <View style={{ flex: 1 }}>
              <Field label="Exam Date" value={certificate.examinationDate} />
            </View>
            <View style={{ flex: 1 }}>
              <Field label="Expiry Date" value={certificate.expiryDate} />
            </View>
            <View style={{ flex: 1 }}>
              <Field label="Reference" value={certificate.reference || "-"} />
            </View>
          </View>

          {/* Examination headings */}
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <View style={styles.barGreen}>
                <Text style={styles.barText}>MEDICAL EXAMINATION</Text>
              </View>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.barGreen}>
                <Text style={styles.barText}>LABORATORY EXAMINATION</Text>
              </View>
            </View>
          </View>

          <View style={styles.row}>
            {/* Medical */}
            <View style={styles.examCol}>
              <Text style={styles.subHead}>EYES &amp; EARS</Text>
              <ExamRow label="Vision Right Eye" value={med.visionRightEye} />
              <ExamRow label="Vision Left Eye" value={med.visionLeftEye} />
              <ExamRow label="Right Ear" value={med.rightEar} />
              <ExamRow label="Left Ear" value={med.leftEar} />

              <Text style={styles.subHead}>SYSTEMIC EXAMINATION</Text>
              <ExamRow label="Blood Pressure" value={med.bloodPressure} />
              <ExamRow label="Heart Rate" value={med.heartRate} />
              <ExamRow label="Lungs" value={med.lungs} />
              <ExamRow label="Abdomen" value={med.abdomen} />
              <ExamRow label="Hydrocele" value={med.hydrocele} />

              <Text style={styles.subHead}>RADIOLOGY</Text>
              <ExamRow label="Chest X-Ray" value={med.chestXray} />
            </View>

            <View style={styles.examDivider} />

            {/* Laboratory — split into two sub-columns so the report stays on one page */}
            <View style={[styles.examCol, styles.row]}>
              <View style={styles.examSubCol}>
                <Text style={styles.subHead}>BLOOD</Text>
                <ExamRow label="Hemoglobin" value={lab.hemoglobin} />
                <ExamRow label="Blood Group" value={lab.bloodGroup} />
                <ExamRow label="Urea" value={lab.urea} />
                <ExamRow label="Creatinine" value={lab.creatinine} />
                <ExamRow label="Blood Sugar" value={lab.bloodSugar} />
                <ExamRow label="CBC" value={lab.cbc} />
                <ExamRow label="L.F.T" value={lab.lft} />
                <ExamRow label="K.F.T" value={lab.kft} />
                <ExamRow label="M.P." value={lab.mp} />
                <ExamRow label="Microfilaria" value={lab.microfilaria} />
                <ExamRow label="Others" value={lab.otherBlood} />
              </View>

              <View style={styles.examSubCol}>
                <Text style={styles.subHead}>URINE &amp; STOOL</Text>
                <ExamRow label="Urine Sugar" value={lab.urineSugar} />
                <ExamRow label="Urine Albumin" value={lab.urineAlbumin} />
                <ExamRow label="Pregnancy" value={lab.pregnancy} />
                <ExamRow label="Stool Helminths" value={lab.stoolHelminths} />

                <Text style={styles.subHead}>SEROLOGY (ELISA)</Text>
                <ExamRow label="HIV" value={lab.hiv} />
                <ExamRow label="Anti HCV" value={lab.antiHcv} />
                <ExamRow label="HBsAg" value={lab.hbsAg} />
                <ExamRow label="VDRL" value={lab.vdrl} />
                <ExamRow label="TPHA" value={lab.tpha} />
                <ExamRow label="Tuberculosis" value={lab.tuberculosis} />
                <ExamRow label="Leprosy" value={lab.leprosy} />
                <ExamRow label="V. Cholera" value={lab.vCholera} />
              </View>
            </View>
          </View>

          {/* Remarks */}
          <View style={[styles.section, { paddingVertical: 4 }]}>
            <Text style={styles.paragraph}>
              <Text style={{ fontFamily: "Helvetica-Bold" }}>CHEST X-RAY: </Text>
              {med.chestXrayRemark}
            </Text>
            <Text style={styles.paragraph}>
              <Text style={{ fontFamily: "Helvetica-Bold" }}>Dear Sir, </Text>
              mentioned above is the medical examination report of{" "}
              <Text style={{ fontFamily: "Helvetica-Bold" }}>{certificate.fullName}</Text>. The candidate is
              found <Text style={{ fontFamily: "Helvetica-Bold" }}>{certificate.result}</Text> for the above
              mentioned profession.
            </Text>
            <Text style={styles.note}>
              NOTE: It should be clearly understood that this UMAR EMERGENCY CLINIC card is a medical
              examination record only, and in no way linked to or responsible for any agency or the placement
              of the candidate within India or abroad, or their repatriation for any reason whatsoever.
            </Text>
          </View>

          {/* Push the signature block and footer to the bottom of the page */}
          <View style={styles.spacer} />

          {/* Bottom: QR, result stamp, signature */}
          <View style={styles.bottomRow}>
            <View style={styles.qrWrap}>
              <Image src={qrDataUrl} style={styles.qr} />
              <Text style={styles.qrCaption}>Scan to verify online</Text>
            </View>

            <View style={styles.stampWrap}>
              <Text style={[styles.stamp, { backgroundColor: isFit ? GREEN : RED }]}>
                {certificate.result}
              </Text>
            </View>

            <View style={styles.signatureBlock}>
              <View style={styles.signatureRule} />
              <Text style={styles.signatureName}>{doctorName}</Text>
              {doctorRole ? <Text style={styles.signatureRole}>{doctorRole}</Text> : null}
              <Text style={styles.signatureRole}>Umar Emergency Clinic</Text>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              www.umaremergencyclinic.com | umaremergencyclinic@gmail.com | +91 90068 84451, +91 88737 34019
            </Text>
            <Text style={styles.footerAccent}>
              24×7 Emergency · ICU · NICU · Ventilator · Ambulance · General Surgery
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}
