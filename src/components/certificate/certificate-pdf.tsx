/* eslint-disable jsx-a11y/alt-text */
import { Document, Page, View, Text, Image, StyleSheet, Svg, Circle, Ellipse, Line, Path, G } from "@react-pdf/renderer";
import type { Certificate } from "@/db/schema";
import { clinic, certificateSerial } from "@/lib/clinic";

const GN = "#1a5929";      // dark green – section bars
const BLUE = "#1565c0";    // blue – clinic name + FIT
const RED = "#b71c1c";     // red – subtitle + UNFIT
const DARK = "#000000";
const GRAY = "#555555";
const BORDER = "#999999";
const BG_ROW = "#f2f8f2";  // very light green tint for alternating rows
const WHITE = "#ffffff";

const T = 0.5; // thin border

const styles = StyleSheet.create({
  page: {
    padding: 8,
    fontSize: 7.5,
    fontFamily: "Helvetica",
    color: DARK,
    backgroundColor: WHITE,
  },
  frame: {
    border: `2pt solid ${DARK}`,
    flexGrow: 1,
    flexDirection: "column",
  },

  /* ── HEADER ── */
  header: {
    flexDirection: "row",
    alignItems: "center",
    borderBottom: `2pt solid ${DARK}`,
    paddingVertical: 5,
    paddingHorizontal: 6,
    backgroundColor: WHITE,
  },
  logo: { width: 62, height: 56, objectFit: "contain" },
  headerCenter: { flex: 1, alignItems: "center", paddingHorizontal: 4 },
  clinicName: { fontSize: 20, fontFamily: "Helvetica-Bold", color: BLUE, letterSpacing: 0.3 },
  clinicSub: { fontSize: 11, fontFamily: "Helvetica-Bold", color: RED, marginTop: 1 },
  clinicMeta: { fontSize: 6.4, color: GRAY, marginTop: 2, textAlign: "center" },

  /* ISO badge */
  isoWrap: { width: 58, alignItems: "center", justifyContent: "center" },

  /* ── SECTION BARS ── */
  bar: {
    backgroundColor: GN,
    paddingVertical: 2.5,
    paddingHorizontal: 6,
    alignItems: "center",
    borderTop: `${T}pt solid ${BORDER}`,
    borderBottom: `${T}pt solid ${BORDER}`,
  },
  barText: { color: WHITE, fontFamily: "Helvetica-Bold", fontSize: 8, letterSpacing: 0.8 },

  splitBarWrap: { flexDirection: "row" },
  splitBar: {
    flex: 1,
    backgroundColor: GN,
    paddingVertical: 2.5,
    alignItems: "center",
    borderTop: `${T}pt solid ${BORDER}`,
    borderBottom: `${T}pt solid ${BORDER}`,
  },

  /* ── CANDIDATE TABLE ── */
  candidateWrap: { flexDirection: "row", borderBottom: `${T}pt solid ${BORDER}` },
  candidateFields: { flex: 1 },
  photoCell: {
    width: 84,
    alignItems: "center",
    justifyContent: "center",
    borderLeft: `${T}pt solid ${BORDER}`,
    paddingVertical: 4,
    paddingHorizontal: 3,
  },
  photo: { width: 74, height: 88, objectFit: "cover", border: `${T}pt solid ${BORDER}` },
  photoPlaceholder: {
    width: 74, height: 88,
    border: `1pt dashed ${BORDER}`,
    alignItems: "center", justifyContent: "center",
  },
  photoLabel: { fontSize: 5.5, color: GRAY, textAlign: "center", marginTop: 2 },

  tRow: {
    flexDirection: "row",
    borderBottom: `${T}pt solid ${BORDER}`,
    minHeight: 14,
  },
  tRowAlt: { backgroundColor: BG_ROW },
  tCell: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 2,
    paddingHorizontal: 4,
    borderRight: `${T}pt solid ${BORDER}`,
  },
  tCellFull: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 2,
    paddingHorizontal: 4,
    borderRight: `${T}pt solid ${BORDER}`,
  },
  tLbl: { fontFamily: "Helvetica-Bold", fontSize: 7, color: DARK, width: 78 },
  tVal: { flex: 1, fontSize: 7, color: DARK },
  tLblWide: { fontFamily: "Helvetica-Bold", fontSize: 7.5, color: DARK },

  /* ── REPORT ROW ── */
  reportRow: {
    flexDirection: "row",
    borderBottom: `${T}pt solid ${BORDER}`,
    minHeight: 14,
  },
  reportCell: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 2,
    paddingHorizontal: 4,
    borderRight: `${T}pt solid ${BORDER}`,
  },

  /* ── EXAM COLUMNS ── */
  examWrap: { flexDirection: "row", flexGrow: 1 },
  examCol: { flex: 1, borderRight: `${T}pt solid ${BORDER}` },
  examSubBar: {
    backgroundColor: "#e8f5e9",
    paddingVertical: 1.5,
    paddingHorizontal: 4,
    borderBottom: `${T}pt solid ${BORDER}`,
    borderTop: `${T}pt solid ${BORDER}`,
  },
  examSubBarText: { fontFamily: "Helvetica-Bold", fontSize: 6.8, color: GN },
  examRow: {
    flexDirection: "row",
    borderBottom: `${T}pt solid #e0e0e0`,
    minHeight: 12,
  },
  examLbl: {
    flex: 1.3,
    paddingVertical: 1.5,
    paddingHorizontal: 4,
    fontSize: 7,
    color: DARK,
    borderRight: `${T}pt solid #e0e0e0`,
  },
  examVal: {
    flex: 1,
    paddingVertical: 1.5,
    paddingHorizontal: 4,
    fontFamily: "Helvetica-Bold",
    fontSize: 7,
    color: DARK,
  },

  /* column type/results sub-header */
  examColHeader: {
    flexDirection: "row",
    borderBottom: `${T}pt solid ${BORDER}`,
    backgroundColor: "#d4edda",
  },
  examColHdrLbl: {
    flex: 1.3,
    paddingVertical: 2,
    paddingHorizontal: 4,
    fontFamily: "Helvetica-Bold",
    fontSize: 6.8,
    color: GN,
    borderRight: `${T}pt solid ${BORDER}`,
  },
  examColHdrVal: {
    flex: 1,
    paddingVertical: 2,
    paddingHorizontal: 4,
    fontFamily: "Helvetica-Bold",
    fontSize: 6.8,
    color: GN,
  },

  /* ── REMARKS ── */
  remarks: {
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderTop: `${T}pt solid ${BORDER}`,
    borderBottom: `${T}pt solid ${BORDER}`,
  },
  remarkText: { fontSize: 7.5, lineHeight: 1.4, color: DARK },
  remarkGap: { marginTop: 3 },

  /* ── BOTTOM ROW ── */
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderTop: `${T}pt solid ${BORDER}`,
  },
  qrWrap: { alignItems: "center" },
  qr: { width: 62, height: 62 },
  qrCaption: { fontSize: 5, color: GRAY, marginTop: 2, textAlign: "center" },

  resultText: { fontSize: 26, fontFamily: "Helvetica-Bold", textAlign: "center" },
  stampImg: { width: 72, height: 72, objectFit: "contain" },
  signatureImg: { width: 110, height: 68, objectFit: "contain" },

  /* ── NOTE ── */
  noteWrap: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderTop: `${T}pt solid ${BORDER}`,
  },
  noteText: {
    fontSize: 6.2,
    color: GRAY,
    lineHeight: 1.35,
    textAlign: "justify",
  },

  /* ── FOOTER ── */
  footer: {
    backgroundColor: GN,
    paddingVertical: 5,
    paddingHorizontal: 8,
    alignItems: "center",
  },
  footerText: { color: WHITE, fontSize: 7, fontFamily: "Helvetica-Bold", textAlign: "center" },
  footerSub: { color: "#a8e37f", fontSize: 6.2, textAlign: "center", marginTop: 1.5 },
});

