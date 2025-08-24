import { FC } from "react";
import * as Styled from "../styles";
import { Period } from "@/entities/timeline/types";
import { Button } from "@/shared/ui/button";
import { ArrowLeft, ArrowRight } from "@/shared/icons";

interface Props {
  periods: Period[];
  active: number;
  onChange: (index: number) => void;
}

export const PeriodSwitcherBase: FC<Props> = ({ periods, active, onChange }) => {
  return (
    <div className="period-switcher-controls">
      <Styled.Fraction>
        <Styled.FractionItem>{`${active + 1}`.padStart(2, "0")}</Styled.FractionItem>
        <Styled.FractionItem>{`${periods.length}`.padStart(2, "0")}</Styled.FractionItem>
      </Styled.Fraction>
      <Styled.Navigation>
        <Button $design="outlined" mode="icon" disabled={active <= 0} onClick={() => onChange(active - 1)}>
          <ArrowLeft width={24} height={24} />
        </Button>
        <Button $design="outlined" mode="icon" disabled={active >= periods.length - 1} onClick={() => onChange(active + 1)}>
          <ArrowRight width={24} height={24} />
        </Button>
      </Styled.Navigation>
    </div>
  );
};
