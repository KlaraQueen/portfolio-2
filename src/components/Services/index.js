import React from "react";
import { FaCamera, FaHeart, FaBox, FaTshirt, FaUsers } from "react-icons/fa";
import { servicesConfig } from "../../siteData";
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

  return (
    <L.Section id="uslugi">
      <L.SectionTitle>{title}</L.SectionTitle>
      <S.ServicesSubtitle>{subtitle}</S.ServicesSubtitle>

      <S.ServicesGrid>
        {items.map((item, i) => {
          const Icon = iconMap[item.icon] || FaCamera;
          return (
            <S.ServiceCard key={i}>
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
