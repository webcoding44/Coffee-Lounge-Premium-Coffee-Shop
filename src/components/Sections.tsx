import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import gsap from "gsap";
import { ArrowRight, Bean as BeanIcon, ChevronLeft, ChevronRight, Coffee, Leaf, Plus, Send, Star, Users, MapPin, Clock } from "lucide-react";
import interiorImg from "../assets/interior.jpg";
import newsImg from "../assets/newsletter.jpg";
import avatarImg from "../assets/avatar.jpg";
import { Bean, Btn, LeafArt, Magnetic, SectionTitle, Tilt, ViewAll, px, CupLogo, Instagram, Facebook, TikTok, YouTube } from "./ui";

/* ================= Signature Drinks ================= */
const drinks = [
  { name: "Classic Cappuccino", category: "Coffee", price: 4.5, img: px(2226091, 500, 500) },
  { name: "Caramel Macchiato", category: "Coffee", price: 5.25, img: px(5305639, 500, 500) },
  { name: "Matcha Latte", category: "Tea", price: 5, img: px(911810, 500, 500) },
  { name: "Mocha Delight", category: "Coffee", price: 5.5, img: px(31569964, 500, 500) },
  { name: "Cold Brew", category: "Cold Drinks", price: 4.75, img: px(13302015, 500, 500) },
];

