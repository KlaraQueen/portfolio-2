import React from "react";
import * as S from "./styled";

function Layout({ children }) {
  return <S.Main>{children}</S.Main>;
}

export default Layout;
