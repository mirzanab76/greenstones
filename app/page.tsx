import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Atmosphere from "@/components/Atmosphere";
import Gallery from "@/components/Gallery";
import Instagram from "@/components/Instagram";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Menu />
      <Atmosphere />
      <Gallery />
      <Instagram />
      <Location />
      <Footer />
    </main>
  );
}
