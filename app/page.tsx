import { Suspense } from "react";
import { getCategories } from "@/lib/api";
import Catalog from "@/components/Catalog";
import { ProductSkeleton } from "@/components/ProductResults";

export default async function HomePage() {
  const categories = await getCategories().catch(() => []);

  return (
    <Suspense fallback={<ProductSkeleton />}>
      <Catalog categories={categories} />
    </Suspense>
  );
}
