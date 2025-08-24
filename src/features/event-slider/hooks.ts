import { useState, useRef, useLayoutEffect, useEffect } from "react";
import { gsap } from "gsap";
import { Event } from "@/entities/timeline/types";

interface EventOptions {
  topicId: string;
  topic: string; 
  events: Event[]; 
  isMobile: boolean;
}

export function useEventSlider({topicId, topic, events, isMobile}: EventOptions) {
  const [currentTopic, setCurrentTopic] = useState<string | null>(topic);
  const [currentEvents, setCurrentEvents] = useState<Event[] | null>(events);
  const [swiperKey, setSwiperKey] = useState(0);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSwiperKey(k => k + 1);
  }, [isMobile, setSwiperKey]);

  useLayoutEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    gsap.killTweensOf(el);

    gsap.to(el, {
      autoAlpha: 0,
      duration: 0.32,
      ease: "power1.in",
      onComplete: () => {
        setCurrentEvents(events);
        setCurrentTopic(topic);
        setSwiperKey((k) => k + 1);

        gsap.fromTo(
          el,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.32, ease: "power1.out" }
        );
      },
    });

    return () => gsap.killTweensOf(el);
  }, [topicId]);

  return { currentTopic, currentEvents, swiperKey, wrapperRef };
}
