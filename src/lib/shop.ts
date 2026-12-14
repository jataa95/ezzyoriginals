"use client";

import { useSyncExternalStore } from "react";
import { bySlug, products } from "@/content/products";

/* --------------------------------------------------------------------------
   A tiny client store for the bag, saved items and recent orders.
   It lives in this module, is saved to localStorage, and stays in sync
   across tabs. Components read it with useShop() and change it with the
   exported actions.
   -------------------------------------------------------------------------- */

export type Line = {
  id: string;
  slug: string;
  colour: string;
  size: string;
  qty: number;
};
export type Order = {
  id: string;
  date: string;
  lines: Line[];
  subtotal: number;
  delivery: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address?: string;
    city?: string;
    note?: string;
  };
  paid: boolean;
  reference?: string;
};

type Saved = { bag: Line[]; saved: string[]; orders: Order[] };
export type ShopState = Saved & {
  bagOpen: boolean;
  toast: { id: number; text: string; product?: string } | null;
};

const KEY = "ezzyy-shop-v1";
const MAX_QTY = 10;
const EMPTY: ShopState = {
  bag: [],
  saved: [],
  orders: [],
  bagOpen: false,
  toast: null,
};

let state: ShopState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

const clampQty = (n: number) => Math.max(1, Math.min(MAX_QTY, Math.round(Number(n) || 1)));

/** Drop anything in storage that no longer matches the catalogue. */
function clean(raw: unknown): Saved {
  const r = (raw ?? {}) as Partial<Saved>;
  const bag = Array.isArray(r.bag)
    ? r.bag.flatMap((l) => {
        const p = l && bySlug(l.slug);
        if (!p || !p.sizes.includes(l.size) || !p.colours.some((c) => c.name === l.colour)) return [];
        return [
          {
            id: lineId(l.slug, l.colour, l.size),
            slug: l.slug,
            colour: l.colour,
            size: l.size,
            qty: clampQty(l.qty),
          },
        ];
      })
    : [];
  const saved = Array.isArray(r.saved) ? r.saved.filter((s) => typeof s === "string" && !!bySlug(s)) : [];
  const orders = Array.isArray(r.orders) ? r.orders.slice(0, 20) : [];
  return { bag, saved: [...new Set(saved)], orders };
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...state, ...clean(JSON.parse(raw)) };
  } catch {
    /* private mode or blocked storage: the bag still works for this visit */
  }
}

function set(next: Partial<ShopState>, persist = true) {
  state = { ...state, ...next };
  if (persist) {
    try {
      const { bag, saved, orders } = state;
      window.localStorage.setItem(KEY, JSON.stringify({ bag, saved, orders }));
    } catch {
      /* ignore */
    }
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    try {
      state = { ...state, ...clean(e.newValue ? JSON.parse(e.newValue) : {}) };
    } catch {
      /* ignore */
    }
    listeners.forEach((l) => l());
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => {
  load();
  return state;
};
const getServerSnapshot = () => EMPTY;

export function useShop() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/* ---- derived ---------------------------------------------------------------- */

export const lineId = (slug: string, colour: string, size: string) => `${slug}|${colour}|${size}`;

export function lineTotal(l: Line) {
  return (bySlug(l.slug)?.price ?? 0) * l.qty;
}
export function bagCount(s: ShopState) {
  return s.bag.reduce((n, l) => n + l.qty, 0);
}
export function bagSubtotal(lines: Line[]) {
  return lines.reduce((n, l) => n + lineTotal(l), 0);
}

/* ---- actions ---------------------------------------------------------------- */

let toastId = 0;
let toastTimer: ReturnType<typeof setTimeout> | undefined;

export function toast(text: string, product?: string) {
  clearTimeout(toastTimer);
  set({ toast: { id: ++toastId, text, product } }, false);
  toastTimer = setTimeout(() => set({ toast: null }, false), 3200);
}

export function addToBag(slug: string, colour: string, size: string, qty = 1, { open = false } = {}) {
  const p = bySlug(slug);
  if (!p) return;
  const id = lineId(slug, colour, size);
  const existing = state.bag.find((l) => l.id === id);
  const bag = existing
    ? state.bag.map((l) => (l.id === id ? { ...l, qty: clampQty(l.qty + qty) } : l))
    : [...state.bag, { id, slug, colour, size, qty: clampQty(qty) }];
  set({ bag, bagOpen: open || state.bagOpen });
  if (!open) toast(`${p.name} · ${colour} · ${size}`, slug);
}

export function setQty(id: string, qty: number) {
  set({
    bag: state.bag.map((l) => (l.id === id ? { ...l, qty: clampQty(qty) } : l)),
  });
}

export function removeLine(id: string) {
  set({ bag: state.bag.filter((l) => l.id !== id) });
}

export function clearBag() {
  set({ bag: [] });
}

export function toggleSaved(slug: string) {
  const isSaved = state.saved.includes(slug);
  set({
    saved: isSaved ? state.saved.filter((s) => s !== slug) : [slug, ...state.saved],
  });
  const p = bySlug(slug);
  if (p) toast(isSaved ? `Removed ${p.name} from saved` : `Saved ${p.name}`);
}

export function moveToSaved(id: string) {
  const line = state.bag.find((l) => l.id === id);
  if (!line) return;
  set({
    bag: state.bag.filter((l) => l.id !== id),
    saved: state.saved.includes(line.slug) ? state.saved : [line.slug, ...state.saved],
  });
}

export function openBag(open = true) {
  set({ bagOpen: open, toast: open ? null : state.toast }, false);
}

export function placeOrder(order: Omit<Order, "id" | "date">) {
  const id = `EZY-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const full: Order = { ...order, id, date: new Date().toISOString() };
  set({ orders: [full, ...state.orders].slice(0, 20), bag: [] });
  return full;
}

/** Plain-text order summary, for pasting into a DM. */
export function orderText(o: Order) {
  const rows = o.lines.map((l) => {
    const p = bySlug(l.slug);
    return `• ${l.qty} × ${p?.name ?? l.slug} (${l.colour}, ${l.size})`;
  });
  return [
    `Hi EZZYY, I’d like to order. Order ${o.id}`,
    ...rows,
    `Subtotal: ₦${o.subtotal.toLocaleString("en-NG")}`,
    `Delivery: ${o.delivery}`,
    `Name: ${o.customer.name}`,
    `Phone: ${o.customer.phone}`,
    o.customer.address ? `Address: ${o.customer.address}, ${o.customer.city ?? ""}` : "",
    o.paid ? `Paid online, ref ${o.reference}` : "Payment: to confirm",
  ]
    .filter(Boolean)
    .join("\n");
}

export const allSlugs = products.map((p) => p.slug);
