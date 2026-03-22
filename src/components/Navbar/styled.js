import styled from "styled-components";
import { colors, breakpoints, sizes, hoverDesktop } from "../../theme";

export const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: clamp(0.5rem, 2vw, ${sizes.spacingLg}) clamp(0.5rem, 4vw, ${sizes.spacingXl});
  max-width: 100vw;
  background: ${colors.overlay};
  backdrop-filter: blur(12px);
  box-shadow: 0 1px 0 rgba(26, 24, 22, 0.06);
  border-bottom: 1px solid ${colors.surfaceBorder};
`;

export const NavList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: clamp(0.5rem, 2vw, ${sizes.spacingXl});
  list-style: none;
  margin: 0;
  padding: 0;

  @media (max-width: ${breakpoints.xs}) {
    gap: 0.4rem;
  }
`;

export const NavLink = styled.a`
  color: ${colors.text};
  text-decoration: none;
  font-size: clamp(0.7rem, 1.8vw, ${sizes.fontSm});
  letter-spacing: clamp(0.05em, 0.5vw, 0.15em);
  text-transform: uppercase;
  transition: color 0.3s ease;
  padding: clamp(0.25rem, 1vw, ${sizes.spacingSm}) clamp(0.2rem, 0.5vw, 0.5rem);
  white-space: nowrap;

  @media ${hoverDesktop} {
    &:hover {
      color: ${colors.accent};
      text-shadow: 0 0 12px ${colors.glow};
    }
  }

  &:active {
    color: ${colors.accent};
    text-shadow: 0 0 20px ${colors.shadowAccent};
  }
`;
