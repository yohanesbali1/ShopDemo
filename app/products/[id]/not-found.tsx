import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="py-24 text-center">
      <h1 className="text-2xl font-bold">Product not found</h1>
      <p className="mt-2 text-slate-500">This product doesn&apos;t exist or is no longer available.</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark">
        Back to Products
      </Link>
    </div>
  );
}
