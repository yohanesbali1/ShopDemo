"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getProductsClient } from "@/lib/api";
import { buildCatalogHref, parseCatalogParams } from "@/lib/catalog";
import type { Category, ProductsResponse } from "@/types/product";
import CategoryFilter from "./CategoryFilter";
import Message from "./Message";
import ProductResults, { ProductSkeleton } from "./ProductResults";

type CatalogState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "success"; data: ProductsResponse };

export default function Catalog({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { q: query, category, page } = parseCatalogParams(searchParams);
  const [state, setState] = useState<CatalogState>({ status: "loading" });
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setState({ status: "loading" });

    getProductsClient(
      { page, category, q: query || undefined },
      controller.signal,
    )
      .then((data) => {
        console.log(data);
        if (active) setState({ status: "success", data });
      })
      .catch((error: unknown) => {
        console.log(error);
        const aborted = error instanceof Error && error.name === "AbortError";
        if (active && !aborted) setState({ status: "error" });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [query, category, page, reloadToken]);

  const goToPage = (nextPage: number) => {
    router.push(buildCatalogHref(searchParams, { page: nextPage }), { scroll: false });
  };

  return (
    <>
      <section className="pb-6 pt-8">
        <h1 className="text-4xl font-bold tracking-tight">Our Products</h1>
        <p className="mt-2 text-slate-600">Discover great products at amazing prices</p>
      </section>
      <CategoryFilter categories={categories} />
      <div className="mt-6">
        {state.status === "loading" && <ProductSkeleton />}
        {state.status === "error" && (
          <Message
            title="Couldn't load products"
            text="Something went wrong while contacting the server."
            action="Try again"
            onAction={() => setReloadToken((token) => token + 1)}
          />
        )}
        {state.status === "success" && (
          <ProductResults
            data={state.data}
            page={page}
            q={query}
            onPageChange={goToPage}
          />
        )}
      </div>
    </>
  );
}
