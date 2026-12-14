import type { Metadata } from "next";
import { SavedList } from "@/components/shop/Catalogue";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = { title: "Saved", robots: { index: false } };

export default function SavedPage() {
  return (
    <>
      <main className="page paper" id="main">
        <header className="page__head">
          <p className="mono">Saved for later</p>
          <h1 className="h2">
            Your <span className="script">picks.</span>
          </h1>
        </header>
        <SavedList />
      </main>
      <Footer />
    </>
  );
}
