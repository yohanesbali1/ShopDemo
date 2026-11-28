"use client";

import { useId, useState } from "react";
import { truncate } from "@/lib/format";

const PREVIEW_LENGTH = 120;

export default function ProductDescription({ description }: { description: string }) {
  const [expanded, setExpanded] = useState(false);
  const text = description.trim();
  const isLong = text.length > PREVIEW_LENGTH;
  const contentId = useId();

  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold">About this product</h2>
      <p id={contentId} className="mt-2 leading-relaxed text-slate-600">
        {expanded || !isLong ? text : truncate(text, PREVIEW_LENGTH)}
      </p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-controls={contentId}
          className="mt-2 text-sm font-semibold text-brand hover:underline focus-visible:outline-2 focus-visible:outline-brand"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </section>
  );
}
