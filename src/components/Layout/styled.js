import styled from "styled-components";
import { colors, breakpoints, sizes } from "../../theme";

export const Main = styled.main`
  background: ${colors.background};
  color: ${colors.text};
  min-height: 100vh;
  overflow-x: hidden;
`;

export const Section = styled.section`
  padding: ${sizes.spacingSection} ${sizes.spacingLg};
  max-width: 1200px;
  margin: 0 auto;

  @media (min-width: ${breakpoints.md}) {
    padding: ${sizes.spacingSection} ${sizes.spacingXl};
  }

  @media (min-width: ${breakpoints.tv}) {
    max-width: 1800px;
  }
`;

export const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 500;
  color: ${colors.accent};
  text-align: center;
  text-shadow: 0 0 20px ${colors.glow};
  margin-bottom: ${sizes.spacingSm};
  letter-spacing: 0.2em;
  text-transform: uppercase;

  @media (min-width: ${breakpoints.md}) {
    font-size: 1.75rem;
  }
`;

export const SectionSubtitle = styled.p`
  font-size: ${sizes.fontMd};
  color: ${colors.textMuted};
  text-align: center;
  margin-bottom: ${sizes.spacingMd};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;
