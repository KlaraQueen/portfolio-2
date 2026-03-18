import { createGlobalStyle } from "styled-components";
import { colors } from "./theme";

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  #root {
    overflow-x: hidden;
    max-width: 100%;
  }

  html {
    scroll-behavior: smooth;
    overflow-x: hidden;
    width: 100%;
  }

  body {
    overflow-x: hidden;
    width: 100%;
    margin: 0;
    font-family: "Cormorant Garamond", "Georgia", serif;
    font-weight: 500;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${colors.background};
    color: ${colors.text};
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: "Cormorant Garamond", "Georgia", serif;
    font-weight: 600;
    margin: 0;
  }

  p {
    margin: 0 0 1em;
  }
`;
