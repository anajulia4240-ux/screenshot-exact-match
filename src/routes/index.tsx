import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  BadgeCheck,
  ChevronDown,
  Leaf,
  Lock,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  categoryOf,
  isKit,
  type CategoryId,
  type Product,
} from "@/lib/catalog";
import { addToCart } from "@/lib/cart";
import { brl } from "@/lib/store";
import { SHIPPING } from "@/lib/shipping";
import { BRAND } from "@/lib/brand";
import { StoreFooter, StoreHeader } from "@/components/store/store-header";
import { WhatsAppButton } from "@/components/store/whatsapp-button";
import { IdentifyModal } from "@/components/store/identify-modal";
import { JourneyTracker } from "@/components/store/journey-tracker";

const TITLE = `${BRAND.name} | Suplementos de Beleza e Bem-estar com Frete Grátis`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: BRAND.description },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: BRAND.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StorePage,
});

/** Kit em destaque na vitrine (troque o slug para destacar outro). */
const RECOMMENDED_SLUG = "fit-hair-3";

const offOf = (p: Product) =>
  p.compareAt > p.price ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
const perDay = (p: Product) => (p.days > 0 ? Math.round(p.price / p.days) : 0);

function buy(p: Product) {
  addToCart(p.slug);
  toast.success("Adicionado ao carrinho.");
}

/* ---------------------------------- Hero ---------------------------------- */

function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-5">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[26px] bg-gradient-to-br from-[var(--vb-blush)] via-background to-[oklch(0.93_0.05_75)] px-5 pb-8 pt-9 shadow-sm sm:rounded-[32px] sm:px-10 sm:py-14">
        {/* bolhas decorativas */}
        <div
          aria-hidden
          className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/10 blur-2xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[var(--vb-gold)]/25 blur-2xl"
        />
        <div className="relative max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card/80 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-primary shadow-sm">
            <Sparkles className="h-3.5 w-3.5" /> Distribuidora de beleza e bem-estar
          </span>
          <h1 className="font-display mt-4 text-[34px] font-bold leading-[1.08] text-[var(--vb-plum)] sm:text-5xl">
            {BRAND.tagline.split(" ").slice(0, -2).join(" ")}{" "}
            <span className="italic text-primary">
              {BRAND.tagline.split(" ").slice(-2).join(" ")}
            </span>
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-lg">
            Suplementos originais para cabelo, pele, sono e energia — em kits que saem mais em
            conta.
          </p>
          <div className="mt-6 flex gap-2">
            <a
              href="#kits"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-[13px] sm:px-6 sm:text-sm font-extrabold uppercase tracking-wide text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-110 active:scale-[0.98]"
            >
              <ShoppingCart className="h-4 w-4" /> Ver kits
            </a>
            <a
              href="#objetivos"
              className="inline-flex h-12 items-center rounded-full border-2 border-primary/30 bg-card/70 px-4 text-[13px] font-bold sm:px-5 sm:text-sm text-primary transition hover:bg-card"
            >
              Por objetivo
            </a>
          </div>
        </div>
      </div>
      <TrustChips />
    </section>
  );
}