export function Drinks() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = ["All", "Coffee", "Tea", "Cold Drinks"];
  useEffect(() => {
    const onSearch = (event: Event) => setQuery((event as CustomEvent<string>).detail.toLowerCase().trim());
    window.addEventListener("menu:search", onSearch);
    return () => window.removeEventListener("menu:search", onSearch);
  }, []);
  const visibleDrinks = drinks.filter((drink) => (category === "All" || drink.category === category) && drink.name.toLowerCase().includes(query));
  const addDrink = (name: string, price: number) => {
    window.dispatchEvent(new CustomEvent("cart:add", { detail: { name, price } }));
    window.dispatchEvent(new CustomEvent("toast", { detail: `${name} added to your order` }));
  };
  return (
    <section id="menu" className="mx-auto mt-10 max-w-[1280px] px-3 md:px-6">
      <div className="rounded-[44px] bg-white/45 px-5 pb-7 pt-8 shadow-[0_20px_60px_-40px_rgba(58,29,18,0.4)] backdrop-blur-sm md:px-8">
        <SectionTitle right={<ViewAll>View Full Menu</ViewAll>}>Our Signature Drinks</SectionTitle>
        <div className="mb-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filter drinks by category">
          {categories.map((item) => <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${category === item ? "bg-espresso text-white shadow-md" : "bg-white/80 text-espresso hover:bg-latte"}`}>{item}</button>)}
          {query && <span className="ml-auto text-xs text-espresso/60">{visibleDrinks.length} result{visibleDrinks.length === 1 ? "" : "s"}</span>}
        </div>
        {visibleDrinks.length ? <div data-stagger key={`${category}-${query}`} className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {visibleDrinks.map((d) => (
            <Tilt key={d.name} max={6}>
              <div
                data-hover
                className="group relative block aspect-[1/1.12] overflow-hidden rounded-[22px] shadow-[0_14px_30px_-16px_rgba(58,29,18,0.6)] transition-shadow duration-500 hover:shadow-[0_28px_44px_-16px_rgba(58,29,18,0.7)]"
              >
                <img src={d.img} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.14] group-hover:rotate-1" />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1.5 rounded-[14px] bg-white/95 py-2 pl-3 pr-2 backdrop-blur">
                  <div className="min-w-0"><span className="block truncate text-[11px] font-semibold text-espresso">{d.name}</span><span className="text-[11px] text-caramel">${d.price.toFixed(2)}</span></div>
                  <button onClick={() => addDrink(d.name, d.price)} aria-label={`Add ${d.name} to order`} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#b86a36] to-[#7d3b1d] text-white transition-transform hover:scale-110 active:scale-95"><Plus className="h-4 w-4" /></button>
                </div>
              </div>
            </Tilt>
          ))}
        </div> : <div className="rounded-2xl bg-latte/40 px-5 py-10 text-center text-sm text-espresso/70">No drinks match that search. Try another name or category.</div>}
      </div>
    </section>
  );
}

/* ================= About ================= */
export function About() {
  return (
    <section id="about" className="relative mx-auto mt-12 max-w-[1280px] px-3 md:px-6">
      <div className="relative grid items-center gap-8 lg:grid-cols-[1.45fr_1fr]">
        <div data-reveal className="relative">
          <div className="relative h-[320px] overflow-hidden rounded-[30px_30px_30px_110px] shadow-[0_30px_60px_-30px_rgba(58,29,18,0.6)] md:h-[400px] lg:rounded-[110px_36px_36px_110px]">
            <img data-parallax="9" src={interiorImg} alt="Café interior" className="absolute -top-[10%] left-0 h-[120%] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/30 to-transparent" />
          </div>
          <div className="absolute -bottom-5 right-6 hidden items-center gap-3 rounded-2xl bg-white/95 px-5 py-3 shadow-xl sm:flex" data-float>
            <span className="font-serif text-3xl font-semibold text-caramel">12+</span>
            <span className="text-[11px] font-medium uppercase leading-tight tracking-wider text-espresso">Years of<br />Great Coffee</span>
          </div>
        </div>

        <div className="relative px-2 lg:pr-24">
          <LeafArt data-parallax-leaf className="absolute -right-4 top-1/2 hidden h-52 w-44 -translate-y-1/2 rotate-[8deg] text-copper/70 lg:block" />
          <p data-reveal className="text-[11px] font-semibold uppercase tracking-[0.35em] text-espresso">The Coffee Lounge</p>
          <h2 data-reveal className="mt-4 font-serif text-[40px] font-medium leading-[1.05] text-espresso md:text-[46px]">
            A Modern Café <br />for Coffee Lovers
          </h2>
          <p data-reveal className="mt-5 max-w-[340px] text-[15.5px] leading-relaxed text-espresso/80">
            Blending premium coffee, delicious food, and a warm, stylish space for every coffee moment.
          </p>
          <div data-reveal className="mt-7">
            <Magnetic><Btn href="#about" className="!px-8">Our Story</Btn></Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= Features band ================= */
const bandItems = [
  { icon: BeanIcon, a: "Premium Beans", b: "Sourced Globally" },
  { icon: Coffee, a: "Expert", b: "Baristas" },
  { icon: Leaf, a: "Fresh & Quality", b: "Ingredients" },
  { icon: Users, a: "A Space to", b: "Relax & Connect" },
];

export function Band() {
  return (
    <section className="relative mx-auto -mt-2 max-w-[1280px] px-3 md:px-6 lg:mt-6">
      <Bean className="float-deco absolute -left-1 -top-6 hidden h-8 w-6 rotate-45 md:block" />
      <Bean className="float-deco absolute left-3 top-14 hidden h-6 w-4 -rotate-12 md:block" />
      <div data-reveal className="grain relative overflow-hidden rounded-[40px] bg-gradient-to-r from-[#3b1d11] via-[#4a2517] to-[#3b1d11] px-4 py-8 shadow-[0_30px_60px_-30px_rgba(58,29,18,0.9)] md:px-10">
        <span className="pointer-events-none absolute -left-10 top-0 h-full w-40 bg-gradient-to-r from-copper/20 to-transparent blur-2xl" />
        <div data-stagger className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {bandItems.map((it, i) => (
            <div key={it.a} className={`group relative flex cursor-default flex-col items-center text-center ${i > 0 ? "md:border-l md:border-white/15" : ""}`}>
              <it.icon className="h-8 w-8 text-[#f1d3b8] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:scale-125 group-hover:text-copper" strokeWidth={1.3} />
              <p className="mt-3 text-[14px] font-medium leading-snug text-[#f6e6d8]">
                {it.a}<br />{it.b}
              </p>
              <span className="mt-2 h-px w-0 bg-copper transition-all duration-500 group-hover:w-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= Bestsellers ================= */
const best = [
  { name: "Butter Croissant", price: 3.75, img: px(6202224, 500, 400) },
  { name: "Chocolate Cake", price: 6.25, img: px(13871292, 500, 400) },
  { name: "Grilled Veg Sandwich", price: 8.5, img: px(9240536, 500, 400) },
];

export function Bestsellers() {
  const add = (name: string) => {
    const item = best.find((product) => product.name === name);
    window.dispatchEvent(new CustomEvent("cart:add", { detail: { name, price: item?.price ?? 0 } }));
    window.dispatchEvent(new CustomEvent("toast", { detail: `${name} added to your order` }));
  };
  return (
    <div>
      <SectionTitle right={<ViewAll>View All</ViewAll>}>Bestsellers</SectionTitle>
      <div data-stagger className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {best.map((b) => (
          <Tilt key={b.name} max={6}>
            <div className="group overflow-hidden rounded-[20px] bg-white shadow-[0_14px_30px_-18px_rgba(58,29,18,0.6)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_40px_-18px_rgba(58,29,18,0.6)]">
              <div className="h-[120px] overflow-hidden sm:h-[110px]">
                <img src={b.img} alt={b.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.15] group-hover:-rotate-1" />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <span className="text-[12px] font-semibold leading-tight text-espresso">{b.name}<small className="mt-1 block font-medium text-caramel">${b.price.toFixed(2)}</small></span>
                <button
                  onClick={() => add(b.name)}
                  aria-label={`Add ${b.name}`}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#b86a36] to-[#7d3b1d] text-white transition-transform duration-300 hover:rotate-90 hover:scale-125 active:scale-90"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </div>
  );
}

/* ================= Testimonials ================= */
const reviews = [
  { name: "Emily Carter", img: avatarImg, text: "Amazing coffee, cozy vibe, and friendly staff! My go-to place for work and hangouts." },
  { name: "Sophia Bennett", img: px(325865, 300, 300), text: "The caramel macchiato is dreamy and the croissants are always warm. I basically live here on weekends." },
  { name: "Olivia Martin", img: px(35367077, 300, 300), text: "Beautiful space, fast wifi and the best matcha in town. Perfect spot to get things done." },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const go = (to: number, dir: number) => {
    if (busy.current) return;
    busy.current = true;
    gsap.to(box.current, {
      x: -40 * dir,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        setI(((to % reviews.length) + reviews.length) % reviews.length);
        requestAnimationFrame(() => {
          gsap.fromTo(box.current, { x: 40 * dir, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power3.out", onComplete: () => { busy.current = false; } });
          gsap.fromTo(".star", { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, stagger: 0.07, duration: 0.5, ease: "back.out(3)" });
        });
      },
    });
  };
  const r = reviews[i];
  return (
    <div id="events">
      <SectionTitle>What Our Guests Say</SectionTitle>
      <div data-reveal className="relative flex items-center">
        <button onClick={() => go(i - 1, -1)} aria-label="Previous" className="absolute -left-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-espresso shadow-lg transition-all duration-300 hover:scale-110 hover:bg-espresso hover:text-white">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="w-full overflow-hidden rounded-[26px] bg-white px-12 py-6 shadow-[0_20px_40px_-24px_rgba(58,29,18,0.5)]">
          <div ref={box} className="flex items-center gap-5">
            <img src={r.img} alt={r.name} className="h-[92px] w-[92px] shrink-0 rounded-full object-cover ring-4 ring-latte" />
            <div>
              <div className="mb-1 flex gap-0.5">
                {[...Array(5)].map((_, k) => (
                  <Star key={k} className="star h-4 w-4 fill-[#f0a21c] text-[#f0a21c]" />
                ))}
              </div>
              <p className="font-serif text-[13.5px] italic leading-snug text-espresso">“{r.text}”</p>
              <p className="mt-2 text-[12.5px] font-semibold text-espresso">{r.name}</p>
            </div>
          </div>
          <div className="mt-3 flex justify-center gap-1.5">
            {reviews.map((_, k) => (
              <button key={k} onClick={() => go(k, k > i ? 1 : -1)} aria-label={`Review ${k + 1}`} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-6 bg-espresso" : "w-1.5 bg-espresso/25 hover:bg-espresso/50"}`} />
            ))}
          </div>
        </div>
        <button onClick={() => go(i + 1, 1)} aria-label="Next" className="absolute -right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-espresso shadow-lg transition-all duration-300 hover:scale-110 hover:bg-espresso hover:text-white">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function BestAndReviews() {
  return (
    <section className="mx-auto mt-12 max-w-[1280px] px-3 md:px-6">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr]">
        <Bestsellers />
        <Testimonials />
      </div>
    </section>
  );
}

