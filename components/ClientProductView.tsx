"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

export default function ClientProductView({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen bg-black pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <Link
          href="/"
          className="text-gray-400 hover:text-lime-500 text-sm uppercase tracking-widest transition-colors"
        >
          &larr; БУЦАХ
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
          <div className="bg-zinc-900 rounded-lg p-12 relative aspect-square">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-12"
            />
          </div>

          <div>
            <p className="text-sm text-lime-500 uppercase tracking-widest">
              {product.category}
            </p>
            <h1 className="text-4xl font-black uppercase mt-3">
              {product.name}
            </h1>
            <p className="text-4xl font-black mt-6">
              ₮{product.price.toLocaleString()}
            </p>

            <div className="border-t border-white/10 my-8" />

            <h3 className="uppercase tracking-widest text-sm text-gray-400 mb-3">
              ТАЙЛБАР
            </h3>
            <p className="text-gray-300 leading-relaxed">{product.description}</p>

            <div className="mt-10">
              <p className="uppercase tracking-widest text-sm text-gray-400 mb-3">
                ТОО ШИРХЭГ
              </p>
              <div className="flex flex-row w-fit border border-white/20">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-12 h-12 hover:bg-white/10 transition-colors text-lg"
                >
                  -
                </button>
                <div className="w-16 h-12 flex items-center justify-center border-x border-white/20">
                  {quantity}
                </div>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-12 h-12 hover:bg-white/10 transition-colors text-lg"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={() =>
                alert("Захиалга амжилттай! Тун удахгүй холбогдох болно.")
              }
              className="mt-8 w-full bg-lime-500 text-black py-5 uppercase tracking-widest font-black text-lg hover:bg-lime-400 transition-colors"
            >
              ХУДАЛДАН АВАХ
            </button>

            <p className="mt-4 text-sm text-gray-500 text-center uppercase tracking-widest">
              Улаанбаатар хотод үнэгүй хүргэлт
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
