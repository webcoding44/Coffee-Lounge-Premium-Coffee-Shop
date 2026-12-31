import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MapPin, Coffee, UtensilsCrossed, Laptop, Users } from "lucide-react";
import { Bean, Btn, Magnetic, px } from "./ui";
import heroImg from "../assets/hero.jpg";

const slides = [heroImg, px(6613497, 1400, 1000), px(38908889, 1400, 1000)];

const feats = [
  { icon: Coffee, label: "Specialty\nCoffee" },
  { icon: UtensilsCrossed, label: "Fresh\nFood" },
  { icon: Laptop, label: "Work\nFriendly" },
  { icon: Users, label: "Cozy\nAmbience" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const slideEls = useRef<(HTMLDivElement | null)[]>([]);
  const [idx, setIdx] = useState(0);
  const first = useRef(true);

  /* intro timeline */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = root.current!.querySelector<SVGPathElement>(".swash")!;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap
        .timeline({ delay: 2.1, defaults: { ease: "power4.out" } })
        .from(".h-eyebrow", { y: 20, opacity: 0, duration: 0.8 })
        .from(".h-line", { yPercent: 115, rotate: 3, duration: 1.1, stagger: 0.14 }, "-=0.5")
        .to(path, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, "-=0.6")
        .from(".h-p", { y: 24, opacity: 0, duration: 0.9 }, "-=0.9")
        .from(".h-btn", { y: 24, opacity: 0, scale: 0.9, duration: 0.8, stagger: 0.12 }, "-=0.7")
        .from(".h-feat", { y: 30, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.6")
        .from(".h-img", { xPercent: 14, opacity: 0, duration: 1.6 }, 0.1)
        .from(".h-dots", { opacity: 0, y: 10 }, "-=0.6");

      gsap.to(".float-bean", {
        y: "random(-18,18)",
        x: "random(-10,10)",
        rotate: "random(-40,40)",
        duration: "random(2.5,4)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.4, from: "random" },
      });
      gsap.to(".glow-orb", { scale: 1.25, opacity: 0.8, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.8 });
    }, root);
    return () => ctx.revert();
  }, []);

  /* slide crossfade + autoplay */
  useEffect(() => {
    slideEls.current.forEach((el, i) => {
      if (!el) return;
      if (i === idx) {
        gsap.fromTo(el, { scale: first.current ? 1 : 1.14 }, { scale: 1, duration: 2.2, ease: "power2.out", overwrite: "auto" });
        gsap.to(el, { opacity: 1, duration: 1.1, overwrite: false });
      } else gsap.to(el, { opacity: 0, duration: 1.1 });
    });
    first.current = false;
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [idx]);

  /* mouse parallax */
  const onMove = (e: React.MouseEvent) => {
    const r = root.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(".h-img-inner", { x: x * -22, y: y * -14, duration: 1.2, ease: "power3.out" });
    gsap.to(".h-text", { x: x * 10, y: y * 6, duration: 1.2, ease: "power3.out" });
    gsap.to(".float-bean-wrap", { x: x * 40, y: y * 26, duration: 1.4, ease: "power3.out" });
  };

  return (
    <section id="home" className="mx-auto max-w-[1280px] px-3 pt-4 md:px-6">
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="heroClip" clipPathUnits="objectBoundingBox">
            <path d="M0.17,0 H1 V1 H0.02 C0.1,0.82 0.16,0.7 0.1,0.52 C0.05,0.36 0.09,0.2 0.17,0 Z" />
          </clipPath>
        </defs>
      </svg>
      <section
        ref={root}
        onMouseMove={onMove}
        className="grain relative overflow-hidden rounded-[44px] bg-gradient-to-br from-[#fffaf5] via-[#fbeadc] to-[#f3dcc7] shadow-[0_30px_70px_-40px_rgba(58,29,18,0.5)] lg:min-h-[620px]"
      >
        {/* image */}
        <div className="h-img relative h-[340px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[66%]" style={{ clipPath: "url(#heroClip)" }}>
          <div className="h-img-inner absolute -inset-6">
            {slides.map((s, i) => (
              <div key={i} ref={(el) => { slideEls.current[i] = el; }} className="absolute inset-0" style={{ opacity: i === 0 ? 1 : 0 }}>
                <img src={s} alt="Signature coffee at The Coffee Lounge" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f6e2d0]/70 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        </div>

        {/* glow orbs */}
        <span className="glow-orb pointer-events-none absolute right-[35%] top-[18%] hidden h-24 w-24 rounded-full bg-amber-200/50 blur-2xl lg:block" />
        <span className="glow-orb pointer-events-none absolute right-[8%] top-[10%] hidden h-32 w-32 rounded-full bg-orange-200/40 blur-3xl lg:block" />

        {/* beans */}
        <div className="float-bean-wrap pointer-events-none absolute inset-0 hidden lg:block">
          <Bean className="float-bean absolute bottom-[14%] left-[43%] h-7 w-5 rotate-12 drop-shadow-lg" />
          <Bean className="float-bean absolute bottom-[8%] left-[47%] h-5 w-4 -rotate-45 drop-shadow-lg" />
          <Bean className="float-bean absolute bottom-[19%] left-[41%] h-4 w-3 rotate-[70deg] drop-shadow-lg" />
        </div>

        {/* dots */}
        <div className="h-dots absolute bottom-6 right-8 z-20 flex items-center gap-2 max-lg:bottom-4">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} aria-label={`Slide ${i + 1}`} className={`h-2 rounded-full transition-all duration-500 ${i === idx ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white"}`} />
          ))}
        </div>

        {/* text */}
        <div className="h-text relative z-10 px-7 pb-10 pt-10 sm:px-10 lg:max-w-[52%] lg:px-14 lg:pb-12 lg:pt-14">
          <p className="h-eyebrow text-[11px] font-semibold uppercase tracking-[0.38em] text-espresso">Premium Coffee Experience</p>
          <h1 className="mt-6 font-serif text-[52px] font-medium leading-[0.98] tracking-tight text-espresso sm:text-[64px] lg:text-[74px]">
            <span className="block overflow-hidden pb-2"><span className="h-line block">More Than</span></span>
            <span className="block overflow-hidden pb-3">
              <span className="h-line block">
                Just{" "}
                <span className="relative inline-block italic text-caramel">
                  Coffee
                  <svg viewBox="0 0 90 70" fill="none" className="absolute -right-[58px] bottom-1 hidden h-14 w-16 text-caramel sm:block" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path className="swash" d="M2 44C26 50 54 46 62 22c3-8 2-14-2-19" />
                    <path d="M60 4C74 8 82 22 76 34 62 30 56 16 60 4Z" fill="currentColor" fillOpacity=".2" />
                  </svg>
                </span>
              </span>
            </span>
          </h1>
          <p className="h-p mt-5 max-w-[390px] text-[16.5px] leading-[1.55] text-espresso/85">
            Artisan coffee, fresh bites, and a cozy ambience — your perfect place to relax, work, and connect.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="h-btn"><Magnetic><Btn href="#contact">Order Online</Btn></Magnetic></div>
            <div className="h-btn">
              <Magnetic>
                <Btn variant="outline" href="#locations" icon={<MapPin className="h-4 w-4 text-espresso group-hover:text-white" />} className="flex-row-reverse">
                  Find a Café
                </Btn>
              </Magnetic>
            </div>
          </div>

          <div className="mt-9 grid max-w-[430px] grid-cols-4 gap-2">
            {feats.map(({ icon: I, label }) => (
              <div key={label} className="h-feat group cursor-default text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-espresso transition-all duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[8deg] group-hover:bg-caramel group-hover:text-white group-hover:shadow-lg">
                  <I className="h-[26px] w-[26px]" strokeWidth={1.4} />
                </div>
                <p className="mt-1 whitespace-pre-line text-[11.5px] font-medium leading-tight text-espresso">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
