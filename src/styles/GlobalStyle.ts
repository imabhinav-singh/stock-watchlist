import { createGlobalStyle } from "styled-components";

/** Document defaults and CSS-variable bridge to the central theme. */
export const GlobalStyle = createGlobalStyle`
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  font-family: "DM Sans", sans-serif;
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.background};
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  font-optical-sizing: auto;
  font-weight: 400;
  --bg: ${({ theme }) => theme.colors.background};
  --panel: ${({ theme }) => theme.colors.surface};
  --panel2: ${({ theme }) => theme.colors.surfaceRaised};
  --line: ${({ theme }) => theme.colors.border};
  --muted: ${({ theme }) => theme.colors.textMuted};
  --text: ${({ theme }) => theme.colors.text};
  --green: ${({ theme }) => theme.colors.positive};
  --red: ${({ theme }) => theme.colors.negative};
  --blue: ${({ theme }) => theme.colors.accent};
  ${({ theme }) =>
    Object.entries(theme.colors)
      .map(([name, value]) => `--color-${name}: ${value};`)
      .join("\n  ")}
}

*, *::before, *::after { box-sizing: border-box; }
html, body, #root { min-height: 100%; }
body { margin: 0; min-width: 320px; background: var(--bg); }
button, input, select { font: inherit; }
button { cursor: pointer; }
button:disabled { cursor: not-allowed; opacity: .45; }
.positive { color: var(--green) !important; }
.negative { color: var(--red) !important; }
`;
