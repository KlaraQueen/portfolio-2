import React from "react";
import { FaCamera, FaHeart, FaBox, FaTshirt, FaUsers } from "react-icons/fa";
import { servicesConfig } from "../../siteData";
import { useTileSelection } from "../../hooks/useTileSelection";
import * as L from "../Layout/styled";
import * as S from "./styled";

const iconMap = {
  portrait: FaCamera,
  wedding: FaHeart,
  product: FaBox,
  fashion: FaTshirt,
  event: FaUsers,
};

function Services() {
  const { title, subtitle, items } = servicesConfig;
  const { selected, select, onTilePointerLeave, gridRef } = useTileSelection();

  return (
    <L.Section id="uslugi">
      <L.SectionTitle>{title}</L.SectionTitle>
      <S.ServicesSubtitle>{subtitle}</S.ServicesSubtitle>

      <S.ServicesGrid ref={gridRef}>
        {items.map((item, i) => {
          const Icon = iconMap[item.icon] || FaCamera;
          return (
            <S.ServiceCard
              key={i}
              $selected={selected === i}
              onPointerDown={(e) => {
                e.stopPropagation();
                select(i, e);
              }}
              onPointerLeave={(e) => onTilePointerLeave(i, e)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  select(i);
                }
              }}
            >
              <S.ServiceIcon>
                <Icon />
              </S.ServiceIcon>
              <S.ServiceTitle>{item.title}</S.ServiceTitle>
              <S.ServiceDescription>{item.description}</S.ServiceDescription>
            </S.ServiceCard>
          );
        })}
      </S.ServicesGrid>
    </L.Section>
  );
}

export default Services;
