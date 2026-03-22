import styled from "styled-components";
import { colors, breakpoints, sizes } from "../../theme";
import {
  tileContentCardLift,
  tileTopAccentBarBase,
  tileLiftTransition,
  tileHoverLift,
} from "../../styles/tileCardLift";
import * as L from "../Layout/styled";

export const PricingContent = styled.div`
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
`;

export const PricingSubtitle = styled(L.SectionSubtitle)`
  margin-bottom: ${sizes.spacingMd};
`;

export const PricingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(${sizes.spacingSm}, 2vw, ${sizes.spacingLg});
  margin-top: ${sizes.spacingMd};
  width: 100%;
  max-width: ${sizes.contentMaxWidth};
  margin-left: auto;
  margin-right: auto;
  min-width: 0;

  @media (min-width: ${breakpoints.sm}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const PricingItem = styled.div`
  position: relative;
  min-height: 100px;
  min-width: 0;
  overflow: hidden;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: ${sizes.spacingXs};
  padding: ${sizes.spacingSm} ${sizes.spacingMd};
  background: ${colors.surface};
  border-radius: ${sizes.radiusMd};
  border: 1px solid ${colors.surfaceBorder};
  transition: ${tileLiftTransition};
  box-shadow: ${colors.shadowLayered};
  cursor: pointer;

  ${tileTopAccentBarBase}

  ${tileHoverLift(tileContentCardLift)}

  ${(p) => p.$selected && tileContentCardLift}

  @media (min-width: ${breakpoints.sm}) {
    border-radius: ${sizes.radiusLg};
    padding: ${sizes.spacingMd};
  }
`;

export const PricingName = styled.span`
  font-size: ${sizes.fontSm};
  color: ${colors.text};
  text-align: center;
  line-height: 1.4;
  hyphens: none;
  max-width: 100%;
  overflow-wrap: break-word;

  @media (min-width: ${breakpoints.md}) {
    font-size: ${sizes.fontMd};
  }
`;

export const PricingPrice = styled.span`
  font-size: ${sizes.fontSm};
  color: ${colors.accent};
  font-weight: 500;
  text-align: center;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  @media (min-width: ${breakpoints.md}) {
    font-size: ${sizes.fontMd};
  }
`;
