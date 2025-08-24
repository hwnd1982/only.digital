import { MOBILE } from "./breakpoints";

export const theme = {
  colors: {
    bg: "#f4f5f9",
    blackBlue: "#42567A",
    blackBlue100: "#42567A25",
    blackBlue200: "#42567A33",
    blackBlue500: "#42567A7F",
    blue: "#3877EE",
    iris: "#5D5FEF",
    fuschia: "#EF5DA8",
    border800: "#303E5880",
    shadow: "0 0 1.6rem 0 #3877EE1A",
    gradient: "linear-gradient(180deg, #3877EE -5%, #EF5DA8 85%)",
    rightGradient: "linear-gradient(90deg, #f4f5f900, #f4f5f9 25%, #f4f5f9)",
    leftGradient: "linear-gradient(-90deg, #f4f5f900, #f4f5f9 25%, #f4f5f9)",
  },
  fonts: {
    bebasNeue: `"Bebas Neue", sans-serif`,
    ptSans: `"PT Sans", sans-serif`,
  },
  breakpoints: {
    mobile: `${MOBILE}px`,
  }
} as const;

export type Theme = typeof theme;