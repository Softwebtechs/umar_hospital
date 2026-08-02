/* eslint-disable jsx-a11y/alt-text -- <Image> here is @react-pdf/renderer's PDF primitive, which has no alt prop */
import { Document, Page, View, Text, Image, StyleSheet } from "@react-pdf/renderer";
import type { Certificate } from "@/db/schema";
import { clinic, certificateSerial } from "@/lib/clinic";

const BLUE = "#2f56b5";
const BLUE_DARK = "#1e3f92";
const BLUE_TINT = "#eef3fd";
const GREEN = "#5cb832";
const RED = "#e5352a";
const GRAY = "#5b6472";
const DARK = "#1f2937";
const HAIRLINE = "#dfe6f1";

const styles = StyleSheet.create({
  page: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    fontSize: 8.5,
    fontFamily: "Helvetica",
    color: DARK,
  },
  frame: {
    border: `2.5pt solid ${BLUE}`,
    borderRadius: 4,
    flexGrow: 1,
    flexDirection: "column",
    position: "relative",
  },
  innerRule: {
    position: "absolute",
    top: 3,
    left: 3,
    right: 3,
    bottom: 3,
    border: `0.6pt solid ${GREEN}`,
    borderRadius: 3,
  },

  /* Watermark */
  watermark: {
    position: "absolute",
    top: "34%",
    left: "26%",
    width: 260,
    height: 260,
    opacity: 0.035,
  },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: BLUE_TINT,
    borderBottom: `2pt solid ${BLUE}`,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  logo: { width: 52, height: 52, objectFit: "contain" },
  headerCenter: { flex: 1, alignItems: "center", paddingHorizontal: 8 },
  clinicName: { fontSize: 18, fontFamily: "Helvetica-Bold", color: BLUE, letterSpacing: 0.5 },
  clinicSub: { fontSize: 10, fontFamily: "Helvetica-Bold", color: RED, marginTop: 1.5 },
  clinicMeta: { fontSize: 6.8, color: GRAY, marginTop: 2.5, textAlign: "center" },

  /* ISO badge */
  isoWrap: { width: 56, alignItems: "center" },
  isoBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    border: `1.6pt solid ${BLUE}`,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  isoInner: {
    width: 42,
    height: 42,
    borderRadius: 21,
    border: `0.6pt solid ${GREEN}`,
    alignItems: "center",
    justifyContent: "center",
  },
  isoTop: { fontSize: 4.2, fontFamily: "Helvetica-Bold", color: GREEN, letterSpacing: 0.5 },
  isoMain: { fontSize: 13, fontFamily: "Helvetica-Bold", color: BLUE, marginTop: -0.5 },
  isoVersion: { fontSize: 5.6, fontFamily: "Helvetica-Bold", color: DARK, marginTop: -0.5 },
  isoBottom: { fontSize: 3.8, fontFamily: "Helvetica-Bold", color: GREEN, letterSpacing: 0.4, marginTop: 1 },
  isoReg: { fontSize: 4.6, color: GRAY, marginTop: 1.5, textAlign: "center" },

  /* Title strip */
  titleStrip: {
    backgroundColor: "#ffffff",
    paddingVertical: 5,
    alignItems: "center",
    borderBottom: `0.8pt solid ${HAIRLINE}`,
  },
  titleText: { fontSize: 11, fontFamily: "Helvetica-Bold", color: DARK, letterSpacing: 1.6 },
  serialRow: { flexDirection: "row", gap: 14, marginTop: 2.5 },
  serialText: { fontSize: 6.8, color: GRAY },
  serialValue: { fontFamily: "Helvetica-Bold", color: BLUE },

  /* Section bars */
  bar: { backgroundColor: BLUE, paddingVertical: 3.5, paddingHorizontal: 8 },
  barGreen: { backgroundColor: GREEN, paddingVertical: 3.5, paddingHorizontal: 8 },
  barText: {
    color: "#ffffff",
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    textAlign: "center",
    letterSpacing: 0.8,
  },

  section: { paddingVertical: 7, paddingHorizontal: 10 },
  row: { flexDirection: "row" },

  /* Candidate info */
  infoLeft: { flex: 1, paddingRight: 10 },
  infoRight: { width: 92, alignItems: "center" },
  photo: {
    width: 82,
    height: 96,
    objectFit: "cover",
    border: `1.2pt solid ${BLUE}`,
    borderRadius: 2,
  },
  photoPlaceholder: {
    width: 82,
    height: 96,
    border: `1pt dashed #c3cfe2`,
    borderRadius: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  photoCaption: { fontSize: 5.4, color: GRAY, marginTop: 2.5, textAlign: "center" },

  fieldRow: {
    flexDirection: "row",
    paddingVertical: 2.4,
    borderBottom: `0.5pt solid ${HAIRLINE}`,
  },
  fieldLabel: { width: 92, color: GRAY, fontSize: 7.6 },
  fieldValue: { flex: 1, fontFamily: "Helvetica-Bold", color: DARK, fontSize: 8 },

  /* Exam tables */
  examCol: { flex: 1, paddingVertical: 5, paddingHorizontal: 7 },
  examSubCol: { flex: 1, paddingHorizontal: 3 },
  vDivider: { width: 0.8, backgroundColor: HAIRLINE },
  examRow: {
    flexDirection: "row",
    paddingVertical: 1.7,
    borderBottom: `0.5pt solid #f1f5fa`,
  },
  examLabel: { flex: 1.2, color: GRAY, fontSize: 7 },
  examValue: { flex: 1, fontFamily: "Helvetica-Bold", color: DARK, fontSize: 7 },
  subHead: {
    fontFamily: "Helvetica-Bold",
    fontSize: 7.2,
    color: BLUE,
    backgroundColor: BLUE_TINT,
    paddingVertical: 1.6,
    paddingHorizontal: 3,
    marginTop: 4,
    marginBottom: 2,
    letterSpacing: 0.4,
  },

  /* Remarks */
  remarkBox: {
    marginHorizontal: 10,
    marginTop: 6,
    padding: 6,
    backgroundColor: "#fafbfd",
    border: `0.5pt solid ${HAIRLINE}`,
    borderRadius: 2,
  },
  paragraph: { fontSize: 7.6, lineHeight: 1.45, textAlign: "justify", color: DARK },
  paragraphGap: { marginTop: 4 },
  note: {
    fontSize: 6.6,
    lineHeight: 1.35,
    marginTop: 5,
    color: GRAY,
    textAlign: "justify",
    borderTop: `0.5pt solid ${HAIRLINE}`,
    paddingTop: 3.5,
  },

  /* Bottom */
  bottomRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingBottom: 10,
    paddingTop: 6,
  },
  qrWrap: { alignItems: "center", width: 96 },
  qr: { width: 70, height: 70 },
  qrCaption: { fontSize: 5.4, color: GRAY, marginTop: 2.5, textAlign: "center" },

  stampWrap: { alignItems: "center", justifyContent: "center", paddingBottom: 12 },
  stampOuter: {
    borderRadius: 4,
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderWidth: 1.5,
    borderStyle: "solid",
  },
  stampText: { fontSize: 21, fontFamily: "Helvetica-Bold", color: "#ffffff", letterSpacing: 2 },
  stampSub: { fontSize: 5.6, color: GRAY, marginTop: 3, letterSpacing: 0.6 },

  signatureBlock: { alignItems: "center", width: 156 },
  signatureRule: { borderTop: `1pt solid ${DARK}`, width: 148, marginBottom: 3, marginTop: 30 },
  signatureName: { fontSize: 8.5, fontFamily: "Helvetica-Bold", color: DARK, textAlign: "center" },
  signatureRole: { fontSize: 6.6, color: GRAY, marginTop: 1, textAlign: "center" },

  footer: {
    backgroundColor: BLUE_DARK,
    paddingVertical: 6,
    paddingHorizontal: 8,
    alignItems: "center",
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  footerText: { color: "#ffffff", fontSize: 6.8, textAlign: "center" },
  footerAccent: { color: "#a8e37f", fontSize: 6.6, textAlign: "center", marginTop: 1.5 },
});

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value || "-"}</Text>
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

