import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const certificates = sqliteTable("certificates", {
  id: text("id").primaryKey(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),

  // Candidate information
  fullName: text("full_name").notNull(),
  gender: text("gender").notNull(),
  height: text("height").notNull(),
  weight: text("weight").notNull(),
  dateOfBirth: text("date_of_birth").notNull(),
  nationality: text("nationality").notNull(),
  postAppliedFor: text("post_applied_for").notNull(),
  country: text("country").notNull(),
  photo: text("photo"), // base64 data URL, optional

  // Passport details
  passportNo: text("passport_no").notNull(),
  passportPlaceOfIssue: text("passport_place_of_issue").notNull(),
  passportDateOfExpiry: text("passport_date_of_expiry").notNull(),

  // Report meta
  result: text("result").notNull(), // "FIT" | "UNFIT"
  examinationDate: text("examination_date").notNull(),
  expiryDate: text("expiry_date").notNull(),
  reference: text("reference"),
  examiningDoctor: text("examining_doctor").notNull(),

  // Medical examination (JSON-encoded)
  medicalExam: text("medical_exam", { mode: "json" }).notNull().$type<{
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
  }>(),

  // Laboratory examination (JSON-encoded)
  labExam: text("lab_exam", { mode: "json" }).notNull().$type<{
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
  }>(),
});

export type Certificate = typeof certificates.$inferSelect;
export type NewCertificate = typeof certificates.$inferInsert;
