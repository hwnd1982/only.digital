import { MOBILE } from "../styles/breakpoints";
import { useGsapAnimation } from "./use-gsap-animation";
import type { AnimationDeps } from "@/shared/types/animation";

const isMobile = () => window.matchMedia(`(max-width: ${MOBILE}px)`).matches;

export function useFadeAnimation(
  ref: React.RefObject<HTMLElement>,
  deps: AnimationDeps
) {
  const from = isMobile()
    ? { autoAlpha: 0, y: 40 }
    : { autoAlpha: 0 };

  const to = isMobile()
    ? { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }
    : { autoAlpha: 1, duration: 0.5, ease: "power2.out" };

  useGsapAnimation(ref, deps, from, to);
}
