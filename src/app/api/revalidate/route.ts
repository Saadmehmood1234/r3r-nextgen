import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

const MAX_AGE_SECONDS = 5 * 60;
const unauthorized = () => new Response("Unauthorized", { status: 401 });

export async function POST(req: Request) {
  const secret = process.env.CMS_WEBHOOK_SECRET;
  if (!secret) return new Response("Not configured", { status: 503 });

  const body = await req.text();
  if (body.length > 10_000) return new Response("Too large", { status: 413 });

  const timestamp = req.headers.get("x-cms-timestamp") ?? "";
  const signature = req.headers.get("x-cms-signature") ?? "";

  if (
    !/^\d{10}$/.test(timestamp) ||
    !(Math.abs(Date.now() / 1000 - Number(timestamp)) <= MAX_AGE_SECONDS)
  ) {
    return unauthorized();
  }

  const expected = Buffer.from(
    `sha256=${createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex")}`,
  );
  const given = Buffer.from(signature);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return unauthorized();
  }

  revalidateTag("cms");
  return Response.json({ revalidated: true });
}
