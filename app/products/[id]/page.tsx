import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { getProduct } from "@/lib/api";
import { formatPrice, getPricing, titleCase, truncate } from "@/lib/format";
import ProductDescription from "@/components/ProductDescription";
import ProductGallery from "@/components/ProductGallery";
import Rating from "@/components/Rating";
import ProductDetail from "@/components/ProductDetail";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id).catch(() => null);
  return {
    title: product?.title ?? "Product",
    description: product ? truncate(product.description, 160) : undefined,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const { final, original, discount } = getPricing(
    product.price,
    product.discountPercentage,
  );
  const inStock = product.stock > 0;

  return (
    <div className="pt-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-brand"
      >
        <ArrowLeft className="size-4" aria-hidden /> Back to Products
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <ProductGallery
          images={product.images}
          thumbnail={product.thumbnail}
          title={product.title}
        />

        <div>
          <h1 className="text-3xl font-bold tracking-tight">{product.title}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {titleCase(product.category)}
          </p>
          <div className="mt-3">
            <Rating value={product.rating} />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-4xl font-bold">{formatPrice(final)}</span>
            {discount > 0 && (
              <>
                <span className="text-xl text-slate-400 line-through">
                  {formatPrice(original)}
                </span>
                <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-semibold text-red-500">
                  {discount}% OFF
                </span>
              </>
            )}
          </div>

          <ProductDescription description={product.description} />

          <dl className="mt-6 grid grid-cols-[8rem_1fr] gap-y-3 border-t border-slate-200 pt-6 text-sm">
            {product.brand && (
              <>
                <dt>Brand</dt>
                <dd className="text-slate-600">{product.brand}</dd>
              </>
            )}
            <dt>In Stock</dt>
            <dd className="flex items-center gap-2 text-slate-600">
              <span
                className={`size-2 rounded-full ${inStock ? "bg-emerald-500" : "bg-red-500"}`}
              />
              {inStock ? `Yes (${product.stock} left)` : "Out of stock"}
            </dd>
          </dl>

          <button
            type="button"
            disabled={!inStock}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-3.5 font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <ShoppingCart className="size-5" aria-hidden /> Add to Cart
          </button>
        </div>
      </div>
      <ProductDetail description={product.description} />
    </div>
  );
}
