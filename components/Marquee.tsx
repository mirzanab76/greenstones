"use client";
import { motion } from "framer-motion";

const words = ["Heritage", "Tenang", "Fokus", "Klasik", "Kopi Pilihan", "WFC Friendly", "Meeting Space"];

export default function Marquee() {
  return (
    <section className="overflow-hidden border-y border-forest/10 bg-forest py-5 text-cream">
      <motion.div
        className="flex whitespace-nowrap"
        animate={ { x: ["0%", "-50%"] } }
        transition={ { duration: 22, repeat: Infinity, ease: "linear" } }
      >
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className="mx-8 font-serif text-2xl italic text-cream/90">
            {w} <span className="not-italic text-wood-light">✦</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
