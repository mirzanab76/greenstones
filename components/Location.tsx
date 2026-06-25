"use client";
import { MapPin, Clock, Instagram, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { cafe } from "@/lib/data";

const info = [
  { Icon: MapPin, label: "Alamat", value: cafe.address },
  { Icon: Clock, label: "Jam Buka", value: cafe.hours },
  { Icon: Phone, label: "Telepon", value: "Hubungi via Google Maps" },
  { Icon: Instagram, label: "Instagram", value: cafe.instagramHandle },
];

export default function Location() {
  return (
    <section id="lokasi" className="bg-cream py-28 lg:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal><span className="text-xs uppercase tracking-[0.4em] text-wood-dark">Kunjungi Kami</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-balance font-serif text-4xl text-forest sm:text-5xl">Temui kami di Genteng, Surabaya</h2>
          </Reveal>
          <div className="mt-10 space-y-7">
            {info.map(({ Icon, label, value }) => (
              <Reveal key={label} delay={0.1}>
                <div className="flex items-start gap-4">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-forest/50">{label}</p>
                    <p className="mt-1 text-lg text-forest">{value}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <a href={cafe.maps} target="_blank" rel="noopener noreferrer" className="mt-10 inline-block rounded-full bg-forest px-8 py-3 text-sm text-cream transition hover:bg-forest-light">
              Buka di Google Maps
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="h-[26rem] overflow-hidden rounded-2xl shadow-lg lg:h-full">
            <iframe
              title="Lokasi Greenstones Coffee"
              src={cafe.mapsEmbed}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
