"use client";

import { PAGE_SIZE } from "@/lib/api";
import type { ProductsResponse } from "@/types/product";
import Message from "./Message";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";

export function ProductSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading products">
      <div className="mb-4 h-5 w-48 animate-pulse rounded bg-slate-100" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-xl border border-slate-100">
            <div className="aspect-4/3 animate-pulse bg-slate-100" />
            <div className="space-y-2 p-4">
              <div className="h-4 w-3/4 animate-pulse rounded bg-slate-100" />
              <div className="h-3 w-1/3 animate-pulse rounded bg-slate-100" />
              <div className="h-5 w-1/2 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductResults({
  data,
  page,
  q,
  onPageChange,
}: {
  data: ProductsResponse;
  page: number;
  q?: string;
  onPageChange: (page: number) => void;
}) {
  if (data.total === 0) {
    return (
      <Message
        title="No products found"
        text={q ? `Nothing matches "${q}".` : "This category has no products."}
        href="/"
        action="View all products"
      />
    );
  }

  const totalPages = Math.ceil(data.total / PAGE_SIZE);
  if (page > totalPages) {
    return (
      <Message
        title="Page not found"
        text={`There are only ${totalPages} pages.`}
        action="Go to first page"
        onAction={() => onPageChange(1)}
      />
    );
  }

  return (
    <>
      <p className="mb-4 text-sm text-slate-500">
        Showing {data.skip + 1}–{data.skip + data.products.length} of {data.total} products
      </p>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
      <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
    </>
  );
}
