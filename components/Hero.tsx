"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } };
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden">
      <motion.div style={ { y, scale } } className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2000')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/40 to-forest-deep/90" />
      </motion.div>

      <motion.div
        style={ { opacity } }
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-cream"
      >
        <motion.span variants={item} className="mb-6 text-xs uppercase tracking-[0.4em] text-cream/70">
          Genteng · Surabaya
        </motion.span>
        <motion.h1 variants={item} className="text-balance font-serif text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">
          Ruang Kopi <br /> <span className="italic text-wood-light">Heritage</span>
        </motion.h1>
        <motion.p variants={item} className="mt-7 max-w-xl text-base text-cream/80 sm:text-lg">
          Tempat tenang di gedung bersejarah untuk menikmati kopi, bekerja, dan bertemu — dengan rasa yang terjaga di setiap cangkir.
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#menu" className="rounded-full bg-cream px-7 py-3 text-sm font-medium text-forest transition hover:bg-wood hover:text-cream">Lihat Menu</a>
          <a href="#tentang" className="rounded-full border border-cream/50 px-7 py-3 text-sm font-medium text-cream transition hover:border-cream">Cerita Kami</a>
        </motion.div>
      </motion.div>

      <motion.div style={ { opacity } } className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-cream/70">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="relative h-10 w-px bg-cream/30">
            <motion.span className="absolute left-0 top-0 block h-3 w-px bg-cream" animate={ { y: [0, 28, 0] } } transition={ { duration: 1.8, repeat: Infinity, ease: "easeInOut" } } />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
