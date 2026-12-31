import { useRef } from "react";
import type { ReactNode, MouseEvent, CSSProperties } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

export const px = (id: number, w = 600, h = 600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

/* ---------- Brand icons ---------- */
type IP = { className?: string };
export const Instagram = ({ className }: IP) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);
export const Facebook = ({ className }: IP) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M14 8.5V6.9c0-.8.2-1.2 1.3-1.2H17V3h-2.5C11.8 3 10.6 4.5 10.6 6.7v1.8H8.5V11.5h2.1V21H14v-9.5h2.6l.4-3z" />
  </svg>
);
export const TikTok = ({ className }: IP) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M16.6 3c.3 2.3 1.6 3.7 3.9 3.9v2.8c-1.4.1-2.6-.3-3.8-1.1v6.1c0 3.8-3.1 5.6-6 5.1-2.5-.5-4.2-2.8-3.8-5.4.4-2.7 2.9-4.3 5.4-3.9v2.9c-1.5-.4-2.6.4-2.7 1.6-.2 1.5 1.2 2.5 2.4 2.1.8-.3 1.2-1 1.2-1.9V3h3.4z" />
  </svg>
);
export const YouTube = ({ className }: IP) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" />
  </svg>
);

/* ---------- Logo ---------- */
export const CupLogo = ({ className }: IP) => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 28h34v9a15 15 0 0 1-15 15h-4a15 15 0 0 1-15-15v-9z" />
    <path d="M46 31h3.5a5.5 5.5 0 0 1 0 11H44" />
    <path d="M6 57h46" />
    <path d="M23 22c-3-3 3-5 0-9" className="steam" />
    <path d="M31 22c-3-3 3-5 0-9" className="steam" style={{ animationDelay: "0.8s" }} />
    <path d="M37 21c0-6 4-9 10-9 0 6-4 9-10 9z" fill="currentColor" fillOpacity="0.2" />
  </svg>
);

export const Bean = ({ className, style }: { className?: string; style?: CSSProperties }) => (
  <svg viewBox="0 0 40 56" className={className} style={style}>
    <ellipse cx="20" cy="28" rx="17" ry="25" fill="#4d2718" />
    <ellipse cx="14" cy="18" rx="5" ry="10" fill="#7a4a30" opacity=".55" transform="rotate(-12 14 18)" />
    <path d="M20 4C8 20 32 34 20 52" stroke="#1f0d06" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

export const LeafArt = ({ className, style }: { className?: string; style?: CSSProperties }) => (
  <svg viewBox="0 0 200 220" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className={className} style={style}>
    <path d="M20 210C14 110 70 30 172 14c4 98-50 180-152 196z" />
    <path d="M20 210L168 20" />
    {[0.2, 0.34, 0.48, 0.62, 0.76].map((t, i) => {
      const x = 20 + 148 * t;
      const y = 210 - 190 * t;
      return (
        <g key={i}>
          <path d={`M${x} ${y}q${-34 + i * 2} ${-10} ${-52 + i * 6} ${14}`} opacity=".7" />
          <path d={`M${x} ${y}q${6} ${-30} ${34 - i * 3} ${-36}`} opacity=".7" />
        </g>
      );
    })}
  </svg>
);

/* ---------- Magnetic wrapper ---------- */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - r.left - r.width / 2) * strength,
      y: (e.clientY - r.top - r.height / 2) * strength,
      duration: 0.4,
      ease: "power3.out",
    });
  };
  const leave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1,0.4)" });
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}

/* ---------- 3D tilt ---------- */
export function Tilt({ children, className = "", max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(ref.current, { rotateY: x * max * 2, rotateX: -y * max * 2, transformPerspective: 900, duration: 0.4, ease: "power2.out" });
  };
  const leave = () => gsap.to(ref.current, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "elastic.out(1,0.5)" });
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={className}>
      {children}
    </div>
  );
}

/* ---------- Buttons ---------- */
export function Btn({
  children,
  variant = "primary",
  icon,
  className = "",
  onClick,
  type = "button",
  href,
}: {
  children: ReactNode;
  variant?: "primary" | "outline";
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  href?: string;
}) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[14px] font-medium transition-all duration-300 cursor-pointer active:scale-95";
  const styles =
    variant === "primary"
      ? "btn-shine bg-gradient-to-b from-[#bd6e3a] to-[#8a4422] text-white shadow-[0_10px_24px_-8px_rgba(138,68,34,0.7)] hover:shadow-[0_16px_30px_-8px_rgba(138,68,34,0.85)]"
      : "border border-espresso/30 bg-white/60 text-espresso backdrop-blur hover:bg-espresso hover:text-white hover:border-espresso";
  const content = (
    <>
      {variant === "outline" ? null : null}
      {children}
      {icon === undefined ? (
        variant === "primary" ? <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" /> : null
      ) : (
        icon
      )}
    </>
  );
  if (href)
    return (
      <a href={href} className={`${base} ${styles} ${className}`} onClick={onClick}>
        {content}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={`${base} ${styles} ${className}`}>
      {content}
    </button>
  );
}

export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4" data-reveal>
      <div className="flex flex-1 items-center gap-4">
        <h2 className="font-serif text-[28px] font-semibold leading-none text-espresso md:text-[34px]">{children}</h2>
        <span data-line className="hidden h-px w-10 origin-left bg-caramel sm:block" />
      </div>
      {right}
    </div>
  );
}

export function ViewAll({ children, href = "#" }: { children: ReactNode; href?: string }) {
  return (
    <a href={href} className="group inline-flex items-center gap-2 text-[13px] font-semibold text-espresso">
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-espresso transition-transform duration-500 group-hover:scale-x-100" />
      </span>
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
    </a>
  );
}
