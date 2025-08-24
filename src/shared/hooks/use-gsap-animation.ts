import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import type { AnimationDeps } from "@/shared/types/animation";

export function useGsapAnimation(
  ref: React.RefObject<HTMLElement>,
  deps: AnimationDeps,
  from: gsap.TweenVars,
  to: gsap.TweenVars
) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.killTweensOf(el);
    gsap.set(el, from);
    gsap.to(el, to);

    return () => {
      gsap.killTweensOf(el);
    };
  }, deps);
}
