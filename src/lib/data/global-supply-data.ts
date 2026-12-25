import type { Item } from "@/lib/site";

export const globalHeroFeatures: Item[] = [
  {
    icon: "globe",
    title: "Global Market Reach",
    text: "Serving customers worldwide",
  },
  {
    icon: "box",
    title: "Export-Ready Products",
    text: "Compliant with international standards",
  },
  {
    icon: "truck",
    title: "Reliable Logistics Network",
    text: "On-time and safe delivery",
  },
  {
    icon: "settings",
    title: "Flexible Supply Capabilities",
    text: "From small to large orders",
  },
  {
    icon: "users",
    title: "Long-Term Partnerships",
    text: "Supporting retailers, distributors and brands",
  },
];

export type SupplyStep = {
  step: string;
  icon: string;
  title: string;
  text: string;
  accent: "leaf" | "ember";
};

export const globalSupplySteps: SupplyStep[] = [
  {
    step: "01",
    icon: "box",
    title: "Order Planning",
    text: "Requirement understanding and production planning",
    accent: "leaf",
  },
  {
    step: "02",
    icon: "settings",
    title: "Manufacturing & Quality Check",
    text: "Precision production with strict quality control",
    accent: "ember",
  },
  {
    step: "03",
    icon: "package",
    title: "Packaging & Labeling",
    text: "Standard or customized packaging",
    accent: "leaf",
  },
  {
    step: "04",
    icon: "fileText",
    title: "Export Documentation",
    text: "All necessary compliance and export paperwork",
    accent: "ember",
  },
  {
    step: "05",
    icon: "ship",
    title: "Logistics & Shipping",
    text: "Reliable freight and logistics partners",
    accent: "leaf",
  },
  {
    step: "06",
    icon: "building",
    title: "Delivery to Global Markets",
    text: "On-time and safe delivery to your destination",
    accent: "ember",
  },
];

export const supplyCapabilities = [
  { icon: "check", text: "Bulk Orders" },
  { icon: "check", text: "Repeat Supply" },
  { icon: "check", text: "OEM / Private Label Supply" },
  { icon: "check", text: "Retailer & Distributor Programs" },
  { icon: "check", text: "Institutional Supply" },
  { icon: "check", text: "Customized Product Lines" },
];

export const logisticsModes: Item[] = [
  { icon: "ship", title: "Sea Freight", text: "Cost-effective for large orders" },
  { icon: "plane", title: "Air Freight", text: "Faster delivery for urgent needs" },
  { icon: "truck", title: "Land Transport", text: "Regional shipments" },
  {
    icon: "fileText",
    title: "Full Documentation",
    text: "Export, customs and compliance support",
  },
];

export const globalCtaHighlights: Item[] = [
  { icon: "globe", title: "Global Markets Served" },
  { icon: "settings", title: "Reliable Supply Chain" },
  { icon: "shield", title: "Quality & Compliance Assured" },
  { icon: "leaf", title: "Sustainable Products" },
];