/* ================= Newsletter ================= */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    gsap
      .timeline({ onComplete: () => setDone(true) })
      .to(".send-icon", { x: 60, y: -40, opacity: 0, rotate: 20, duration: 0.5, ease: "power2.in" })
      .set(".send-icon", { x: 0, y: 0, opacity: 1, rotate: 0 });
    window.dispatchEvent(new CustomEvent("toast", { detail: "Welcome to the Coffee Loop!" }));
  };

  return (
    <section id="contact" className="mx-auto mt-14 max-w-[1280px] px-3 md:px-6">
      <div data-reveal className="grain relative rounded-[46px] bg-gradient-to-r from-[#3b1d11] via-[#4d2718] to-[#6b3a24] px-6 py-8 shadow-[0_30px_70px_-30px_rgba(58,29,18,0.9)] md:px-12 lg:overflow-visible">
        <div className="relative z-10 grid items-center gap-6 lg:grid-cols-[auto_1px_1fr_300px]">
          <h2 className="font-serif text-[34px] font-medium leading-[1.05] text-[#fbeee2] md:text-[40px]">
            Stay in the <br />
            <span className="italic">Coffee Loop!</span>
          </h2>
          <span className="hidden h-16 w-px bg-white/25 lg:block" />
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <p className="max-w-[230px] text-[13px] leading-snug text-[#f1ddcc]">Subscribe for special offers, new menu launches, and café events.</p>
            {done ? (
              <div className="flex flex-1 items-center gap-3 rounded-full bg-white/95 px-6 py-3.5 text-sm font-medium text-espresso">
                <span className="text-lg">☕</span> Thank you! You're in the loop.
              </div>
            ) : (
              <form onSubmit={submit} className="group flex flex-1 overflow-hidden rounded-full bg-white shadow-lg transition-shadow duration-300 focus-within:shadow-[0_0_0_4px_rgba(194,122,69,0.5)]">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 bg-transparent px-6 py-3.5 text-[13px] text-espresso outline-none placeholder:text-espresso/50"
                />
                <button ref={btn} aria-label="Subscribe" className="flex w-16 items-center justify-center bg-gradient-to-b from-[#c27a45] to-[#8a4422] text-white transition-all duration-300 hover:w-20">
                  <Send className="send-icon h-[18px] w-[18px]" />
                </button>
              </form>
            )}
          </div>
          <div className="hidden lg:block" />
        </div>
        <img
          src={newsImg}
          alt=""
          className="news-img pointer-events-none absolute -bottom-0 right-4 hidden h-[190px] w-[270px] rounded-[40px] object-cover shadow-2xl lg:block"
          style={{ transform: "rotate(-3deg)" }}
        />
      </div>
    </section>
  );
}

