import { pageMeta } from "@/lib/seo";
import ProductsHero from "@/components/pages/products/Hero";
import ProductRange from "@/components/pages/products/ProductRange";
import MoreThanToys from "@/components/pages/products/MoreThanToys";
import MaterialsStrip from "@/components/pages/products/MaterialsStrip";
import ConceptToCreation from "@/components/pages/products/ConceptToCreation";
import ManufacturingExpertise from "@/components/pages/products/ManufacturingExpertise";
import ProductsCta from "@/components/pages/products/ProductsCta";

export const metadata = pageMeta(
  "Products",
  "Explore wooden toys, educational products, activity toys, pretend play, Montessori toys, children's furniture and custom OEM products from R3R NextGen.",
  "/products",
);

export default function ProductsPage() {
  return (
    <>
      <ProductsHero />
      <ProductRange />
      <MoreThanToys />
      <MaterialsStrip />
      <ConceptToCreation />
      <ManufacturingExpertise />
      <ProductsCta />
    </>
  );
}
