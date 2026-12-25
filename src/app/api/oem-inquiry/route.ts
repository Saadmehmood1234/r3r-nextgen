import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  THANK_YOU_COOKIE,
  THANK_YOU_COOKIE_OPTIONS,
} from "@/lib/thank-you-cookie";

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

const LABELS: Record<(typeof REQUIRED)[number], string> = {
  name: "Name",
  company: "Company",
  businessType: "Business Type",
  market: "Country / Market",
  email: "Email",
  phone: "Phone / WhatsApp",
  category: "Product Category",
  requirementType: "Requirement Type",
  quantity: "Estimated Quantity",
  message: "Message",
};

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const ALLOWED_EXTENSIONS = new Set([
  ".pdf",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".doc",
  ".docx",
]);

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "",
]);

function sanitizeFilename(raw: string): string {
  const base = raw.split(/[/\\]/).pop() ?? "attachment";
  const cleaned = base.replace(/[^\w.\-() ]+/g, "_").trim();
  return cleaned.slice(0, 120) || "attachment";
}

export async function POST(req: Request) {
  const data = await req.formData();

  // Honeypot spam trap
  if (String(data.get("website") ?? "").trim()) {
    return NextResponse.json({ ok: true });
  }

  for (const key of REQUIRED) {
    const val = String(data.get(key) ?? "").trim();
    if (!val) {
      return NextResponse.json(
        { error: `Missing ${LABELS[key]}` },
        { status: 400 },
      );
    }
    const maxLen = key === "message" ? 4000 : 200;
    if (val.length > maxLen) {
      return NextResponse.json(
        { error: `${LABELS[key]} is too long.` },
        { status: 400 },
      );
    }
  }

  const email = String(data.get("email")).trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const file = data.get("attachment");
  if (file instanceof File && file.size > 0) {
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Attachment must be under 10 MB." },
        { status: 413 },
      );
    }
    const ext = (file.name.match(/(\.[^.]+)$/)?.[1] ?? "").toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext) || !ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          error:
            "Unsupported file type. Please upload PDF, PNG, JPG, WEBP, DOC, or DOCX.",
        },
        { status: 400 },
      );
    }
  }

  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    CONTACT_TO,
    CONTACT_FROM,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    console.error("OEM inquiry: missing SMTP environment variables");
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 500 },
    );
  }

  const values = Object.fromEntries(
    REQUIRED.map((k) => [k, String(data.get(k) ?? "").trim()]),
  ) as Record<(typeof REQUIRED)[number], string>;

  const attachments =
    file instanceof File && file.size > 0
      ? [
          {
            filename: sanitizeFilename(file.name || "attachment"),
            content: Buffer.from(await file.arrayBuffer()),
            contentType: file.type || undefined,
          },
        ]
      : [];

  const port = Number(SMTP_PORT) || 465;

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    const detailRows = REQUIRED.filter((k) => k !== "message").map((k) => [
      LABELS[k],
      values[k],
    ]);

    if (attachments.length > 0) {
      detailRows.push(["Attachment", attachments[0].filename]);
    }

    await transporter.sendMail({
      from: `"R3R NextGen Website" <${CONTACT_FROM || SMTP_USER}>`,
      to: CONTACT_TO,
      replyTo: `"${values.name.replace(/"/g, "")}" <${values.email}>`,
      subject: `[${values.requirementType}] Manufacturing Inquiry from ${values.company} (${values.name})`,
      text:
        detailRows.map(([k, v]) => `${k}: ${v}`).join("\n") +
        `\n\nMessage:\n${values.message}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#1f2a22">
          <h2 style="color:#17361f;margin:0 0 16px">New Manufacturing Inquiry</h2>
          <table style="border-collapse:collapse;width:100%">
            ${detailRows
              .map(
                ([k, v]) =>
                  `<tr><td style="padding:6px 14px 6px 0;color:#5f6b62;white-space:nowrap;vertical-align:top">${escapeHtml(k)}</td><td style="padding:6px 0;font-weight:600">${escapeHtml(v)}</td></tr>`,
              )
              .join("")}
          </table>
          <h3 style="color:#17361f;margin:20px 0 8px">Message</h3>
          <p style="white-space:pre-wrap;line-height:1.6;background:#fdf8f0;padding:14px;border-radius:8px">${escapeHtml(values.message)}</p>
        </div>`,
      attachments,
    });

    const res = NextResponse.json({ ok: true });
    res.cookies.set(
      THANK_YOU_COOKIE,
      "manufacturing",
      THANK_YOU_COOKIE_OPTIONS,
    );
    return res;
  } catch (err) {
    console.error("OEM inquiry: sendMail failed", err);
    return NextResponse.json(
      { error: "Failed to send inquiry. Please try again later." },
      { status: 500 },
    );
  }
}
