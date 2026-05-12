"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen w-full relative overflow-hidden">
      <Image
        src="/hero.jpg"
        alt="Gym background"
        fill
        priority
        className="object-cover brightness-50"
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <p className="text-lime-500 text-sm tracking-[0.3em] uppercase mb-4">
          PUMP SUPPLEMENTS
        </p>

        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tight">
          ХҮЧТЭЙ БОЛ
        </h1>

        <p className="text-xl md:text-2xl text-gray-200 mt-4 font-light">
          Биеэ хувирга
        </p>

        <a
          href="#products"
          className="mt-10 bg-white text-black px-10 py-4 uppercase tracking-widest text-sm font-bold hover:bg-lime-500 transition-colors"
        >
          ЭХЛЭХ
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-gray-400 text-xs uppercase tracking-widest">
          Доош гүйлгэ
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-gray-400"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
