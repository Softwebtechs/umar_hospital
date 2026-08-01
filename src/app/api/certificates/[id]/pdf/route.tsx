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

let cachedLogo: string | null = null;

async function getLogoDataUrl() {
  if (!cachedLogo) {
    const bytes = await readFile(path.join(process.cwd(), "public", "images", "umar-logo.jpg"));
    cachedLogo = `data:image/jpeg;base64,${bytes.toString("base64")}`;
  }
  return cachedLogo;
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [certificate] = await db.select().from(certificates).where(eq(certificates.id, id));

  if (!certificate) {
    return NextResponse.json({ error: "Certificate not found" }, { status: 404 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const verifyUrl = `${baseUrl}/verify/${id}`;

  const [qrDataUrl, logoDataUrl] = await Promise.all([
    QRCode.toDataURL(verifyUrl, { margin: 1, width: 300 }),
    getLogoDataUrl(),
  ]);

  const buffer = await renderToBuffer(
    <CertificatePDF certificate={certificate} qrDataUrl={qrDataUrl} logoDataUrl={logoDataUrl} />
  );

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${certificate.fullName.replace(/\s+/g, "_")}_certificate.pdf"`,
    },
  });
}
