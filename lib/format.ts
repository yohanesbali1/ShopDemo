const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export const formatPrice = (value: number) => usd.format(value);

export function getPricing(price: number, discountPercentage: number) {
  const discount = Math.round(discountPercentage);
  const final = price * (1 - discountPercentage / 100);
  return { original: price, final, discount };
}

export const titleCase = (slug: string) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export function truncate(text: string, maxLength: number) {
  const trimmed = text.trim();
  return trimmed.length <= maxLength
    ? trimmed
    : `${trimmed.slice(0, maxLength).trimEnd()}…`;
}
