"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Theme = "light" | "dark";
const KEY = "theme";

/** Runs in <head> before paint: the visitor's stored choice, else light (the signature look). No flash. */
export const themeScript = `(function(){try{var t=localStorage.getItem('${KEY}');if(t!=='dark'){t='light'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','light')}})();`;

const current = (): Theme => (typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");

function apply(t: Theme) {
  document.documentElement.setAttribute("data-theme", t);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "dark" ? "#0E0E12" : "#F6F5F1");
}

/**
 * N02 · theme switch — pill track (faint sun · moon), a sticker knob that springs
 * across: butter sun in light, lilac moon in dark. Icon swaps with a spin;
 * the page changes with a circular reveal from the button (View Transitions,
 * skipped for reduced motion / unsupported browsers).
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(current());
  }, []);

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    const run = () => {
      apply(next);
      setTheme(next);
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (reduce || !doc.startViewTransition) return run();
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = doc.startViewTransition(run);
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.76,0,.24,1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  const dark = theme === "dark";
  const sun = (
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
    </>
  );
  const moon = <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />;
  const icon = (d: React.ReactNode, size: number) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  );

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      onClick={toggle}
      aria-label="Dark theme"
      title={dark ? "Switch to light" : "Switch to dark"}
      className={`theme-toggle group bd relative flex h-12 w-[88px] shrink-0 items-center justify-between rounded-full bg-white px-[13px] text-muted [--kx:40px] md:h-11 md:w-[80px] md:px-3 md:[--kx:36px] ${className}`}
    >
      {/* the faint icon on the side the knob isn't on */}
      <span className={`transition-opacity duration-300 ${dark ? "opacity-100" : "opacity-0"}`}>{icon(sun, 16)}</span>
      <span className={`transition-opacity duration-300 ${dark ? "opacity-0" : "opacity-100"}`}>{icon(moon, 16)}</span>
      <span
        className={`bd absolute left-[4px] top-1/2 flex size-[38px] items-center justify-center rounded-full text-ink transition-[transform,background-color] duration-500 ease-spring group-hover:scale-[1.06] group-active:scale-90 md:size-[34px] ${dark ? "bg-lilac" : "bg-butter"}`}
        style={{ transform: `translateY(-50%) translateX(${dark ? "var(--kx)" : "0px"})` }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            className="flex"
            initial={{ rotate: -120, scale: 0.3, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 120, scale: 0.3, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {icon(dark ? moon : sun, 17)}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
