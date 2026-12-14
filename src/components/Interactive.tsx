"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { anatomy, reels } from "@/content/site";
import { products, naira, PRICE } from "@/content/products";
import { SectionHead, Arrow } from "./ui";
import { useInView } from "./Reveal";

/* 02 · THE SHIRT: numbered markers on the hanger photo, linked to the list ------- */
export function Anatomy() {
  const [ref, inView] = useInView<HTMLDivElement>(0.25);
  const [on, setOn] = useState<number | null>(null);
  return (
    <div ref={ref} className={`anat ${inView ? "is-in" : ""}`}>
      <figure className="anat__img">
        <Image src="/img/purple-hanger.webp" alt="Purple Boxy Shirt on a wooden hanger" fill sizes="(max-width: 900px) 100vw, 32vw" />
        {anatomy.map((a, i) => (
          <button
            key={a.n}
            type="button"
            className={`anat__dot mono ${on === i ? "is-on" : ""}`}
            style={{ left: `${a.at[0]}%`, top: `${a.at[1]}%`, "--i": i } as CSSProperties}
            onMouseEnter={() => setOn(i)}
            onMouseLeave={() => setOn(null)}
            onFocus={() => setOn(i)}
            onBlur={() => setOn(null)}
            aria-label={`${a.n}: ${a.title}`}
          >
            {a.n}
          </button>
        ))}
      </figure>
      <ol className="anat__list">
        {anatomy.map((a, i) => (
          <li
            key={a.n}
            className={on === i ? "is-on" : ""}
            style={{ "--i": i } as CSSProperties}
            onMouseEnter={() => setOn(i)}
            onMouseLeave={() => setOn(null)}
          >
            <span className="mono dim">{a.n}</span>
            <span>
              <strong>{a.title}</strong>
              <span className="dim">{a.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* 03 · COLOURWAYS: every colour, auto-advancing, one tap to shop it ---------------- */
const STEP_MS = 3200;

export function Colourways() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView<HTMLElement>(0.35, false);

  useEffect(() => {
    if (!inView || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % products.length), STEP_MS);
    return () => clearTimeout(id);
  }, [active, inView, paused]);

  const cur = products[active];
  const colour = cur.colours[0];
  return (
    <section
      ref={ref}
      className={`sec ink colours ${inView && !paused ? "is-playing" : ""}`}
      id="colours"
      style={{ "--c": colour.hex } as CSSProperties}
    >
      <SectionHead n={3} label="Colourways" right={`${String(active + 1).padStart(2, "0")} / ${products.length}`} />
      <div className="colours__wrap">
        <div className="colours__copy">
          <h2 className="h2">
            {products.length} ways
            <br />
            <span className="script">to wear it.</span>
          </h2>
          <div className="colours__now" aria-live="polite">
            <span className="colours__name" key={colour.name}>
              {colour.name}
            </span>
            <span className="mono">
              {naira(cur.price)} · M to XXL ·{" "}
              <Link href={`/shop/${cur.slug}`} className="ulink">
                Shop {colour.name.toLowerCase()} <Arrow />
              </Link>
            </span>
          </div>
        </div>
        <div className="colours__stage">
          {products.map((p, i) => (
            <Image
              key={p.slug}
              src={p.images[0].src}
              alt={p.images[0].alt}
              fill
              sizes="(max-width: 860px) 100vw, 58vw"
              className={i === active ? "is-on" : ""}
              loading={i < 2 ? "eager" : "lazy"}
            />
          ))}
        </div>
      </div>
      <ul className="colours__rail" role="radiogroup" aria-label="Colourway" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {products.map((p, i) => (
          <li key={p.slug}>
            <button
              type="button"
              role="radio"
              aria-checked={i === active}
              onClick={() => setActive(i)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              className={i === active ? "is-on" : ""}
            >
              <span className="colours__sw" style={{ background: p.colours[0].hex }}>
                {i === active && <span className="colours__ring" style={{ animationDuration: `${STEP_MS}ms` }} key={`r-${active}`} />}
              </span>
              <span className="mono">{p.colours[0].name}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 04 · ON BODY: the brand's reels, playing only while on screen ------------------- */
function Reel({ src, poster, caption, piece, i }: (typeof reels)[number] & { i: number }) {
  const video = useRef<HTMLVideoElement>(null);
  const [ref, inView] = useInView<HTMLLIElement>(0.4, false);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
    else v.pause();
  }, [inView]);
  return (
    <li ref={ref} className={`reel ${inView ? "is-in" : ""}`} style={{ "--i": i } as CSSProperties}>
      <div className="reel__frame">
        <video ref={video} muted loop playsInline preload="metadata" poster={poster} aria-label={`${caption} ${piece}`}>
          <source src={src} type="video/mp4" />
        </video>
        <span className="reel__n mono">0{i + 1}</span>
      </div>
      <p className="reel__cap">{caption}</p>
      <p className="mono dim">{piece}</p>
    </li>
  );
}

export function Reels() {
  return (
    <section className="sec ink reels" id="reels">
      <SectionHead n={4} label="On body" right="From @ezzyy.originals" />
      <div className="sig__head">
        <h2 className="h2">
          Lotta ways
          <br />
          <span className="script">to style it.</span>
        </h2>
        <Link href="/shop" className="ulink mono">
          Shop every colour <Arrow />
        </Link>
      </div>
      <ul className="reels__list">
        {reels.map((r, i) => (
          <Reel key={r.src} {...r} i={i} />
        ))}
      </ul>
    </section>
  );
}

/* 06 · IN NUMBERS (count up once in view) ----------------------------------------- */
export function Count({ to, run, delay = 0, duration = 1600 }: { to: number; run: boolean; delay?: number; duration?: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setV(to));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const t0 = performance.now() + delay;
    const step = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - t0) / duration));
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, to, delay, duration]);
  return <>{v}</>;
}

const NUMBERS = [
  { value: products.length, label: "Colourways, one cut" },
  { value: PRICE / 1000, pre: "₦", post: "k", label: "One price, any colour" },
  { value: 4, label: "Sizes, M to XXL" },
  { value: 36, label: "States we deliver to, plus the FCT" },
];

export function Numbers() {
  const [ref, inView] = useInView<HTMLElement>(0.3);
  return (
    <section ref={ref} className="sec paper numbers" id="numbers">
      <SectionHead n={6} label="In numbers" right="Simple. Stylish. Original." />
      <h2 className="sr-only">EZZYY Originals in numbers</h2>
      <ul className="numbers__list">
        {NUMBERS.map((n, i) => (
          <li key={n.label}>
            <span className="numbers__n">
              {n.pre && <small>{n.pre}</small>}
              <Count to={n.value} run={inView} delay={i * 120} />
              {n.post && <small>{n.post}</small>}
            </span>
            <span className="mono">{n.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
