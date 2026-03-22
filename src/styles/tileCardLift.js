import { css } from "styled-components";
import { colors, hoverDesktop } from "../theme";

/** Wspólny czas animacji kafelków (hover / wybór) */
export const tileLiftTransition = "all 0.4s ease";

/**
 * Rdzeń efektu „podniesienia”: ten sam w każdej sekcji.
 * (bez tła – zdjęcia w galerii nie dostają surfaceHover na całość)
 */
export const tileLiftCore = css`
  transform: translateY(-6px);
  box-shadow: ${colors.shadowTileLift};
  border-color: ${colors.accent};
`;

/**
 * Kafelki treściowe (Usługi, Cennik): podświetlenie + tło + pasek u góry
 */
export const tileContentCardLift = css`
  ${tileLiftCore}
  background: ${colors.surfaceHover};
  cursor: pointer;

  &::before {
    opacity: 1;
  }
`;

/**
 * Bazowy pasek akcentu u góry (opacity 0 → 1 przy hover / $selected)
 */
export const tileTopAccentBarBase = css`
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
    z-index: 2;
  }
`;

/**
 * Galeria: to samo uniesienie i obramowanie co w pozostałych sekcjach;
 * gradient na zdjęciu + lekki zoom zdjęcia (bez zmiany tła karty).
 */
export const tileGalleryPhotoLift = css`
  ${tileLiftCore}
  cursor: pointer;

  &::before {
    opacity: 1;
  }

  img {
    transform: scale(1.08);
  }
`;

/** Wrapper pod @media hover (desktop) – ten sam wzór wszędzie */
export function tileHoverLift(liftBlock) {
  return css`
    @media ${hoverDesktop} {
      &:hover {
        ${liftBlock}
      }
    }
  `;
}
