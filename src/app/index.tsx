import { createRoot } from "react-dom/client";
import { GlobalStyle } from "@/app/styles/global";
import { HomePage } from "@/pages/home";
import { ThemeProvider } from "styled-components";
import { theme } from "@/shared/styles/theme";

const rootElement = document.getElementById("root");

if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <HomePage />
    </ThemeProvider>
  );
}