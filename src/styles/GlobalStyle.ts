import { createGlobalStyle } from "styled-components";

/** Document defaults backed by the central theme. */
export const GlobalStyle = createGlobalStyle`
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  font-family: "DM Sans", sans-serif;
  color: ${({ theme }) => theme.color.text};
  background: ${({ theme }) => theme.color.background};
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  font-optical-sizing: auto;
  font-weight: 400;
}

*, *::before, *::after { box-sizing: border-box; }
html, body, #root { min-height: 100%; }
body { margin: 0; min-width: 320px; min-height: 100vh; min-height: 100dvh; background: ${({ theme }) => theme.color.background}; }
#root { min-height: 100vh; min-height: 100dvh; }
button, input, select { font: inherit; }
button { cursor: pointer; }
button:disabled { cursor: not-allowed; opacity: .45; }
.positive { color: ${({ theme }) => theme.color.positive} !important; }
.negative { color: ${({ theme }) => theme.color.negative} !important; }
`;
