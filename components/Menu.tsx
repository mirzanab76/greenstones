"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { menu } from "@/lib/data";

export default function Menu() {
  return (
    <section id="menu" className="bg-forest-deep py-28 text-cream lg:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><span className="text-xs uppercase tracking-[0.4em] text-wood-light">Produk Unggulan</span></Reveal>
            <Reveal delay={0.05}><h2 className="mt-5 text-balance font-serif text-4xl sm:text-5xl">Sajian pilihan kami</h2></Reveal>
          </div>
          <Reveal delay={0.1}><p className="max-w-sm text-cream/70">Menu yang dirancang untuk menemani waktu kerja, pertemuan, maupun sekadar bersantai.</p></Reveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {menu.map((it, i) => (
            <Reveal key={it.name} delay={i * 0.08}>
              <motion.article
                whileHover={ { y: -8 } }
                transition={ { type: "spring", stiffness: 250, damping: 20 } }
                className="group h-full overflow-hidden rounded-2xl bg-cream/5 ring-1 ring-cream/10 backdrop-blur"
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={it.img} alt={it.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[10px] uppercase tracking-wider text-forest">{it.cat}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl">{it.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/65">{it.desc}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