function IsoBadge() {
  if (!clinic.iso.enabled) return <View style={styles.isoWrap} />;
  return (
    <View style={styles.isoWrap}>
      <View style={styles.isoBadge}>
        <View style={styles.isoInner}>
          <Text style={styles.isoTop}>CERTIFIED</Text>
          <Text style={styles.isoMain}>{clinic.iso.standard}</Text>
          <Text style={styles.isoVersion}>{clinic.iso.version}</Text>
          <Text style={styles.isoBottom}>COMPANY</Text>
        </View>
      </View>
      {clinic.iso.registrationNo ? (
        <Text style={styles.isoReg}>{clinic.iso.registrationNo}</Text>
      ) : null}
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
  const accent = isFit ? GREEN : RED;

  const serial = certificateSerial(certificate.id, certificate.createdAt);
  const issuedOn = certificate.createdAt.toISOString().slice(0, 10);

  const doctorName = certificate.examiningDoctor.split(" (")[0];
  const doctorRole = certificate.examiningDoctor.includes("(")
    ? certificate.examiningDoctor.split("(")[1].replace(")", "")
    : "";

  return (
    <Document
      title={`Medical Fitness Certificate — ${certificate.fullName}`}
      author={clinic.name}
      subject={`Medical fitness certificate ${serial}`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.frame}>
          <View style={styles.innerRule} />
          <Image src={logoDataUrl} style={styles.watermark} />

          {/* Header */}
          <View style={styles.header}>
            <Image src={logoDataUrl} style={styles.logo} />
            <View style={styles.headerCenter}>
              <Text style={styles.clinicName}>{clinic.name.toUpperCase()}</Text>
              <Text style={styles.clinicSub}>{clinic.subtitle}</Text>
              <Text style={styles.clinicMeta}>{clinic.addressLine}</Text>
              <Text style={styles.clinicMeta}>
                {clinic.phone} · {clinic.whatsapp} · {clinic.email}
              </Text>
            </View>
            <IsoBadge />
          </View>

          {/* Title + serial */}
          <View style={styles.titleStrip}>
            <Text style={styles.titleText}>MEDICAL FITNESS CERTIFICATE</Text>
            <View style={styles.serialRow}>
              <Text style={styles.serialText}>
                Certificate No: <Text style={styles.serialValue}>{serial}</Text>
              </Text>
              <Text style={styles.serialText}>
                Issued On: <Text style={styles.serialValue}>{issuedOn}</Text>
              </Text>
            </View>
          </View>

          {/* Candidate Information */}
          <View style={styles.bar}>
            <Text style={styles.barText}>CANDIDATE INFORMATION</Text>
          </View>
          <View style={[styles.section, styles.row]}>
            <View style={styles.infoLeft}>
              <Field label="Full Name" value={certificate.fullName} />
              <Field label="Gender" value={certificate.gender} />
              <Field label="Date of Birth" value={certificate.dateOfBirth} />
              <Field label="Height / Weight" value={`${certificate.height}  /  ${certificate.weight}`} />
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
                  <Text style={{ fontSize: 5.6, color: "#9aa8bd" }}>PHOTO</Text>
                </View>
              )}
              <Text style={styles.photoCaption}>Candidate</Text>
            </View>
          </View>

          {/* Report meta */}
          <View style={styles.bar}>
            <Text style={styles.barText}>REPORT DETAILS</Text>
          </View>
          <View style={[styles.section, styles.row, { paddingVertical: 5 }]}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Field label="Exam Date" value={certificate.examinationDate} />
            </View>
            <View style={{ flex: 1, paddingRight: 8 }}>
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

            <View style={styles.vDivider} />

            {/* Laboratory — two sub-columns so the report stays on one page */}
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
          <View style={styles.remarkBox}>
            <Text style={styles.paragraph}>
              <Text style={{ fontFamily: "Helvetica-Bold" }}>CHEST X-RAY: </Text>
              {med.chestXrayRemark}
            </Text>
            <Text style={[styles.paragraph, styles.paragraphGap]}>
              <Text style={{ fontFamily: "Helvetica-Bold" }}>Dear Sir, </Text>
              mentioned above is the medical examination report of{" "}
              <Text style={{ fontFamily: "Helvetica-Bold" }}>{certificate.fullName}</Text>. The candidate is
              found <Text style={{ fontFamily: "Helvetica-Bold", color: accent }}>{certificate.result}</Text>{" "}
              for the above mentioned profession.
            </Text>
            <Text style={styles.note}>
              NOTE: It should be clearly understood that this {clinic.name.toUpperCase()} card is a medical
              examination record only, and in no way linked to or responsible for any agency or the placement
              of the candidate within India or abroad, or their repatriation for any reason whatsoever.
            </Text>
          </View>

          {/* Push signature block and footer to the bottom of the page */}
          <View style={{ flexGrow: 1 }} />

          {/* Bottom: QR, result stamp, signature */}
          <View style={styles.bottomRow}>
            <View style={styles.qrWrap}>
              <Image src={qrDataUrl} style={styles.qr} />
              <Text style={styles.qrCaption}>Scan to verify this certificate online</Text>
            </View>

            <View style={styles.stampWrap}>
              <View style={[styles.stampOuter, { backgroundColor: accent, borderColor: accent }]}>
                <Text style={styles.stampText}>{certificate.result}</Text>
              </View>
              <Text style={styles.stampSub}>{serial}</Text>
            </View>

            <View style={styles.signatureBlock}>
              <View style={styles.signatureRule} />
              <Text style={styles.signatureName}>{doctorName}</Text>
              {doctorRole ? <Text style={styles.signatureRole}>{doctorRole}</Text> : null}
              <Text style={styles.signatureRole}>{clinic.name}</Text>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              {clinic.website} | {clinic.email} | {clinic.phone}, {clinic.whatsapp}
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
