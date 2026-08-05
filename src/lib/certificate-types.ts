export type MedicalExam = {
  visionRightEye: string;
  visionLeftEye: string;
  rightEar: string;
  leftEar: string;
  bloodPressure: string;
  heartRate: string;
  lungs: string;
  abdomen: string;
  hydrocele: string;
  chestXray: string;
  chestXrayRemark: string;
};

export type LabExam = {
  hemoglobin: string;
  bloodGroup: string;
  urea: string;
  creatinine: string;
  bloodSugar: string;
  cbc: string;
  lft: string;
  kft: string;
  mp: string;
  microfilaria: string;
  otherBlood: string;
  urineSugar: string;
  urineAlbumin: string;
  pregnancy: string;
  stoolHelminths: string;
  hiv: string;
  antiHcv: string;
  hbsAg: string;
  vdrl: string;
  tpha: string;
  tuberculosis: string;
  leprosy: string;
  vCholera: string;
};

export type CertificateFormData = {
  fullName: string;
  gender: string;
  height: string;
  weight: string;
  dateOfBirth: string;
  nationality: string;
  postAppliedFor: string;
  country: string;
  photo: string;
  passportNo: string;
  passportPlaceOfIssue: string;
  passportDateOfExpiry: string;
  result: string;
  examinationDate: string;
  expiryDate: string;
  reference: string;
  examiningDoctor: string;
  medicalExam: MedicalExam;
  labExam: LabExam;
};

export const examiningDoctors = [
  { value: "Dr. R. Alam (General Physician, B.A.M.S., EMT)", label: "Dr. R. Alam — General Physician" },
  { value: "Dr. R. N. Mishra (Physician & Surgeon, B.A.M.S.)", label: "Dr. R. N. Mishra — Physician & Surgeon" },
  { value: "Dr. Shashi Raman (General Physician & Critical Care, MBBS, MD, CU)", label: "Dr. Shashi Raman — General Physician & Critical Care" },
];

export const defaultMedicalExam: MedicalExam = {
  visionRightEye: "6/6",
  visionLeftEye: "6/6",
  rightEar: "NAD",
  leftEar: "NAD",
  bloodPressure: "",
  heartRate: "",
  lungs: "NAD",
  abdomen: "NAD",
  hydrocele: "NAD",
  chestXray: "Normal",
  chestXrayRemark:
    "The visualized lung fields, aorta, mediastinum and C.P. angle are clear. Not suffering from Tuberculosis.",
};

export const defaultLabExam: LabExam = {
  hemoglobin: "",
  bloodGroup: "",
  urea: "",
  creatinine: "",
  bloodSugar: "",
  cbc: "NAD",
  lft: "NAD",
  kft: "NAD",
  mp: "Not Detected",
  microfilaria: "Not Detected",
  otherBlood: "Not Detected",
  urineSugar: "NIL",
  urineAlbumin: "NIL",
  pregnancy: "Not Applicable",
  stoolHelminths: "Not Detected",
  hiv: "Negative",
  antiHcv: "Negative",
  hbsAg: "Negative",
  vdrl: "Non Reactive",
  tpha: "Non Reactive",
  tuberculosis: "Negative",
  leprosy: "Negative",
  vCholera: "Not Detected",
};

export const defaultCertificateForm: CertificateFormData = {
  fullName: "",
  gender: "Male",
  height: "",
  weight: "",
  dateOfBirth: "",
  nationality: "Indian",
  postAppliedFor: "",
  country: "",
  photo: "",
  passportNo: "",
  passportPlaceOfIssue: "",
  passportDateOfExpiry: "",
  result: "FIT",
  examinationDate: "",
  expiryDate: "",
  reference: "",
  examiningDoctor: examiningDoctors[0].value,
  medicalExam: defaultMedicalExam,
  labExam: defaultLabExam,
};
