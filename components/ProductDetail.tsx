"use client";

import { useId, useState } from "react";
import { truncate } from "@/lib/format";

const PREVIEW_LENGTH = 120;

export default function ProductDetail({ description }: { description: string }) {
  const [expanded, setExpanded] = useState(false);
  const text = description.trim();
  const contentId = useId();

  return (
    <section className="mt-8 max-w-3xl">
      <h2 className="text-2xl font-semibold">Product Details</h2>
      <p id={contentId} className="mt-2 leading-relaxed text-slate-600">
        { text }
      </p>
    </section>
  );
}
