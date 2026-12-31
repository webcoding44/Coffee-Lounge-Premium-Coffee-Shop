import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cursor, Loader, ScrollProgress, Toast } from "./components/Chrome";
import { Header, TopBar } from "./components/Header";
import Hero from "./components/Hero";
import { About, Band, BestAndReviews, Drinks, Footer, Newsletter } from "./components/Sections";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // top bar + header intro
      gsap.from(".topbar", { yPercent: -100, duration: 0.8, delay: 2.0, ease: "power3.out" });
      gsap.from(".header-pill", { y: -40, opacity: 0, duration: 1, delay: 2.1, ease: "power3.out" });

      // generic reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" },
        });
      });

      // staggered children
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 60,
          opacity: 0,
          scale: 0.94,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // title lines draw
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el) => {
        gsap.from(el, { scaleX: 0, duration: 1, delay: 0.3, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 92%" } });
      });

      // parallax images
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amt = Number(el.dataset.parallax) || 8;
        gsap.fromTo(
          el,
          { yPercent: -amt },
          { yPercent: amt, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });

      // floating decor
      gsap.to("[data-float]", { y: -10, duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".float-deco", { y: "random(-14,14)", rotate: "+=25", duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.5 });
      gsap.to(".news-img", { y: -8, rotate: -1, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, root);

    const t = setTimeout(() => ScrollTrigger.refresh(), 2500);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root} className="relative">
      <Loader />
      <ScrollProgress />
      <Cursor />
      <Toast />
      <TopBar />
      <Header />
      <main>
        <Hero />
        <Drinks />
        <About />
        <Band />
        <BestAndReviews />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