function IsoBadge() {
  if (!clinic.iso.enabled) return <View style={styles.isoWrap} />;
  const CX = 100, CY = 100;
  const ISO_BLUE = "#1060b8";
  return (
    <View style={styles.isoWrap}>
      <Svg viewBox="0 0 200 200" width={56} height={56}>
        {/* White backing */}
        <Circle cx={CX} cy={CY} r={99} fill="white" />
        {/* Blue fill */}
        <Circle cx={CX} cy={CY} r={95} fill={ISO_BLUE} />
        {/* Outer white stroke */}
        <Circle cx={CX} cy={CY} r={94} fill="none" stroke="white" strokeWidth={3} />
        {/* Inner white ring */}
        <Circle cx={CX} cy={CY} r={71} fill="none" stroke="white" strokeWidth={2.5} />

        {/* Globe — outer circle */}
        <Circle cx={CX} cy={88} r={33} fill="none" stroke="white" strokeWidth={1.8} />
        {/* Globe — equator */}
        <Line x1={CX - 33} y1={88} x2={CX + 33} y2={88} stroke="white" strokeWidth={1.4} />
        {/* Globe — vertical meridian */}
        <Line x1={CX} y1={55} x2={CX} y2={121} stroke="white" strokeWidth={1.4} />
        {/* Globe — latitude belt (middle ellipse) */}
        <Ellipse cx={CX} cy={88} rx={33} ry={13} fill="none" stroke="white" strokeWidth={1.4} />
        {/* Globe — upper latitude */}
        <Line x1={CX - 26} y1={70} x2={CX + 26} y2={70} stroke="white" strokeWidth={0.9} />
        {/* Globe — lower latitude */}
        <Line x1={CX - 26} y1={106} x2={CX + 26} y2={106} stroke="white" strokeWidth={0.9} />

        {/* CERTIFIED — top arc area */}
        <Text x={CX} y={24} textAnchor="middle" fill="white" fontSize={13.5}
          fontFamily="Helvetica-Bold" letterSpacing={2.2}>CERTIFIED</Text>

        {/* ISO — large */}
        <Text x={CX} y={122} textAnchor="middle" fill="white" fontSize={46}
          fontFamily="Helvetica-Bold">ISO</Text>

        {/* 9001:2015 */}
        <Text x={CX} y={140} textAnchor="middle" fill="white" fontSize={14.5}
          fontFamily="Helvetica-Bold">9001:2015</Text>

        {/* COMPANY — bottom arc area */}
        <Text x={CX} y={182} textAnchor="middle" fill="white" fontSize={13.5}
          fontFamily="Helvetica-Bold" letterSpacing={2.2}>COMPANY</Text>
      </Svg>
    </View>
  );
}

