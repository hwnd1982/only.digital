import { FC } from "react";
import { Period } from "@/entities/timeline/types";
import { PeriodSwitcherBase } from "./base";
import * as Styled from "../styles";

interface Props {
  periods: Period[];
  active: number;
  onChange: (index: number) => void;
}

export const PeriodSwitcherMobile: FC<Props> = ({ periods, active, onChange }) => {
  return (
    <>
      <PeriodSwitcherBase periods={periods} active={active} onChange={onChange} />
      <Styled.LinearBullets role="tablist" aria-label="Periods" className="period-switcher-linear-bullets">
        {periods.map((_, i) => {
          const isActive = i === active;

          return (<Styled.Dot key={i} onClick={() => onChange(i)} $isActive={isActive} />)
        })}
      </Styled.LinearBullets>
    </>
  );
};
