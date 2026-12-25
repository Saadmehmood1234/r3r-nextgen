import type { Item } from "@/lib/site";

export const sustainabilityHeroFeatures: Item[] = [
  { icon: "leaf", title: "Thoughtful Material Choices" },
  { icon: "shield", title: "Safe & Child-Friendly" },
  { icon: "settings", title: "Responsible Manufacturing" },
  { icon: "recycle", title: "Less Waste & Better Packaging" },
];

export type Pillar = {
  icon: string;
  title: string;
  text: string;
  img: string;
  alt: string;
  accent: "leaf" | "ember";
};

export const sustainabilityPillars: Pillar[] = [
  {
    icon: "layers",
    title: "Responsible Material Choices",
    text: "Careful selection of materials with a focus on quality, durability and suitability.",
    img: "quality-sustainability/wood-planks.jpg",
    alt: "Stacked natural wooden planks",
    accent: "leaf",
  },
  {
    icon: "users",
    title: "Child-Centred Product Design",
    text: "Designed for children's needs with age-appropriate functionality, careful construction and smooth finishing.",
    img: "quality-sustainability/rainbow-toy.jpg",
    alt: "Handcrafted wooden rainbow stacking toy",
    accent: "ember",
  },
  {
    icon: "factory",
    title: "Responsible Manufacturing",
    text: "Organized, efficient production with skilled workmanship and consistent quality standards.",
    img: "quality-sustainability/cnc-wood.jpg",
    alt: "Precision CNC woodworking machinery",
    accent: "leaf",
  },
  {
    icon: "recycle",
    title: "Reducing Waste",
    text: "Smarter planning, efficient material use and considered packaging to minimise avoidable waste.",
    img: "quality-sustainability/wood-shavings.jpg",
    alt: "Clean natural wood shavings",
    accent: "ember",
  },
];

export const naturalMaterialsPoints = [
  { icon: "check", text: "Materials suited to each product" },
  { icon: "check", text: "Consistent and reliable quality" },
  { icon: "check", text: "Designed for durability and long use" },
  { icon: "check", text: "Responsible sourcing where possible" },
];

export const qualitySafetyPoints = [
  { icon: "check", text: "Age-appropriate design" },
  { icon: "check", text: "Smooth edges and surfaces" },
  { icon: "check", text: "Stable and sturdy construction" },
  { icon: "check", text: "Consistent quality checks" },
];

export const manufacturingResponsibilityPoints = [
  { icon: "check", text: "Smarter material utilisation" },
  { icon: "check", text: "Process efficiency and less material loss" },
  { icon: "check", text: "Skilled and experienced team" },
  { icon: "check", text: "Quality at every stage" },
];
