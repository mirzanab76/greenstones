"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { href: "#tentang", label: "Tentang" },
  { href: "#menu", label: "Menu" },
  { href: "#suasana", label: "Suasana" },
  { href: "#galeri", label: "Galeri" },
  { href: "#lokasi", label: "Lokasi" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={ { y: -80, opacity: 0 } }
      animate={ { y: 0, opacity: 1 } }
      transition={ { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-cream/85 py-3 shadow-[0_1px_0_rgba(31,61,43,0.08)] backdrop-blur-md" : "bg-transparent py-6"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#" className={`font-serif text-xl tracking-tight ${scrolled ? "text-forest" : "text-cream"}`}>
          Greenstones<span className="text-wood">.</span>
        </a>
        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={`group relative text-sm font-medium ${scrolled ? "text-forest/80" : "text-cream/90"}`}>
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-wood transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#lokasi"
          className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-300 ${
            scrolled ? "border-forest text-forest hover:bg-forest hover:text-cream" : "border-cream/60 text-cream hover:bg-cream hover:text-forest"
          }`}
        >
          Kunjungi Kami
        </a>
      </nav>
    </motion.header>
  );
}
