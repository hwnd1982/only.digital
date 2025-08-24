import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Period } from "@/entities/timeline/types";

export function useYearsAnimation(periods: Period[], active: number) {
  const startYearRef = useRef<HTMLDivElement | null>(null);
  const endYearRef = useRef<HTMLDivElement | null>(null);
  const prevActive = useRef(active);

  useEffect(() => {
    const period = periods[active];
    const prevPeriod = periods[prevActive.current];

    if (startYearRef.current && endYearRef.current) {
      gsap.fromTo(
        startYearRef.current,
        { innerText: String(prevPeriod.start) },
        {
          innerText: String(period.start),
          duration: 0.8,
          snap: { innerText: 1 },
          ease: "power1.out",
        }
      );
      gsap.fromTo(
        endYearRef.current,
        { innerText: String(prevPeriod.end) },
        {
          innerText: String(period.end),
          duration: 0.8,
          snap: { innerText: 1 },
          ease: "power1.out",
        }
      );
    }

    prevActive.current = active;
  }, [active, periods]);

  return { startYearRef, endYearRef };
}
