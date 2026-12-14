"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { products, categories, bySlug, type Category } from "@/content/products";
import { useShop } from "@/lib/shop";
import { ProductCard } from "./ProductCard";

type Sort = "featured" | "low" | "high";

export function Catalogue() {
  const [cat, setCat] = useState<Category | "all">("all");
  const [sort, setSort] = useState<Sort>("featured");

  const list = useMemo(() => {
    const l = products.filter((p) => cat === "all" || p.category === cat);
    if (sort === "low") return [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [cat, sort]);

  return (
    <>
      <div className="filters">
        <div className="chips" role="radiogroup" aria-label="Category">
          {categories.map((c) => {
            const n = c.id === "all" ? products.length : products.filter((p) => p.category === c.id).length;
            return (
              <button key={c.id} type="button" role="radio" aria-checked={cat === c.id} className="chip mono" onClick={() => setCat(c.id)}>
                {c.label} <span className="dim">{n}</span>
              </button>
            );
          })}
        </div>
        <label className="sort mono">
          <span className="dim">Sort</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="featured">Featured</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        </label>
      </div>
      <p className="mono dim count" aria-live="polite">
        {list.length} {list.length === 1 ? "colourway" : "colourways"}
      </p>
      <ul className="grid grid--flat">
        {list.map((p) => (
          <li key={p.slug}>
            <ProductCard p={p} />
          </li>
        ))}
      </ul>
    </>
  );
}

export function SavedList() {
  const { saved } = useShop();
  const list = saved.map(bySlug).filter((p) => !!p);
  if (list.length === 0) {
    return (
      <div className="empty">
        <p className="h3">Nothing saved yet.</p>
        <p className="dim">Tap the heart on any piece to keep it here for later.</p>
        <Link href="/shop" className="cta">
          <span>Browse the shop</span>
        </Link>
      </div>
    );
  }
  return (
    <ul className="grid grid--flat">
      {list.map((p) => (
        <li key={p.slug}>
          <ProductCard p={p} />
        </li>
      ))}
    </ul>
  );
}
