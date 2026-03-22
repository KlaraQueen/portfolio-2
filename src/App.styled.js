import { createGlobalStyle } from "styled-components";
import { colors } from "./theme";

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
  }

  img,
  picture,
  video {
    outline: none;
    -webkit-user-drag: none;
  }

  a:focus:not(:focus-visible),
  button:focus:not(:focus-visible) {
    outline: none;
  }

  a:focus-visible,
  button:focus-visible {
    outline: 2px solid ${colors.accent};
    outline-offset: 2px;
  }

  #root {
    overflow-x: hidden;
    max-width: 100%;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: clamp(4.5rem, 14vw, 6rem);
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
