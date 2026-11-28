import type { ReadonlyURLSearchParams } from "next/navigation";

export type CatalogParams = {
  q?: string;
  category?: string;
  page: number;
};

type CatalogPatch = {
  q?: string | null;
  category?: string | null;
  page?: number | null;
};

export function parseCatalogParams(params: ReadonlyURLSearchParams): CatalogParams {
  const q = params.get("q")?.trim() || undefined;
  const category = params.get("category")?.trim() || undefined;
  const rawPage = Number.parseInt(params.get("page") ?? "1", 10);
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

  return { q, category, page };
}

export function buildCatalogHref(
  params: ReadonlyURLSearchParams,
  patch: CatalogPatch,
  pathname = "/",
): string {
  const next = new URLSearchParams(params.toString());

  const setOrDelete = (key: "q" | "category", value?: string | null) => {
    const trimmed = value?.trim();
    if (trimmed) next.set(key, trimmed);
    else next.delete(key);
  };

  if ("q" in patch) {
    setOrDelete("q", patch.q);
    next.delete("page");
  }

  if ("category" in patch) {
    setOrDelete("category", patch.category);
    next.delete("page");
  }

  if ("page" in patch) {
    const page = patch.page;
    if (page && page > 1) next.set("page", String(page));
    else next.delete("page");
  }

  const query = next.toString();
  return query ? `${pathname}?${query}` : pathname;
}
