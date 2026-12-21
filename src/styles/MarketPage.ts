import styled from "styled-components";

/** Scoped styles for the live market page. */
export const MarketPage = styled.section`
  /* Feature 2 — live market overview */
  .market-page-heading {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 25px;
  }
  .market-page-heading h1 {
    margin: 7px 0 5px;
  }
  .market-page-heading p {
    font-size: 13px;
    color: var(--muted);
    margin: 0;
  }
  .feed-indicator {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 13px;
    border: 1px solid var(--color-feedBorder);
    background: var(--color-feedBackground);
    border-radius: 7px;
    color: var(--color-feedText);
  }
  .feed-indicator > div {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .feed-indicator strong {
    font-size: 11px;
  }
  .feed-indicator small {
    font-size: 9px;
    color: var(--color-textMuted);
  }
  .feed-indicator > svg {
    margin-left: 8px;
    opacity: 0.7;
  }
  .market-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 13px;
    margin-bottom: 22px;
  }
  .market-stats > div {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  .market-stats span {
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--color-textMuted);
    font-size: 10px;
  }
  .market-stats span svg {
    color: var(--color-textMuted);
  }
  .market-stats strong {
    font: 700 22px Manrope;
    color: var(--color-text);
  }
  .market-stats strong small {
    font: 500 11px "DM Sans";
    color: var(--color-textMuted);
  }
  .market-stats > div > small {
    font-size: 9px;
    color: var(--color-textSubtle);
  }
  .market-table {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 9px;
    overflow: hidden;
  }
  .market-table-heading,
  .market-row {
    display: grid;
    grid-template-columns: minmax(190px, 1.35fr) minmax(130px, 1fr) minmax(
        110px,
        0.8fr
      ) minmax(110px, 0.8fr) 80px;
    align-items: center;
    column-gap: 12px;
    padding: 0 20px;
  }
  .market-table-heading {
    height: 39px;
    background: var(--color-surfaceInset);
    border-bottom: 1px solid var(--line);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.75px;
    color: var(--color-textSubtle);
  }
  .market-row {
    height: 65px;
    border-bottom: 1px solid var(--color-accentSoft);
    font-variant-numeric: tabular-nums;
  }
  .market-row:last-of-type {
    border-bottom: 0;
  }
  .market-row:hover {
    background: var(--color-surfaceHover);
  }
  .market-symbol {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .symbol-avatar {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    background: var(--color-accentSoft);
    color: var(--color-textSecondary);
    display: grid;
    place-items: center;
    font-size: 10px;
    font-weight: 700;
    flex-shrink: 0;
  }
  .market-symbol > div {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .market-symbol strong {
    font-size: 11px;
    color: var(--color-textStrong);
  }
  .market-symbol small {
    font-size: 9px;
    color: var(--color-textFaint);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .market-ltp strong,
  .market-change strong {
    font-size: 11px;
    color: var(--color-textStrong);
    font-weight: 600;
  }
  .market-percent span {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    font-size: 10px;
    font-weight: 600;
  }
  .market-updated {
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--color-textMuted);
    font-size: 9px;
  }
  .tiny-pulse {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-positive);
  }
  .tiny-pulse.down {
    background: var(--color-negative);
  }
  .market-table-footer {
    height: 42px;
    border-top: 1px solid var(--line);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 19px;
    color: var(--color-textSubtle);
    font-size: 9px;
  }
  .market-table-footer > span:first-child {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .market-note {
    margin-top: 15px;
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 14px 16px;
    background: var(--color-surfaceInset);
  }
  .market-note strong {
    font-size: 10px;
    color: var(--color-textSecondary);
  }
  .market-note p {
    font-size: 10px;
    line-height: 1.6;
    color: var(--color-textMuted);
    margin: 6px 0 0;
    max-width: 850px;
  }
  @keyframes flash-up {
    0% {
      background: var(--color-flashUpBackground);
      color: var(--color-feedText);
    }
    100% {
      background: transparent;
    }
  }
  @keyframes flash-down {
    0% {
      background: var(--color-flashDownBackground);
      color: var(--color-negativeStrong);
    }
    100% {
      background: transparent;
    }
  }
  .price-flash {
    display: inline-block;
    border-radius: 3px;
    padding: 2px 4px;
    margin: -2px -4px;
    animation: flash-up 320ms ease-out;
  }
  .price-flash.down {
    animation-name: flash-down;
  }
  @media (max-width: 850px) {
    .market-table-heading,
    .market-row {
      grid-template-columns: minmax(150px, 1.2fr) minmax(115px, 1fr) minmax(
          95px,
          0.8fr
        ) minmax(95px, 0.8fr) 55px;
      padding-left: 13px;
      padding-right: 13px;
      column-gap: 7px;
    }
  }
  @media (max-width: 650px) {
    .market-page-heading {
      align-items: flex-start;
      gap: 12px;
    }
    .feed-indicator {
      padding: 8px;
    }
    .feed-indicator > svg {
      display: none;
    }
    .market-stats {
      gap: 7px;
    }
    .market-stats > div {
      padding: 11px 9px;
    }
    .market-stats strong {
      font-size: 18px;
    }
    .market-table {
      overflow-x: auto;
    }
    .market-table-heading,
    .market-row {
      min-width: 620px;
    }
    .market-table-footer {
      min-width: 620px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .price-flash {
      animation: none;
    }
  }
`;
