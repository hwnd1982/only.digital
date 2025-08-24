import { FULL_CIRCLE_DEG, HALF_CIRCLE_DEG } from "./config";
import { gsap } from "gsap";

export const mod360 = (n: number, offset: number) => ((n % FULL_CIRCLE_DEG) + FULL_CIRCLE_DEG + offset) % FULL_CIRCLE_DEG;

export const shortestRotation = (from: number, to: number, offset: number) => {
  const diff = mod360(to - from + HALF_CIRCLE_DEG, offset) - HALF_CIRCLE_DEG;
  return from + diff;
};

export const getBulletAngle = (index: number, total: number, offset: number) => {
  return (FULL_CIRCLE_DEG / total) * index + offset;
};

export function getCoords(angle: number, rRem: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: rRem * Math.cos(rad), y: rRem * Math.sin(rad) };
}

export function setBulletPosition(el: HTMLDivElement, angle: number, rRem: number) {
  const { x, y } = getCoords(angle, rRem);
  gsap.set(el, {
    xPercent: -50,
    yPercent: -50,
    x: `${x}rem`,
    y: `${y}rem`,
    rotation: 0,
  });
}
