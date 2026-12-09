import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { track } from "@/lib/track";
import { toast } from "sonner";
import { PackageSearch, Facebook, Instagram, Menu, ShoppingBag, Youtube } from "lucide-react";
import { setCartOpen, useCart } from "@/lib/cart";
import { CartDrawer } from "@/components/store/cart-drawer";
import { BRAND } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

/** Menu da loja: links na linha do logo (computador) e gaveta ☰ (celular). */
const NAV_LINKS: { label: string; to: "/" | "/rastreio"; hash?: string; desktop?: boolean }[] = [
  { label: "Início", to: "/" },
  { label: "Comprar por objetivo", to: "/", hash: "objetivos", desktop: true },
  { label: "Kits mais vendidos", to: "/", hash: "kits", desktop: true },
  { label: "Como escolher", to: "/", hash: "como-escolher", desktop: true },
  { label: "Dúvidas", to: "/", hash: "faq", desktop: true },
  { label: "Rastrear pedido", to: "/rastreio" },
];

/** Logo em texto: "Vitta" em itálico serifado + "Bella". */
export function BrandWordmark({ className = "" }: { className?: string }) {
  const [first, ...rest] = BRAND.name.split(" ");
  return (
    <span className={`font-display select-none leading-none tracking-tight ${className}`}>
      <span className="italic text-primary">{first}</span>
      {rest.length > 0 && <span className="text-[var(--vb-plum)]"> {rest.join(" ")}</span>}
    </span>
  );
}

