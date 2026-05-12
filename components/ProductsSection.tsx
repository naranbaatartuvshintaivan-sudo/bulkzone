"use client";

import { motion } from "framer-motion";
import { products } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function ProductsSection() {
  return (
    <section id="products" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-lime-500 text-sm tracking-[0.3em] uppercase mb-3">
            БҮТЭЭГДЭХҮҮН
          </p>
          <h2 className="text-5xl md:text-6xl font-black uppercase">
            ШИЛДЭГ УУРГУУД
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl">
            Дэлхийн шилдэг брэндүүдийн баталгаат бүтээгдэхүүн
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <ProductCard product={product} index={index} key={product.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
