"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { TLink } from "@/components/motion/PageTransition";
import { Marquee } from "@/components/motion/Marquee";
import { Dot, MetaRow, Portrait, RiseLine } from "@/components/ui/bits";
import { ArrowDown, ArrowRight, Check, CircleText, CopyIcon, Plus } from "@/components/ui/icons";
import { useLocalTime } from "@/hooks/useLocalTime";
import { budgets, faqs, projectTypes } from "@/content/contact";
import { extLink, site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

/* ─────────────── K01 · hero ─────────────── */
export function ContactHero() {
  const time = useLocalTime();
  return (
    <section className="wrap relative pb-10 pt-0 md:pb-16 md:pt-2 lg:pt-6">
      <MetaRow items={["(K) CONTACT", "REPLIES WITHIN 24H", `${site.city.toUpperCase()}, IN · ${time} ${site.tzLabel}`, `OPEN FOR ${site.availability.openFor}`]} />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-8 md:mt-7">
        <h1 className="m-0 text-[clamp(110px,19vw,290px)] font-extrabold leading-[0.8] tracking-[-0.06em]">
          <RiseLine block={false}>
            <span className="ltr">Say</span>{" "}
            <span className="ltr text-blue" style={{ animationDelay: ".1s" }}>
              <span className="inline-block origin-[70%_90%]" style={{ animation: "wave 2.4s ease-in-out infinite" }}>
                hi.
              </span>
            </span>
          </RiseLine>
        </h1>
        <div className="flex items-center gap-6 md:pb-6">
          <p className="m-0 max-w-[300px] text-[19px] font-medium leading-[1.35] md:text-[22px]">Got a product, a site, or a half-formed idea? Tell me about it.</p>
          <span className="bd relative inline-flex size-[100px] shrink-0 items-center justify-center rounded-full bg-lime md:size-[150px]">
            <CircleText id="kc" text="LET'S TALK ✦ LET'S TALK ✦ LET'S TALK ✦ " fontSize={16} className="spin absolute size-[90%]" />
            <ArrowDown size={34} stroke="#15151A" className="size-6 md:size-[34px]" />
          </span>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── K02 / K03 · form + success ─────────────── */
type Status = "idle" | "sending" | "sent" | "error";

function Confetti() {
  const bits = [
    { x: "-180px", y: "-160px", c: "#FF6A2B", s: 18, round: false },
    { x: "200px", y: "-140px", c: "#3050FF", s: 14, round: true },
    { x: "-140px", y: "160px", c: "#FF9ED8", s: 16, round: false },
    { x: "170px", y: "150px", c: "#FFDB57", s: 18, round: true },
    { x: "20px", y: "-220px", c: "#CBF542", s: 14, round: false },
    { x: "-230px", y: "10px", c: "#BFE3FF", s: 12, round: true },
    { x: "240px", y: "20px", c: "#FF6A2B", s: 12, round: true },
    { x: "-60px", y: "210px", c: "#3050FF", s: 14, round: false },
  ];
  return (
    <>
      {bits.map((b, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute left-1/2 top-[45%]"
          style={{ width: b.s, height: b.s, background: b.c, borderRadius: b.round ? "50%" : 0, animation: "confetti 1.4s ease-out both", animationDelay: `${i * 0.03}s`, "--x": b.x, "--y": b.y } as CSSProperties}
        />
      ))}
    </>
  );
}

export function ContactForm() {
  const reduce = useReducedMotion();
  const [types, setTypes] = useState<Record<string, boolean>>({ "Product design": true, Website: true });
  const [budget, setBudget] = useState("$5–10k");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          message: fd.get("message"),
          types: Object.keys(types).filter((k) => types[k]),
          budget,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong — try email instead?");
      await new Promise((r) => setTimeout(r, reduce ? 0 : 700)); // let the check pop
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const sending = status === "sending";

  return (
    <div className="bd relative min-h-[640px] rounded-[24px] bg-white p-5 md:rounded-[36px] md:p-[clamp(24px,3vw,44px)] lg:min-h-[860px]">
      <AnimatePresence mode="wait">
        {status !== "sent" ? (
          <motion.form
            key="form"
            ref={form}
            onSubmit={submit}
            className="flex flex-col gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
          >
            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-[14px] p-0 font-mono text-[12px] md:text-[13px]">
                01 — WHAT DO YOU NEED? <span className="text-muted">(PICK ANY)</span>
              </legend>
              <div className="flex flex-wrap gap-[10px]">
                {projectTypes.map((t) => {
                  const on = !!types[t.label];
                  return (
                    <motion.button
                      key={t.label}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setTypes({ ...types, [t.label]: !on })}
                      whileTap={{ scale: 0.92 }}
                      animate={{ scale: on ? [0.92, 1.08, 1] : 1 }}
                      transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                      className="bd rounded-full px-4 py-3 text-[15px] font-bold text-ink transition-colors md:px-[22px] md:py-[14px] md:text-[17px]"
                      style={{ background: on ? t.tint : "#FFFFFF" }}
                    >
                      {t.label}
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-[14px] p-0 font-mono text-[12px] md:text-[13px]">
                02 — BUDGET <span className="text-muted">(USD, ROUGHLY)</span>
              </legend>
              <div className="flex flex-wrap gap-[10px]">
                {budgets.map((b) => {
                  const on = budget === b;
                  return (
                    <motion.button
                      key={b}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setBudget(b)}
                      whileTap={{ scale: 0.92 }}
                      className={`bd rounded-full px-4 py-3 text-[15px] font-bold transition-colors md:px-[22px] md:py-[14px] md:text-[17px] ${on ? "bg-ink text-white" : "bg-white text-ink"}`}
                    >
                      {b}
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              <label className="flex flex-col gap-2 font-mono text-[12px] md:text-[13px]">
                03 — YOUR NAME
                <input name="name" required autoComplete="name" className="field bd rounded-[18px] bg-paper px-5 py-[18px] font-display text-[18px] text-ink md:text-[20px]" placeholder="Jane Doe" />
              </label>
              <label className="flex flex-col gap-2 font-mono text-[12px] md:text-[13px]">
                04 — EMAIL
                <input name="email" type="email" required autoComplete="email" className="field bd rounded-[18px] bg-paper px-5 py-[18px] font-display text-[18px] text-ink md:text-[20px]" placeholder="jane@company.com" />
              </label>
            </div>
            <label className="flex flex-col gap-2 font-mono text-[12px] md:text-[13px]">
              05 — TELL ME EVERYTHING
              <textarea
                name="message"
                required
                rows={5}
                className="field bd resize-y rounded-[18px] bg-paper px-5 py-[18px] font-display text-[18px] leading-[1.4] text-ink md:text-[20px]"
                placeholder="What are you building, who is it for, and when do you need it?"
              />
            </label>

            {status === "error" && (
              <p role="alert" className="bd m-0 rounded-[14px] bg-bubblegum px-4 py-3 text-[16px] font-semibold">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-5">
              <span className="rotate-[-3deg] font-hand text-[26px] font-bold text-blue md:text-[28px]">no spam, pinky promise</span>
              <motion.button
                type="submit"
                disabled={sending}
                layout
                className="bd relative inline-flex h-[72px] items-center justify-center gap-[14px] overflow-hidden bg-blue text-[20px] font-extrabold text-white md:text-[22px]"
                style={{ borderRadius: 999, width: sending ? 72 : undefined, paddingInline: sending ? 0 : 36 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                whileHover={sending ? undefined : { scale: 1.04, rotate: -1 }}
              >
                {sending ? (
                  <span aria-label="Sending" className="block size-7 animate-spin rounded-full border-[3px] border-white/40 border-t-white" />
                ) : (
                  <>
                    Send it <ArrowRight size={24} />
                  </>
                )}
              </motion.button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="sent"
            role="status"
            className="relative flex min-h-[600px] flex-col items-center justify-center gap-6 text-center lg:min-h-[780px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {!reduce && <Confetti />}
            <span className="bd flex size-[130px] items-center justify-center rounded-full bg-lime md:size-40" style={{ animation: "pop .8s cubic-bezier(.34,1.56,.64,1) both" }}>
              <Check size={70} stroke="#15151A" className="size-14 md:size-[70px]" />
            </span>
            <h2 className="m-0 text-[56px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[72px]">Got it!</h2>
            <p className="m-0 max-w-[420px] text-[18px] text-muted md:text-[20px]">
              I&apos;ll reply within a day. Meanwhile, go poke around the{" "}
              <TLink href="/playground" className="text-blue">
                Playground
              </TLink>
              .
            </p>
            <button type="button" onClick={() => setStatus("idle")} className="pill bd rounded-full bg-white px-6 py-[14px] font-bold">
              Send another
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────── side column ─────────────── */
export function ContactAside() {
  const time = useLocalTime();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {}
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <aside className="flex flex-col gap-[14px] md:gap-5">
      <div className="bd flex flex-col gap-[18px] rounded-[24px] bg-blue p-5 text-white md:rounded-[32px] md:p-7">
        <span className="font-mono text-[12px]">PREFER EMAIL?</span>
        <a href={site.emailHref} className="break-all text-[26px] font-extrabold tracking-[-0.03em] text-white no-underline md:text-[32px]">
          {site.email}
        </a>
        <button
          type="button"
          onClick={copy}
          className="pill bd inline-flex items-center gap-[10px] self-start rounded-full px-5 py-3 font-bold text-ink"
          style={{ background: copied ? "#FFDB57" : "#CBF542" }}
        >
          <CopyIcon />
          <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
        </button>
      </div>

      <div className="bd flex flex-col gap-[14px] rounded-[24px] bg-lime p-5 md:rounded-[32px] md:p-7">
        <span className="flex items-center gap-[10px] font-mono text-[12px]">
          <Dot />
          AVAILABILITY
        </span>
        <span className="text-[24px] font-extrabold leading-[1.1] tracking-[-0.02em] md:text-[28px]">{site.availability.headline}</span>
        <div className="flex gap-[6px]" aria-label={`${site.availability.filled} of ${site.availability.total} slots filled`}>
          {Array.from({ length: site.availability.total }).map((_, i) => (
            <span key={i} className={`h-[10px] flex-1 rounded-full ${i < site.availability.filled ? "bg-ink" : "bd bg-white"}`} />
          ))}
        </div>
      </div>

      <div className="bd flex flex-col gap-1 rounded-[24px] bg-white p-5 md:rounded-[32px] md:p-7">
        <span className="label-mono mb-[10px] text-[12px]">ELSEWHERE</span>
        {site.socials.map((s) => (
          <a key={s.name} href={s.href} {...extLink(s.href)} className="flex items-center justify-between border-b-[1.5px] border-stone py-[14px] text-[20px] font-bold text-ink no-underline hover:text-blue md:text-[22px]">
            {s.name}
            <span className="font-mono text-[13px] font-normal text-muted">{s.handle} ↗</span>
          </a>
        ))}
      </div>

      <div className="bd flex items-center justify-between rounded-[24px] bg-bubblegum p-5 md:rounded-[32px] md:p-7">
        <div>
          <span className="font-mono text-[12px]">MY LOCAL TIME</span>
          <div className="text-[48px] font-extrabold leading-none tracking-[-0.04em] tabular-nums md:text-[56px]">{time}</div>
        </div>
        <Portrait className="w-[70px] md:w-[84px]" sizes="84px" />
      </div>
    </aside>
  );
}

/* ─────────────── K04 · FAQ accordion ─────────────── */
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="wrap relative flex flex-wrap gap-6 pb-14 md:gap-12 md:pb-20 lg:pb-[120px]">
      <div className="flex-[0_0_300px]">
        <h2 className="m-0 text-[52px] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[72px]">
          Good
          <br />
          questions
        </h2>
      </div>
      <div className="min-w-0 flex-[999_1_600px] border-t-[1.5px] border-ink">
        {faqs.map((q, i) => {
          const on = open === i;
          return (
            <div key={q.q} className="border-b-[1.5px] border-ink transition-colors duration-300" style={{ background: on ? "#FFDB57" : "transparent" }}>
              <h3 className="m-0">
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 border-0 bg-transparent px-3 py-5 text-left text-ink md:px-4 md:py-[26px]"
                >
                  <span className="text-[21px] font-bold tracking-[-0.02em] md:text-[28px]">{q.q}</span>
                  <span
                    className="bd flex size-11 shrink-0 items-center justify-center rounded-full bg-white transition-transform duration-[400ms] ease-spring"
                    style={{ transform: `rotate(${on ? 45 : 0}deg)` }}
                  >
                    <Plus stroke="#15151A" />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease }}
                    className="overflow-hidden"
                  >
                    <p className="m-0 max-w-[720px] px-3 pb-[26px] text-[17px] leading-[1.5] md:px-4 md:text-[19px]">{q.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ─────────────── big email marquee ─────────────── */
export function EmailMarquee() {
  return (
    <a href={site.emailHref} className="block border-y-[1.5px] border-ink bg-tangerine py-6 text-ink no-underline md:py-9">
      <Marquee duration={18}>
        {[0, 1].map((i) => (
          <span key={i} className="whitespace-nowrap pr-10 text-[56px] font-extrabold tracking-[-0.05em] md:pr-[60px] md:text-[120px]">
            {site.email} ✦
          </span>
        ))}
      </Marquee>
    </a>
  );
}
