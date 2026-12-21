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
    color: ${({ theme }) => theme.color.textMuted};
    margin: 0;
  }
  .feed-indicator {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 13px;
    border: 1px solid ${({ theme }) => theme.color.feedBorder};
    background: ${({ theme }) => theme.color.feedBackground};
    border-radius: 7px;
    color: ${({ theme }) => theme.color.feedText};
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
    color: ${({ theme }) => theme.color.textMuted};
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
    background: ${({ theme }) => theme.color.surface};
    border: 1px solid ${({ theme }) => theme.color.border};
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
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
  }
  .market-stats span svg {
    color: ${({ theme }) => theme.color.textMuted};
  }
  .market-stats strong {
    font: 700 22px Manrope;
    color: ${({ theme }) => theme.color.text};
  }
  .market-stats strong small {
    font: 500 11px "DM Sans";
    color: ${({ theme }) => theme.color.textMuted};
  }
  .market-stats > div > small {
    font-size: 9px;
    color: ${({ theme }) => theme.color.textSubtle};
  }
  .market-table-scroll {
    width: 100%;
    overflow-x: auto;
    background: ${({ theme }) => theme.color.surface};
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 9px;
  }
  .market-table {
    width: 100%;
    min-width: 760px;
    table-layout: fixed;
    border-collapse: collapse;
  }
  .market-table .instrument-column {
    width: 29%;
  }
  .market-table .ltp-column {
    width: 23%;
  }
  .market-table .change-column,
  .market-table .percent-column {
    width: 17%;
  }
  .market-table .status-column {
    width: 14%;
  }
  .market-table-heading {
    height: 39px;
    background: ${({ theme }) => theme.color.surfaceInset};
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.75px;
    color: ${({ theme }) => theme.color.textSubtle};
  }
  .market-table-heading th {
    padding: 0 12px;
    text-align: left;
    white-space: nowrap;
  }
  .market-table-heading th:first-child {
    padding-left: 20px;
  }
  .market-row {
    height: 65px;
    font-variant-numeric: tabular-nums;
  }
  .market-row td {
    padding: 8px 12px;
    border-bottom: 1px solid ${({ theme }) => theme.color.accentSoft};
    vertical-align: middle;
  }
  .market-row td:first-child {
    padding-left: 20px;
  }
  .market-row:last-child td {
    border-bottom: 0;
  }
  .market-row:hover {
    background: ${({ theme }) => theme.color.surfaceHover};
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
    background: ${({ theme }) => theme.color.accentSoft};
    color: ${({ theme }) => theme.color.textSecondary};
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
    color: ${({ theme }) => theme.color.textStrong};
  }
  .market-symbol small {
    font-size: 9px;
    color: ${({ theme }) => theme.color.textFaint};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .market-ltp strong,
  .market-change strong {
    font-size: 11px;
    color: ${({ theme }) => theme.color.textStrong};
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
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 9px;
  }
  .tiny-pulse {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.positive};
  }
  .tiny-pulse.down {
    background: ${({ theme }) => theme.color.negative};
  }
  .market-table-footer {
    height: 42px;
    border-top: 1px solid ${({ theme }) => theme.color.border};
    color: ${({ theme }) => theme.color.textSubtle};
    font-size: 9px;
  }
  .market-table-footer td {
    padding: 0 19px;
  }
  .market-table-footer td > div {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .market-table-footer td > div > span:first-child {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .market-note {
    margin-top: 15px;
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 8px;
    padding: 14px 16px;
    background: ${({ theme }) => theme.color.surfaceInset};
  }
  .market-note strong {
    font-size: 10px;
    color: ${({ theme }) => theme.color.textSecondary};
  }
  .market-note p {
    font-size: 10px;
    line-height: 1.6;
    color: ${({ theme }) => theme.color.textMuted};
    margin: 6px 0 0;
    max-width: 850px;
  }
  @keyframes flash-up {
    0% {
      background: ${({ theme }) => theme.color.flashUpBackground};
      color: ${({ theme }) => theme.color.feedText};
    }
    100% {
      background: transparent;
    }
  }
  @keyframes flash-down {
    0% {
      background: ${({ theme }) => theme.color.flashDownBackground};
      color: ${({ theme }) => theme.color.negativeStrong};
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
    .market-table-heading th,
    .market-row td {
      padding-right: 8px;
      padding-left: 8px;
    }
    .market-table-heading th:first-child,
    .market-row td:first-child {
      padding-left: 13px;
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
      min-width: 700px;
    }
    .market-table-footer td {
      padding: 0 13px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .price-flash {
      animation: none;
    }
  }
`;
