import CustomisationBranding from "@/components/pages/oem-white-label/Customisationbranding";
import OemHero from "@/components/pages/oem-white-label/Hero";
import InquiryForm from "@/components/pages/oem-white-label/Inquiryform";
import ManufacturingCapability from "@/components/pages/oem-white-label/Manufacturingcapability";
import OemCta from "@/components/pages/oem-white-label/Oemcta";
import OemProcess from "@/components/pages/oem-white-label/Oemprocess";
import OfferCards from "@/components/pages/oem-white-label/Offercards";
import PrivateLabelQuality from "@/components/pages/oem-white-label/Privatelabelquality";
import WhatWeManufacture from "@/components/pages/oem-white-label/Whatwemanufacture";
import WhoWeWorkWith from "@/components/pages/oem-white-label/Whoweworkwith";
import WhyPartnerOem from "@/components/pages/oem-white-label/Whypartneroem";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OEM & White Label Manufacturing | R3R NextGen",
  description:
    "OEM and white label manufacturing of wooden toys and children's furniture. Custom product development, private labelling, branded packaging and export-ready supply from R3R NextGen.",
};

export default function OemWhiteLabelPage() {
  return (
    <>
      <OemHero />
      <OfferCards />
      <WhyPartnerOem />
      <WhatWeManufacture />
      <OemProcess />
      <CustomisationBranding />
      <PrivateLabelQuality />
      <ManufacturingCapability />
      <WhoWeWorkWith />
      <InquiryForm />
      <OemCta />
    </>
  );
}