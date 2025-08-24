import { TimelineBlock } from "@/widgets/timeline-block";
import { mockPeriods } from "@/entities/timeline";

export const HomePage = () => {
  return (
    <>
      <TimelineBlock periods={mockPeriods} />
    </>
  );
};
