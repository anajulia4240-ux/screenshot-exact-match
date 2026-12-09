/** Catálogo da loja (valores em centavos). Os produtos atuais são provisórios até entrarem os novos. */
export interface Product {
  slug: string;
  name: string;
  price: number;
  compareAt: number;
  image: string;
  /** Duração do tratamento em dias. */
  days: number;
  /** true = produto criado na aba "Adicionar produto" do painel. */
  custom?: boolean;
  description?: string;
  images?: string[];
  features?: string[];
  sizes?: string[];
  variants?: CustomVariant[];
}

export interface CustomVariant {
  label: string;
  image: string;
}

/** Produto salvo pelo painel (app_settings "custom_products"). Valores em centavos. */
export interface CustomProduct {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  compareAt: number;
  days: number;
  images: string[];
  features: string[];
  sizes: string[];
  variants: CustomVariant[];
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export const PRODUCTS: Product[] = [
  // Kits — foco principal da loja
  { slug: "happy-hair-2-potes", name: "Kit Happy Hair 1 Pote + 1 Pote Grátis (2 Potes)", price: 6999, compareAt: 19999, days: 60, image: "/kits/kit-2-potes.jpg" },
  { slug: "happy-hair-2-potes-melatonina-colageno", name: "Kit Happy Hair 2 Potes + 1 Melatonina Grátis + 1 Colágeno Grátis", price: 8999, compareAt: 39699, days: 60, image: "/kits/kit-2-potes-melatonina-colageno.jpg" },
  { slug: "happy-hair-3-potes-colageno-gratis", name: "Kit Happy Hair 3 Potes + 1 Colágeno Grátis", price: 9999, compareAt: 29999, days: 90, image: "https://cdn.shopify.com/s/files/1/0556/0139/7873/files/3_Happy_Hair_1_Colageno.jpg?v=1757894133" },
  { slug: "happy-hair-7-potes", name: "Kit Happy Hair 3 Potes + 3 Grátis + 1 Melatonina + 1 Colágeno (8 Potes)", price: 19999, compareAt: 64995, days: 180, image: "/kits/kit-8-potes.jpg" },
  { slug: "happy-hair-15-potes", name: "Kit Happy Hair 6 Potes + 6 Grátis + 2 Colágenos + 1 Happy Calm (15 Potes)", price: 29999, compareAt: 119991, days: 360, image: "/kits/kit-15-potes.jpg" },
  // Avulsos — todos a R$ 39,90
  { slug: "happy-hair-1-pote", name: "Happy Hair 1 Pote", price: 3990, compareAt: 16990, days: 30, image: "https://cdn.shopify.com/s/files/1/0556/0139/7873/files/1_Pote_Happy_Hair_76ad2494-4fe2-4f99-91ec-8b8680f538fd.jpg?v=1757895234" },
  { slug: "melatonina-happy-sleep", name: "Melatonina Happy Sleep 1 Pote", price: 3990, compareAt: 9999, days: 30, image: "https://cdn.shopify.com/s/files/1/0556/0139/7873/files/1-melatonina-happy-sleep.webp?v=1743379968" },
  { slug: "colageno-happy-collagen", name: "Colágeno com Ácido Hialurônico 1 Pote", price: 3990, compareAt: 11999, days: 30, image: "https://cdn.shopify.com/s/files/1/0556/0139/7873/files/1-colageno-happy_collagen.webp?v=1743380419" },
  { slug: "creatina-happy-creatine", name: "Creatina Monohidratada 100% Pura 300g", price: 3990, compareAt: 16999, days: 30, image: "https://cdn.shopify.com/s/files/1/0556/0139/7873/files/1-creatina-300g-1-happy-hair-happy-creatine_206fcc43-c316-4838-875b-7c3b105ee92d.webp?v=1743379787" },
];

// ---------- Categorias por objetivo (vitrine da distribuidora) ----------
export type CategoryId = "cabelo" | "pele" | "sono" | "energia";

export const CATEGORIES: { id: CategoryId; label: string; emoji: string; blurb: string }[] = [
  { id: "cabelo", label: "Cabelo e Unhas", emoji: "💇‍♀️", blurb: "Biotina, vitaminas e fios fortes" },
  { id: "pele", label: "Pele e Colágeno", emoji: "✨", blurb: "Colágeno Verisol® e firmeza" },
  { id: "sono", label: "Sono e Calma", emoji: "🌙", blurb: "Melatonina e noites tranquilas" },
  { id: "energia", label: "Energia e Foco", emoji: "⚡", blurb: "Magnésio, creatina e disposição" },
];

const CATEGORY_WORDS: [CategoryId, RegExp][] = [
  ["pele", /col[aá]geno|verisol|pele|hialur/i],
  ["sono", /melatonina|sono|sleep|dreams|calm/i],
  ["energia", /creatina|magn[eé]sio|cognitive|energia|foco|termo/i],
  ["cabelo", /hair|cabelo|biotina|unha/i],
];

/** Categoria do produto pelo nome (vale também para os produtos criados no painel). */
export function categoryOf(p: Pick<Product, "name">): CategoryId | null {
  // O produto principal costuma vir primeiro no nome ("Kit Hair 3 Potes + Colágeno" = cabelo).
  let best: { id: CategoryId; at: number } | null = null;
  for (const [id, re] of CATEGORY_WORDS) {
    const at = p.name.search(re);
    if (at >= 0 && (!best || at < best.at)) best = { id, at };
  }
  return best?.id ?? null;
}

export const findProduct = (slug: string): Product | undefined => PRODUCTS.find((p) => p.slug === slug);

/** Kits são os combos — foco principal da loja. */
export const isKit = (p: Product): boolean => p.slug.includes("kit") || p.name.startsWith("Kit");
export const KITS: Product[] = PRODUCTS.filter(isKit);
export const AVULSOS: Product[] = PRODUCTS.filter((p) => !isKit(p));

/** Slugs fixos do código — produtos do painel nunca podem usar um deles. */
export const BUILTIN_SLUGS: ReadonlySet<string> = new Set(PRODUCTS.map((p) => p.slug));

function removeCustom(list: Product[]) {
  for (let i = list.length - 1; i >= 0; i--) if (list[i]!.custom) list.splice(i, 1);
}

/**
 * Coloca os produtos do painel no catálogo (PRODUCTS, KITS, AVULSOS e findProduct refletem na hora).
 * Só entram os ativos; os pausados/excluídos saem. Mais novos aparecem primeiro.
 */
export function applyCustomProducts(list: CustomProduct[] | null | undefined) {
  removeCustom(PRODUCTS);
  removeCustom(KITS);
  removeCustom(AVULSOS);
  const active = (list ?? [])
    .filter((c) => c && c.active && !BUILTIN_SLUGS.has(c.slug) && c.images?.length && c.price >= 100)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  for (const c of active) {
    const p: Product = {
      slug: c.slug,
      name: c.name,
      price: c.price,
      compareAt: c.compareAt,
      image: c.images[0]!,
      days: c.days,
      custom: true,
      description: c.description,
      images: c.images,
      features: c.features,
      sizes: c.sizes,
      variants: c.variants,
    };
    PRODUCTS.push(p);
    (isKit(p) ? KITS : AVULSOS).push(p);
  }
}

// ---------- Preços editáveis pelo painel (aba Preços → app_settings "product_prices") ----------
export interface PriceOverride {
  price: number;
  compareAt: number;
}
export type PriceMap = Record<string, PriceOverride>;

/** Preços padrão do código — usados quando o painel não definiu outro valor. */
const BASE_PRICES: PriceMap = Object.fromEntries(
  PRODUCTS.map((p) => [p.slug, { price: p.price, compareAt: p.compareAt }]),
);

export const basePrice = (slug: string): PriceOverride | undefined => BASE_PRICES[slug];

/** Aceita só produtos conhecidos e valores válidos (em centavos). */
export function sanitizePriceMap(raw: unknown): PriceMap {
  const out: PriceMap = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [slug, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!BASE_PRICES[slug] || !v || typeof v !== "object") continue;
    const price = Math.round(Number((v as { price?: unknown }).price));
    const compareAt = Math.round(Number((v as { compareAt?: unknown }).compareAt));
    if (!Number.isFinite(price) || price < 100) continue;
    out[slug] = { price, compareAt: Number.isFinite(compareAt) && compareAt > 0 ? compareAt : 0 };
  }
  return out;
}

/** Preço vigente de um produto (painel > padrão do código). */
export function priceFor(slug: string, map: PriceMap): PriceOverride {
  const own = map[slug] ?? BASE_PRICES[slug];
  if (own) return own;
  // Produto do painel: o preço vem do próprio cadastro.
  const c = PRODUCTS.find((p) => p.slug === slug && p.custom);
  return c ? { price: c.price, compareAt: c.compareAt } : { price: 0, compareAt: 0 };
}

/** Aplica os preços do painel no catálogo (KITS, AVULSOS e findProduct refletem na hora). */
export function applyPriceOverrides(map: PriceMap) {
  for (const p of PRODUCTS) {
    if (p.custom) continue; // preço do produto do painel é editado na aba "Adicionar produto"
    const o = priceFor(p.slug, map);
    p.price = o.price;
    p.compareAt = o.compareAt;
  }
}
