import { FC } from "react";
import * as Styled from "../styles";
import { Period } from "@/entities/timeline/types";
import { DEFAULT_RADIUS, DEFAULT_ACTIVE_ANGLE } from "../config";
import { usePeriodRotation } from "../hooks";
import { PeriodSwitcherBase } from "./base";

interface Props {
  periods: Period[];
  active: number;
  onChange: (index: number) => void;
  radius?: number;
  activeAngle?: number;
}

export const PeriodSwitcherDesktop: FC<Props> = ({
  periods,
  active,
  onChange,
  radius = DEFAULT_RADIUS,
  activeAngle = DEFAULT_ACTIVE_ANGLE,
}) => {
  const { bulletsRef, animationDoneIndex } = usePeriodRotation({
    active,
    periodsLength: periods.length,
    radius,
    activeAngle,
  });

  return (
    <>
      <PeriodSwitcherBase periods={periods} active={active} onChange={onChange} />

      <Styled.RadialBullets role="tablist" aria-label="Periods" className="period-switcher-radial-bullets">
        {periods.map((period, i) => {
          const isActive = i === active;
          const isReady = i === animationDoneIndex;

          return (
            <Styled.Bullet
              key={period.id}
              ref={(el) => (bulletsRef.current[i] = el)}
              aria-pressed={isActive}
              aria-label={`Period ${i + 1}`}
              data-index={i}
              $isActive={isActive}
              onClick={() => onChange(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onChange(i);
              }}
              tabIndex={0}
              title={`${period.topic ? `${period.topic}: ` : ""}${period.start} — ${period.end}`}
            >
              <Styled.Dot $isActive={isActive} />
              <Styled.Index $isActive={isActive}>{i + 1}</Styled.Index>

              {isActive && <Styled.Topic $isReady={isReady}>{period.topic}</Styled.Topic>}
            </Styled.Bullet>
          );
        })}
      </Styled.RadialBullets>
    </>
  );
};
