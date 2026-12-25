import { pageMeta } from "@/lib/seo";
import OemHeroSection from "@/components/pages/oem/Hero";
import WhatIsOem from "@/components/pages/oem/WhatIsOem";
import OemProcessSteps from "@/components/pages/oem/OemProcessSteps";
import OemServices from "@/components/pages/oem/OemServices";
import WhyOem from "@/components/pages/oem/WhyOem";
import OemBottomCta from "@/components/pages/oem/OemBottomCta";

export const metadata = pageMeta(
  "OEM Manufacturing",
  "End-to-end custom OEM manufacturing of wooden toys and children's furniture. From product development and prototyping to scalable production and export.",
  "/manufacturing/oem",
);

export default function OemManufacturingPage() {
  return (
    <>
      <OemHeroSection />
      <WhatIsOem />
      <OemProcessSteps />
      <OemServices />
      <WhyOem />
      <OemBottomCta />
    </>
  );
}
