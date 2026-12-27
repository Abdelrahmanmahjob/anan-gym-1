"use client";

import { useEffect } from "react";

type Motion = "hero" | "rise" | "start" | "end" | "focus" | "float" | "fade";

function framesFor(motion: Motion, rtl: boolean): Keyframe[] {
  const start = rtl ? 1 : -1;
  switch (motion) {
    case "hero":
      return [{ translate: "0 16px" }, { translate: "0 0" }];
    case "start":
      return [{ translate: `${start * 16}px 0` }, { translate: "0 0" }];
    case "end":
      return [{ translate: `${-start * 16}px 0` }, { translate: "0 0" }];
    case "focus":
      return [{ scale: ".985" }, { scale: "1" }];
    case "float":
      return [{ translate: "0 18px", rotate: rtl ? "1deg" : "-1deg" },
        { translate: "0 0", rotate: "0deg" }];
    case "fade":
      return [{ translate: "0 6px" }, { translate: "0 0" }];
    default:
      return [{ translate: "0 14px" }, { translate: "0 0" }];
  }
}

/** Plays each marked Home element once when it enters the viewport. */
export function HomeMotion() {
  useEffect(() => {
    const root = document.getElementById("main-content");
    if (!root || !("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Set<Animation>();
    const played = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || preference.matches || played.has(entry.target)) continue;
        const element = entry.target as HTMLElement;
        const motion = element.dataset.homeMotion as Motion;
        const order = Math.min(Number(element.dataset.motionOrder || 0), 4);
        const rtl = getComputedStyle(element).direction === "rtl";
        const animation = element.animate(framesFor(motion, rtl), {
          duration: motion === "hero" ? 720 : 620,
          delay: order * (motion === "hero" ? 90 : 70),
          fill: "backwards",
          easing: "cubic-bezier(.16, 1, .3, 1)",
        });
        played.add(element);
        observer.unobserve(element);
        running.add(animation);
        animation.onfinish = () => running.delete(animation);
        animation.oncancel = () => running.delete(animation);
      }
    }, { threshold: 0.12 });

    const observe = () => {
      if (!preference.matches) root.querySelectorAll("[data-home-motion]").forEach((element) => {
        if (!played.has(element)) observer.observe(element);
      });
    };
    const updatePreference = () => {
      if (preference.matches) {
        observer.disconnect();
        running.forEach((animation) => animation.cancel());
        running.clear();
      } else observe();
    };
    observe();
    preference.addEventListener("change", updatePreference);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updatePreference);
      running.forEach((animation) => animation.cancel());
    };
  }, []);
  return null;
}
