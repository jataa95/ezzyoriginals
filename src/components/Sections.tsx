import Image from "next/image";
import Link from "next/link";
import { site, marquee, steps, wa } from "@/content/site";
import { naira, PRICE, SIZES } from "@/content/products";
import { Anatomy } from "./Interactive";
import { SectionHead, Arrow, Chat } from "./ui";
import { Reveal } from "./Reveal";

/* 01 · ABOUT ----------------------------------------------------------------- */
function Pill({ src, alt, pos = "50% 50%" }: { src: string; alt: string; pos?: string }) {
  return (
    <span className="pill-img">
      <Image src={src} alt={alt} fill sizes="220px" style={{ objectPosition: pos }} />
    </span>
  );
}

export function Statement() {
  return (
    <section className="sec paper statement" id="about">
      <SectionHead n={1} label="About" right={`${site.city}, ${site.country}`} />
      <Reveal as="h2" className="statement__title">
        For the man who wants to look good <Pill src="/img/purple-mirror.webp" alt="Purple Boxy Shirt, mirror selfie" pos="50% 30%" /> and
        feel sure of himself <Pill src="/img/peach-front.webp" alt="Peach Boxy Shirt worn open" pos="50% 42%" />, without overthinking{" "}
        <Pill src="/img/grey-mirror.webp" alt="Grey Boxy Shirt with washed black jeans" pos="50% 38%" /> what to wear.
      </Reveal>
      <div className="split split--foot">
        <p className="mono">
          Simple. Stylish.
          <br />
          <span className="dim">Original.</span>
        </p>
        <div className="split__r">
          <Reveal as="p" className="body-lg">
            EZZYY Originals makes simple ready-to-wear shirts for the modern man: quality, comfort and effortless style, from casual outings
            to everyday looks. Based in Lagos, made to fit straight into your wardrobe.
          </Reveal>
          <span className="mono hide-sm">ABOUT_US.TXT</span>
        </div>
      </div>
    </section>
  );
}

/* Full-bleed photo break -------------------------------------------------------- */
export function Bleed() {
  return (
    <section className="bleed" aria-label="Lookbook">
      <div className="bleed__frame">
        <Image
          src="/img/peach-open.webp"
          alt="Smiling model in the peach Boxy Shirt with his arms open"
          fill
          sizes="100vw"
          style={{ objectPosition: "50% 30%" }}
        />
        <p className="bleed__cap mono">
          <span>Quality · Comfort · Effortless style</span>
          <span className="hide-sm">PEACH_BOXY.JPG</span>
        </p>
      </div>
      <Reveal as="p" className="bleed__quote">
        Confidence, simplicity
        <br />
        and <em className="script">individuality.</em>
      </Reveal>
    </section>
  );
}

/* 02 · THE SHIRT --------------------------------------------------------------- */
export function Shirt() {
  return (
    <section className="sec paper" id="shirt">
      <SectionHead n={2} label="The shirt" right={`${naira(PRICE)} · ${SIZES[0]}–${SIZES[SIZES.length - 1]}`} />
      <div className="split split--top">
        <div>
          <Reveal as="h2" className="h2">
            One cut.
            <br />
            <span className="script">Done right.</span>
          </Reveal>
          <Reveal as="p" className="body-lg narrow" delay={100}>
            Every EZZYY shirt starts from the same pattern: a boxy camp-collar shirt that looks put together with no effort at all. Only the
            colour changes.
          </Reveal>
          <div className="sizes">
            <p className="mono dim">Sizes</p>
            <ul>
              {SIZES.map((s) => (
                <li key={s} className="mono">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Anatomy />
      </div>
    </section>
  );
}

/* Marquee ------------------------------------------------------------------------ */
export function Marquee({ dark = false }: { dark?: boolean }) {
  const row = [...marquee, ...marquee];
  return (
    <div className={`marquee ${dark ? "ink" : "plum"}`} aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <span key={k}>
            {row.map((t, i) => (
              <span key={i} className="marquee__item">
                {i % 2 ? <em className="script">{t}</em> : t}
                <span className="marquee__dot">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/* 05 · HOW TO ORDER ------------------------------------------------------------- */
export function Order() {
  return (
    <section className="sec paper" id="order">
      <SectionHead n={5} label="How to order" right="Nationwide delivery" />
      <div className="split split--top">
        <div>
          <Reveal as="h2" className="h2">
            Three steps.
            <br />
            <span className="script">No stress.</span>
          </Reveal>
          <ol className="steps">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 120}>
                <span className="steps__n">{s.n}</span>
                <span>
                  <strong>{s.title}</strong>
                  <span className="dim">{s.note}</span>
                </span>
              </Reveal>
            ))}
          </ol>
          <div className="order__ctas">
            <Link href="/shop" className="cta">
              <span>Shop the shirts</span>
              <Arrow />
            </Link>
            <a href={wa("Hi EZZYY, I’d like to order a Boxy Shirt.")} className="cta cta--ghost" target="_blank" rel="noreferrer">
              <span className="cta__label">
                <Chat />
                WhatsApp
              </span>
            </a>
          </div>
        </div>
        <Reveal className="hq__video">
          <video muted loop playsInline autoPlay preload="none" poster="/video/rack-poster.webp" aria-label="Boxy Shirts in several colours on the rail">
            <source src="/video/rack.mp4" type="video/mp4" />
          </video>
          <p className="bleed__cap mono">
            <span>Packed, checked and on its way.</span>
            <span className="hide-sm">THE_RAIL.MP4</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* 07 · CONTACT ------------------------------------------------------------------- */
export function Contact() {
  return (
    <section className="sec ink contact" id="contact">
      <SectionHead n={7} label="Contact" right={`${site.city}-based online store`} />
      <div className="contact__body">
        <Reveal as="h2" className="contact__title">
          Slide in
          <br />
          the <span className="script">DMs.</span>
        </Reveal>
        <Reveal as="p" className="body-lg narrow" delay={100}>
          Tell us the colour and your size. We’ll sort the rest and get it to your door, anywhere in Nigeria.
        </Reveal>
        <div className="contact__ctas">
          <a className="cta" href={wa("Hi EZZYY, I’d like to order a Boxy Shirt.")} target="_blank" rel="noreferrer">
            <span>WhatsApp {site.phoneIntl}</span>
            <Arrow />
          </a>
          <a className="cta cta--ghost" href={site.dm} target="_blank" rel="noreferrer">
            <span>DM @{site.handle}</span>
            <Arrow />
          </a>
          <a className="cta cta--ghost" href={`tel:${site.phone}`}>
            <span>Call</span>
            <Arrow />
          </a>
        </div>
        <p className="mono dim">
          {site.email} · {naira(PRICE)} a shirt · Sizes M to XXL
        </p>
      </div>
    </section>
  );
}
