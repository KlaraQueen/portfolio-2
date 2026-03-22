import styled, { css } from "styled-components";
import { colors, breakpoints, sizes, hoverDesktop } from "../../theme";
import {
  tileGalleryPhotoLift,
  tileLiftTransition,
  tileHoverLift,
} from "../../styles/tileCardLift";
import * as L from "../Layout/styled";

export const GallerySubtitle = styled(L.SectionSubtitle)`
  margin-bottom: ${sizes.spacingMd};
`;

export const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(${sizes.spacingSm}, 2vw, ${sizes.spacingLg});
  margin-top: ${sizes.spacingSm};
  max-width: ${sizes.contentMaxWidth};
  margin-left: auto;
  margin-right: auto;
  min-width: 0;

  @media (min-width: ${breakpoints.sm}) {
    grid-template-columns: repeat(3, 1fr);
    gap: ${sizes.spacingMd};
  }

  @media (min-width: ${breakpoints.md}) {
    grid-template-columns: repeat(4, 1fr);
    gap: ${sizes.spacingMd};
  }

  @media (min-width: ${breakpoints.lg}) {
    grid-template-columns: repeat(4, 1fr);
    gap: ${sizes.spacingMd};
  }

  @media (min-width: ${breakpoints.tv}) {
    grid-template-columns: repeat(4, 1fr);
    gap: ${sizes.spacingLg};
  }
`;

export const GalleryItem = styled.div`
  position: relative;
  aspect-ratio: 4/5;
  border-radius: ${sizes.radiusMd};
  overflow: hidden;
  min-width: 0;
  cursor: pointer;
  box-shadow: ${colors.shadowLayered};
  border: 1px solid ${colors.surfaceBorder};
  transition: ${tileLiftTransition};
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, ${colors.overlay} 0%, transparent 50%);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 1;
  }

  ${tileHoverLift(tileGalleryPhotoLift)}

  ${(p) => p.$selected && tileGalleryPhotoLift}
`;

export const GalleryImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
  display: block;
`;

export const GalleryCaption = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: ${sizes.spacingSm} ${sizes.spacingMd};
  color: ${colors.text};
  font-size: ${sizes.fontSm};
  transform: translateY(100%);
  transition: transform 0.3s ease;
  z-index: 2;

  @media ${hoverDesktop} {
    ${GalleryItem}:hover & {
      transform: translateY(0);
    }
  }

  ${(p) => p.$selected && css`
    transform: translateY(0);
  `}
`;

export const CategoryFilter = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${sizes.spacingSm};
  margin-bottom: ${sizes.spacingMd};
`;

export const CategoryButton = styled.button`
  padding: ${sizes.spacingXs} ${sizes.spacingSm};
  background: ${(p) => (p.$active ? colors.accent : colors.surface)};
  color: ${(p) => (p.$active ? colors.onAccent : colors.text)};
  border: 1px solid ${(p) => (p.$active ? colors.accent : "transparent")};
  border-radius: ${sizes.radiusMd};
  font-size: ${sizes.fontXs};
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: capitalize;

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
    transform: scale(0.98);
  }
`;
