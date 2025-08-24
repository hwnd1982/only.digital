import { FC, useState } from "react";
import * as Styled from "./styles";
import { Period } from "@/entities/timeline/types";
import { PeriodSwitcher } from "@/features/period-switcher";
import { EventSlider } from "@/features/event-slider";
import { useYearsAnimation } from "./hooks";

interface Props {
  periods: Period[];
}

export const TimelineBlock: FC<Props> = ({ periods }) => {
  const [active, setActive] = useState(0);
  const { startYearRef, endYearRef } = useYearsAnimation(periods, active);

  return (
    <Styled.Wrapper>
      <Styled.Inner>
        <Styled.PeriodSwitcherWrapper>
          <Styled.Title>Исторические даты</Styled.Title>
          <Styled.Years>
            <Styled.Year ref={startYearRef}>{periods[active].start}</Styled.Year>
            <Styled.Year ref={endYearRef}>{periods[active].end}</Styled.Year>
          </Styled.Years>

          <PeriodSwitcher periods={periods} active={active} onChange={setActive} />
        </Styled.PeriodSwitcherWrapper>

        <Styled.EventSliderWrapper>
          <EventSlider
            topicId={periods[active].id}
            topic={periods[active].topic}
            events={periods[active].events}
            active={active}
          />
        </Styled.EventSliderWrapper>
      </Styled.Inner>
    </Styled.Wrapper>
  );
};
