import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { db } from "@/db";
import { certificates } from "@/db/schema";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const body = await request.json();

  const requiredFields = [
    "fullName",
    "gender",
    "height",
    "weight",
    "dateOfBirth",
    "nationality",
    "postAppliedFor",
    "country",
    "passportNo",
    "passportPlaceOfIssue",
    "passportDateOfExpiry",
    "result",
    "examinationDate",
    "expiryDate",
    "examiningDoctor",
  ];

  for (const field of requiredFields) {
    if (!body[field]) {
      return NextResponse.json({ error: `Missing field: ${field}` }, { status: 400 });
    }
  }

  const id = nanoid(14);

  await db.insert(certificates).values({
    id,
    createdAt: new Date(),
    fullName: body.fullName,
    gender: body.gender,
    height: body.height,
    weight: body.weight,
    dateOfBirth: body.dateOfBirth,
    nationality: body.nationality,
    postAppliedFor: body.postAppliedFor,
    country: body.country,
    photo: body.photo || null,
    passportNo: body.passportNo,
    passportPlaceOfIssue: body.passportPlaceOfIssue,
    passportDateOfExpiry: body.passportDateOfExpiry,
    result: body.result,
    examinationDate: body.examinationDate,
    expiryDate: body.expiryDate,
    reference: body.reference || null,
    examiningDoctor: body.examiningDoctor,
    medicalExam: body.medicalExam,
    labExam: body.labExam,
  });

  return NextResponse.json({ ok: true, id });
}
