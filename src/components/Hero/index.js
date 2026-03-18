import React, { useState, useEffect } from "react";
import { heroConfig } from "../../siteData";
import * as S from "./styled";

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = heroConfig.carouselImages;
  const interval = heroConfig.carouselInterval;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  const getSideImages = (side) => {
    const result = [];
    for (let i = 1; i <= 2; i++) {
      const idx = side === "left"
        ? (currentIndex - i + images.length * 2) % images.length
        : (currentIndex + i) % images.length;
      result.push(images[idx]);
    }
    return result;
  };

  const leftImages = getSideImages("left");
  const rightImages = getSideImages("right");

  return (
    <S.HeroSection>
      <S.HeroTitle>
        <S.HeroTitleLine>Studio</S.HeroTitleLine>
        <S.HeroTitleLine>Fotograficzne</S.HeroTitleLine>
      </S.HeroTitle>
      <S.HeroSubtitle>{heroConfig.subtitle}</S.HeroSubtitle>

      <S.CarouselWrapper>
        <S.CarouselContainer>
          <S.SideImagesColumn>
            {leftImages.map((img, i) => (
              <S.SideImage key={`left-${i}`}>
                <S.CarouselImg src={img.src} alt={img.alt} />
              </S.SideImage>
            ))}
          </S.SideImagesColumn>

          <S.CenterImage>
            <S.CarouselImg
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
            />
          </S.CenterImage>

          <S.SideImagesColumn>
            {rightImages.map((img, i) => (
              <S.SideImage key={`right-${i}`}>
                <S.CarouselImg src={img.src} alt={img.alt} />
              </S.SideImage>
            ))}
          </S.SideImagesColumn>
        </S.CarouselContainer>
      </S.CarouselWrapper>
    </S.HeroSection>
  );
}

export default Hero;
