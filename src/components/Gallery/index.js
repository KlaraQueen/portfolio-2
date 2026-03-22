import React, { useState, useEffect } from "react";
import { galleryConfig } from "../../siteData";
import { useTileSelection } from "../../hooks/useTileSelection";
import * as L from "../Layout/styled";
import * as S from "./styled";
import Lightbox from "./Lightbox/index";

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("wszystkie");
  const [lightbox, setLightbox] = useState(null);
  const { selected, select, onTilePointerLeave, clearSelection, gridRef } =
    useTileSelection();
  const { title, subtitle, images, categories } = galleryConfig;

  useEffect(() => {
    clearSelection();
  }, [activeCategory, clearSelection]);

  const filteredImages =
    activeCategory === "wszystkie"
      ? images
      : images.filter((img) => img.category === activeCategory);

  return (
    <L.Section id="galeria">
      <L.SectionTitle>{title}</L.SectionTitle>
      <S.GallerySubtitle>{subtitle}</S.GallerySubtitle>

      <S.CategoryFilter>
        {categories.map((cat) => (
          <S.CategoryButton
            key={cat}
            $active={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </S.CategoryButton>
        ))}
      </S.CategoryFilter>

      <S.GalleryGrid ref={gridRef}>
        {filteredImages.map((img, i) => (
          <S.GalleryItem
            key={`${img.src}-${i}`}
            $selected={selected === i}
            onPointerDown={(e) => {
              e.stopPropagation();
              select(i, e);
            }}
            onPointerLeave={(e) => onTilePointerLeave(i, e)}
            onClick={() => setLightbox({ images: filteredImages, index: i })}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                select(i);
                setLightbox({ images: filteredImages, index: i });
              }
            }}
          >
            <S.GalleryImg src={img.src} alt={img.alt} loading="lazy" />
            <S.GalleryCaption $selected={selected === i}>{img.alt}</S.GalleryCaption>
          </S.GalleryItem>
        ))}
      </S.GalleryGrid>

      {lightbox && (
        <Lightbox
          images={lightbox.images}
          currentIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </L.Section>
  );
}

export default Gallery;
