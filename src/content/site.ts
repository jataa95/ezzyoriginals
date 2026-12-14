/* ==========================================================================
   EZZYY Originals: every word, link and number on the site lives here.
   Facts come from the brand's own Instagram (@ezzyy.originals).
   ========================================================================== */

export const site = {
  name: "EZZYY",
  full: "EZZYY Originals",
  handle: "ezzyy.originals",
  instagram: "https://www.instagram.com/ezzyy.originals/",
  dm: "https://ig.me/m/ezzyy.originals",
  /** WhatsApp number in international format, digits only. */
  whatsapp: "2349019593734",
  phone: "09019593734",
  phoneIntl: "+234 901 959 3734",
  email: "popoolaezekiel59@gmail.com",
  city: "Lagos",
  country: "Nigeria",
  sizes: "M — XXL",
  tagline: "Simple. Stylish. Original.",
  motto: "Clean essentials. Ready to wear.",
  url: "https://ezzyoriginals.vercel.app",
};

/** WhatsApp chat link, optionally with a message already typed in. */
export const wa = (text?: string) => `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const nav = [
  { label: "Shop", href: "/shop" },
  { label: "Colours", href: "/#colours" },
  { label: "On body", href: "/#reels" },
  { label: "Order", href: "/#order" },
];

export const marquee = ["Simple. Stylish. Original.", "Clean essentials", "Ready to wear", "Lagos-based", "Nationwide delivery", "DM to order"];

/** The shirt, point by point. `at` places the marker on the hanger photo (x%, y%). */
export const anatomy: { n: string; title: string; note: string; at: [number, number] }[] = [
  { n: "01", title: "Camp collar", note: "Lies flat and open. No tie, no fuss.", at: [40, 24] },
  { n: "02", title: "Boxy cut", note: "Straight body and dropped shoulders. Sits clean over the waistband.", at: [84, 34] },
  { n: "03", title: "Satin finish", note: "A soft sheen that catches the light. Most colours carry a tonal pattern.", at: [30, 58] },
  { n: "04", title: "Contrast buttons", note: "Natural-tone buttons down the front of every colourway.", at: [53, 64] },
  { n: "05", title: "Easy sleeve", note: "Short and wide, finished just above the elbow.", at: [7, 42] },
];

export const steps = [
  { n: "01", title: "Pick your colour", note: "Fifteen colourways, one cut. Choose your size, M to XXL." },
  { n: "02", title: "Send it over", note: "Check out here, or send the colour and size on WhatsApp or Instagram." },
  { n: "03", title: "We deliver", note: "Anywhere in Nigeria. We confirm the fee for your area before it ships." },
];

export const reels = [
  {
    src: "/video/reel-layered.mp4",
    poster: "/video/reel-layered-poster.webp",
    caption: "Layered or not?",
    piece: "Grey, over a white tee",
  },
  {
    src: "/video/hero.mp4",
    poster: "/video/hero-poster.webp",
    caption: "One cut. Every colour.",
    piece: "Off-white · Orange · Brown · Plum · Grey · Olive",
  },
  {
    src: "/video/reel-white.mp4",
    poster: "/video/reel-white-poster.webp",
    caption: "He’s your type. Make sure he dresses like it.",
    piece: "Off-white, straight from the bag",
  },
];
