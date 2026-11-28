import Link from "next/link";
import { Box } from "lucide-react";
import SearchBar from "./SearchBar";

export default function Header() {
  return (
    <header className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-slate-100 px-4 py-4 sm:px-8">
      <Link href="/" className="flex items-center gap-2 text-xl font-semibold">
        <Box className="size-7" aria-hidden /> ShopDemo
      </Link>
      <nav className="hidden sm:block">
        <Link
          href="/"
          className="border-b-2 border-brand py-2 text-sm font-medium text-brand"
        >
          Products
        </Link>
      </nav>
      <div className="w-full sm:w-80 md:w-96 ml-auto">
        <SearchBar />
      </div>
    </header>
  );
}
