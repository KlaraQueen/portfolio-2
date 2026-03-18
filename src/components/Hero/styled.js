import styled, { keyframes } from "styled-components";
import { colors, breakpoints, sizes } from "../../theme";

const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.98); }
  to { opacity: 1; transform: scale(1); }
`;

const shimmer = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
`;

export const HeroSection = styled.section`
  min-height: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: calc(${sizes.spacingXxl} + 1.5rem) ${sizes.spacingMd} ${sizes.spacingLg};
  position: relative;

  @media (max-width: ${breakpoints.sm}) {
    padding-left: ${sizes.spacingSm};
    padding-right: ${sizes.spacingSm};
  }
  overflow: hidden;
  background: linear-gradient(135deg, ${colors.background} 0%, ${colors.primary} 50%, ${colors.gradientEnd} 100%);

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(ellipse at center, transparent 30%, ${colors.overlay} 100%);
    pointer-events: none;
    z-index: 1;
  }

  &::after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 600px;
    height: 600px;
    transform: translate(-50%, -50%);
    background: radial-gradient(circle, ${colors.glow} 0%, transparent 50%);
    pointer-events: none;
    z-index: 0;
  }
`;

export const HeroTitle = styled.h1`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-weight: 500;
  color: ${colors.text};
  text-align: center;
  margin-bottom: ${sizes.spacingSm};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  z-index: 2;
  text-shadow: 0 4px 20px ${colors.shadow}, 0 0 40px ${colors.glow};
  animation: ${shimmer} 3s ease-in-out infinite;
  max-width: 100%;
  padding: 0 ${sizes.spacingXs};
`;

export const HeroTitleLine = styled.span`
  display: block;
  font-size: clamp(1.5rem, 6vw, 2rem);
  line-height: 1.15;
  letter-spacing: 0.08em;

  @media (min-width: ${breakpoints.sm}) {
    font-size: clamp(2rem, 5.5vw, 2.75rem);
    letter-spacing: 0.2em;
  }

  @media (min-width: ${breakpoints.md}) {
    font-size: clamp(2.75rem, 4.5vw, ${sizes.fontHeroLg});
    letter-spacing: 0.35em;
  }

  @media (min-width: ${breakpoints.tv}) {
    font-size: 5rem;
  }
`;

export const HeroSubtitle = styled.p`
  font-size: ${sizes.fontMd};
  color: ${colors.accent};
  text-align: center;
  letter-spacing: 0.2em;
  margin-bottom: ${sizes.spacingMd};
  z-index: 2;
  text-shadow: 0 2px 10px ${colors.shadowAccent}, 0 0 30px ${colors.glow};

  @media (min-width: ${breakpoints.md}) {
    font-size: ${sizes.fontLg};
  }
`;

export const CarouselWrapper = styled.div`
  width: 100%;
  max-width: min(1200px, 100vw);
  position: relative;
  z-index: 2;
  margin-top: ${sizes.spacingSm};
  min-width: 0;
  padding: 0 clamp(${sizes.spacingSm}, 3vw, ${sizes.spacingMd});
`;

export const CarouselContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(${sizes.spacingSm}, 2vw, ${sizes.spacingMd});
  padding: ${sizes.spacingMd};
  padding-bottom: ${sizes.spacingMd};
  flex-wrap: wrap;
  min-width: 0;

  @media (max-width: ${breakpoints.md}) {
    padding: ${sizes.spacingSm};
  }
`;

export const SideImagesColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${sizes.spacingSm};
`;

export const SideImage = styled.div`
  position: relative;
  width: 70px;
  height: 95px;
  border-radius: ${sizes.radiusMd};
  overflow: hidden;
  box-shadow: ${colors.shadowDeep};
  border: 2px solid ${colors.surfaceBorder};
  opacity: 0.7;
  transition: all 0.3s ease;
  flex-shrink: 0;

  &:hover {
    opacity: 1;
    box-shadow: ${colors.shadowDeep}, ${colors.glowStrong};
  }

  @media (max-width: ${breakpoints.md}) {
    width: 42px;
    height: 56px;
  }

  @media (max-width: ${breakpoints.sm}) {
    width: 30px;
    height: 40px;
  }

  @media (min-width: ${breakpoints.xl}) {
    width: 90px;
    height: 120px;
  }

  @media (min-width: ${breakpoints.tv}) {
    width: 105px;
    height: 140px;
  }
`;

export const CenterImage = styled.div`
  position: relative;
  width: 220px;
  height: 275px;
  border-radius: ${sizes.radiusLg};
  overflow: hidden;
  box-shadow: ${colors.shadowDeep}, ${colors.shadowAccentBox}, 0 0 40px ${colors.glow};
  border: 3px solid ${colors.surfaceBorder};
  animation: ${fadeIn} 0.8s ease-out;
  flex-shrink: 0;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border: 2px solid ${colors.accent};
    border-radius: ${sizes.radiusLg};
    opacity: 0.4;
    pointer-events: none;
  }

  @media (max-width: ${breakpoints.md}) {
    width: 180px;
    height: 225px;
  }

  @media (max-width: ${breakpoints.sm}) {
    width: 150px;
    height: 188px;
  }

  @media (min-width: ${breakpoints.xl}) {
    width: 270px;
    height: 338px;
  }

  @media (min-width: ${breakpoints.tv}) {
    width: 320px;
    height: 400px;
  }
`;

export const CarouselImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;
