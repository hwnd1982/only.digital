import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { shortestRotation, getBulletAngle, setBulletPosition } from "./utils";
import { FULL_CIRCLE_DEG } from "./config";

interface RotationOptions {
  active: number;
  periodsLength: number;
  radius: number;
  activeAngle: number;
}

export const usePeriodRotation = ({
  active,
  periodsLength,
  radius,
  activeAngle,
}: RotationOptions) => {
  const bulletsRef = useRef<Array<HTMLDivElement | null>>([]);
  const offsetRef = useRef<number>(0);
  const [animationDoneIndex, setAnimationDoneIndex] = useState<number | null>(null);
  const rRem = radius / 10;

  useEffect(() => {
    if (!periodsLength) return;

    const anglePer = FULL_CIRCLE_DEG / periodsLength;

    if (offsetRef.current === 0) {
      offsetRef.current = activeAngle - active * anglePer;

      bulletsRef.current.forEach((el, i) => {
        if (!el) return;
        const angle = getBulletAngle(i, periodsLength, offsetRef.current);
        setBulletPosition(el, angle, rRem);
      });

      setAnimationDoneIndex(active);
    }
  }, [periodsLength, activeAngle, active, rRem]);

  useEffect(() => {
    if (!periodsLength) return;

    const anglePer = FULL_CIRCLE_DEG / periodsLength;
    const prev = offsetRef.current;
    const rawTarget = activeAngle - active * anglePer;
    const shortestTarget = shortestRotation(prev, rawTarget, 30);

    const angleObj = { value: prev };

    gsap.to(angleObj, {
      value: shortestTarget,
      duration: 0.6,
      ease: "power2.out",
      onUpdate: () => {
        bulletsRef.current.forEach((el, i) => {
          if (!el) return;
          const angle = getBulletAngle(i, periodsLength, angleObj.value);
          setBulletPosition(el, angle, rRem);
        });
      },
      onComplete: () => {
        offsetRef.current = shortestTarget;
        setAnimationDoneIndex(active);
      },
    });
  }, [active, periodsLength, activeAngle, rRem]);

  return { bulletsRef, animationDoneIndex };
};
