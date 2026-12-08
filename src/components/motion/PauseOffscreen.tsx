"use client";

import { useEffect } from "react";

/**
 * Pauses endless CSS animations while they are out of view, and resumes them
 * just before they scroll back in. Nothing to opt into: any `infinite`
 * animation is picked up, including ones added later.
 *
 * The parent is observed rather than the animated element, so a transform
 * can't move the target in and out of the observer, and staggered siblings
 * pause together and stay in step.
 */
export function PauseOffscreen() {
  useEffect(() => {
    const groups = new Map<Element, Set<Element>>();
    const offscreen = new Set<Element>();

    const apply = (parent: Element) =>
      groups.get(parent)?.forEach((el) => el.toggleAttribute("data-offscreen", offscreen.has(parent)));

    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          // removed by a route change or re-render
          if (!target.isConnected) {
            io.unobserve(target);
            groups.delete(target);
            offscreen.delete(target);
            continue;
          }
          if (isIntersecting) offscreen.delete(target);
          else offscreen.add(target);
          apply(target);
        }
      },
      { rootMargin: "200px" },
    );

    const track = () => {
      for (const animation of document.getAnimations()) {
        const effect = animation.effect;
        if (!(effect instanceof KeyframeEffect) || effect.getTiming().iterations !== Infinity) continue;
        const el = effect.target;
        const parent = el?.parentElement;
        if (!el || !parent) continue;
        const group = groups.get(parent);
        if (!group) {
          groups.set(parent, new Set([el]));
          io.observe(parent);
        } else if (!group.has(el)) {
          group.add(el);
          apply(parent);
        }
      }
    };

    // animationstart fires once per element, so batch a burst into one scan.
    let frame = 0;
    const schedule = () => {
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        track();
      });
    };
    document.addEventListener("animationstart", schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("animationstart", schedule);
      io.disconnect();
      groups.forEach((els) => els.forEach((el) => el.removeAttribute("data-offscreen")));
    };
  }, []);

  return null;
}
