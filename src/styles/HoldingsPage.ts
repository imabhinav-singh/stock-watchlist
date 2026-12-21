import styled from "styled-components";

/** Scoped styles for holdings and P&L components. */
export const HoldingsPage = styled.div`
  /* Feature 4 — live holdings portfolio */
  .holdings-summary-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 13px;
    margin: 0 0 20px;
  }
  .holdings-summary-card {
    min-width: 0;
    background: ${({ theme }) => theme.color.surface};
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 9px;
    padding: 16px 18px;
  }
  .holdings-summary-card > span {
    display: block;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
  }
  .holdings-summary-card > strong {
    display: block;
    margin-top: 10px;
    font: 700 21px Manrope;
    color: ${({ theme }) => theme.color.text};
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .holdings-summary-card > small {
    display: block;
    margin-top: 5px;
    color: ${({ theme }) => theme.color.textFaint};
    font-size: 9px;
  }
  .holdings-live-panel {
    overflow: hidden;
  }
  .holdings-toolbar {
    min-height: 62px;
    padding: 12px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
  }
  .holdings-toolbar > div {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .holdings-toolbar > div strong {
    font: 600 13px Manrope;
    color: ${({ theme }) => theme.color.textStrong};
  }
  .holdings-toolbar > div span {
    font-size: 9px;
    color: ${({ theme }) => theme.color.textMuted};
    background: ${({ theme }) => theme.color.surfaceHover};
    padding: 4px 7px;
    border-radius: 10px;
  }
  .holdings-toolbar label {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
  }
  .holdings-toolbar select {
    background: ${({ theme }) => theme.color.surfaceInset};
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    border-radius: 5px;
    color: ${({ theme }) => theme.color.textStrong};
    padding: 7px 9px;
    font-size: 10px;
  }
  .holdings-sort-direction {
    border-color: ${({ theme }) => theme.color.borderStrong};
  }
  .holdings-live-head,
  .holding-live-row {
    display: grid;
    grid-template-columns:
      minmax(130px, 1.25fr) minmax(100px, 0.8fr) minmax(120px, 1fr)
      minmax(125px, 1fr) 48px;
    align-items: center;
    gap: 10px;
    padding: 0 18px;
  }
  .holdings-live-head {
    height: 36px;
    background: ${({ theme }) => theme.color.surfaceInset};
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
    font-size: 8px;
    font-weight: 700;
    letter-spacing: 0.7px;
    color: ${({ theme }) => theme.color.textSubtle};
  }
  .holding-live-row {
    width: 100%;
    min-height: 65px;
    text-align: left;
    background: transparent;
    border: 0;
    border-bottom: 1px solid ${({ theme }) => theme.color.accentSoft};
    color: ${({ theme }) => theme.color.textStrong};
    cursor: pointer;
    font: inherit;
    font-variant-numeric: tabular-nums;
  }
  .holding-live-row:last-child {
    border-bottom: 0;
  }
  .holding-live-row:hover,
  .holding-live-row:focus-visible {
    background: ${({ theme }) => theme.color.surfaceHover};
    outline: none;
  }
  .holding-instrument,
  .holding-pnl {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
  }
  .holding-instrument strong {
    font-size: 11px;
    color: ${({ theme }) => theme.color.textStrong};
  }
  .holding-instrument small,
  .holding-pnl small {
    font-size: 9px;
    color: ${({ theme }) => theme.color.textMuted};
    white-space: nowrap;
  }
  .holding-number {
    font-size: 11px;
    color: ${({ theme }) => theme.color.textStrong};
  }
  .holding-pnl strong {
    font-size: 11px;
  }
  .holding-pnl small {
    color: inherit;
  }
  .holding-trade-hint {
    font-size: 9px;
    color: ${({ theme }) => theme.color.accent};
    text-align: right;
    opacity: 0;
  }
  .holding-live-row:hover .holding-trade-hint,
  .holding-live-row:focus-visible .holding-trade-hint {
    opacity: 1;
  }
  .holdings-live-footer {
    height: 39px;
    padding: 0 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid ${({ theme }) => theme.color.border};
    font-size: 9px;
    color: ${({ theme }) => theme.color.textFaint};
  }
  .holdings-live-footer > span:first-child {
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .holdings-live-footer .tiny-pulse {
    display: inline-block;
  }
  .holdings-empty {
    margin-top: 4px;
  }
  @media (max-width: 700px) {
    .holdings-summary-grid {
      gap: 7px;
    }
    .holdings-summary-card {
      padding: 12px 10px;
    }
    .holdings-summary-card > strong {
      font-size: 16px;
    }
    .holdings-live-panel {
      overflow-x: auto;
    }
    .holdings-toolbar,
    .holdings-live-head,
    .holding-live-row,
    .holdings-live-footer {
      min-width: 680px;
    }
    .holdings-live-head,
    .holding-live-row {
      padding-left: 12px;
      padding-right: 12px;
      gap: 7px;
    }
  }
  @media (max-width: 420px) {
    .holdings-summary-grid {
      grid-template-columns: 1fr 1fr;
    }
    .holdings-summary-card:last-child {
      grid-column: span 2;
    }
  }
`;
