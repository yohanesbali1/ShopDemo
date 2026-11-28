import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import Header from "@/components/Header";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: "ShopDemo", template: "%s | ShopDemo" },
  description: "Browse, filter and search products.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <div className="mx-auto min-h-screen max-w-6xl bg-white shadow-sm sm:my-6 sm:min-h-0 sm:rounded-2xl">
          <Suspense>
            <Header />
          </Suspense>
          <main className="px-4 pb-12 sm:px-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
