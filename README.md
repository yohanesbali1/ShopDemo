# ShopDemo – Product Listing & Discovery

A responsive product catalogue built with **Next.js 16 (App Router)**, TypeScript, Tailwind CSS, powered by the public [DummyJSON](https://dummyjson.com/docs/products) API.

## Technologies
- Next.js 16 (App Router, React Server Components), React 19
- TypeScript (strict)
- Tailwind CSS v4
- lucide-react (icons)

## Installation & running locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts
| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | Type-check with `tsc` |

## Features
- Product grid with thumbnail, title, category, price, discount badge, rating
- Total result count and numbered pagination (12 per page)
- Category filter with "All" option; pagination resets on change
- Debounced (400 ms) search; pagination resets on new query
- URL-based filters (`?q=`, `?category=`, `?page=`) with shareable links and browser history support
- Product detail page (`/products/[id]`) with an animated image slideshow, price, rating, brand, stock
- Loading skeletons, error state with retry, empty state, 404 for invalid product IDs
- Fully responsive (mobile to desktop)

## Structure
```
app/            routes (/, /products/[id]), layout, error & not-found pages
components/     UI components (Catalog, ProductCard, SearchBar, ...)
lib/api.ts      DummyJSON requests (server-cached + client abortable)
lib/catalog.ts  catalog URL parameter parsing and link building
lib/format.ts   price and text formatting helpers
types/          shared TypeScript interfaces
```

## Technical decisions
- **The URL is the single source of catalog state.** `q`, `category` and `page` are search params; setting a query or category clears the other and resets pagination. Links are shareable and browser back/forward restores filters.
- **Client-side catalog.** `Catalog` fetches products when filters change and aborts stale requests with an `AbortController`; loading, error and empty states are handled explicitly.
- **Server-side detail pages.** Product detail data is still fetched in a Server Component with the Next.js fetch cache (`revalidate: 60`) and good SEO metadata.
- **Debounce** lives in the `SearchBar` client component and writes to the URL after 400 ms.
- **`select` param** is used on the listing endpoint to reduce payload size.
- **Pricing.** DummyJSON's `price` is treated as the list price; the discounted price is `price x (1 - discount%)`.

## Known limitations
- DummyJSON can't combine search and category filtering, so they are mutually exclusive: searching clears the category, and picking a category clears the search.
- Product data comes from the public DummyJSON API; availability and prices may change.
