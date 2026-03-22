import styled from "styled-components";
import { colors, breakpoints, sizes } from "../../theme";

export const FooterSection = styled.footer`
  padding: ${sizes.spacingMd} ${sizes.spacingLg};
  background: ${colors.footerBg};
  border-top: 2px solid ${colors.surfaceBorder};
  box-shadow: 0 -1px 0 rgba(26, 24, 22, 0.06);
  text-align: center;

  @media (min-width: ${breakpoints.md}) {
    padding: ${sizes.spacingXl} ${sizes.spacingLg};
  }
`;

export const FooterText = styled.p`
  font-size: ${sizes.fontXs};
  color: ${colors.footerText};
  margin: 0;
`;
