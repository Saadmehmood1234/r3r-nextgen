import { pageMeta } from "@/lib/seo";
import WhiteLabelHero from "@/components/pages/white-label/Hero";
import WhatIsWhiteLabel from "@/components/pages/white-label/WhatIsWhiteLabel";
import WhiteLabelProcess from "@/components/pages/white-label/WhiteLabelProcess";
import WhiteLabelServices from "@/components/pages/white-label/WhiteLabelServices";
import WhyWhiteLabel from "@/components/pages/white-label/WhyWhiteLabel";
import WhiteLabelCta from "@/components/pages/white-label/WhiteLabelCta";

export const metadata = pageMeta(
  "White Label Manufacturing",
  "Ready-to-market wooden toys and children's furniture manufactured under your brand with customized packaging and scalable supply.",
  "/manufacturing/white-label",
);

export default function WhiteLabelPage() {
  return (
    <>
      <WhiteLabelHero />
      <WhatIsWhiteLabel />
      <WhiteLabelProcess />
      <WhiteLabelServices />
      <WhyWhiteLabel />
      <WhiteLabelCta />
    </>
  );
}
