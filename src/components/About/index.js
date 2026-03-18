import React from "react";
import { aboutConfig } from "../../siteData";
import * as L from "../Layout/styled";
import * as S from "./styled";

function About() {
  const { title, subtitle, description, descriptionExtended, stats } = aboutConfig;

  return (
    <L.Section id="o-nas">
      <L.SectionTitle>{title}</L.SectionTitle>
      <S.AboutSubtitle>{subtitle}</S.AboutSubtitle>

      <S.AboutContent>
        <S.AboutDescription>{description}</S.AboutDescription>
        <S.AboutDescription>{descriptionExtended}</S.AboutDescription>

        <S.StatsGrid>
          {stats.map((stat, i) => (
            <S.StatItem key={i}>
              <S.StatValue>{stat.value}</S.StatValue>
              <S.StatLabel>{stat.label}</S.StatLabel>
            </S.StatItem>
          ))}
        </S.StatsGrid>
      </S.AboutContent>
    </L.Section>
  );
}

export default About;
