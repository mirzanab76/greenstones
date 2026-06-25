"use client";
import { Instagram as IgIcon } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { cafe, instaShots } from "@/lib/data";

export default function Instagram() {
  return (
    <section className="bg-forest py-28 text-cream lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center text-center">
          <Reveal><IgIcon className="h-7 w-7 text-wood-light" /></Reveal>
          <Reveal delay={0.05}><h2 className="mt-5 font-serif text-4xl sm:text-5xl">{cafe.instagramHandle}</h2></Reveal>
          <Reveal delay={0.1}><p className="mt-4 max-w-md text-cream/70">Ikuti keseharian kami di Instagram untuk update menu, suasana, dan momen di Greenstones.</p></Reveal>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {instaShots.map((s, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <a href={cafe.instagram} target="_blank" rel="noopener noreferrer" className="group relative block aspect-square overflow-hidden rounded-xl">
                <motion.img src={s} alt="Instagram Greenstones" className="h-full w-full object-cover" whileHover={ { scale: 1.1 } } transition={ { duration: 0.5 } } />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:bg-forest-deep/50 group-hover:opacity-100">
                  <IgIcon className="h-6 w-6 text-cream" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a href={cafe.instagram} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-cream/50 px-8 py-3 text-sm transition hover:bg-cream hover:text-forest">
            Kunjungi Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
