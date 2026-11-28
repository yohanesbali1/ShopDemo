"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="py-24 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-slate-500">We couldn&apos;t load this page. Check your connection and try again.</p>
      <button onClick={reset} className="mt-6 rounded-lg bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark">
        Try again
      </button>
    </div>
  );
}
