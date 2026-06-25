"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Atmosphere() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section id="suasana" ref={ref} className="relative flex h-[90vh] items-center justify-center overflow-hidden">
      <motion.div style={ { y } } className="absolute inset-0 scale-125">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=2000')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-forest-deep/65" />
      </motion.div>
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-cream">
        <motion.p
          initial={ { opacity: 0, y: 30 } }
          whileInView={ { opacity: 1, y: 0 } }
          viewport={ { once: true } }
          transition={ { duration: 1, ease: [0.22, 1, 0.36, 1] } }
          className="text-balance font-serif text-3xl leading-snug sm:text-5xl"
        >
          “Tempat di mana waktu melambat — secangkir kopi, ruang yang tenang, dan suasana untuk benar-benar fokus.”
        </motion.p>
        <motion.span
          initial={ { opacity: 0 } }
          whileInView={ { opacity: 1 } }
          viewport={ { once: true } }
          transition={ { delay: 0.3, duration: 1 } }
          className="mt-8 block text-xs uppercase tracking-[0.4em] text-cream/70"
        >
          Greenstones Coffee
        </motion.span>
      </div>
    </section>
  );
}
