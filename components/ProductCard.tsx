"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

export default function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      className="group relative bg-zinc-900 border border-white/10 rounded-lg overflow-hidden hover:border-lime-500/50 transition-all duration-300"
    >
      <div className="relative h-72 w-full bg-zinc-950 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-6 group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-6">
        <p className="text-xs text-lime-500 uppercase tracking-widest mb-2">
          {product.category}
        </p>
        <h3 className="text-lg font-bold mb-3 line-clamp-2">{product.name}</h3>
        <div className="flex flex-row justify-between items-center">
          <span className="text-2xl font-black">
            ₮{product.price.toLocaleString()}
          </span>
          <Link
            href={`/products/${product.slug}`}
            className="text-xs uppercase tracking-widest border border-white/30 px-4 py-2 hover:bg-white hover:text-black transition-colors"
          >
            ҮЗЭХ
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
