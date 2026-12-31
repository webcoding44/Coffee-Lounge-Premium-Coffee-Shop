import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Search, Menu as MenuIcon, X, MapPin, Phone, Mail, ShoppingBag, Trash2 } from "lucide-react";
import { Btn, CupLogo, Facebook, Instagram, Magnetic, TikTok, YouTube } from "./ui";

export function TopBar() {
  return (
    <div className="topbar bg-gradient-to-r from-[#2f160d] via-[#3d1f13] to-[#2f160d] text-[12px] text-[#f1ddcc]">
      <div className="mx-auto flex h-10 max-w-[1280px] items-center justify-between px-5 md:px-8">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-copper" />123 Brew Street, Maple City, CA</span>
          <a href="tel:+14159876543" className="hidden items-center gap-2 transition-colors hover:text-white md:flex"><Phone className="h-3.5 w-3.5 text-copper" />+1 (415) 987-6543</a>
          <a href="mailto:hello@thecoffeelounge.com" className="hidden items-center gap-2 transition-colors hover:text-white lg:flex"><Mail className="h-3.5 w-3.5 text-copper" />hello@thecoffeelounge.com</a>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:block">Follow Us:</span>
          {[Instagram, Facebook, TikTok, YouTube].map((I, i) => (
            <a key={i} href="#" className="transition-all duration-300 hover:-translate-y-1 hover:scale-125 hover:text-copper">
              <I className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

const links = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About Us", href: "#about" },
  { label: "Locations", href: "#locations" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<{ name: string; price: number }[]>([]);
  const badge = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLElement>(null);
  const count = cartItems.length;

  useEffect(() => {
    const onAdd = (event: Event) => {
      const detail = (event as CustomEvent<{ name?: string; price?: number } | string>).detail;
      const item = typeof detail === "string" ? { name: detail, price: 0 } : detail;
      if (item?.name) setCartItems((items) => [...items, { name: item.name!, price: item.price ?? 0 }]);
      gsap.fromTo(badge.current, { scale: 0.4 }, { scale: 1, duration: 0.6, ease: "elastic.out(1,0.4)" });
    };
    window.addEventListener("cart:add", onAdd);
    return () => window.removeEventListener("cart:add", onAdd);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      gsap.to(bar.current, {
        boxShadow: window.scrollY > 60 ? "0 18px 40px -18px rgba(58,29,18,0.45)" : "0 8px 30px -18px rgba(58,29,18,0.25)",
        duration: 0.3,
      });
      let cur = "Home";
      links.forEach((l) => {
        const el = document.querySelector(l.href) as HTMLElement | null;
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = l.label;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-3 z-[100] mx-auto max-w-[1280px] px-3 pt-3 md:px-6">
      <header ref={bar} className="header-pill relative rounded-[22px] border border-white/70 bg-white/80 shadow-[0_8px_30px_-18px_rgba(58,29,18,0.25)] backdrop-blur-xl">
        <div className="flex h-[68px] items-center justify-between px-5 md:px-8">
          <a href="#home" className="group flex items-center gap-2.5">
            <CupLogo className="h-11 w-11 text-caramel transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
            <div className="leading-none">
              <span className="block pl-[2px] font-serif text-[11px] italic text-espresso">The</span>
              <span className="block font-serif text-[22px] font-semibold tracking-tight text-espresso">Coffee Lounge</span>
              <span className="mt-0.5 block text-[7.5px] font-medium uppercase tracking-[0.28em] text-mocha">Premium Coffee Shop</span>
            </div>
          </a>

          <nav className="hidden items-center gap-9 text-[13.5px] font-medium text-espresso lg:flex">
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setActive(l.label)} className={`nav-link ${active === l.label ? "active text-caramel" : ""}`}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className={`flex items-center overflow-hidden rounded-full bg-latte/70 transition-all duration-500 ${search ? "w-48 pl-4" : "w-10"}`}>
              <input
                value={query}
                onChange={(event) => {
                  const next = event.target.value;
                  setQuery(next);
                  window.dispatchEvent(new CustomEvent("menu:search", { detail: next }));
                }}
                onKeyDown={(event) => { if (event.key === "Enter") document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" }); }}
                placeholder="Search drinks..."
                aria-label="Search menu"
                className={`w-full bg-transparent text-sm outline-none placeholder:text-mocha/60 ${search ? "opacity-100" : "pointer-events-none opacity-0"}`}
              />
              <button onClick={() => { setSearch(!search); if (search) { setQuery(""); window.dispatchEvent(new CustomEvent("menu:search", { detail: "" })); } }} aria-label={search ? "Close search" : "Search menu"} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-espresso transition-colors hover:text-caramel">
                {search ? <X className="h-[18px] w-[18px]" /> : <Search className="h-[18px] w-[18px]" />}
              </button>
            </div>
            <button onClick={() => setCartOpen(!cartOpen)} className="relative flex h-10 w-10 items-center justify-center rounded-full text-espresso transition-colors hover:text-caramel" aria-label={`Cart, ${count} items`} aria-expanded={cartOpen}>
              <ShoppingBag className="h-[18px] w-[18px]" />
              {count > 0 && (
                <span ref={badge} className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-caramel px-1 text-[10px] font-semibold text-white">
                  {count}
                </span>
              )}
            </button>
            <Magnetic strength={0.25} className="hidden md:inline-block">
              <Btn href="#contact" className="!px-6 !py-2.5">Order Online</Btn>
            </Magnetic>
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-latte lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <div className={`grid overflow-hidden transition-all duration-500 lg:hidden ${open ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"}`}>
          <div className="min-h-0 overflow-hidden px-6">
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block border-b border-espresso/10 py-3 text-sm font-medium text-espresso">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </header>
      {cartOpen && <div className="absolute right-4 top-[calc(100%+8px)] z-50 w-[min(340px,calc(100vw-2rem))] rounded-3xl border border-white/70 bg-[#fffaf5]/95 p-5 shadow-[0_24px_60px_-24px_rgba(58,29,18,.5)] backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between"><h2 className="font-serif text-xl font-semibold text-espresso">Your order</h2><button onClick={() => setCartOpen(false)} aria-label="Close cart" className="rounded-full p-2 text-espresso/70 hover:bg-latte"><X className="h-4 w-4" /></button></div>
        {cartItems.length === 0 ? <p className="rounded-2xl bg-latte/50 px-4 py-5 text-sm text-espresso/70">Your bag is empty. Add a favorite from the menu.</p> : <>
          <ul className="max-h-60 space-y-2 overflow-y-auto">{cartItems.map((item, index) => <li key={`${item.name}-${index}`} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2.5 text-sm text-espresso"><span>{item.name}</span><span className="flex items-center gap-3">{item.price ? `$${item.price.toFixed(2)}` : ""}<button onClick={() => setCartItems((items) => items.filter((_, i) => i !== index))} aria-label={`Remove ${item.name}`} className="text-caramel hover:text-espresso"><Trash2 className="h-4 w-4" /></button></span></li>)}</ul>
          <div className="mt-4 flex items-center justify-between border-t border-espresso/10 pt-4 text-sm font-semibold text-espresso"><span>Subtotal</span><span>${cartItems.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</span></div>
          <a href="#contact" onClick={() => setCartOpen(false)} className="mt-4 block rounded-full bg-gradient-to-b from-[#bd6e3a] to-[#8a4422] px-5 py-3 text-center text-sm font-semibold text-white shadow-lg">Continue to order</a>
        </>}
      </div>}
    </div>
  );
}
