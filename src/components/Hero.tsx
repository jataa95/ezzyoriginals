"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site, nav, wa } from "@/content/site";
import { products, naira, PRICE } from "@/content/products";
import { Logo } from "./Logo";
import { Arrow, Chat } from "./ui";

const INTRO_KEY = "ezzyy-intro";
const INTRO_MS = 2600;

const SIDE = [
  { mp4: "/video/reel-white.mp4", poster: "/video/reel-white-poster.webp" },
  { mp4: "/video/hero.mp4", poster: "/video/hero-poster.webp" },
  { mp4: "/video/reel-layered.mp4", poster: "/video/reel-layered-poster.webp" },
];

/**
 * Full-screen video hero. Every film the brand shoots is portrait, so wide screens
 * get three reels side by side and phones get the colour try-on on its own.
 */
export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState<boolean | null>(null);
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-aspect-ratio: 1/1) and (min-width: 820px)");
    const pick = () => setWide(mq.matches);
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  const films = wide === null ? [] : wide ? SIDE : [SIDE[1]];

  useEffect(() => {
    if (wide === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stage.current?.querySelectorAll("video").forEach((v) => v.play().catch(() => {}));
  }, [wide]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menu);
  }, [menu]);

  // Intro: let the film play on its own for a moment, counting up, then build the hero in.
  useEffect(() => {
    const html = document.documentElement;
    if (wide === null || !html.classList.contains("intro")) return;
    let raf = 0;
    let t0 = 0;
    const finish = () => {
      html.classList.remove("intro");
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* ignore */
      }
    };
    const start = () => {
      if (t0) return;
      t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / INTRO_MS);
        setProgress(p);
        if (p < 1) raf = requestAnimationFrame(step);
        else finish();
      };
      raf = requestAnimationFrame(step);
    };
    const v = stage.current?.querySelector("video");
    v?.addEventListener("playing", start, { once: true });
    const fallback = setTimeout(start, 900); // slow connection: don't wait on the video forever
    const skip = () => finish();
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
      v?.removeEventListener("playing", start);
      window.removeEventListener("keydown", skip);
    };
  }, [wide]);

  const skipIntro = () => {
    document.documentElement.classList.remove("intro");
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <header className="hero" id="top">
      <div className={`hero__media ${wide ? "hero__media--tri" : ""}`} aria-hidden="true" ref={stage}>
        {films.map((f, i) => (
          <video key={f.mp4} muted loop playsInline autoPlay preload="auto" poster={f.poster} style={{ animationDelay: `${i * 0.15}s` }}>
            <source src={f.mp4} type="video/mp4" />
          </video>
        ))}
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="loader mono" aria-hidden="true" onClick={skipIntro}>
        <div className="loader__top">
          <span>
            {site.full}
            <br />
            <span className="dim">
              {site.city} — {site.country}
            </span>
          </span>
          <button type="button" className="loader__skip mono" tabIndex={-1}>
            Skip
          </button>
        </div>
        <div className="loader__bottom">
          <span className="dim">{site.tagline}</span>
          <span className="loader__count">{String(Math.round(progress * 100)).padStart(3, "0")}</span>
        </div>
        <div className="loader__bar">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>

      <nav className="topbar mono" aria-label="Main">
        <a href="#top" className="topbar__brand" aria-label="EZZYY Originals, home">
          <Logo className="topbar__logo" />
          <span>
            Originals
            <br />
            <span className="dim">Ready to wear</span>
          </span>
        </a>
        <div className="topbar__right">
          <ul className="topbar__links hide-sm">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <button type="button" className="pill-btn show-sm" onClick={() => setMenu(true)} aria-expanded={menu} aria-controls="menu">
            Menu
          </button>
        </div>
      </nav>

      <div className={`menu ${menu ? "is-open" : ""}`} id="menu" aria-hidden={!menu}>
        <button type="button" className="pill-btn menu__close mono" onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>
          Close
        </button>
        <ul>
          {nav.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mono dim">
          {site.city}-based · Nationwide delivery · {site.phoneIntl}
        </p>
      </div>

      <div className="hero__copy">
        <h1 className="hero__title">
          Look good.
          <br />
          <span className="script">Don’t</span> overthink it.
        </h1>
        <div className="hero__side">
          <p className="hero__lede">
            Ready-to-wear boxy shirts for the modern man. One clean cut in {products.length} colourways, from {site.city} to wherever you are.
          </p>
        </div>
      </div>

      <div className="hero__foot">
        <div className="hero__ctas">
          <a href={wa("Hi EZZYY, I’d like to order a Boxy Shirt.")} className="cta cta--ghost" target="_blank" rel="noreferrer">
            <span className="cta__label">
              <Chat />
              Order on WhatsApp
            </span>
          </a>
          <Link href="/shop" className="cta">
            <span>Shop the shirts</span>
            <Arrow />
          </Link>
        </div>
        <div className="hero__meta mono">
          <span>
            {site.city} — {site.country}
            <br />
            <span className="dim">Nationwide delivery</span>
          </span>
          <span className="ta-r">
            Scroll ↓
            <br />
            <span className="dim">
              {products.length} colourways · {naira(PRICE)}
            </span>
          </span>
        </div>
        <Logo className="hero__word" />
      </div>
    </header>
  );
}
