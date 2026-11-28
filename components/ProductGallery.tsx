"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const SLIDE_MS = 4000;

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
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const count = gallery.length;
  const activeIndex = Math.min(index, Math.max(count - 1, 0));
  const paused = hovered || focused;

  useEffect(() => {
    if (count <= 1 || paused) return;
    const timer = setTimeout(() => {
      setIndex((current) => {
        const last = Math.max(count - 1, 0);
        return current >= last ? 0 : current + 1;
      });
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index, paused, count]);

  const goTo = (next: number) => {
    if (count === 0) return;
    setIndex(((next % count) + count) % count);
  };

  if (count === 0) {
    return <div className="aspect-square rounded-2xl bg-slate-100" />;
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} images`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {gallery.map((src, i) => (
            <div
              key={src}
              className="relative aspect-square h-full w-full shrink-0"
              aria-hidden={i !== activeIndex}
            >
              <Image
                src={src}
                alt={i === activeIndex ? title : ""}
                fill
                priority={i === 0}
                sizes="(min-width:768px) 50vw, 100vw"
                className="object-contain p-6"
              />
            </div>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-600 shadow-sm ring-1 ring-slate-200 transition hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-slate-600 shadow-sm ring-1 ring-slate-200 transition hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-600 shadow-sm ring-1 ring-slate-200">
              {activeIndex + 1} / {count}
            </span>
          </>
        )}
      </div>

      <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
        {gallery.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => goTo(i)}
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
