import styled from "styled-components";
import { colors, breakpoints, sizes } from "../../theme";

export const TeamGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${sizes.spacingXl};
  margin-top: ${sizes.spacingMd};
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;

  @media (min-width: ${breakpoints.md}) {
    display: grid;
    grid-template-columns: 240px 1fr;
    gap: ${sizes.spacingXl};
    align-items: start;
  }
`;

export const TeamMember = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${sizes.spacingSm};
  align-items: start;

  @media (min-width: ${breakpoints.md}) {
    grid-column: 1 / -1;
    grid-template-columns: 240px 1fr;
    gap: ${sizes.spacingXl};
  }
`;

export const TeamPhoto = styled.div`
  position: relative;
  aspect-ratio: 4/5;
  border-radius: ${sizes.radiusLg};
  overflow: hidden;
  box-shadow: ${colors.shadowDeep};
  border: 1px solid ${colors.surfaceBorder};
  max-width: 160px;
  margin: 0 auto;

  @media (min-width: ${breakpoints.sm}) {
    max-width: 200px;
  }

  @media (min-width: ${breakpoints.md}) {
    max-width: none;
    margin: 0;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border: 1px solid ${colors.accent};
    border-radius: ${sizes.radiusLg};
    opacity: 0.2;
    pointer-events: none;
  }
`;

export const TeamImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

export const TeamInfo = styled.div``;

export const TeamName = styled.h3`
  font-size: ${sizes.fontMd};
  font-weight: 500;
  color: ${colors.accent};
  margin-bottom: ${sizes.spacingXs};
  text-shadow: 0 0 15px ${colors.glow};
  letter-spacing: 0.1em;

  @media (min-width: ${breakpoints.md}) {
    font-size: ${sizes.fontLg};
    margin-bottom: ${sizes.spacingSm};
  }
`;

export const TeamRole = styled.p`
  font-size: ${sizes.fontXs};
  color: ${colors.textMuted};
  margin-bottom: ${sizes.spacingSm};
  text-transform: uppercase;
  letter-spacing: 0.15em;

  @media (min-width: ${breakpoints.md}) {
    margin-bottom: ${sizes.spacingMd};
  }
`;

export const TeamDescription = styled.p`
  font-size: ${sizes.fontSm};
  line-height: 1.7;
  color: ${colors.textMuted};

  @media (min-width: ${breakpoints.md}) {
    font-size: ${sizes.fontMd};
    line-height: 1.7;
  }
`;
