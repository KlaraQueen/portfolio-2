import styled from "styled-components";
import { colors, breakpoints, sizes } from "../../theme";
import * as L from "../Layout/styled";

export const ServicesSubtitle = styled(L.SectionSubtitle)`
  margin-bottom: ${sizes.spacingMd};
`;

export const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(${sizes.spacingSm}, 2vw, ${sizes.spacingLg});
  margin-top: ${sizes.spacingSm};
  max-width: ${sizes.contentMaxWidth};
  margin-left: auto;
  margin-right: auto;
  min-width: 0;

  @media (min-width: ${breakpoints.sm}) {
    grid-template-columns: repeat(2, 1fr);
    gap: ${sizes.spacingMd};
  }

  @media (min-width: ${breakpoints.lg}) {
    grid-template-columns: repeat(3, 1fr);
    gap: ${sizes.spacingLg};
  }

  @media (min-width: ${breakpoints.xl}) {
    grid-template-columns: repeat(5, 1fr);
  }
`;

export const ServiceCard = styled.div`
  background: ${colors.surface};
  border-radius: ${sizes.radiusMd};
  padding: ${sizes.spacingSm} ${sizes.spacingMd};
  text-align: center;
  transition: all 0.4s ease;
  border: 1px solid ${colors.surfaceBorder};
  position: relative;
  overflow: hidden;
  min-width: 0;
  box-shadow: ${colors.shadowLayered};

  @media (min-width: ${breakpoints.sm}) {
    border-radius: ${sizes.radiusLg};
    padding: ${sizes.spacingMd} ${sizes.spacingLg};
  }

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, ${colors.accent}, ${colors.accentLight});
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: ${colors.shadowDeep}, ${colors.glowStrong};
    border-color: ${colors.accent};
    background: ${colors.surfaceHover};

    &::before {
      opacity: 1;
    }
  }
`;

export const ServiceIcon = styled.div`
  width: 36px;
  height: 36px;
  margin: 0 auto ${sizes.spacingSm};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  color: ${colors.accent};
  text-shadow: 0 0 20px ${colors.shadowAccent}, 0 0 40px ${colors.glow};

  @media (min-width: ${breakpoints.sm}) {
    width: 48px;
    height: 48px;
    margin: 0 auto ${sizes.spacingMd};
    font-size: 1.5rem;
  }
`;

export const ServiceTitle = styled.h3`
  font-size: ${sizes.fontSm};
  font-weight: 500;
  color: ${colors.text};
  margin-bottom: ${sizes.spacingXs};
  letter-spacing: 0.05em;

  @media (min-width: ${breakpoints.sm}) {
    font-size: ${sizes.fontMd};
    margin-bottom: ${sizes.spacingSm};
    letter-spacing: 0.1em;
  }
`;

export const ServiceDescription = styled.p`
  font-size: ${sizes.fontXs};
  color: ${colors.textMuted};
  line-height: 1.4;

  @media (min-width: ${breakpoints.sm}) {
    font-size: ${sizes.fontSm};
    line-height: 1.5;
  }
`;
