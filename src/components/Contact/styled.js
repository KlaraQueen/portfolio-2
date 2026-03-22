import styled from "styled-components";
import { colors, breakpoints, sizes, hoverDesktop } from "../../theme";

export const ContactGrid = styled.div`
  display: grid;
  gap: clamp(${sizes.spacingMd}, 3vw, ${sizes.spacingLg});
  max-width: 700px;
  margin: 0 auto;
  min-width: 0;

  @media (min-width: ${breakpoints.md}) {
    grid-template-columns: 1fr 1fr;
    gap: ${sizes.spacingLg};
  }
`;

export const ContactItem = styled.a`
  display: flex;
  align-items: center;
  gap: ${sizes.spacingMd};
  padding: ${sizes.spacingMd} ${sizes.spacingLg};
  background: ${colors.surface};
  border-radius: ${sizes.radiusLg};
  color: ${colors.text};
  text-decoration: none;
  transition: all 0.3s ease;
  border: 1px solid ${colors.surfaceBorder};
  box-shadow: ${colors.shadowLayered};

  @media ${hoverDesktop} {
    &:hover {
      background: ${colors.surfaceHover};
      border-color: ${colors.accent};
      box-shadow: ${colors.shadowTileLift};
      transform: translateY(-2px);
    }
  }

  &:active {
    background: ${colors.surfaceHover};
    border-color: ${colors.accent};
    box-shadow: ${colors.shadowTileGlow};
    transform: translateY(0);
  }

  &.fullWidth {
    grid-column: 1 / -1;
  }
`;

export const ContactInfo = styled.div``;

export const ContactIcon = styled.span`
  font-size: 1.25rem;
  color: ${colors.accent};
`;

export const ContactLabel = styled.span`
  font-size: ${sizes.fontXs};
  color: ${colors.textMuted};
  display: block;
  margin-bottom: 2px;
`;

export const ContactValue = styled.span`
  font-size: ${sizes.fontSm};
  font-weight: 500;
`;

export const SocialIntro = styled.p`
  font-size: ${sizes.fontSm};
  color: ${colors.textMuted};
  text-align: center;
  margin: ${sizes.spacingLg} 0 ${sizes.spacingSm};
  grid-column: 1 / -1;
`;

export const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: ${sizes.spacingMd};
  grid-column: 1 / -1;
  margin-bottom: calc(-1 * ${sizes.spacingLg});

  @media (min-width: ${breakpoints.md}) {
    margin-bottom: 0;
    gap: ${sizes.spacingLg};
  }
`;

export const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: ${sizes.radiusFull};
  background: ${colors.surface};
  border: 1px solid ${colors.surfaceBorder};
  color: ${colors.accent};
  transition: all 0.3s ease;

  box-shadow: ${colors.shadowSm};

  @media ${hoverDesktop} {
    &:hover {
      background: ${colors.accent};
      color: ${colors.onAccent};
      box-shadow: ${colors.shadowTileLift};
      transform: scale(1.08);
    }
  }

  &:active {
    background: ${colors.accent};
    color: ${colors.onAccent};
    box-shadow: ${colors.shadowTileGlow};
    transform: scale(1.02);
  }
`;
