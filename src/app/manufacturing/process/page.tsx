import { pageMeta } from "@/lib/seo";
import ProcessHero from "@/components/pages/manufacturing-process/Hero";
import WhyPartnerOem from "@/components/pages/oem-white-label/Whypartneroem";
import WhatWeManufacture from "@/components/pages/oem-white-label/Whatwemanufacture";
import OemProcess from "@/components/pages/oem-white-label/Oemprocess";
import CustomisationBranding from "@/components/pages/oem-white-label/Customisationbranding";
import ManufacturingCapability from "@/components/pages/oem-white-label/Manufacturingcapability";
import WhoWeWorkWith from "@/components/pages/oem-white-label/Whoweworkwith";
import InquiryForm from "@/components/pages/oem-white-label/Inquiryform";

export const metadata = pageMeta(
  "Manufacturing Process",
  "Explore R3R NextGen's end-to-end wooden toy and children's furniture manufacturing process, capabilities, customisation, quality standards and inquiry form.",
  "/manufacturing/process",
);

export default function ManufacturingProcessPage() {
  return (
    <>
      <ProcessHero />
      <WhyPartnerOem />
      <WhatWeManufacture />
      <OemProcess
        title={
          <>
            Our <span className="text-leaf">Manufacturing</span>{" "}
            <span className="text-ember">Process</span>
          </>
        }
      />
      <CustomisationBranding />
      <ManufacturingCapability />
      <WhoWeWorkWith />
      <InquiryForm />
    </>
  );
}
