import { pageMeta } from "@/lib/seo";
import SustainabilityHero from "@/components/pages/quality-sustainability/Hero";
import OurApproach from "@/components/pages/quality-sustainability/OurApproach";
import SustainabilityPillars from "@/components/pages/quality-sustainability/SustainabilityPillars";
import NaturalMaterials from "@/components/pages/quality-sustainability/NaturalMaterials";
import QualityAndSafety from "@/components/pages/quality-sustainability/QualityAndSafety";
import OurManufacturing from "@/components/pages/quality-sustainability/OurManufacturing";
import SustainabilityCta from "@/components/pages/quality-sustainability/SustainabilityCta";

export const metadata = pageMeta(
  "Quality & Sustainability",
  "Our commitment to safe, compliant, sustainable materials and responsible manufacturing.",
  "/quality-sustainability",
);

export default function QualitySustainabilityPage() {
  return (
    <>
      <SustainabilityHero />
      <OurApproach />
      <SustainabilityPillars />
      <NaturalMaterials />
      <QualityAndSafety />
      <OurManufacturing />
      <SustainabilityCta />
    </>
  );
}
