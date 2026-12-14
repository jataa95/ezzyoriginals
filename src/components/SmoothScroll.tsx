"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Inertial smooth scrolling. Skipped for reduced motion and touch devices; paused while the menu is open. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const lenis = new Lenis({ duration: 1.15, anchors: true, autoRaf: true });
    const html = document.documentElement;
    const sync = () =>
      html.classList.contains("menu-open") || html.classList.contains("bag-open") || html.classList.contains("intro")
        ? lenis.stop()
        : lenis.start();
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mo.disconnect();
      lenis.destroy();
    };
  }, []);
  return null;
}
