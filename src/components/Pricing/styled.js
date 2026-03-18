import styled from "styled-components";
import { colors, breakpoints, sizes } from "../../theme";
import * as L from "../Layout/styled";

export const PricingContent = styled.div`
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
`;

export const PricingSubtitle = styled(L.SectionSubtitle)`
  margin-bottom: ${sizes.spacingMd};
`;

export const PricingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${sizes.spacingSm};
  margin-top: ${sizes.spacingSm};
  width: 100%;
  max-width: 720px;
  margin-left: auto;
  margin-right: auto;
  min-width: 0;

  @media (min-width: ${breakpoints.sm}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${sizes.spacingMd};
  }

  @media (min-width: ${breakpoints.lg}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${sizes.spacingMd};
  }

  @media (min-width: ${breakpoints.xl}) {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    max-width: 750px;
  }
`;

export const PricingItem = styled.div`
  aspect-ratio: 1;
  min-width: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: ${sizes.spacingXs};
  padding: ${sizes.spacingSm} ${sizes.spacingMd};
  background: ${colors.surface};
  border-radius: ${sizes.radiusMd};
  border: 1px solid ${colors.surfaceBorder};
  transition: all 0.3s ease;
  box-shadow: ${colors.shadowLayered};

  &:hover {
    border-color: ${colors.accent};
    box-shadow: ${colors.shadowDeep}, ${colors.glowStrong};
  }

  @media (min-width: ${breakpoints.sm}) {
    border-radius: ${sizes.radiusLg};
    padding: ${sizes.spacingMd};
  }
`;

export const PricingName = styled.span`
  font-size: ${sizes.fontXs};
  color: ${colors.text};
  text-align: center;
  line-height: 1.3;
  word-break: break-word;

  @media (min-width: ${breakpoints.sm}) {
    font-size: ${sizes.fontSm};
  }

  @media (min-width: ${breakpoints.lg}) {
    font-size: ${sizes.fontMd};
  }
`;

export const PricingPrice = styled.span`
  font-size: ${sizes.fontXs};
  color: ${colors.accent};
  font-weight: 500;
  text-shadow: 0 0 15px ${colors.glow};
  text-align: center;

  @media (min-width: ${breakpoints.sm}) {
    font-size: ${sizes.fontSm};
  }

  @media (min-width: ${breakpoints.lg}) {
    font-size: ${sizes.fontMd};
  }
`;
