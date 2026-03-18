import React from "react";
import { footerConfig } from "../../siteData";
import * as S from "./styled";

function Footer() {
  return (
    <S.FooterSection>
      <S.FooterText>{footerConfig.copyright}</S.FooterText>
    </S.FooterSection>
  );
}

export default Footer;
