import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, bySlug, naira } from "@/content/products";
import { site } from "@/content/site";
import { ProductView } from "@/components/shop/ProductView";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const p = bySlug((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.name}, ${naira(p.price)}. ${p.blurb}`,
    alternates: { canonical: `/shop/${p.slug}` },
    openGraph: { title: `${p.name} · EZZYY Originals`, images: [p.images[0].src] },
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.blurb,
    image: p.images.map((i) => `${site.url}${i.src}`),
    brand: { "@type": "Brand", name: site.full },
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      price: p.price,
      availability: "https://schema.org/InStock",
      url: `${site.url}/shop/${p.slug}`,
    },
  };
  return (
    <>
      <main className="page paper" id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ProductView p={p} />
      </main>
      <Footer />
    </>
  );
}
