import styled from "styled-components";
import { colors, breakpoints, sizes } from "../../theme";
import * as L from "../Layout/styled";

export const AboutSubtitle = styled(L.SectionSubtitle)`
  margin-bottom: ${sizes.spacingLg};
`;

export const AboutContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  min-width: 0;
`;

export const AboutDescription = styled.p`
  font-size: ${sizes.fontSm};
  line-height: 1.8;
  color: ${colors.textMuted};
  margin-bottom: ${sizes.spacingMd};

  @media (min-width: ${breakpoints.md}) {
    font-size: ${sizes.fontMd};
  }
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(${sizes.spacingMd}, 3vw, ${sizes.spacingLg});
  margin: ${sizes.spacingXl} 0;
  padding: ${sizes.spacingLg};
  background: ${colors.surface};
  border-radius: ${sizes.radiusLg};
  border: 1px solid ${colors.surfaceBorder};
  box-shadow: ${colors.shadowLayered};

  @media (max-width: ${breakpoints.sm}) {
    grid-template-columns: 1fr;
    gap: ${sizes.spacingMd};
    padding: ${sizes.spacingMd};
  }
`;

export const StatItem = styled.div`
  text-align: center;
`;

export const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 600;
  color: ${colors.accent};
  text-shadow: 0 0 20px ${colors.glow};
  margin-bottom: ${sizes.spacingXs};

  @media (min-width: ${breakpoints.md}) {
    font-size: 2.5rem;
  }
`;

export const StatLabel = styled.div`
  font-size: ${sizes.fontXs};
  color: ${colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.1em;

  @media (min-width: ${breakpoints.md}) {
    font-size: ${sizes.fontSm};
  }
`;

