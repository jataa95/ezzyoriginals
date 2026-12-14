/* ==========================================================================
   Catalogue. One cut, the EZZYY Originals Boxy Shirt, in every colourway
   seen in the brand's posts. ₦28,000, sizes M to XXL.
   Add a colourway by adding an entry here: the shop, product page, bag
   and checkout all read from this list.
   ========================================================================== */

export type Category = "darks" | "brights" | "lights";

export type Colour = {
  name: string;
  hex: string;
  /** Optional second tone, drawn as a split swatch. */
  hex2?: string;
  /** Image that shows this colour, if there is one. */
  img?: string;
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  kind: string;
  price: number;
  colours: Colour[];
  sizes: string[];
  images: { src: string; alt: string }[];
  blurb: string;
  details: string[];
};

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "darks", label: "Darks" },
  { id: "brights", label: "Brights" },
  { id: "lights", label: "Lights" },
];

export const SIZES = ["M", "L", "XL", "XXL"];
export const PRICE = 28000;

const SATIN = "Smooth satin finish";
const JACQUARD = "Satin finish with a tonal woven pattern";
const base = (finish: string) => ["Camp collar", "Boxy fit with dropped shoulders", finish, "Natural-tone buttons", "Short, wide sleeves", "Sizes M to XXL"];

type Entry = {
  slug: string;
  colour: string;
  hex: string;
  category: Category;
  finish: string;
  blurb: string;
  images: [string, string][];
};

