"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { buildCatalogHref, parseCatalogParams } from "@/lib/catalog";
import type { Category } from "@/types/product";

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition ${
        active ? "bg-ink text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
      }`}
    >
      {children}
    </button>
  );
}

export default function CategoryFilter({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { category: active } = parseCatalogParams(searchParams);

  const selectCategory = (slug?: string) => {
    router.push(buildCatalogHref(searchParams, { category: slug }), { scroll: false });
  };

  return (
    <nav aria-label="Categories" className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
      <div className="flex gap-2 sm:flex-wrap">
        <Pill active={!active} onClick={() => selectCategory(undefined)}>
          All
        </Pill>
        {categories.map((category) => (
          <Pill
            key={category.slug}
            active={active === category.slug}
            onClick={() => selectCategory(category.slug)}
          >
            {category.name}
          </Pill>
        ))}
      </div>
    </nav>
  );
}
