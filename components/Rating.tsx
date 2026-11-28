import { Star } from "lucide-react";

export default function Rating({ value, reviews }: { value?: number; reviews?: number }) {
  if (value == null) return null;
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
      <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden />
      <span>{value.toFixed(1)}</span>
      {reviews != null && <span>({reviews} reviews)</span>}
    </span>
  );
}
