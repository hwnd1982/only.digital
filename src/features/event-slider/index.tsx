import { FC } from "react";
import { FreeMode, Navigation } from "swiper/modules";
import { Event } from "@/entities/timeline/types";
import * as Styled from "./styles";
import { useEventSlider } from "./hooks";
import { useFadeAnimation } from "@/shared/hooks/use-fade-animation";

import "swiper/css";
import { ArrowLeft, ArrowRight } from "@/shared/icons";
import { useMediaQuery } from "@/shared/hooks";
import { MOBILE } from "@/shared/styles/breakpoints";


interface Props {
  active: number;
  topicId: string;
  topic: string;
  events: Event[];
}

export const EventSlider: FC<Props> = ({topicId, topic, events, active }) => {
  const isMobile = useMediaQuery(`(max-width: ${MOBILE}px)`);
  const { 
    currentTopic,
    currentEvents,
    swiperKey,
    wrapperRef
  } = useEventSlider({topicId, topic, events, isMobile});

  useFadeAnimation(wrapperRef, [currentEvents]);

  if (!currentEvents) return null;

  return (
    <Styled.SliderWrapper ref={wrapperRef}>
      {isMobile ? 
        <Styled.Topic>{currentTopic}</Styled.Topic> :
        <>
          <Styled.NavButton className="prev" $design="filled" size="sm" mode="icon" aria-label="Prev">
            <ArrowLeft width={24} height={24} />
          </Styled.NavButton>
          <Styled.NavButton className="next" $design="filled" size="sm" mode="icon" aria-label="Next">
            <ArrowRight width={24} height={24} />
          </Styled.NavButton>
        </>
      }

      <Styled.Slider
        key={swiperKey}
        slidesPerView={isMobile ? 1.47 : 3.1}
        autoHeight={!isMobile}
        freeMode={!isMobile} 
        modules={isMobile ? [] : [Navigation, FreeMode] }
        navigation={isMobile ? {} : { prevEl: ".prev", nextEl: ".next" }}
        initialSlide={0}
      >
        {currentEvents.map((ev, idx) => (
          <Styled.Slide key={`${active}-${ev.year}-${idx}`}>
            <Styled.Year>{ev.year}</Styled.Year>
            <Styled.Info>{ev.description}</Styled.Info>
          </Styled.Slide>
        ))}
      </Styled.Slider>
    </Styled.SliderWrapper>
  );
};
