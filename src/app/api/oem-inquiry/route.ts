import { NextResponse } from "next/server";

export const runtime = "nodejs";

const REQUIRED = [
  "name",
  "company",
  "businessType",
  "market",
  "email",
  "phone",
  "category",
  "requirementType",
  "quantity",
  "message",
] as const;

export async function POST(req: Request) {
  const data = await req.formData();

  for (const key of REQUIRED) {
    if (!String(data.get(key) ?? "").trim()) {
      return NextResponse.json({ error: `Missing ${key}` }, { status: 400 });
    }
  }
  if (!/^\S+@\S+\.\S+$/.test(String(data.get("email")))) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const file = data.get("attachment");
  if (file instanceof File && file.size > 10 * 1024 * 1024) {
    return NextResponse.json({ error: "File too large" }, { status: 413 });
  }

  // TODO: deliver the inquiry (Resend / Nodemailer / CRM / Google Sheet).
  // Fields: Object.fromEntries(REQUIRED.map((k) => [k, data.get(k)]))
  // Attachment: file instanceof File ? Buffer.from(await file.arrayBuffer()) : null
  console.log(
    "OEM inquiry received:",
    Object.fromEntries(REQUIRED.map((k) => [k, data.get(k)])),
  );

  return NextResponse.json({ ok: true });
}
