import type { Metadata } from "next";

import { NotFoundHero } from "@/components/pages/not-found/NotFoundHero";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "Oops! This piece went missing. The page you requested could not be found on R3R NextGen.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundHero />;
}
