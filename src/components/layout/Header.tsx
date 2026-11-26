"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { TLink } from "@/components/motion/PageTransition";
import { Availability, LogoMark } from "@/components/ui/bits";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ChevronDown, Close, Sparkle } from "@/components/ui/icons";
import { useLenis } from "@/components/motion/SmoothScroll";
import { nav, extLink, site } from "@/content/site";
import { trackProjects, tracks } from "@/content/projects";
import { ossStats } from "@/content/opensource";

const ease = [0.22, 1, 0.36, 1] as const;

/** Work sections — nav dropdown (desktop/tablet) + sub-links in the mobile menu. */
const workLinks = [
  {
    label: "Design",
    href: tracks.design.href,
    desc: tracks.design.blurb,
    bg: tracks.design.bg,
    count: `${trackProjects("design").length}`,
    icon: "design",
  },
  {
    label: "Dev",
    href: tracks.dev.href,
    desc: tracks.dev.blurb,
    bg: tracks.dev.bg,
    count: `${trackProjects("dev").length}`,
    icon: "dev",
  },
  {
    label: "Open source",
    href: "/open-source",
    desc: "OpenTelemetry + 20 other repos",
    bg: "#15151A",
    count: `${ossStats[0].value} PRs`,
    icon: "oss",
  },
] as const;

const isWorkPath = (p: string) => p.startsWith("/work") || p === "/open-source";

function WorkIcon({ kind }: { kind: (typeof workLinks)[number]["icon"] }) {
  if (kind === "design") return <Sparkle size={18} />;
  if (kind === "dev") return <span className="font-mono text-[12px] font-bold">&lt;/&gt;</span>;
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CBF542" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <circle cx="6" cy="5" r="2.2" />
      <circle cx="6" cy="19" r="2.2" />
      <circle cx="18" cy="12" r="2.2" />
      <path d="M6 7.2v9.6M6 9c0 3 3 3 9.8 3" />
    </svg>
  );
}

/** "Work ▾" — click goes to the hub; hover (or the chevron) opens Design · Dev · Open source. */
function WorkMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const active = isWorkPath(pathname);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const enter = () => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const leave = () => {
    timer.current = window.setTimeout(() => setOpen(false), 160);
  };

  return (
    <div ref={ref} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <div className={`flex items-center rounded-full transition-colors ${active ? "bg-lime" : ""}`}>
        <TLink
          href="/work"
          aria-current={pathname === "/work" ? "page" : undefined}
          className={`rounded-full py-[10px] pl-4 pr-1 text-[15px] no-underline lg:pl-[18px] ${active ? "font-bold" : "font-semibold hover:text-blue"}`}
        >
          Work
        </TLink>
        <button
          type="button"
          aria-label="Show work sections"
          aria-expanded={open}
          aria-haspopup="true"
          onClick={() => setOpen((o) => !o)}
          className="mr-1 flex size-8 items-center justify-center rounded-full border-0 bg-transparent text-ink hover:text-blue"
        >
          <ChevronDown size={15} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: -6,
              scale: 0.97,
              transition: { duration: 0.15 },
            }}
            transition={{ duration: 0.3, ease }}
            className="absolute left-0 top-[calc(100%+12px)] z-50 w-[360px] origin-top-left"
          >
            <div className="bd rounded-[24px] bg-white p-2 shadow-[6px_8px_0_#15151A]">
              {workLinks.map((l, i) => {
                const on = pathname === l.href;
                return (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.35,
                      ease,
                      delay: 0.04 + i * 0.05,
                    }}
                  >
                    <TLink
                      href={l.href}
                      aria-current={on ? "page" : undefined}
                      className={`group flex items-center gap-3 rounded-[16px] p-3 text-ink no-underline transition-colors ${on ? "bg-lime" : "hover:bg-paper"}`}
                    >
                      <span
                        className="bd flex size-11 shrink-0 items-center justify-center rounded-[14px] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110"
                        style={{ background: l.bg }}
                      >
                        <WorkIcon kind={l.icon} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[17px] font-extrabold tracking-[-0.02em]">{l.label}</span>
                        <span className="block truncate text-[13px] text-muted">{l.desc}</span>
                      </span>
                      <span className="font-mono text-[11px] text-muted">{l.count}</span>
                    </TLink>
                  </motion.div>
                );
              })}
              <TLink
                href="/work"
                className="mt-1 flex items-center justify-between rounded-[16px] bg-ink px-4 py-3 text-[15px] font-bold text-white no-underline"
              >
                All work, one page
                <span className="font-mono text-[12px] text-lime">→</span>
              </TLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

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

  const isActive = (href: string) => (href === "/work" ? isWorkPath(pathname) : pathname === href);

  return (
    <>
      <header
        className="sticky top-0 z-40 transition-transform duration-500 ease-out"
        style={{
          transform: hidden && !open ? "translateY(-110%)" : "translateY(0)",
        }}
      >
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-4 md:py-5">
          <TLink
            href="/"
            className="group flex items-center gap-2 text-[20px] font-extrabold tracking-[-0.02em] no-underline md:gap-[10px] md:text-[22px]"
            aria-label={`${site.handle} — home`}
          >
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
            <WorkMenu pathname={pathname} />
            {nav.slice(1, 3).map((item) => {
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

          <div className="flex items-center gap-2 lg:gap-[14px]">
            <Availability className="hidden lg:flex" />
            <ThemeToggle />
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
            <div className="flex items-center gap-2">
            <ThemeToggle className="md:!h-12 md:!w-[88px]" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="bd flex size-12 items-center justify-center rounded-full bg-lime text-ink"
            >
              <Close />
            </button>
            </div>
          </div>
          <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 pt-8">
            {nav.map((item, i) => (
              <div key={item.href}>
                <TLink
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-baseline gap-3 overflow-hidden border-b-[1.5px] border-white/40 py-[10px] no-underline ${isActive(item.href) ? "text-lime" : "text-white"}`}
                >
                  <span className="font-mono text-[12px]">{item.n}</span>
                  <motion.span
                    className="block text-[clamp(44px,14vw,60px)] font-extrabold leading-none tracking-[-0.05em]"
                    initial={{ y: "100%", rotate: 4 }}
                    animate={{ y: "0%", rotate: 0 }}
                    transition={{
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.15 + i * 0.07,
                    }}
                  >
                    {item.label}
                  </motion.span>
                </TLink>
                {item.href === "/work" && (
                  <div className="flex flex-wrap gap-2 border-b-[1.5px] border-white/40 py-3 pl-7">
                    {workLinks.map((l, j) => (
                      <motion.span
                        key={l.href}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.5,
                          ease,
                          delay: 0.3 + j * 0.06,
                        }}
                      >
                        <TLink
                          href={l.href}
                          onClick={onClose}
                          className={`inline-flex items-center gap-2 rounded-full border-[1.5px] px-[14px] py-2 text-[15px] font-bold no-underline ${isActive(l.href) ? "border-lime bg-lime text-ink" : "border-white text-white"}`}
                        >
                          {l.label}
                          <span className="font-mono text-[11px] font-normal opacity-80">{l.count}</span>
                        </TLink>
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <p className="mx-4 mt-7 rotate-[-3deg] font-hand text-[30px] font-bold text-bubblegum">psst — I reply within a day</p>
          <div className="mt-auto flex flex-col gap-[14px] p-4">
            <TLink
              href="/contact"
              onClick={onClose}
              className="bd flex justify-center rounded-full bg-lime p-4 text-[17px] font-extrabold text-ink no-underline"
            >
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
