"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { bySlug, imageFor, naira } from "@/content/products";
import { useShop, bagCount, bagSubtotal, lineTotal, openBag, setQty, removeLine, moveToSaved } from "@/lib/shop";
import { Logo } from "../Logo";
import { Bag, Close, Heart, Minus, Plus } from "./icons";

/* ---- Bag + saved buttons (used in the hero topbar and the sticky bar) ------- */
export function ShopButtons({ compact = false }: { compact?: boolean }) {
  const s = useShop();
  const count = bagCount(s);
  return (
    <div className="shopbtns mono">
      <Link href="/saved" className="shopbtn" aria-label={`Saved items, ${s.saved.length}`}>
        <Heart filled={s.saved.length > 0} />
        {!compact && <span className="hide-sm">Saved</span>}
        <span className="shopbtn__n" suppressHydrationWarning>
          {s.saved.length}
        </span>
      </Link>
      <button type="button" className="shopbtn shopbtn--bag" onClick={() => openBag(true)} aria-label={`Open bag, ${count} items`}>
        <Bag />
        {!compact && <span className="hide-sm">Bag</span>}
        <span className="shopbtn__n" suppressHydrationWarning>
          {count}
        </span>
      </button>
    </div>
  );
}

/* ---- Sticky bar: always on inner pages, appears after the hero on home ------- */
function StickyBar() {
  const path = usePathname();
  const home = path === "/";
  const [past, setPast] = useState(false);

  useEffect(() => {
    if (!home) return;
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  const show = !home || past;
  return (
    <div className={`bar ${show ? "is-on" : ""} ${home ? "bar--home" : ""}`} inert={!show}>
      <Link href="/" className="bar__logo" aria-label="EZZYY Originals, home">
        <Logo />
      </Link>
      <nav className="bar__nav mono hide-sm" aria-label="Shop">
        {nav.map((l) => (
          <Link key={l.href} href={l.href} className={path === l.href ? "is-on" : ""}>
            {l.label}
          </Link>
        ))}
      </nav>
      <ShopButtons />
    </div>
  );
}

/* ---- Bag drawer ------------------------------------------------------------ */
function BagDrawer() {
  const s = useShop();
  const panel = useRef<HTMLDivElement>(null);
  const subtotal = bagSubtotal(s.bag);

  useEffect(() => {
    document.documentElement.classList.toggle("bag-open", s.bagOpen);
    if (!s.bagOpen) return;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && openBag(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [s.bagOpen]);

  return (
    <div className={`drawer ${s.bagOpen ? "is-open" : ""}`} inert={!s.bagOpen}>
      <button type="button" className="drawer__scrim" aria-label="Close bag" onClick={() => openBag(false)} tabIndex={-1} />
      <div className="drawer__panel" role="dialog" aria-modal="true" aria-label="Your bag" ref={panel} tabIndex={-1}>
        <header className="drawer__head">
          <h2>
            Your bag <span className="mono dim">({bagCount(s)})</span>
          </h2>
          <button type="button" className="iconbtn" onClick={() => openBag(false)} aria-label="Close bag">
            <Close />
          </button>
        </header>

        {s.bag.length === 0 ? (
          <div className="drawer__empty">
            <p className="h3">Your bag is empty.</p>
            <p className="dim">Fifteen colours. One clean cut. Start with one.</p>
            <Link href="/shop" className="cta" onClick={() => openBag(false)}>
              <span>Shop the shirts</span>
            </Link>
          </div>
        ) : (
          <>
            <ul className="lines">
              {s.bag.map((l) => {
                const p = bySlug(l.slug);
                if (!p) return null;
                return (
                  <li key={l.id} className="line">
                    <Link href={`/shop/${p.slug}`} className="line__img" onClick={() => openBag(false)}>
                      <Image src={imageFor(p, l.colour)} alt={p.name} fill sizes="96px" />
                    </Link>
                    <div className="line__body">
                      <div className="line__top">
                        <Link href={`/shop/${p.slug}`} onClick={() => openBag(false)} className="line__name">
                          {p.name}
                        </Link>
                        <span className="mono">{naira(lineTotal(l))}</span>
                      </div>
                      <p className="mono dim">
                        {l.colour} · {l.size}
                      </p>
                      <div className="line__actions">
                        <Qty value={l.qty} onChange={(q) => setQty(l.id, q)} label={p.name} />
                        <button type="button" className="mono tlink" onClick={() => moveToSaved(l.id)}>
                          Save for later
                        </button>
                        <button type="button" className="mono tlink" onClick={() => removeLine(l.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <footer className="drawer__foot">
              <div className="sum">
                <span>Subtotal</span>
                <span>{naira(subtotal)}</span>
              </div>
              <p className="mono dim">Delivered anywhere in Nigeria. We confirm the delivery fee before it ships.</p>
              <Link href="/checkout" className="cta cta--full" onClick={() => openBag(false)}>
                <span>Checkout</span>
                <span>{naira(subtotal)}</span>
              </Link>
              <button type="button" className="mono tlink tlink--c" onClick={() => openBag(false)}>
                Continue shopping
              </button>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}

export function Qty({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="qty" role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="One less">
        <Minus />
      </button>
      <span className="mono" aria-live="polite">
        {value}
      </span>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= 10} aria-label="One more">
        <Plus />
      </button>
    </div>
  );
}

/* ---- Toast ------------------------------------------------------------------ */
function Toast() {
  const { toast } = useShop();
  const p = toast?.product ? bySlug(toast.product) : undefined;
  return (
    <div className="toast-wrap" aria-live="polite">
      {toast && (
        <div className="toast" key={toast.id}>
          {p && (
            <span className="toast__img">
              <Image src={p.images[0].src} alt="" fill sizes="48px" />
            </span>
          )}
          <span className="toast__text">
            {p && <span className="mono dim">Added to bag</span>}
            <span>{toast.text}</span>
          </span>
          {p && (
            <button type="button" className="mono tlink" onClick={() => openBag(true)}>
              View bag
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function ShopChrome() {
  return (
    <>
      <StickyBar />
      <BagDrawer />
      <Toast />
    </>
  );
}
