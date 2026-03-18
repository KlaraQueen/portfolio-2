import React from "react";
import { pricingConfig } from "../../siteData";
import * as L from "../Layout/styled";
import * as S from "./styled";

function Pricing() {
  const { title, subtitle, items } = pricingConfig;

  return (
    <L.Section id="cennik">
      <S.PricingContent>
        <L.SectionTitle>{title}</L.SectionTitle>
        <S.PricingSubtitle>{subtitle}</S.PricingSubtitle>

        <S.PricingGrid>
        {items.map((item, i) => (
          <S.PricingItem key={i}>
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
