import React, { useState } from "react";
import { galleryConfig } from "../../siteData";
import * as L from "../Layout/styled";
import * as S from "./styled";
import Lightbox from "./Lightbox/index";

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("wszystkie");
  const [lightbox, setLightbox] = useState(null);
  const { title, subtitle, images, categories } = galleryConfig;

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

      <S.GalleryGrid>
        {filteredImages.map((img, i) => (
          <S.GalleryItem key={i} onClick={() => setLightbox({ images: filteredImages, index: i })}>
            <S.GalleryImg src={img.src} alt={img.alt} loading="lazy" />
            <S.GalleryCaption>{img.alt}</S.GalleryCaption>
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
