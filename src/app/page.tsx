import { Hero } from "@/components/Hero";
import { Statement, Bleed, Shirt, Marquee, Order, Contact } from "@/components/Sections";
import { Colourways, Reels, Numbers } from "@/components/Interactive";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip mono">
        Skip to content
      </a>
      <Hero />
      <main id="main">
        <Statement />
        <Bleed />
        <Shirt />
        <Colourways />
        <Marquee />
        <Reels />
        <Order />
        <Numbers />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
