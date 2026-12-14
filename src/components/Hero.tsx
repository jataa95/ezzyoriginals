"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site, nav, wa } from "@/content/site";
import { products, bySlug, naira, PRICE } from "@/content/products";
import { Logo } from "./Logo";
import { Arrow, Chat } from "./ui";

const INTRO_KEY = "ezzyy-intro";
const INTRO_MS = 2200;
const LOOK_MS = 2800;

/** On-body looks that cycle in the card on the film; each one links to its colourway. */
const LOOKS = [
  { slug: "peach", src: "/img/peach-front.webp", pos: "50% 62%" },
  { slug: "plum", src: "/img/model-plum.webp", pos: "50% 52%" },
  { slug: "olive", src: "/img/model-olive.webp", pos: "50% 52%" },
  { slug: "blue", src: "/img/blue-model.webp", pos: "50% 70%" },
  { slug: "orange", src: "/img/model-orange.webp", pos: "50% 50%" },
  { slug: "purple", src: "/img/purple-mirror.webp", pos: "50% 40%" },
  { slug: "brown", src: "/img/model-brown.webp", pos: "50% 62%" },
].flatMap((l) => {
  const p = bySlug(l.slug);
  return p ? [{ ...l, name: p.colours[0].name, hex: p.colours[0].hex }] : [];
});

