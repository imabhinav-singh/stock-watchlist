import { createGlobalStyle } from "styled-components";

/** Document defaults backed by the central theme. */
export const GlobalStyle = createGlobalStyle`
:root {
  font-family: ${({ theme }) => theme.fontFamily};
  color: ${({ theme }) => theme.color.text};
  background: ${({ theme }) => theme.color.background};
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  font-optical-sizing: auto;
}

*, *::before, *::after { box-sizing: border-box; }
html, body, #root { min-height: 100%; }
body { margin: 0; min-width: 320px; min-height: 100vh; min-height: 100dvh; background: ${({ theme }) => theme.color.background}; }
#root { min-height: 100vh; min-height: 100dvh; }
.positive { color: ${({ theme }) => theme.color.positive} !important; }
.negative { color: ${({ theme }) => theme.color.negative} !important; }
`;
