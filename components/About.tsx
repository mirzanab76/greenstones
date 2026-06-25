"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="tentang" ref={ref} className="relative overflow-hidden bg-cream py-28 lg:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl">
              <motion.img
                style={ { y } }
                src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=1400"
                alt="Interior heritage Greenstones Coffee"
                className="h-[34rem] w-full scale-110 object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="absolute -bottom-8 -right-4 hidden rounded-xl bg-forest px-8 py-6 text-cream shadow-xl sm:block">
              <p className="font-serif text-3xl">Heritage</p>
              <p className="text-xs uppercase tracking-[0.3em] text-cream/70">Building</p>
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal><span className="text-xs uppercase tracking-[0.4em] text-wood-dark">Tentang Kami</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-balance font-serif text-4xl leading-tight text-forest sm:text-5xl">
              Sejarah yang terjaga di setiap sudut ruang
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 text-lg leading-relaxed text-forest/70">
              Greenstones Coffee menempati sebuah gedung heritage bersejarah di kawasan Genteng, Surabaya. Interior klasik yang terjaga menghadirkan suasana tenang — ruang yang tepat untuk bekerja, berdiskusi, maupun bertemu klien.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-lg leading-relaxed text-forest/70">
              Dengan palet hijau, putih, dan kayu, kami merawat keseimbangan antara estetika klasik dan kenyamanan modern.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[["Tenang", "Suasana"], ["Klasik", "Interior"], ["Fokus", "WFC & Meeting"]].map(([a, b]) => (
                <div key={a}>
                  <p className="font-serif text-2xl text-forest">{a}</p>
                  <p className="mt-1 text-sm text-forest/60">{b}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