const BADGE = "One cut · Fifteen colours · Ready to wear · ";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Editorial hero: the headline and the order buttons on the left, the colour try-on
 * film framed on the right, with a card of on-body looks that cycles through the colours.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useState(0);
  const [look, setLook] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menu);
  }, [menu]);

  // Pause the film and the looks once the hero is off screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.05,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = film.current;
    if (!v) return;
    if (visible && !reducedMotion()) v.play().catch(() => {});
    else v.pause();
  }, [visible]);

  useEffect(() => {
    if (!visible || reducedMotion()) return;
    const id = setTimeout(
      () => setLook((i) => (i + 1) % LOOKS.length),
      LOOK_MS,
    );
    return () => clearTimeout(id);
  }, [look, visible]);

  // A little depth: the look card and the badge drift against the pointer.
  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion() || !window.matchMedia("(pointer: fine)").matches)
      return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty(
          "--mx",
          ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
        );
        el.style.setProperty(
          "--my",
          ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
        );
      });
    };
    el.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
    };
  }, []);

  // Intro: count up over a dark panel, then lift it to build the hero in.
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro")) return;
    let raf = 0;
    const t0 = performance.now();
    const finish = () => {
      html.classList.remove("intro");
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* ignore */
      }
    };
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / INTRO_MS);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(step);
      else finish();
    };
    raf = requestAnimationFrame(step);
    window.addEventListener("keydown", finish, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", finish);
    };
  }, []);

  const skipIntro = () => {
    document.documentElement.classList.remove("intro");
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  const cur = LOOKS[look];

  return (
    <header
      className="hero"
      id="top"
      ref={root}
      style={{ "--c": cur.hex } as CSSProperties}
    >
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
        <Logo className="loader__logo" />
        <div className="loader__bottom">
          <span className="dim">{site.tagline}</span>
          <span className="loader__count">
            {String(Math.round(progress * 100)).padStart(3, "0")}
          </span>
        </div>
        <div className="loader__bar">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>

      <nav className="topbar mono" aria-label="Main">
        <a
          href="#top"
          className="topbar__brand"
          aria-label="EZZYY Originals, home"
        >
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
          <button
            type="button"
            className="pill-btn show-sm"
            onClick={() => setMenu(true)}
            aria-expanded={menu}
            aria-controls="menu"
          >
            Menu
          </button>
        </div>
      </nav>

      <div
        className={`menu ${menu ? "is-open" : ""}`}
        id="menu"
        aria-hidden={!menu}
      >
        <button
          type="button"
          className="pill-btn menu__close mono"
          onClick={() => setMenu(false)}
          tabIndex={menu ? 0 : -1}
        >
          Close
        </button>
        <ul>
          {nav.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setMenu(false)}
                tabIndex={menu ? 0 : -1}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mono dim">
          {site.city}-based · Nationwide delivery · {site.phoneIntl}
        </p>
      </div>

      <div className="hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow mono">
            <span className="hero__dot" aria-hidden="true" />
            The Boxy Shirt · {products.length} colourways · {site.city}
          </p>
          <h1 className="hero__title">
            <span className="hero__line">
              <span>Look good.</span>
            </span>
            <span className="hero__line">
              <span className="script">Don’t</span>
            </span>
            <span className="hero__line">
              <span>overthink it.</span>
            </span>
          </h1>
          <div className="hero__sub">
            <p className="hero__lede">
              Ready-to-wear shirts for the modern man. One clean, boxy cut in{" "}
              {products.length} colours, sent from {site.city} to wherever you
              are.
            </p>
            <div className="hero__ctas">
              <Link href="/shop" className="cta">
                <span>Shop the shirts</span>
                <Arrow />
              </Link>
              <a
                href={wa("Hi EZZYY, I’d like to order a Boxy Shirt.")}
                className="cta cta--ghost"
                target="_blank"
                rel="noreferrer"
              >
                <span className="cta__label">
                  <Chat />
                  Order on WhatsApp
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero__stage">
          <div className="hero__frame">
            <div className="hero__film">
              <video
                ref={film}
                muted
                loop
                playsInline
                autoPlay
                preload="auto"
                poster="/video/hero-poster.webp"
                aria-hidden="true"
              >
                <source src="/video/hero.mp4" type="video/mp4" />
              </video>
              <span className="hero__tag mono">
                <span className="hero__rec" aria-hidden="true" />
                The try-on
              </span>
            </div>

            <Link
              href={`/shop/${cur.slug}`}
              className="hero__look"
              aria-label={`Shop the ${cur.name} Boxy Shirt`}
            >
              <span className="hero__look-img">
                {LOOKS.map((l, i) => (
                  <Image
                    key={l.slug}
                    src={l.src}
                    alt=""
                    fill
                    sizes="(max-width: 860px) 40vw, 15vw"
                    style={{ objectPosition: l.pos }}
                    className={i === look ? "is-on" : ""}
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                ))}
              </span>
              <span className="hero__look-cap mono">
                <span className="hero__sw" aria-hidden="true" />
                <span key={cur.slug} className="hero__look-name">
                  {cur.name}
                </span>
                <span className="dim">
                  {String(look + 1).padStart(2, "0")}/
                  {String(LOOKS.length).padStart(2, "0")}
                </span>
              </span>
              <span
                className="hero__look-bar"
                key={`bar-${look}`}
                style={{ animationDuration: `${LOOK_MS}ms` }}
                aria-hidden="true"
              />
            </Link>

            <div className="hero__badge" aria-hidden="true">
              <svg viewBox="0 0 200 200">
                <defs>
                  <path
                    id="hero-ring"
                    d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                  />
                </defs>
                <text>
                  <textPath href="#hero-ring" textLength="489">
                    {BADGE.toUpperCase()}
                  </textPath>
                </text>
              </svg>
              <span className="hero__badge-mid">{naira(PRICE)}</span>
            </div>
          </div>
        </div>
      </div>

      <ul className="hero__facts mono">
        <li>
          <span className="dim">Colours</span>
          {products.length} and counting
        </li>
        <li>
          <span className="dim">Price</span>
          {naira(PRICE)} a shirt
        </li>
        <li>
          <span className="dim">Sizes</span>
          {site.sizes}
        </li>
        <li>
          <span className="dim">Delivery</span>
          Nationwide, from {site.city}
        </li>
        <li className="hero__scroll hide-sm">
          <a href="#about">Scroll ↓</a>
        </li>
      </ul>
    </header>
  );
}
