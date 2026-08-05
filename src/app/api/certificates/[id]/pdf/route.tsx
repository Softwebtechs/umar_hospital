import { NextRequest, NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import QRCode from "qrcode";
import { eq } from "drizzle-orm";
import { readFile } from "fs/promises";
import path from "path";
import { db } from "@/db";
import { certificates } from "@/db/schema";
import { CertificatePDF } from "@/components/certificate/certificate-pdf";

export const runtime = "nodejs";

type ImageCache = { logo: string | null; clinic: string | null; signature: string | null; isoBadge: string | null };
const cache: ImageCache = { logo: null, clinic: null, signature: null, isoBadge: null };

async function dataUrl(file: string, mime: string) {
  const bytes = await readFile(path.join(process.cwd(), "public", "images", file));
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

async function getImages() {
  if (!cache.logo) cache.logo = await dataUrl("umar-logo.jpg", "image/jpeg");
  if (!cache.clinic) cache.clinic = await dataUrl("stamp-clinic.png", "image/png");
  if (!cache.signature) cache.signature = await dataUrl("signature-doctor.png", "image/png");
  if (!cache.isoBadge) cache.isoBadge = await dataUrl("iso-badge.png", "image/png");
  return { logo: cache.logo!, clinic: cache.clinic!, signature: cache.signature!, isoBadge: cache.isoBadge! };
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [certificate] = await db.select().from(certificates).where(eq(certificates.id, id));

  if (!certificate) {
    return NextResponse.json({ error: "Certificate not found" }, { status: 404 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const verifyUrl = `${baseUrl}/verify/${id}`;

  const [qrDataUrl, images] = await Promise.all([
    QRCode.toDataURL(verifyUrl, { margin: 1, width: 200 }),
    getImages(),
  ]);

  const buffer = await renderToBuffer(
    <CertificatePDF
      certificate={certificate}
      qrDataUrl={qrDataUrl}
      logoDataUrl={images.logo}
      stampClinicDataUrl={images.clinic}
      signatureDataUrl={images.signature}
      isoBadgeDataUrl={images.isoBadge}
    />
  );

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${certificate.fullName.replace(/\s+/g, "_")}_certificate.pdf"`,
    },
  });
}
