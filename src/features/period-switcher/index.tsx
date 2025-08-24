import { FC } from "react";
import { Period } from "@/entities/timeline/types";
import { useMediaQuery } from "@/shared/hooks/use-media-query";
import { PeriodSwitcherDesktop, PeriodSwitcherMobile } from "./ui";
import { MOBILE } from "@/shared/styles/breakpoints";

interface Props {
  periods: Period[];
  active: number;
  onChange: (index: number) => void;
}

export const PeriodSwitcher: FC<Props> = (props) => {
  const isMobile = useMediaQuery(`(max-width: ${MOBILE}px)`);

  return isMobile ?
    (<PeriodSwitcherMobile {...props} />) :
    (<PeriodSwitcherDesktop {...props} />);
};
