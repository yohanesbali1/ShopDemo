"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { buildCatalogHref, parseCatalogParams } from "@/lib/catalog";

const DEBOUNCE_MS = 400;

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { q } = parseCatalogParams(searchParams);
  const urlQuery = q ?? "";
  const [value, setValue] = useState(urlQuery);
  const lastSynced = useRef(urlQuery);

  // Keep the input in sync when the URL changes elsewhere (e.g. picking a category).
  useEffect(() => {
    if (urlQuery !== lastSynced.current) {
      lastSynced.current = urlQuery;
      setValue(urlQuery);
    }
  }, [urlQuery]);

  // Debounced URL update: one catalog request after the user stops typing.
  useEffect(() => {
    const next = value.trim();
    if (next === lastSynced.current) return;
    const timer = setTimeout(() => {
      lastSynced.current = next;
      // Searching always returns to the catalog, even from a detail page.
      router.push(buildCatalogHref(searchParams, { q: next }, "/"), { scroll: false });
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [value, searchParams, router]);

  return (
    <div className="relative">
      <Search
        className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400"
        aria-hidden
      />
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
        className="w-full rounded-full bg-slate-100 py-2.5 pl-10 pr-4 text-sm outline-none ring-brand/40 placeholder:text-slate-400 focus:ring-2"
      />
    </div>
  );
}
