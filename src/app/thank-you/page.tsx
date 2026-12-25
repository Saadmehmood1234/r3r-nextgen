import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { ThankYouHero } from "@/components/pages/thank-you/ThankYouHero";
import { THANK_YOU_COOKIE } from "@/lib/thank-you-cookie";

export const metadata: Metadata = {
  title: "Thank You",
  description:
    "Thank you for reaching out to R3R NextGen. Our team has received your message.",
  robots: { index: false, follow: true },
};

export default async function ThankYouPage() {
  const cookieStore = await cookies();
  const source = cookieStore.get(THANK_YOU_COOKIE)?.value;

  if (source !== "contact" && source !== "manufacturing") {
    redirect("/");
  }

  return <ThankYouHero />;
}
