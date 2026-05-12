"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-black/70 backdrop-blur border-b border-white/10">
      <div className="h-16 flex items-center justify-between max-w-7xl mx-auto px-6">
        <Link href="/" className="text-2xl font-black tracking-wider">
          PUMP<span className="text-lime-500">.</span>
        </Link>

        <div className="hidden md:flex gap-8">
          <Link
            href="/"
            className="text-sm uppercase tracking-widest hover:text-lime-500 transition-colors"
          >
            Нүүр
          </Link>
          <Link
            href="/#products"
            className="text-sm uppercase tracking-widest hover:text-lime-500 transition-colors"
          >
            Бүтээгдэхүүн
          </Link>
        </div>

        <span className="text-sm uppercase tracking-widest text-gray-400">
          Сагс (0)
        </span>
      </div>
    </nav>
  );
}
