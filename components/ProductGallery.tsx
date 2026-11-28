"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({
  images,
  thumbnail,
  title,
}: {
  images: string[];
  thumbnail: string;
  title: string;
}) {
  const gallery = [...new Set([thumbnail, ...images].filter(Boolean))];
  const [index, setIndex] = useState(0);
  const activeIndex = Math.min(index, Math.max(gallery.length - 1, 0));

  if (gallery.length === 0) {
    return <div className="aspect-square rounded-2xl bg-slate-100" />;
  }

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
        <Image
          src={gallery[activeIndex]}
          alt={title}
          fill
          priority
          sizes="(min-width:768px) 50vw, 100vw"
          className="object-contain p-6"
        />
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
        {gallery.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show image ${i + 1}`}
            aria-pressed={i === activeIndex}
            className={`relative aspect-square overflow-hidden rounded-lg border-2 bg-slate-100 transition ${
              i === activeIndex ? "border-brand" : "border-transparent hover:border-slate-200"
            }`}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width:640px) 15vw, 25vw"
              className="object-contain p-1"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