function Row2(props: {
  l1: string; v1: string;
  l2: string; v2: string;
  alt?: boolean;
  v2Color?: string;
}) {
  const base = [styles.tRow, props.alt ? styles.tRowAlt : {}];
  return (
    <View style={base}>
      <View style={styles.tCell}>
        <Text style={styles.tLbl}>{props.l1}</Text>
        <Text style={styles.tVal}>{props.v1 || "-"}</Text>
      </View>
      <View style={[styles.tCell, { borderRight: 0 }]}>
        <Text style={styles.tLbl}>{props.l2}</Text>
        <Text style={[styles.tVal, props.v2Color ? { color: props.v2Color, fontFamily: "Helvetica-Bold" } : {}]}>
          {props.v2 || "-"}
        </Text>
      </View>
    </View>
  );
}

function PassportHeaderRow() {
  return (
    <View style={[styles.tRow, styles.tRowAlt]}>
      <View style={[styles.tCellFull, { flex: 1, borderRight: 0 }]}>
        <Text style={styles.tLblWide}>Passport Details</Text>
      </View>
    </View>
  );
}

function ExamRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.examRow}>
      <Text style={styles.examLbl}>{label}</Text>
      <Text style={styles.examVal}>{value || "-"}</Text>
    </View>
  );
}

function SubBar({ label }: { label: string }) {
  return (
    <View style={styles.examSubBar}>
      <Text style={styles.examSubBarText}>{label}</Text>
    </View>
  );
}

