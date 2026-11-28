"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

function pageWindow(page: number, total: number): (number | "…")[] {
  const pages = new Set([1, total, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

const box = "grid size-9 place-items-center rounded-lg border text-sm font-medium";

export default function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      {page > 1 ? (
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
          className={`${box} border-slate-200 hover:bg-slate-50`}
        >
          <ChevronLeft className="size-4" />
        </button>
      ) : (
        <span className={`${box} border-slate-100 text-slate-300`}>
          <ChevronLeft className="size-4" />
        </span>
      )}

      {pageWindow(page, totalPages).map((item, index) =>
        item === "…" ? (
          <span key={`gap-${index}`} className="px-1 text-slate-400">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            aria-current={item === page ? "page" : undefined}
            className={`${box} ${
              item === page
                ? "border-ink bg-ink text-white"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            {item}
          </button>
        ),
      )}

      {page < totalPages ? (
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
          className={`${box} border-slate-200 hover:bg-slate-50`}
        >
          <ChevronRight className="size-4" />
        </button>
      ) : (
        <span className={`${box} border-slate-100 text-slate-300`}>
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}
