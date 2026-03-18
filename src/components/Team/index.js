import React from "react";
import { teamConfig } from "../../siteData";
import * as L from "../Layout/styled";
import * as S from "./styled";

function Team() {
  const { title, members } = teamConfig;

  return (
    <L.Section id="zespol">
      <L.SectionTitle>{title}</L.SectionTitle>

      <S.TeamGrid>
        {members.map((member, i) => (
          <S.TeamMember key={i}>
            <S.TeamPhoto>
              <S.TeamImg src={member.image} alt={member.name} />
            </S.TeamPhoto>
            <S.TeamInfo>
              <S.TeamName>{member.name}</S.TeamName>
              <S.TeamRole>{member.role}</S.TeamRole>
              <S.TeamDescription>{member.description}</S.TeamDescription>
            </S.TeamInfo>
          </S.TeamMember>
        ))}
      </S.TeamGrid>
    </L.Section>
  );
}

export default Team;
