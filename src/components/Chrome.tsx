import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { CupLogo } from "./ui";

gsap.registerPlugin(ScrollTrigger);

export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ onComplete: () => setGone(true) })
        .from(".ld-logo", { scale: 0.6, opacity: 0, duration: 0.7, ease: "back.out(2)" })
        .from(".ld-text", { y: 20, opacity: 0, duration: 0.5 }, "-=0.3")
        .to(".ld-bar", { scaleX: 1, duration: 0.8, ease: "power2.inOut" }, "-=0.2")
        .to(".ld-content", { y: -30, opacity: 0, duration: 0.4 })
        .to(root.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "-=0.1");
    }, root);
    return () => ctx.revert();
  }, []);
  if (gone) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[200] flex items-center justify-center bg-espresso" style={{ borderRadius: "0 0 50% 50% / 0 0 8% 8%" }}>
      <div className="ld-content flex flex-col items-center text-[#f4e3d5]">
        <CupLogo className="ld-logo h-20 w-20" />
        <p className="ld-text mt-4 font-serif text-3xl">
          The <span className="italic text-copper">Coffee</span> Lounge
        </p>
        <div className="mt-6 h-[3px] w-48 overflow-hidden rounded-full bg-white/15">
          <div className="ld-bar h-full origin-left scale-x-0 rounded-full bg-copper" />
        </div>
      </div>
    </div>
  );
}

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = gsap.to(ref.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, []);
  return <div ref={ref} className="fixed left-0 top-0 z-[150] h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-copper to-mocha" />;
}

export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.1 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.1 });
    const move = (e: MouseEvent) => {
      gsap.to([ring.current, dot.current], { opacity: 1, duration: 0.3 });
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const hit = (e.target as HTMLElement).closest("a,button,input,[data-hover]");
      gsap.to(ring.current, {
        scale: hit ? 1.9 : 1,
        backgroundColor: hit ? "rgba(164,86,42,0.15)" : "rgba(164,86,42,0)",
        duration: 0.3,
      });
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);
  return (
    <>
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[190] -ml-5 -mt-5 hidden h-10 w-10 rounded-full border border-caramel/70 opacity-0 md:block" />
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[190] -ml-[3px] -mt-[3px] hidden h-1.5 w-1.5 rounded-full bg-caramel opacity-0 md:block" />
    </>
  );
}

export function Toast() {
  const ref = useRef<HTMLDivElement>(null);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    let tl: gsap.core.Timeline | null = null;
    const h = (e: Event) => {
      setMsg((e as CustomEvent).detail as string);
      tl?.kill();
      tl = gsap
        .timeline()
        .fromTo(ref.current, { y: 40, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" })
        .to(ref.current, { y: 40, opacity: 0, duration: 0.4 }, "+=2");
    };
    window.addEventListener("toast", h);
    return () => window.removeEventListener("toast", h);
  }, []);
  return (
    <div ref={ref} className="pointer-events-none fixed bottom-6 right-6 z-[160] flex items-center gap-3 rounded-full bg-espresso px-5 py-3 text-sm text-white opacity-0 shadow-2xl">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-copper">
        <Check className="h-4 w-4" />
      </span>
      {msg}
    </div>
  );
}
