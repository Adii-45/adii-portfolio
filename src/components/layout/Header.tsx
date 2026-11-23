"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { TLink } from "@/components/motion/PageTransition";
import { Availability, LogoMark } from "@/components/ui/bits";
import { Close } from "@/components/ui/icons";
import { useLenis } from "@/components/motion/SmoothScroll";
import { nav, extLink, site } from "@/content/site";

/**
 * Primary nav. M14 smart nav: hides on scroll down, returns on scroll up;
 * pill tightens after 80px. Mobile (<768): logo + lime burger → full-screen
 * blue menu with rising links.
 */
export function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastY.current;
      setCompact(y > 80);
      if (y < 120) setHidden(false);
      else if (dy > 6) setHidden(true);
      else if (dy < -6) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menu on route change; lock scroll while open
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
  }, [open, lenis]);

  const isActive = (href: string) => (href === "/work" ? pathname.startsWith("/work") : pathname === href);

  return (
    <>
      <header
        className="sticky top-0 z-40 transition-transform duration-500 ease-out"
        style={{ transform: hidden && !open ? "translateY(-110%)" : "translateY(0)" }}
      >
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-4 md:py-5">
          <TLink href="/" className="group flex items-center gap-2 text-[20px] font-extrabold tracking-[-0.02em] no-underline md:gap-[10px] md:text-[22px]" aria-label={`${site.handle} — home`}>
            <LogoMark size={36} className="max-md:!text-[28px]" />
            {site.handle}
            <span className="text-tangerine">.</span>
          </TLink>

          <nav
            aria-label="Primary"
            className={`bd hidden items-center gap-1 rounded-full bg-white transition-[padding] duration-300 md:flex lg:gap-[6px] ${compact ? "p-1" : "p-[5px] lg:p-[6px]"}`}
          >
            {pathname !== "/" && (
              <TLink href="/" className="pill rounded-full px-4 py-[10px] text-[15px] font-semibold no-underline hover:text-blue lg:px-[18px]">
                Home
              </TLink>
            )}
            {nav.slice(0, 3).map((item) => {
              const active = isActive(item.href);
              return (
                <TLink
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`pill rounded-full px-4 py-[10px] text-[15px] no-underline lg:px-[18px] ${active ? "bg-lime font-bold" : "font-semibold hover:text-blue"}`}
                >
                  <span className="lg:hidden">{"short" in item ? item.short : item.label}</span>
                  <span className="hidden lg:inline">{item.label}</span>
                </TLink>
              );
            })}
            <TLink
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              className={`pill rounded-full px-4 py-[10px] text-[15px] font-bold no-underline lg:px-[18px] ${pathname === "/contact" ? "bg-lime text-ink" : "bg-ink text-white"}`}
            >
              Let&apos;s talk
            </TLink>
          </nav>

          <Availability className="hidden lg:flex" />

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="bd flex size-12 flex-col items-center justify-center gap-[5px] rounded-full bg-lime md:hidden"
          >
            <span className="block h-[2px] w-[18px] bg-ink" />
            <span className="block h-[2px] w-[18px] bg-ink" />
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} isActive={isActive} />
    </>
  );
}

function MobileMenu({ open, onClose, isActive }: { open: boolean; onClose: () => void; isActive: (h: string) => boolean }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-blue text-white md:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between px-4 py-4">
            <span className="group flex items-center gap-2 text-[20px] font-extrabold">
              <LogoMark size={28} bg="#CBF542" ink="#15151A" spark="#FFFFFF" />
              {site.handle}
              <span className="text-lime">.</span>
            </span>
            <button type="button" aria-label="Close menu" onClick={onClose} className="bd flex size-12 items-center justify-center rounded-full bg-lime text-ink">
              <Close />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 pt-8">
            {nav.map((item, i) => (
              <TLink
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-baseline gap-3 overflow-hidden border-b-[1.5px] border-white/40 py-[10px] no-underline ${isActive(item.href) ? "text-lime" : "text-white"}`}
              >
                <span className="font-mono text-[12px]">{item.n}</span>
                <motion.span
                  className="block text-[64px] font-extrabold leading-none tracking-[-0.05em]"
                  initial={{ y: "100%", rotate: 4 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.07 }}
                >
                  {item.label}
                </motion.span>
              </TLink>
            ))}
          </nav>
          <p className="mx-4 mt-7 rotate-[-3deg] font-hand text-[30px] font-bold text-bubblegum">psst — I reply within a day</p>
          <div className="mt-auto flex flex-col gap-[14px] p-4">
            <TLink href="/contact" onClick={onClose} className="bd flex justify-center rounded-full bg-lime p-4 text-[17px] font-extrabold text-ink no-underline">
              Let&apos;s talk →
            </TLink>
            <div className="flex justify-between font-mono text-[12px]">
              {site.socials.map((s) => (
                <a key={s.name} href={s.href} {...extLink(s.href)} className="text-white">
                  {s.short}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
