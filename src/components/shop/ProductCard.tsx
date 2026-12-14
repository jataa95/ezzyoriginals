"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { type Product, naira, imageFor } from "@/content/products";
import { useShop, toggleSaved, addToBag } from "@/lib/shop";
import { Heart, Plus, Close } from "./icons";

export function Swatch({ hex, hex2, size = 10 }: { hex: string; hex2?: string; size?: number }) {
  return (
    <i
      className="sw"
      style={{
        width: size,
        height: size,
        background: hex2 ? `linear-gradient(135deg, ${hex} 50%, ${hex2} 50%)` : hex,
      }}
    />
  );
}

export function SaveButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const { saved } = useShop();
  const on = saved.includes(slug);
  return (
    <button
      type="button"
      className={`heart ${on ? "is-on" : ""} ${className}`}
      onClick={(e) => {
        e.preventDefault();
        toggleSaved(slug);
      }}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from saved` : `Save ${name}`}
    >
      <Heart filled={on} />
    </button>
  );
}

export function ProductCard({ p, sizes = "(max-width: 700px) 50vw, 25vw" }: { p: Product; sizes?: string }) {
  const [colour, setColour] = useState(p.colours[0].name);
  const [picking, setPicking] = useState(false);
  // The lead photo for the default colour; the colour's own photo once a shopper picks another.
  const main = colour === p.colours[0].name ? p.images[0].src : imageFor(p, colour);
  const alt = p.images.find((i) => i.src !== main)?.src ?? main;

  const add = (size: string) => {
    addToBag(p.slug, colour, size);
    setPicking(false);
  };

  return (
    <article className="card">
      <div className="card__img">
        <Link href={`/shop/${p.slug}`} aria-label={`${p.name}, ${naira(p.price)}`} className="card__link">
          <Image src={main} alt={p.images[0].alt} fill sizes={sizes} />
          {alt !== main && <Image src={alt} alt="" fill sizes={sizes} className="card__alt" />}
        </Link>
        <SaveButton slug={p.slug} name={p.name} className="card__heart" />
        <div className={`quick ${picking ? "is-open" : ""}`}>
          {picking ? (
            <div className="quick__sizes" role="group" aria-label={`Choose a size for ${p.name}`}>
              {p.sizes.map((s) => (
                <button key={s} type="button" className="mono" onClick={() => add(s)}>
                  {s}
                </button>
              ))}
              <button type="button" className="quick__x" onClick={() => setPicking(false)} aria-label="Cancel">
                <Close />
              </button>
            </div>
          ) : (
            <button type="button" className="quick__btn mono" onClick={() => (p.sizes.length === 1 ? add(p.sizes[0]) : setPicking(true))}>
              <span>Quick add</span>
              <Plus />
            </button>
          )}
        </div>
      </div>
      <div className="card__row">
        <h3>
          <Link href={`/shop/${p.slug}`}>{p.name}</Link>
        </h3>
        <span className="mono">{naira(p.price)}</span>
      </div>
      <div className="card__row mono dim">
        <span>{colour}</span>
        {p.colours.length > 1 && (
          <span className="swatches" role="radiogroup" aria-label={`${p.name} colour`}>
            {p.colours.map((c) => (
              <button
                key={c.name}
                type="button"
                role="radio"
                aria-checked={c.name === colour}
                aria-label={c.name}
                onClick={() => setColour(c.name)}
              >
                <Swatch hex={c.hex} hex2={c.hex2} />
              </button>
            ))}
          </span>
        )}
      </div>
    </article>
  );
}
