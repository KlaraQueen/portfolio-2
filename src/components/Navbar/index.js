import React from "react";
import { navConfig } from "../../siteData";
import * as S from "./styled";

function Navbar() {
  const navItems = navConfig.items;

  return (
    <S.Nav>
      <S.NavList>
        {navItems.map((item) => (
          <li key={item.href}>
            <S.NavLink href={item.href}>{item.label}</S.NavLink>
          </li>
        ))}
      </S.NavList>
    </S.Nav>
  );
}

export default Navbar;
