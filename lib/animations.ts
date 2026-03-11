import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

export const premiumEase = "power4.out";
export const premiumEaseSoft = "power3.out";

export function registerGsap() {
  if (typeof window === "undefined" || isRegistered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  isRegistered = true;
}

export function canAnimate() {
  if (typeof window === "undefined") {
    return false;
  }

  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type RevealOptions = {
  trigger?: ScrollTrigger.Vars["trigger"];
  start?: string;
  y?: number;
  stagger?: number;
  duration?: number;
  ease?: string;
  scrub?: boolean | number;
};

type MaskRevealOptions = RevealOptions & {
  clipStart?: string;
  clipEnd?: string;
  scale?: number;
};

export function revealOnScroll(
  targets: gsap.TweenTarget,
  options: RevealOptions = {},
) {
  if (!canAnimate()) {
    return null;
  }

  const { trigger, start = "top 86%", y = 40, stagger = 0, duration = 0.9, ease = "power3.out", scrub } =
    options;

  const resolvedTrigger =
    trigger ?? (targets as ScrollTrigger.Vars["trigger"]);

  return gsap.fromTo(
    targets,
    {
      y,
      autoAlpha: 0,
    },
    {
      y: 0,
      autoAlpha: 1,
      duration,
      stagger,
      ease,
      scrollTrigger: {
        trigger: resolvedTrigger,
        start,
        scrub,
      },
    },
  );
}

export function revealMask(
  targets: gsap.TweenTarget,
  options: MaskRevealOptions = {},
) {
  if (!canAnimate()) {
    return null;
  }

  const {
    trigger,
    start = "top 84%",
    y = 28,
    stagger = 0,
    duration = 1,
    ease = premiumEase,
    scrub,
    clipStart = "inset(0 0 16% 0 round 1.75rem)",
    clipEnd = "inset(0 0 0% 0 round 1.75rem)",
    scale = 1.04,
  } = options;

  const resolvedTrigger =
    trigger ?? (targets as ScrollTrigger.Vars["trigger"]);

  return gsap.fromTo(
    targets,
    {
      y,
      autoAlpha: 0,
      scale,
      clipPath: clipStart,
    },
    {
      y: 0,
      autoAlpha: 1,
      scale: 1,
      clipPath: clipEnd,
      duration,
      stagger,
      ease,
      scrollTrigger: {
        trigger: resolvedTrigger,
        start,
        scrub,
      },
    },
  );
}

export { gsap, ScrollTrigger };
