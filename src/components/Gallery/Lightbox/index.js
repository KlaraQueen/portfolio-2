import React, { useEffect, useState, useCallback } from "react";
import * as S from "./styled";

const SWIPE_THRESHOLD = 50;

function Lightbox({ images, currentIndex: initialIndex, onClose }) {
  const [index, setIndex] = useState(initialIndex);
  const [touchStart, setTouchStart] = useState(null);

  const img = images[index];

  const goPrev = useCallback(() => {
    setIndex((i) => (i > 0 ? i - 1 : images.length - 1));
  }, [images.length]);

  const goNext = useCallback(() => {
    setIndex((i) => (i < images.length - 1 ? i + 1 : 0));
  }, [images.length]);

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (diff > SWIPE_THRESHOLD) goNext();
    else if (diff < -SWIPE_THRESHOLD) goPrev();
    setTouchStart(null);
  };

  const handleContentClick = (e) => e.stopPropagation();

  return (
    <S.Overlay onClick={onClose}>
      <S.Content
        onClick={handleContentClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {images.length > 1 && (
          <>
            <S.NavButton $prev onClick={(e) => { e.stopPropagation(); goPrev(); }} aria-label="Poprzednie" />
            <S.NavButton $next onClick={(e) => { e.stopPropagation(); goNext(); }} aria-label="Następne" />
          </>
        )}
        <S.Img src={img.src} alt={img.alt} draggable={false} />
        <S.Counter>
          {index + 1} / {images.length}
        </S.Counter>
      </S.Content>
    </S.Overlay>
  );
}

export default Lightbox;
