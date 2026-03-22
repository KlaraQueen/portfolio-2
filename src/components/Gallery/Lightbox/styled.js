import styled from "styled-components";
import { colors, sizes, hoverDesktop } from "../../../theme";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${colors.overlay};
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  cursor: pointer;
`;

export const Content = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: 95vw;
  max-height: 90vh;
  cursor: default;
  touch-action: manipulation;
`;

export const Img = styled.img`
  max-width: 95vw;
  max-height: 90vh;
  object-fit: contain;
  border-radius: ${sizes.radiusMd};
  box-shadow: ${colors.shadowLg};
  user-select: none;
  pointer-events: none;
`;

export const NavButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${(p) => (p.$prev ? "left: -3rem;" : "right: -3rem;")}
  width: 48px;
  height: 48px;
  border: 1px solid ${colors.accent};
  background: ${colors.surface};
  color: ${colors.accent};
  border-radius: ${sizes.radiusFull};
  cursor: pointer;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 10;

  &::before {
    content: "${(p) => (p.$prev ? "‹" : "›")}";
    font-weight: 500;
    line-height: 1;
  }

  @media ${hoverDesktop} {
    &:hover {
      background: ${colors.accent};
      color: ${colors.onAccent};
      box-shadow: ${colors.shadowTileLift};
    }
  }

  &:active {
    background: ${colors.accent};
    color: ${colors.onAccent};
    box-shadow: ${colors.shadowTileGlow};
    transform: translateY(-50%) scale(0.96);
  }

  @media (max-width: 768px) {
    ${(p) => (p.$prev ? "left: 0.5rem;" : "right: 0.5rem;")}
    width: 40px;
    height: 40px;
    font-size: 1.25rem;
  }
`;

export const Counter = styled.span`
  position: absolute;
  bottom: -2rem;
  left: 50%;
  transform: translateX(-50%);
  font-size: ${sizes.fontSm};
  color: ${colors.textMuted};
`;
