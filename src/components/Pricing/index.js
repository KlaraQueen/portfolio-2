import React from "react";
import { pricingConfig } from "../../siteData";
import { useTileSelection } from "../../hooks/useTileSelection";
import * as L from "../Layout/styled";
import * as S from "./styled";

function Pricing() {
  const { title, subtitle, items } = pricingConfig;
  const { selected, select, onTilePointerLeave, gridRef } = useTileSelection();

  return (
    <L.Section id="cennik">
      <S.PricingContent>
        <L.SectionTitle>{title}</L.SectionTitle>
        <S.PricingSubtitle>{subtitle}</S.PricingSubtitle>

        <S.PricingGrid ref={gridRef}>
        {items.map((item, i) => (
          <S.PricingItem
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
            <S.PricingName>{item.name}</S.PricingName>
            <S.PricingPrice>{item.price}</S.PricingPrice>
          </S.PricingItem>
        ))}
        </S.PricingGrid>
      </S.PricingContent>
    </L.Section>
  );
}

export default Pricing;
