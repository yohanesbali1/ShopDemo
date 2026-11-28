import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice, getPricing, titleCase } from "@/lib/format";
import Rating from "./Rating";

export default function ProductCard({ product }: { product: Product }) {
  const { final, original, discount } = getPricing(product.price, product.discountPercentage);
  const hasDiscount = discount > 0;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition hover:shadow-md">
      <Link
        href={`/products/${product.id}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-brand"
      >
        <div className="relative aspect-4/3 bg-slate-100">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-contain p-4"
          />
        </div>
        <div className="flex flex-1 flex-col gap-1 p-4">
          <h3 className="line-clamp-1 font-semibold">{product.title}</h3>
          <p className="text-sm text-slate-500">{titleCase(product.category)}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-lg font-bold">{formatPrice(final)}</span>
            {hasDiscount && (
              <>
                <span className="text-sm text-slate-400 line-through">{formatPrice(original)}</span>
                <span className="ml-auto rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-500">
                  {discount}% OFF
                </span>
              </>
            )}
          </div>
          <Rating value={product.rating} />
        </div>
      </Link>
    </article>
  );
}
