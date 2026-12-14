import Link from "next/link";
import { site, nav, wa } from "@/content/site";
import { LagosClock } from "./ui";
import { Lockup } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__cols mono">
        <div>
          <span className="dim">{site.full}</span>
          <br />
          {site.city}-based online store
          <br />
          Nationwide delivery
        </div>
        <div>
          <span className="dim">{site.city} · </span>
          <LagosClock />
          <br />
          <a href={`tel:${site.phone}`}>{site.phoneIntl}</a>
          <br />
          <a href={`mailto:${site.email}`} className="footer__mail">
            {site.email}
          </a>
        </div>
        <ul>
          {nav.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <ul>
          <li>
            <a href={wa()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </li>
          <li>
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </li>
          <li>
            <Link href="/saved">Saved items</Link>
          </li>
          <li>
            <Link href="/checkout">Checkout</Link>
          </li>
        </ul>
      </div>
      <p className="footer__motto">
        <span className="script">{site.tagline}</span>
      </p>
      <Lockup className="footer__word" />
      <div className="footer__base mono">
        <span>{site.full} · {site.city}</span>
        <span>{site.motto}</span>
        <span>@{site.handle}</span>
        <span>
          Built by{" "}
          <a href="https://ojdzn.vercel.app" target="_blank" rel="noopener" className="footer__credit">
            oj.dzn ↗
          </a>
        </span>
      </div>
    </footer>
  );
}
