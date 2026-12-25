import { pageMeta } from "@/lib/seo";
import GlobalSupplyHero from "@/components/pages/global-supply/Hero";
import PackagingAndPresence from "@/components/pages/global-supply/PackagingAndPresence";
import SupplyProcess from "@/components/pages/global-supply/SupplyProcess";
import CapabilitiesAndLogistics from "@/components/pages/global-supply/CapabilitiesAndLogistics";
import GlobalSupplyCta from "@/components/pages/global-supply/GlobalSupplyCta";

export const metadata = pageMeta(
  "Global Supply",
  "Export-ready wooden toys and children's furniture delivered from India to global markets with reliable logistics and flexible supply capabilities.",
  "/global-supply",
);

export default function GlobalSupplyPage() {
  return (
    <>
      <GlobalSupplyHero />
      <PackagingAndPresence />
      <SupplyProcess />
      <CapabilitiesAndLogistics />
      <GlobalSupplyCta />
    </>
  );
}