function TrustChips() {
  const chips = [
    { Icon: BadgeCheck, text: "Produtos originais" },
    { Icon: Truck, text: "Frete grátis" },
    { Icon: Zap, text: "PIX aprovado na hora" },
    { Icon: ShieldCheck, text: "Garantia de 7 dias" },
  ];
  return (
    <div className="mx-auto mt-4 flex max-w-6xl gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:justify-center [&::-webkit-scrollbar]:hidden">
      {chips.map(({ Icon, text }) => (
        <span
          key={text}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-card px-3 py-2 text-[11px] font-bold text-[var(--vb-plum)] shadow-sm sm:text-xs"
        >
          <Icon className="h-4 w-4 text-primary" /> {text}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------ Por objetivo ------------------------------ */

function Objectives({
  active,
  onPick,
}: {
  active: CategoryId | null;
  onPick: (c: CategoryId | null) => void;
}) {
  return (
    <section id="objetivos" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-10 sm:pt-14">
      <h2 className="font-display text-center text-[28px] font-bold leading-tight text-[var(--vb-plum)] sm:text-4xl">
        Qual é o seu <span className="italic text-primary">objetivo?</span>
      </h2>
      <p className="mt-2 text-center text-sm text-muted-foreground sm:text-base">
        Toque e veja os kits certos pra você
      </p>
      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
        {CATEGORIES.map((c) => {
          const on = active === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                onPick(on ? null : c.id);
                document.getElementById("kits")?.scrollIntoView({ behavior: "smooth" });
              }}
              aria-pressed={on}
              className={`group flex flex-col items-center rounded-[22px] border-2 bg-card px-2 py-4 text-center shadow-sm transition active:scale-[0.98] sm:py-6 ${
                on
                  ? "border-primary ring-4 ring-primary/10"
                  : "border-transparent hover:border-primary/40"
              }`}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--vb-blush)] text-[28px] transition group-hover:scale-105 sm:h-16 sm:w-16 sm:text-3xl">
                {c.emoji}
              </span>
              <span className="mt-2.5 text-[13px] font-extrabold leading-tight text-[var(--vb-plum)] sm:text-base">
                {c.label}
              </span>
              <span className="mt-1 text-[11px] leading-snug text-muted-foreground sm:text-xs">
                {c.blurb}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------- Kits ---------------------------------- */

function ProductCard({ p, featured }: { p: Product; featured?: boolean }) {
  const off = offOf(p);
  return (
    <article
      className={`relative flex min-w-0 flex-col rounded-[26px] border-2 bg-card px-2.5 pb-3 pt-3 text-center shadow-sm transition hover:shadow-md sm:px-4 sm:pb-4 ${
        featured
          ? "border-primary ring-4 ring-primary/10"
          : "border-[var(--vb-blush)] hover:border-primary/40"
      }`}
    >
      {featured && (
        <div className="absolute inset-x-3 -top-3 z-10 truncate rounded-full bg-primary px-2 py-1 text-[10px] font-black uppercase tracking-wide text-primary-foreground shadow-md sm:text-xs">
          ⭐ Recomendado
        </div>
      )}
      <div className="relative mx-auto mt-2 aspect-square w-full max-w-[220px]">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          width={300}
          height={300}
          className="h-full w-full rounded-2xl object-contain"
        />
        {off > 0 && (
          <span className="absolute left-0 top-0 rounded-full bg-[var(--vb-gold)] px-2 py-1 text-[10px] font-black leading-none text-[var(--vb-gold-foreground)] shadow-md sm:text-xs">
            -{off}%
          </span>
        )}
        {p.units && (
          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--vb-plum)] px-3 py-1 text-[10px] font-black uppercase tracking-wide text-white shadow-md sm:text-xs">
            Kit {p.units} potes
          </span>
        )}
        <span className="absolute right-0 top-0 flex h-10 w-10 rotate-[-12deg] flex-col items-center justify-center rounded-full border-2 border-dashed border-primary/60 bg-card text-primary shadow-md sm:h-12 sm:w-12">
          <span className="text-[7px] font-extrabold uppercase leading-none sm:text-[8px]">
            Frete
          </span>
          <span className="mt-0.5 text-[9px] font-black uppercase leading-none sm:text-[10px]">
            Grátis
          </span>
        </span>
      </div>
      {p.brand && (
        <p className="mt-2 text-[10px] font-extrabold uppercase tracking-wider text-primary sm:text-[11px]">
          {p.brand}
        </p>
      )}
      <h3 className="mt-0.5 line-clamp-3 min-h-[3.3rem] text-[13px] font-semibold leading-snug text-foreground sm:min-h-[3.75rem] sm:text-[15px]">
        {p.name}
      </h3>
      {p.days > 0 && (
        <p className="mt-0.5 text-[10px] text-muted-foreground sm:text-xs">
          📦 {p.days} dias de uso
        </p>
      )}
      <div className="mt-auto pt-2">
        {off > 0 && (
          <p className="text-[11px] text-muted-foreground line-through sm:text-xs">
            de {brl(p.compareAt)}
          </p>
        )}
        <p className="text-xl font-black leading-none text-[var(--vb-plum)] sm:text-2xl">
          {brl(p.price)}
        </p>
        <p className="mt-1 text-[10px] font-bold text-success sm:text-[11px]">
          no PIX
          {perDay(p) > 0 && <span className="text-muted-foreground"> • {brl(perDay(p))}/dia</span>}
        </p>
        <button
          type="button"
          onClick={() => buy(p)}
          className={`mt-2.5 flex h-10 w-full items-center justify-center gap-1.5 rounded-full text-[12px] font-extrabold uppercase tracking-wide shadow-sm transition active:scale-[0.98] sm:h-11 sm:text-sm ${
            featured
              ? "bg-primary text-primary-foreground hover:brightness-110"
              : "bg-[var(--vb-plum)] text-white hover:brightness-125"
          }`}
        >
          Comprar <ShoppingCart className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}

function KitsSection({
  active,
  onPick,
}: {
  active: CategoryId | null;
  onPick: (c: CategoryId | null) => void;
}) {
  const list = useMemo(() => {
    const kits = PRODUCTS.filter(isKit);
    const base = active ? PRODUCTS.filter((p) => categoryOf(p) === active) : kits;
    // Destaque primeiro, depois kits, depois o resto por preço.
    return [...base].sort((a, b) => {
      const w = (p: Product) => (p.slug === RECOMMENDED_SLUG ? 0 : isKit(p) ? 1 : 2);
      return w(a) - w(b) || (a.units ?? 99) - (b.units ?? 99);
    });
  }, [active]);
  const label = CATEGORIES.find((c) => c.id === active)?.label;

  return (
    <section id="kits" className="mx-auto max-w-6xl scroll-mt-28 px-2 pt-10 sm:px-4 sm:pt-14">
      <h2 className="font-display px-2 text-center text-[28px] font-bold leading-tight text-[var(--vb-plum)] sm:text-4xl">
        {label ? (
          label
        ) : (
          <>
            Kits em <span className="italic text-primary">destaque</span>
          </>
        )}
      </h2>
      <p className="mt-2 px-2 text-center text-sm text-muted-foreground sm:text-base">
        Kits de 3 e 6 potes — quanto maior, menor o preço por dia 💕
      </p>

      {/* Filtro rápido */}
      <div className="mt-5 flex gap-2 overflow-x-auto px-2 pb-1 [scrollbar-width:none] sm:justify-center [&::-webkit-scrollbar]:hidden">
        {[{ id: null as CategoryId | null, label: "Todos" }, ...CATEGORIES].map((c) => {
          const on = active === c.id;
          return (
            <button
              key={c.label}
              type="button"
              onClick={() => onPick(c.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                on
                  ? "bg-primary text-primary-foreground shadow"
                  : "bg-card text-[var(--vb-plum)] shadow-sm hover:bg-[var(--vb-blush)]"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {list.length > 0 ? (
        <div className="mt-7 grid grid-cols-2 gap-x-2.5 gap-y-6 sm:gap-x-4 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} p={p} featured={p.slug === RECOMMENDED_SLUG} />
          ))}
        </div>
      ) : (
        <div className="mx-2 mt-7 rounded-[26px] border-2 border-dashed border-primary/30 bg-card px-4 py-10 text-center">
          <p className="text-3xl">🌸</p>
          <p className="mt-2 font-bold text-[var(--vb-plum)]">Novidades chegando em {label}</p>
          <p className="mt-1 text-sm text-muted-foreground">Enquanto isso, veja os outros kits.</p>
          <button
            type="button"
            onClick={() => onPick(null)}
            className="mt-4 rounded-full bg-primary px-5 py-2.5 text-xs font-extrabold uppercase text-primary-foreground"
          >
            Ver todos
          </button>
        </div>
      )}
    </section>
  );
}

/* ----------------------------- Como escolher ------------------------------ */

function HowToChoose() {
  const tiers = [
    {
      pots: "3 potes",
      days: "Tratamento completo",
      text: "O tempo ideal de uso contínuo — e o kit que a gente mais recomenda",
      hot: true,
    },
    {
      pots: "6 potes",
      days: "Máxima economia",
      text: "Pra quem já ama o produto e quer pagar menos por dia",
      hot: false,
    },
  ];
  return (
    <section id="como-escolher" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-12 sm:pt-16">
      <div className="rounded-[28px] bg-[var(--vb-plum)] px-4 py-9 text-white sm:px-10 sm:py-12">
        <h2 className="font-display text-center text-[26px] font-bold leading-tight sm:text-4xl">
          Como escolher <span className="italic text-[var(--vb-gold)]">seu kit</span>
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-center text-sm text-white/75 sm:text-base">
          Suplemento funciona com uso diário e contínuo. Por isso os kits maiores cobrem o
          tratamento todo e saem mais baratos por dia.
        </p>
        <div className="mx-auto mt-7 grid max-w-2xl gap-4 sm:grid-cols-2">
          {tiers.map((t) => (
            <div
              key={t.pots}
              className={`relative rounded-[22px] p-5 text-center ${t.hot ? "bg-card text-foreground shadow-xl sm:-translate-y-2" : "bg-white/10"}`}
            >
              {t.hot && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--vb-gold)] px-3 py-1 text-[10px] font-black uppercase tracking-wide text-[var(--vb-gold-foreground)] shadow">
                  ⭐ Recomendado
                </span>
              )}
              <p className={`font-display text-3xl font-bold ${t.hot ? "text-primary" : ""}`}>
                {t.pots}
              </p>
              <p
                className={`text-xs font-extrabold uppercase tracking-wider ${t.hot ? "text-muted-foreground" : "text-white/60"}`}
              >
                {t.days}
              </p>
              <p
                className={`mt-2 text-sm leading-snug ${t.hot ? "text-foreground" : "text-white/85"}`}
              >
                {t.text}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-[11px] text-white/55">
          *Os resultados podem variar de pessoa para pessoa.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------ Por que nós ------------------------------- */

function WhyUs() {
  const items = [
    {
      Icon: BadgeCheck,
      title: "Marcas originais",
      text: "Só trabalhamos com produtos originais, lacrados e dentro da validade.",
    },
    {
      Icon: Truck,
      title: "Frete grátis",
      text: "Enviamos para todo o Brasil, com código de rastreio pra você acompanhar.",
    },
    {
      Icon: Lock,
      title: "Pagamento seguro",
      text: "PIX com aprovação na hora, direto pelo app do seu banco.",
    },
    {
      Icon: Leaf,
      title: "Atendimento de verdade",
      text: "Fale com a gente pelo WhatsApp sempre que precisar.",
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12 sm:pt-16">
      <h2 className="font-display text-center text-[26px] font-bold leading-tight text-[var(--vb-plum)] sm:text-4xl">
        Por que comprar na <span className="italic text-primary">{BRAND.name}</span>
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
        {items.map(({ Icon, title, text }) => (
          <div key={title} className="rounded-[22px] bg-card p-4 shadow-sm sm:p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Icon className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <p className="mt-3 text-sm font-extrabold text-[var(--vb-plum)] sm:text-base">
              {title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{text}</p>
          </div>
        ))}
      </div>
      {BRAND.brands.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Marcas que você encontra aqui:
          </span>
          {BRAND.brands.map((b) => (
            <span
              key={b}
              className="rounded-full border border-primary/25 bg-card px-3 py-1 text-xs font-bold text-[var(--vb-plum)]"
            >
              {b}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}

/* ----------------------------------- FAQ ---------------------------------- */

function Faq() {
  const free = SHIPPING.find((s) => s.id === "gratis") ?? SHIPPING[0]!;
  const fast = SHIPPING.filter((s) => s.price_cents > 0);
  const items = [
    {
      q: "Os produtos são originais?",
      a: `Sim. A ${BRAND.name} é uma distribuidora e trabalha só com produtos originais, lacrados, enviados direto para a sua casa.`,
    },
    {
      q: "Quanto tempo demora para chegar?",
      a: `Frete grátis para todo o Brasil, com prazo de ${free.minDays} a ${free.maxDays} dias úteis.${
        fast.length
          ? ` Se quiser receber mais rápido, escolha no checkout: ${fast.map((s) => `${s.name} por ${brl(s.price_cents)} (${s.minDays} a ${s.maxDays} dias úteis)`).join(" ou ")}.`
          : ""
      } O prazo conta a partir da confirmação do pagamento, e você acompanha tudo em "Rastrear pedido", no topo do site.`,
    },
    {
      q: "Qual kit devo escolher?",
      a: "O kit de 3 potes é o ideal para começar: cobre o tempo de uso contínuo recomendado. Se você já conhece o produto, o kit de 6 potes sai mais barato por dia.",
    },
    {
      q: "Posso escolher o sabor do colágeno?",
      a: "Os kits de colágeno vão com sabores sortidos (Laranja com Acerola, Abacaxi com Hortelã e Frutas Vermelhas). Se preferir um sabor só, é só chamar a gente no WhatsApp logo depois da compra.",
    },
    {
      q: "Em quanto tempo vejo resultado?",
      a: "Cada organismo responde de um jeito e os resultados variam de pessoa para pessoa. Suplemento funciona com uso diário e contínuo — siga sempre a orientação do rótulo.",
    },
    {
      q: "Pagar com PIX é seguro?",
      a: "Sim. Você paga pelo app do seu banco, lendo o QR Code ou usando o código Copia e Cola gerado no checkout. A confirmação é automática e aparece na tela em poucos segundos.",
    },
    {
      q: "Ainda tenho dúvidas. Como falo com vocês?",
      a: "É só tocar no botão do WhatsApp, no canto da tela. Atendemos de segunda a sexta, das 8h às 18h.",
    },
  ];
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-28 px-4 pt-12 sm:pt-16">
      <h2 className="font-display text-center text-[26px] font-bold text-[var(--vb-plum)] sm:text-4xl">
        Perguntas <span className="italic text-primary">frequentes</span>
      </h2>
      <div className="mt-6 space-y-2.5">
        {items.map(({ q, a }) => (
          <details key={q} className="group rounded-[18px] bg-card px-4 shadow-sm sm:px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-sm font-bold text-[var(--vb-plum)] sm:text-base [&::-webkit-details-marker]:hidden">
              {q}
              <ChevronDown className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-4 text-sm leading-relaxed text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------- Página --------------------------------- */

function StorePage() {
  const [active, setActive] = useState<CategoryId | null>(null);
  return (
    <div className="store-theme min-h-screen">
      <StoreHeader />
      <Hero />
      <Objectives active={active} onPick={setActive} />
      <KitsSection active={active} onPick={setActive} />
      <HowToChoose />
      <WhyUs />
      <Faq />
      <StoreFooter />
      <WhatsAppButton />
      <IdentifyModal />
      <JourneyTracker />
    </div>
  );
}
