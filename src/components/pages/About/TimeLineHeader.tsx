'use client';

import { Heading } from "@/components/ui/Heading";
import { Block, Inner, Intro } from "@/components/ui/Block";
import { Lead } from "@/components/ui/Lead";
import { COLORS } from "@/styles/variables";

const TimeLineHeader = () => {
  return (
    <Block $tone="dark">
      <Inner>
        <Intro>
          <Heading color={COLORS.white}>
            OUR <span className="highlightTxt">Timeline</span>
          </Heading>
          <Lead $light>
            A vibrant office layout promoting collaboration, creativity and
            execution A vibrant office layout promoting collaboration, creativity
            and execution.
          </Lead>
        </Intro>
      </Inner>
    </Block>
  );
};

export default TimeLineHeader;