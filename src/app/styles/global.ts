import { MOBILE } from "@/shared/styles/breakpoints";
import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    font-size: calc(100vw / 320 * 5);
    
    @media (min-width: ${MOBILE}px) {
      font-size: calc(100vw / 1920 * 10);
    }
  }

  body {
    margin: 0;
    font-size: 2.8rem;
    font-weight: 400;
    line-height: 1.45;
    font-family: ${({ theme }) => theme.fonts.ptSans};
    background-color: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.blackBlue};

    @media (min-width: ${MOBILE + .1}px) {
      font-size: 2rem;
      line-height: 1.5;
    }
  }

  h1, h2, h3, h4 {
    line-height: 1.2;
    margin: 0;
  }

  padding {
    margin: 0;
  }

  button {
    cursor: pointer;
    border: none;
    background: none;
  }
`;
