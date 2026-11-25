"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import { prefersReducedMotion } from "@/lib/gsap";

/**
 * M11 · Page transition wipe — lime panel, then blue panel carrying the
 * destination name, wipe up over ~0.9s (ease.inOut). New page H1 then runs M01.
 */
type Phase = "idle" | "cover" | "reveal";
type Ctx = { navigate: (href: string, label?: string) => void };

const TransitionContext = createContext<Ctx>({ navigate: () => {} });

const LABELS: Record<string, string> = {
  "/": "Home",
  "/work": "Work",
  "/work/design": "Design",
  "/work/dev": "Dev",
  "/about": "About",
  "/playground": "Playground",
  "/contact": "Contact",
  "/open-source": "Open source",
};

function labelFor(href: string) {
  const path = href.split("#")[0].split("?")[0];
  if (LABELS[path]) return LABELS[path];
  if (path.startsWith("/work/")) return "Case study";
  return "";
}

const COVER_MS = 550;
const REVEAL_MS = 650;

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const pending = useRef<string | null>(null);

  const navigate = useCallback(
    (href: string, l?: string) => {
      // compare pathnames only: "?filter=…" / "#…" never change usePathname()
      const path = href.split("#")[0].split("?")[0] || pathname;
      if (path === pathname) {
        router.push(href);
        return;
      }
      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }
      pending.current = path;
      setLabel(l ?? labelFor(href));
      setPhase("cover");
      document.documentElement.classList.add("is-transitioning");
      window.setTimeout(() => router.push(href), COVER_MS);
    },
    [pathname, router],
  );

  // Safety net: never leave the wipe covering the screen (slow route, failed push…)
  useEffect(() => {
    if (phase !== "cover") return;
    const id = window.setTimeout(() => {
      pending.current = null;
      setPhase("reveal");
      window.setTimeout(() => {
        setPhase("idle");
        document.documentElement.classList.remove("is-transitioning");
      }, REVEAL_MS);
    }, COVER_MS + 4000);
    return () => window.clearTimeout(id);
  }, [phase]);

  // Route landed → wipe panels off
  useEffect(() => {
    if (phase !== "cover" || pending.current !== pathname) return;
    pending.current = null;
    setPhase("reveal");
    const id = window.setTimeout(() => {
      setPhase("idle");
      document.documentElement.classList.remove("is-transitioning");
    }, REVEAL_MS);
    return () => window.clearTimeout(id);
  }, [pathname, phase]);

  const y = (delay: number) => {
    if (phase === "idle") return { transform: "translateY(100%)", transition: "none" };
    if (phase === "cover")
      return { transform: "translateY(0%)", transition: `transform ${COVER_MS - 100}ms cubic-bezier(.76,0,.24,1) ${delay}ms` };
    return { transform: "translateY(-100%)", transition: `transform ${REVEAL_MS - 100}ms cubic-bezier(.76,0,.24,1) ${delay}ms` };
  };

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" style={{ visibility: phase === "idle" ? "hidden" : "visible" }}>
        <div className="absolute inset-0 bg-lime" style={y(phase === "reveal" ? 80 : 0)} />
        <div className="absolute inset-0 flex items-center justify-center bg-blue text-white" style={y(phase === "reveal" ? 0 : 80)}>
          <span className="text-[clamp(40px,8vw,120px)] font-extrabold tracking-[-0.05em]">{label} →</span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(TransitionContext);
}

type TLinkProps = ComponentProps<typeof Link> & { label?: string };

/** Drop-in <Link> that runs the M11 wipe for internal route changes. */
export function TLink({ href, onClick, label, children, ...rest }: TLinkProps) {
  const { navigate } = usePageTransition();
  const h = typeof href === "string" ? href : href.pathname ?? "/";

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (!h.startsWith("/")) return;
    e.preventDefault();
    navigate(h, label);
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