export function CertificatePDF({
  certificate,
  qrDataUrl,
  logoDataUrl,
  stampClinicDataUrl,
  signatureDataUrl,
}: {
  certificate: Certificate;
  qrDataUrl: string;
  logoDataUrl: string;
  stampClinicDataUrl: string;
  signatureDataUrl: string;
}) {
  const med = certificate.medicalExam;
  const lab = certificate.labExam;
  const isFit = certificate.result === "FIT";
  const resultColor = isFit ? BLUE : RED;

  const serial = certificateSerial(certificate.id, certificate.createdAt);

  return (
    <Document
      title={`Medical Fitness Certificate — ${certificate.fullName}`}
      author={clinic.name}
      subject={`Medical fitness certificate ${serial}`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.frame}>

          {/* ── HEADER ── */}
          <View style={styles.header}>
            <Image src={logoDataUrl} style={styles.logo} />
            <View style={styles.headerCenter}>
              <Text style={styles.clinicName}>{clinic.name.toUpperCase()}</Text>
              <Text style={styles.clinicSub}>{clinic.subtitle.toUpperCase()}</Text>
              <Text style={styles.clinicMeta}>{clinic.addressLine}</Text>
              <Text style={styles.clinicMeta}>
                {clinic.phone}  |  {clinic.whatsapp}  |  {clinic.email}
              </Text>
            </View>
            <IsoBadge />
          </View>

          {/* ── CANDIDATE INFORMATION ── */}
          <View style={styles.bar}>
            <Text style={styles.barText}>CANDIDATE INFORMATION</Text>
          </View>

          <View style={styles.candidateWrap}>
            <View style={styles.candidateFields}>
              <Row2 l1="Full Name" v1={certificate.fullName} l2="Gender" v2={certificate.gender} />
              <Row2 l1="Height" v1={certificate.height} l2="Weight" v2={certificate.weight} alt />
              <Row2 l1="Date of Birth" v1={certificate.dateOfBirth} l2="Nationality" v2={certificate.nationality} />
              <Row2 l1="Post Applied For" v1={certificate.postAppliedFor} l2="Place of Country" v2={certificate.country} alt />
              <PassportHeaderRow />
              <Row2 l1="Passport No." v1={certificate.passportNo} l2="Place of Issue" v2={certificate.passportPlaceOfIssue} />
              <Row2
                l1="Date of Expiry"
                v1={certificate.passportDateOfExpiry}
                l2="Result"
                v2={certificate.result}
                v2Color={resultColor}
                alt
              />
            </View>
            <View style={styles.photoCell}>
              {certificate.photo ? (
                <Image src={certificate.photo} style={styles.photo} />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <Text style={{ fontSize: 6, color: GRAY }}>PHOTO</Text>
                </View>
              )}
              <Text style={styles.photoLabel}>Candidate Photo</Text>
            </View>
          </View>

          {/* ── REPORT ── */}
          <View style={styles.bar}>
            <Text style={styles.barText}>REPORT</Text>
          </View>

          <View style={styles.reportRow}>
            <View style={styles.reportCell}>
              <Text style={styles.tLbl}>EXAMINATION DATE</Text>
              <Text style={[styles.tVal, { fontFamily: "Helvetica-Bold" }]}>{certificate.examinationDate}</Text>
            </View>
            <View style={styles.reportCell}>
              <Text style={styles.tLbl}>EXPIRY DATE</Text>
              <Text style={[styles.tVal, { fontFamily: "Helvetica-Bold" }]}>{certificate.expiryDate}</Text>
            </View>
            <View style={[styles.reportCell, { borderRight: 0 }]}>
              <Text style={styles.tLbl}>REFRENCE</Text>
              <Text style={[styles.tVal, { fontFamily: "Helvetica-Bold" }]}>{certificate.reference || "-"}</Text>
            </View>
          </View>

          {/* ── MEDICAL / LABORATORY HEADERS ── */}
          <View style={styles.splitBarWrap}>
            <View style={[styles.splitBar, { borderRight: `1pt solid ${WHITE}` }]}>
              <Text style={styles.barText}>MEDICAL EXAMINATION</Text>
            </View>
            <View style={styles.splitBar}>
              <Text style={styles.barText}>LABORATORY EXAMINATION</Text>
            </View>
          </View>

          {/* column sub-headers */}
          <View style={styles.splitBarWrap}>
            <View style={[styles.examCol, { borderRight: `1pt solid ${BORDER}` }]}>
              <View style={styles.examColHeader}>
                <Text style={styles.examColHdrLbl}>TYPE OF EXAMINATION</Text>
                <Text style={styles.examColHdrVal}>RESULTS</Text>
              </View>
            </View>
            <View style={styles.examCol}>
              <View style={styles.examColHeader}>
                <Text style={styles.examColHdrLbl}>TYPE OF LAB INVESTIGATION</Text>
                <Text style={styles.examColHdrVal}>RESULTS</Text>
              </View>
            </View>
          </View>

          {/* ── EXAM DATA ── */}
          <View style={styles.examWrap}>

            {/* MEDICAL COLUMN */}
            <View style={styles.examCol}>
              <SubBar label="EYES" />
              <ExamRow label="Vision Right Eye" value={med.visionRightEye} />
              <ExamRow label="Vision Left Eye" value={med.visionLeftEye} />

              <SubBar label="EAR" />
              <ExamRow label="Right Ear" value={med.rightEar} />
              <ExamRow label="Left Ear" value={med.leftEar} />

              <SubBar label="SYSTEMATIC EXAM" />
              <ExamRow label="Blood Pressure" value={med.bloodPressure} />
              <ExamRow label="Heart Rate" value={med.heartRate} />
              <ExamRow label="Lungs" value={med.lungs} />
              <ExamRow label="Abdomen" value={med.abdomen} />
              <ExamRow label="Hydrocele" value={med.hydrocele} />

              <SubBar label="CHEST X-RAY" />
              <ExamRow label="Chest X-Ray" value={med.chestXray} />

              <SubBar label="URINE" />
              <ExamRow label="Sugar" value={lab.urineSugar} />
              <ExamRow label="Albumin" value={lab.urineAlbumin} />

              <SubBar label="PREGNANCY" />
              <ExamRow label="Pregnancy" value={lab.pregnancy} />

              <SubBar label="STOOL" />
              <ExamRow label="Helminths" value={lab.stoolHelminths} />
              <ExamRow label="V.Cholera" value={lab.vCholera} />
            </View>

            {/* LABORATORY COLUMN */}
            <View style={styles.examCol}>
              <SubBar label="BLOOD" />
              <ExamRow label="Haemoglobin" value={lab.hemoglobin} />
              <ExamRow label="Blood Group" value={lab.bloodGroup} />
              <ExamRow label="Urea" value={lab.urea} />
              <ExamRow label="Cretinine" value={lab.creatinine} />
              <ExamRow label="Blood Sugar" value={lab.bloodSugar} />
              <ExamRow label="CBC" value={lab.cbc} />
              <ExamRow label="L.F.T" value={lab.lft} />
              <ExamRow label="K.F.T" value={lab.kft} />
              <ExamRow label="M.P." value={lab.mp} />
              <ExamRow label="Micro filaria" value={lab.microfilaria} />
              <ExamRow label="Others" value={lab.otherBlood} />

              <SubBar label="SEROLOGY ELISA" />
              <ExamRow label="HIV" value={lab.hiv} />
              <ExamRow label="Anti HCV" value={lab.antiHcv} />
              <ExamRow label="HBsAg" value={lab.hbsAg} />
              <ExamRow label="VDRL" value={lab.vdrl} />
              <ExamRow label="TPHA" value={lab.tpha} />
              <ExamRow label="Tuberculosis" value={lab.tuberculosis} />
              <ExamRow label="Leprosy" value={lab.leprosy} />
            </View>
          </View>

          {/* ── REMARKS ── */}
          <View style={styles.remarks}>
            <Text style={styles.remarkText}>
              <Text style={{ fontFamily: "Helvetica-Bold" }}>CHEST X-RAY:- </Text>
              {med.chestXrayRemark}
            </Text>
            <Text style={[styles.remarkText, styles.remarkGap]}>
              Dear Sir, mentioned above is the medical{" "}
              <Text style={{ fontFamily: "Helvetica-Bold" }}>
                {certificate.fullName}
              </Text>{"  "}
              <Text style={{ fontFamily: "Helvetica-Bold", color: resultColor }}>
                {certificate.result}
              </Text>
              {"  "}for the above mentioned profession.
            </Text>
          </View>

          {/* spacer to push bottom up */}
          <View style={{ flexGrow: 1 }} />

          {/* ── BOTTOM ROW ── */}
          <View style={styles.bottomRow}>
            <View style={styles.qrWrap}>
              <Image src={qrDataUrl} style={styles.qr} />
              <Text style={styles.qrCaption}>Scan to verify</Text>
              <Text style={[styles.qrCaption, { marginTop: 1 }]}>{serial}</Text>
            </View>

            <Text style={[styles.resultText, { color: resultColor }]}>
              {certificate.result}
            </Text>

            <Image src={stampClinicDataUrl} style={styles.stampImg} />

            <Image src={signatureDataUrl} style={styles.signatureImg} />
          </View>

          {/* ── NOTE ── */}
          <View style={styles.noteWrap}>
            <Text style={styles.noteText}>
              <Text style={{ fontFamily: "Helvetica-Bold" }}>NOTE: </Text>
              It should be clearly understood that this {clinic.name.toUpperCase()} card is a medical
              examination record only, and in no way linked to or responsible for any agency or the
              placement of the candidate within India or abroad, or their repatriation for any reason
              whatsoever.
            </Text>
          </View>

          {/* ── FOOTER ── */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Address: {clinic.addressLine}
            </Text>
            <Text style={styles.footerSub}>
              {clinic.website}  |  {clinic.email}  |  {clinic.phone}
            </Text>
          </View>

        </View>
      </Page>
    </Document>
  );
}
