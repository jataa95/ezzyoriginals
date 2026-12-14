import type { Metadata } from "next";
import { Catalogue } from "@/components/shop/Catalogue";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shop",
  description: "The EZZYY Originals Boxy Shirt in fifteen colourways. ₦28,000, sizes M to XXL, delivered anywhere in Nigeria.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <main className="page paper" id="main">
        <header className="page__head">
          <p className="mono">Shop · The Boxy Shirt</p>
          <h1 className="h2">
            Pick your <span className="script">colour.</span>
          </h1>
          <p className="body-lg narrow">One clean cut in fifteen colourways, ₦28,000 each. Sizes M to XXL. Lagos-based, delivered anywhere in Nigeria.</p>
        </header>
        <Catalogue />
      </main>
      <Footer />
    </>
  );
}