const entries: Entry[] = [
  {
    slug: "purple",
    colour: "Purple",
    hex: "#8b3fd0",
    category: "brights",
    finish: JACQUARD,
    blurb: "Loud colour, quiet cut. A tonal lightning pattern runs through the satin, so it moves when you do.",
    images: [
      ["/img/purple-hanger.webp", "Purple Boxy Shirt on a wooden hanger"],
      ["/img/purple-mirror.webp", "Purple Boxy Shirt with black trousers, mirror selfie"],
      ["/img/purple-seated.webp", "Purple Boxy Shirt worn seated with wide black trousers"],
      ["/img/model-purple.webp", "Purple Boxy Shirt worn with black trousers"],
    ],
  },
  {
    slug: "grey",
    colour: "Grey",
    hex: "#4b5058",
    category: "darks",
    finish: JACQUARD,
    blurb: "The one that goes with everything. Deep grey satin with a tonal leaf pattern, easy over a white tee or on its own.",
    images: [
      ["/img/grey-hanger.webp", "Grey Boxy Shirt on a hanger, tonal leaf pattern"],
      ["/img/grey-mirror.webp", "Grey Boxy Shirt with washed black jeans"],
      ["/img/grey-close.webp", "Grey Boxy Shirt, close up"],
      ["/img/model-layered.webp", "Grey Boxy Shirt layered over a white tee"],
      ["/img/model-grey.webp", "Grey Boxy Shirt with black trousers"],
    ],
  },
  {
    slug: "peach",
    colour: "Peach",
    hex: "#e79d7e",
    category: "lights",
    finish: JACQUARD,
    blurb: "Warm, soft and made for the sun. Wear it open over a chain, or buttoned with light denim.",
    images: [
      ["/img/peach-front.webp", "Peach Boxy Shirt worn open with light denim"],
      ["/img/peach-lean.webp", "Peach Boxy Shirt, leaning on the wall"],
      ["/img/peach-open.webp", "Peach Boxy Shirt, arms out"],
      ["/img/peach-smile.webp", "Peach Boxy Shirt with jeans, smiling"],
    ],
  },
  {
    slug: "off-white",
    colour: "Off-white",
    hex: "#ece8de",
    category: "lights",
    finish: SATIN,
    blurb: "Clean as it gets. Off-white satin that works for brunch, a date or a day in the office.",
    images: [
      ["/img/hanger-offwhite.webp", "Off-white Boxy Shirt on a hanger"],
      ["/img/model-offwhite.webp", "Off-white Boxy Shirt with grey trousers"],
      ["/img/model-offwhite-2.webp", "Off-white Boxy Shirt, full look"],
    ],
  },
  {
    slug: "brown",
    colour: "Brown",
    hex: "#5b3321",
    category: "darks",
    finish: JACQUARD,
    blurb: "Rich chocolate satin with a tonal floral pattern. Pair it with blue denim and a cap.",
    images: [
      ["/img/brown-floral.webp", "Brown Boxy Shirt with jeans and a tan cap"],
      ["/img/hanger-brown.webp", "Brown Boxy Shirt on a hanger"],
      ["/img/model-brown.webp", "Brown Boxy Shirt worn front on"],
    ],
  },
  {
    slug: "blue",
    colour: "Blue",
    hex: "#1f6f9f",
    category: "brights",
    finish: JACQUARD,
    blurb: "Ocean blue with a woven clover pattern that shows up as the light hits it.",
    images: [
      ["/img/blue-model.webp", "Blue Boxy Shirt with black jeans"],
      ["/img/hanger-blue.webp", "Blue Boxy Shirt on a hanger, clover pattern"],
    ],
  },
  {
    slug: "olive",
    colour: "Olive",
    hex: "#7a8b14",
    category: "brights",
    finish: SATIN,
    blurb: "High-shine olive green. Not for hiding in.",
    images: [
      ["/img/hanger-olive.webp", "Olive Boxy Shirt on a hanger"],
      ["/img/model-olive.webp", "Olive Boxy Shirt with black trousers"],
    ],
  },
  {
    slug: "plum",
    colour: "Plum",
    hex: "#5b1f7c",
    category: "darks",
    finish: JACQUARD,
    blurb: "Deep plum with a tonal pattern. Purple’s darker, quieter side.",
    images: [
      ["/img/hanger-plum2.webp", "Plum Boxy Shirt on a hanger"],
      ["/img/model-plum.webp", "Plum Boxy Shirt with black trousers"],
      ["/img/hanger-plum.webp", "Plum Boxy Shirt, front"],
    ],
  },
  {
    slug: "orange",
    colour: "Orange",
    hex: "#c4561b",
    category: "brights",
    finish: SATIN,
    blurb: "Burnt orange satin with real glow. Let it do the talking and keep the rest black.",
    images: [
      ["/img/hanger-orange.webp", "Orange Boxy Shirt on a hanger"],
      ["/img/model-orange.webp", "Orange Boxy Shirt with black trousers"],
    ],
  },
  {
    slug: "royal-blue",
    colour: "Royal blue",
    hex: "#1d4fb8",
    category: "brights",
    finish: SATIN,
    blurb: "Bold royal blue satin. A statement for the days that need one.",
    images: [["/img/hanger-royal.webp", "Royal blue Boxy Shirt on a hanger"]],
  },
  {
    slug: "wine",
    colour: "Wine",
    hex: "#5f1b35",
    category: "darks",
    finish: SATIN,
    blurb: "Deep wine satin for evenings out. Easy with black trousers or dark denim.",
    images: [["/img/hanger-wine.webp", "Wine Boxy Shirt on a hanger"]],
  },
  {
    slug: "cream",
    colour: "Cream",
    hex: "#efe5c6",
    category: "lights",
    finish: JACQUARD,
    blurb: "Buttery cream with a woven circle pattern. Softer than white, just as clean.",
    images: [["/img/hanger-cream.webp", "Cream Boxy Shirt on a hanger, circle pattern"]],
  },
  {
    slug: "rust",
    colour: "Rust",
    hex: "#a63a1f",
    category: "brights",
    finish: JACQUARD,
    blurb: "Red-brown rust with a tonal floral pattern. Warm without being loud.",
    images: [["/img/hanger-rust.webp", "Rust Boxy Shirt on a hanger"]],
  },
  {
    slug: "lilac",
    colour: "Lilac",
    hex: "#8f5d90",
    category: "lights",
    finish: JACQUARD,
    blurb: "Dusty lilac with a bold tonal floral. Different, in the right way.",
    images: [["/img/hanger-lilac.webp", "Lilac Boxy Shirt on a hanger"]],
  },
  {
    slug: "caramel",
    colour: "Caramel",
    hex: "#b37c50",
    category: "lights",
    finish: JACQUARD,
    blurb: "Caramel satin with a tonal pattern. Sits well with cream, black or denim.",
    images: [["/img/hanger-caramel.webp", "Caramel Boxy Shirt on a hanger"]],
  },
];

export const products: Product[] = entries.map((e) => ({
  slug: e.slug,
  name: `${e.colour} Boxy Shirt`,
  category: e.category,
  kind: "Boxy shirt",
  price: PRICE,
  colours: [{ name: e.colour, hex: e.hex, img: e.images[0][0] }],
  sizes: SIZES,
  images: e.images.map(([src, alt]) => ({ src, alt })),
  blurb: e.blurb,
  details: base(e.finish),
}));

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

/** Image to show for a product in a given colour. */
export const imageFor = (p: Product, colour?: string) => p.colours.find((c) => c.name === colour)?.img ?? p.images[0].src;
