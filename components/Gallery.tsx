"use client";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { gallery } from "@/lib/data";

export default function Gallery() {
  return (
    <section id="galeri" className="bg-cream py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal><span className="text-xs uppercase tracking-[0.4em] text-wood-dark">Galeri</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-xl text-balance font-serif text-4xl text-forest sm:text-5xl">Sudut-sudut yang menenangkan</h2>
        </Reveal>
        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((p, i) => (
            <Reveal key={i} delay={i * 0.06} className={p.span}>
              <div className="group h-full overflow-hidden rounded-xl">
                <motion.img
                  src={p.src}
                  alt="Suasana Greenstones Coffee"
                  className="h-full w-full object-cover"
                  whileHover={ { scale: 1.08 } }
                  transition={ { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
