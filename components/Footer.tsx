import { cafe } from "@/lib/data";

const links = [
  { href: "#tentang", label: "Tentang" },
  { href: "#menu", label: "Menu" },
  { href: "#galeri", label: "Galeri" },
  { href: "#lokasi", label: "Lokasi" },
];

export default function Footer() {
  return (
    <footer className="bg-forest-deep py-14 text-cream">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-2xl">Greenstones<span className="text-wood">.</span></p>
            <p className="mt-2 max-w-xs text-sm text-cream/60">{cafe.address}</p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-cream/70">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="transition hover:text-wood-light">{l.label}</a>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center">
          <span>© 2026 Greenstones Coffee. Seluruh hak cipta dilindungi.</span>
          <span>Heritage Coffee Space — Surabaya</span>
        </div>
      </div>
    </footer>
  );
}