/* ================= Marquee + Footer ================= */
export function Footer() {
  const words = ["Specialty Coffee", "Fresh Bites", "Cozy Ambience", "Work Friendly", "Artisan Pastries", "Premium Beans"];
  return (
    <footer id="locations" className="mx-auto mt-14 max-w-[1280px] px-3 pb-8 md:px-6">
      <div className="overflow-hidden border-y border-espresso/10 py-4">
        <div className="marquee flex w-max gap-10 whitespace-nowrap">
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i} className="flex items-center gap-10 font-serif text-2xl italic text-espresso/70">
              {w}
              <Coffee className="h-5 w-5 text-caramel" />
            </span>
          ))}
        </div>
      </div>
      <div data-reveal className="grid gap-8 py-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-caramel">
            <CupLogo className="h-10 w-10" />
            <span className="font-serif text-2xl font-semibold text-espresso">The Coffee Lounge</span>
          </div>
          <p className="mt-3 max-w-[260px] text-sm text-espresso/70">More than just coffee — a place to relax, work, and connect.</p>
          <div className="mt-4 flex gap-3">
            {[Instagram, Facebook, TikTok, YouTube].map((I, k) => (
              <a key={k} href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-white transition-all duration-300 hover:-translate-y-1 hover:bg-caramel">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="text-sm text-espresso/80">
          <h4 className="mb-3 font-serif text-lg font-semibold text-espresso">Explore</h4>
          {["Menu", "About Us", "Events", "Careers"].map((l) => (
            <a key={l} href="#" className="block py-1 transition-all hover:translate-x-1.5 hover:text-caramel">{l}</a>
          ))}
        </div>
        <div className="text-sm text-espresso/80">
          <h4 className="mb-3 font-serif text-lg font-semibold text-espresso">Visit Us</h4>
          <p className="flex gap-2 py-1"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />123 Brew Street, Maple City, CA</p>
          <p className="flex gap-2 py-1"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />Mon–Sun · 7am – 10pm</p>
        </div>
        <div className="text-sm text-espresso/80">
          <h4 className="mb-3 font-serif text-lg font-semibold text-espresso">Contact</h4>
          <p className="py-1">+1 (415) 987-6543</p>
          <p className="py-1">hello@thecoffeelounge.com</p>
        </div>
      </div>
      <p className="text-center text-xs text-espresso/50">© 2026 The Coffee Lounge. Brewed with love.</p>
    </footer>
  );
}
