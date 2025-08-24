import styled, { css } from "styled-components";
import { ButtonsProps } from "./types";
import { MOBILE } from "@/shared/styles/breakpoints";

export const Button = styled.button<ButtonsProps>`
    ${({ mode, $design, size, theme }) => mode === "icon" ?
    css`      
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      height: ${size === "sm" ? "5rem" : "6rem"};
      width: ${size === "sm" ? "5rem" : "6rem"};
      padding: 1rem;
      border: 1px solid ${$design === "outlined" ? theme.colors.blackBlue500 : "transparent"};
      color: ${$design === "outlined" ? theme.colors.blackBlue : theme.colors.blue};
      background-color: ${$design === "outlined" ? "transparent" : "#ffffff"};
      box-shadow: ${$design === "filled" ? theme.colors.shadow : "none"};
      transition: .4s ease-in-out;

      @media (min-width: ${MOBILE + .1}px) {
        height: ${size === "sm" ? "4rem" : "5rem"};
        width: ${size === "sm" ? "4rem" : "5rem"};
      }

      &:disabled {
        opacity: ${$design === "outlined" ? 0.5 : 0};
        pointer-events: none;
      }

      & > svg {
        width: 4rem;
        height: 4rem;

        @media (min-width: ${MOBILE + .1}px) {
          width: 2.4rem;
          height: 2.4rem;
        }
      }
    ` :
    css``
  }
`;