/** Catálogo da loja (valores em centavos). Os produtos atuais são provisórios até entrarem os novos. */
export interface Product {
  slug: string;
  name: string;
  price: number;
  compareAt: number;
  image: string;
  /** Duração do tratamento em dias (0 = não mostrar). */
  days: number;
  /** Quantidade de potes do kit (mostra o selo "3 potes" no card). */
  units?: number;
  /** Marca do produto (aparece no card). */
  brand?: string;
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

// Imagens oficiais das marcas (Always Fit e Nutrilibrium). Preços PROVISÓRIOS — ajuste na aba Preços do painel.
const AF = "https://cdn.shopify.com/s/files/1/0642/4523/5963/files/";
const NU = "https://acdn-us.mitiendanube.com/stores/001/145/841/products/";

export const PRODUCTS: Product[] = [
  // Cabelo e Unhas
  { slug: "fit-hair-3", name: "Kit 3 Fit Hair — Cabelo, Pele e Unhas", brand: "Always Fit", units: 3, price: 12990, compareAt: 14970, days: 90, image: AF + "alwaysfit-fithair-3frascos_1__11zon_7b5af571-b145-468c-b786-cb9c910bbae6.webp" },
  { slug: "fit-hair-6", name: "Kit 6 Fit Hair — Cabelo, Pele e Unhas", brand: "Always Fit", units: 6, price: 23990, compareAt: 29940, days: 180, image: AF + "alwaysfit-fithair-3frascos_1__11zon_7b5af571-b145-468c-b786-cb9c910bbae6.webp" },
  { slug: "biotina-3", name: "Kit 3 Biotina 60 Cápsulas", brand: "Nutrilibrium", units: 3, price: 11990, compareAt: 13470, days: 180, image: NU + "biotina-60-capsulas-c3a5bc3e56397bd24417685867497086-1024-1024.webp" },
  { slug: "biotina-6", name: "Kit 6 Biotina 60 Cápsulas", brand: "Nutrilibrium", units: 6, price: 21990, compareAt: 26940, days: 360, image: NU + "biotina-60-capsulas-c3a5bc3e56397bd24417685867497086-1024-1024.webp" },
  // Pele e Colágeno
  { slug: "colageno-verisol-3", name: "Kit 3 Colágeno Verisol® + Ácido Hialurônico 200g (sabores sortidos)", brand: "Nutrilibrium", units: 3, price: 20990, compareAt: 23970, days: 0, image: NU + "colageno-com-acido-hialuronico-em-po-sabor-abacaxi-com-hortela-200g-404686aebc7e028c1117616495309902-1024-1024.webp" },
  { slug: "colageno-verisol-6", name: "Kit 6 Colágeno Verisol® + Ácido Hialurônico 200g (sabores sortidos)", brand: "Nutrilibrium", units: 6, price: 39990, compareAt: 47940, days: 0, image: NU + "colageno-com-acido-hialuronico-em-po-sabor-abacaxi-com-hortela-200g-404686aebc7e028c1117616495309902-1024-1024.webp" },
  // Energia e Foco
  { slug: "pro3-magnesio-3", name: "Kit 3 Pro3 Magnésio — Treonato, Quelato e Dimalato", brand: "Always Fit", units: 3, price: 12990, compareAt: 14970, days: 90, image: AF + "alwaysfit-pro3magnesio-01.png" },
  { slug: "pro3-magnesio-6", name: "Kit 6 Pro3 Magnésio — Treonato, Quelato e Dimalato", brand: "Always Fit", units: 6, price: 23990, compareAt: 29940, days: 180, image: AF + "alwaysfit-pro3magnesio-01.png" },
  { slug: "complexo-b-3", name: "Kit 3 Vitaminas B6, B9, B12 + Complexo B", brand: "Always Fit", units: 3, price: 12990, compareAt: 14970, days: 0, image: AF + "alwaysfit-cpxb-03_11zon.webp" },
  { slug: "complexo-b-6", name: "Kit 6 Vitaminas B6, B9, B12 + Complexo B", brand: "Always Fit", units: 6, price: 23990, compareAt: 29940, days: 0, image: AF + "alwaysfit-cpxb-03_11zon.webp" },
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
  ["energia", /creatina|magn[eé]sio|cognitive|energia|foco|termo|vitaminas? b|complexo b/i],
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