export function StoreHeader() {
  const cart = useCart();
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const clicks = useRef<{ n: number; t: number }>({ n: 0, t: 0 });
  useEffect(() => { void track("page_view"); }, []);
  // 3 cliques rápidos no nome abrem o login do painel (que pede a senha).
  const onLogo = (e: React.MouseEvent) => {
    e.preventDefault();
    const now = Date.now();
    clicks.current = now - clicks.current.t < 600 ? { n: clicks.current.n + 1, t: now } : { n: 1, t: now };
    if (clicks.current.n >= 3) { clicks.current = { n: 0, t: 0 }; window.location.assign("/auth"); /* recarrega: painel abre sem Pixel/Utmify */ }
    else if (window.location.pathname !== "/") window.setTimeout(() => { if (clicks.current.n === 1) void navigate({ to: "/" }); }, 650);
  };
  return (
    <>
      <div className="bg-[var(--vb-plum)] px-3 py-2 text-center text-[11px] font-semibold tracking-wide text-white sm:text-xs">
        🚚 Frete grátis para todo o Brasil <span className="opacity-60">•</span> PIX com aprovação na hora
      </div>
      <header className="sticky top-0 z-20 border-b border-border/70 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-1">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <button type="button" aria-label="Abrir menu" className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full hover:bg-accent lg:hidden">
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="store-theme w-72 p-0">
                <SheetHeader className="border-b px-5 py-4">
                  <SheetTitle className="text-left"><BrandWordmark className="text-2xl" /></SheetTitle>
                </SheetHeader>
                <nav aria-label="Menu" className="flex flex-col p-2">
                  {NAV_LINKS.map((l) => (
                    <Link key={l.label} to={l.to} hash={l.hash} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-[15px] font-semibold text-foreground hover:bg-accent">
                      {l.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            <Link to="/" onClick={onLogo} aria-label={BRAND.name}><BrandWordmark className="text-[26px] sm:text-3xl" /></Link>
          </div>
          <nav aria-label="Menu da loja" className="hidden items-center gap-6 text-sm font-semibold text-foreground/80 lg:flex">
            {NAV_LINKS.filter((l) => l.desktop).map((l) => (
              <Link key={l.label} to={l.to} hash={l.hash} className="transition-colors hover:text-primary">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-2">
          <Link to="/rastreio" className="inline-flex items-center gap-1.5 rounded-full bg-[var(--vb-blush)] px-3 py-2.5 text-[11px] font-extrabold uppercase tracking-wide text-[var(--vb-plum)] transition hover:brightness-95 sm:gap-2 sm:px-4 sm:text-xs">
            <PackageSearch className="h-4 w-4" /> <span className="hidden sm:inline">Rastrear pedido</span><span className="sm:hidden">Rastrear</span>
          </Link>
          <button type="button" onClick={() => setCartOpen(true)} className="relative inline-flex items-center gap-1.5 rounded-full bg-primary p-2.5 text-primary-foreground transition hover:brightness-110 sm:gap-2 sm:px-4 sm:text-sm" aria-label="Abrir carrinho">
            <ShoppingBag className="h-5 w-5 sm:h-4 sm:w-4" /> <span className="hidden font-bold sm:inline">Carrinho</span>
            {count > 0 && <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-background bg-[var(--vb-gold)] text-[10px] font-black text-[var(--vb-gold-foreground)]">{count}</span>}
          </button>
          </div>
        </div>
      </header>
      <CartDrawer />
    </>
  );
}

const FOOTER_COLUMNS: { title: string; items: { label: string; hash?: string; to?: "/rastreio" }[] }[] = [
  { title: "Comprar", items: [{ label: "Cabelo e Unhas", hash: "objetivos" }, { label: "Pele e Colágeno", hash: "objetivos" }, { label: "Sono e Calma", hash: "objetivos" }, { label: "Energia e Foco", hash: "objetivos" }] },
  { title: "Ajuda", items: [{ label: "Perguntas frequentes", hash: "faq" }, { label: "Rastrear pedido", to: "/rastreio" }, { label: "Como escolher seu kit", hash: "como-escolher" }] },
  { title: "Políticas", items: [{ label: "Privacidade" }, { label: "Trocas e devoluções" }, { label: "Frete e entrega" }, { label: "Termos de uso" }] },
];

export function StoreFooter() {
  const [email, setEmail] = useState("");
  return (
    <footer className="mt-12 border-t border-border/70 bg-[var(--vb-blush)]/60 text-sm text-muted-foreground">
      <div className="mx-auto max-w-6xl px-4 pt-10">
        <div className="rounded-[26px] bg-card p-5 text-center shadow-sm sm:p-7">
          <p className="font-display text-xl font-bold text-foreground sm:text-2xl">Receba ofertas exclusivas 💌</p>
          <p className="mt-1 text-xs sm:text-sm">Cupons e lançamentos direto no seu e-mail.</p>
          <form
            className="mx-auto mt-4 flex max-w-md items-center gap-2 rounded-full border bg-background p-1.5 pl-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) toast.success("E-mail cadastrado! Você vai receber nossas ofertas.");
              setEmail("");
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu melhor e-mail"
              aria-label="Seu melhor e-mail"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <Button type="submit" className="rounded-full px-6 font-bold">Quero</Button>
          </form>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-10 md:grid-cols-5">
        <div className="col-span-2">
          <BrandWordmark className="text-3xl" />
          <p className="mt-3 max-w-xs leading-relaxed">{BRAND.description}</p>
          <p className="mt-3">E-mail: {BRAND.email}</p>
          <p>Atendimento: segunda a sexta, das 8h às 18h</p>
          <div className="mt-4 flex gap-2">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <span key={i} className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-primary">{col.title}</h3>
            <ul className="space-y-2">
              {col.items.map((item) => (
                <li key={item.label}>
                  {item.to || item.hash ? (
                    <Link to={item.to ?? "/"} hash={item.hash} className="transition hover:text-primary">{item.label}</Link>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-2 px-4 pt-5">
          {["PIX", "VISA", "MASTERCARD", "ELO"].map((brand) => (
            <span key={brand} className="rounded bg-card px-2.5 py-1 text-[10px] font-bold tracking-wide text-foreground">{brand}</span>
          ))}
          {["🔒 Compra 100% segura", "🛡️ Site protegido SSL"].map((seal) => (
            <span key={seal} className="rounded bg-card px-2.5 py-1 text-[10px] font-bold text-foreground">{seal}</span>
          ))}
        </div>
        <p className="px-4 pb-6 pt-4 text-center text-xs">
          © {new Date().getFullYear()} {BRAND.name} — Distribuidora de suplementos. {BRAND.brands.join(", ")}{" "}
          {BRAND.brands.length > 1 ? "são marcas de seus" : "é marca de seu"} respectivo{BRAND.brands.length > 1 ? "s" : ""} titular{BRAND.brands.length > 1 ? "es" : ""}.
        </p>
      </div>
    </footer>
  );
}
