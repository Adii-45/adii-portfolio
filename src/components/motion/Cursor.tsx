"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/**
 * M13 · Custom cursor — 14px dot → 44px ring on links → 76px labelled bubble
 * for elements with data-cursor="View" | "Drag" | "Play". Lerp follow, blend
 * difference over type. Only on fine pointers; hidden on touch.
 */
type Mode = "dot" | "ring" | "label";

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("dot");
  const [label, setLabel] = useState("");
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(mq.matches && !reduce.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (!enabled || !ref.current) {
      html.classList.remove("has-cursor");
      return;
    }
    html.classList.add("has-cursor");
    const el = ref.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      setHidden(false);
      const t = e.target as HTMLElement | null;
      const labelled = t?.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setMode("label");
        setLabel(labelled.dataset.cursor ?? "");
        return;
      }
      if (t?.closest("a, button, [role='button'], label, input, textarea, select")) setMode("ring");
      else setMode("dot");
    };
    const onLeave = () => setHidden(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = mode === "label" ? 76 : mode === "ring" ? 44 : 14;
  const isDrag = label === "Drag";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ opacity: hidden ? 0 : 1, transition: "opacity .2s" }}
    >
      <div
        className="flex items-center justify-center rounded-full text-[14px] font-bold"
        style={{
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          transition: "width .35s cubic-bezier(.34,1.56,.64,1), height .35s cubic-bezier(.34,1.56,.64,1), margin .35s cubic-bezier(.34,1.56,.64,1), background-color .2s",
          background: mode === "label" ? (isDrag ? "#CBF542" : "var(--cursor-bg, #15151A)") : mode === "ring" ? "transparent" : "#FFFFFF",
          border: mode === "ring" ? "1.5px solid #FFFFFF" : mode === "label" && isDrag ? "1.5px solid #15151A" : "none",
          color: isDrag ? "#15151A" : "var(--cursor-fg, #FFFFFF)",
          mixBlendMode: mode === "label" ? "normal" : "difference",
        }}
      >
        {mode === "label" ? label : null}
      </div>
    </div>
  );
}
