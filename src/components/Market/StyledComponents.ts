import styled, { keyframes } from "styled-components";

type Direction = "up" | "down" | "flat";

export const MarketPageRoot = styled.section``;

export const MarketPageHeading = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 25px;

  h1 {
    margin: 7px 0 5px;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 13px;
  }

  @media (max-width: 650px) {
    align-items: flex-start;
    gap: 12px;
  }
`;

export const FeedIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 13px;
  border: 1px solid ${({ theme }) => theme.color.feedBorder};
  border-radius: 7px;
  background: ${({ theme }) => theme.color.feedBackground};
  color: ${({ theme }) => theme.color.feedText};

  > div {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  strong {
    font-size: 11px;
  }

  small {
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 9px;
  }

  > svg {
    margin-left: 8px;
    opacity: 0.7;
  }

  @media (max-width: 650px) {
    padding: 8px;

    > svg {
      display: none;
    }
  }
`;

export const MarketStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 13px;
  margin-bottom: 22px;

  @media (max-width: 650px) {
    gap: 7px;
  }
`;

export const MarketStatCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 14px 16px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 8px;
  background: ${({ theme }) => theme.color.surface};

  > span {
    display: flex;
    align-items: center;
    gap: 7px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;

    svg {
      color: ${({ theme }) => theme.color.textMuted};
    }
  }

  > strong {
    color: ${({ theme }) => theme.color.text};
    font:
      700 22px Manrope,
      sans-serif;

    small {
      color: ${({ theme }) => theme.color.textMuted};
      font: 500 11px "DM Sans";
    }
  }

  > small {
    color: ${({ theme }) => theme.color.textSubtle};
    font-size: 9px;
  }

  @media (max-width: 650px) {
    padding: 11px 9px;

    > strong {
      font-size: 18px;
    }
  }
`;

export const MarketTableScroll = styled.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;
  background: ${({ theme }) => theme.color.surface};
`;

export const MarketTable = styled.table`
  width: 100%;
  min-width: 760px;
  table-layout: fixed;
  border-collapse: collapse;

  @media (max-width: 650px) {
    min-width: 700px;
  }
`;

export const MarketInstrumentColumn = styled.col`
  width: 29%;
`;

export const MarketPriceColumn = styled.col`
  width: 23%;
`;

export const MarketChangeColumn = styled.col`
  width: 17%;
`;

export const MarketPercentColumn = styled.col`
  width: 17%;
`;

export const MarketStatusColumn = styled.col`
  width: 14%;
`;

export const MarketTableHeader = styled.tr`
  height: 39px;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  background: ${({ theme }) => theme.color.surfaceInset};
  color: ${({ theme }) => theme.color.textSubtle};
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.75px;

  th {
    padding: 0 12px;
    text-align: left;
    white-space: nowrap;
  }

  th:first-child {
    padding-left: 20px;
  }

  @media (max-width: 850px) {
    th {
      padding-right: 8px;
      padding-left: 8px;
    }

    th:first-child {
      padding-left: 13px;
    }
  }
`;

export const MarketDataRow = styled.tr`
  height: 65px;
  font-variant-numeric: tabular-nums;

  td {
    padding: 8px 12px;
    border-bottom: 1px solid ${({ theme }) => theme.color.accentSoft};
    vertical-align: middle;
  }

  td:first-child {
    padding-left: 20px;
  }

  &:last-child td {
    border-bottom: 0;
  }

  &:hover {
    background: ${({ theme }) => theme.color.surfaceHover};
  }

  @media (max-width: 850px) {
    td {
      padding-right: 8px;
      padding-left: 8px;
    }

    td:first-child {
      padding-left: 13px;
    }
  }
`;

export const MarketSymbol = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;

  > div:last-child {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  strong {
    color: ${({ theme }) => theme.color.textStrong};
    font-size: 11px;
  }

  small {
    overflow: hidden;
    color: ${({ theme }) => theme.color.textFaint};
    font-size: 9px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const SymbolAvatar = styled.span`
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: ${({ theme }) => theme.color.accentSoft};
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 10px;
  font-weight: 700;
`;

export const MarketPrice = styled.strong<{ $positive?: boolean }>`
  color: ${({ $positive, theme }) =>
    $positive === undefined
      ? theme.color.textStrong
      : $positive
        ? theme.color.positive
        : theme.color.negative};
  font-size: 11px;
  font-weight: 600;
`;

export const MarketPercent = styled.span<{
  $positive: boolean;
  $direction: Direction;
}>`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  color: ${({ $direction, $positive, theme }) =>
    $direction === "up"
      ? theme.color.feedText
      : $direction === "down"
        ? theme.color.negativeStrong
        : $positive
          ? theme.color.positive
          : theme.color.negative};
  font-size: 10px;
  font-weight: 600;
`;

export const MarketUpdated = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 9px;
`;

export const MarketPulse = styled.span<{ $direction: Direction }>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ $direction, theme }) =>
    $direction === "down" ? theme.color.negative : theme.color.positive};
`;

export const MarketFooter = styled.tr`
  height: 42px;
  border-top: 1px solid ${({ theme }) => theme.color.border};
  color: ${({ theme }) => theme.color.textSubtle};
  font-size: 9px;

  td {
    padding: 0 19px;

    > div {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    > div > span:first-child {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }

  @media (max-width: 650px) {
    td {
      padding: 0 13px;
    }
  }
`;

export const MarketNote = styled.div`
  margin-top: 15px;
  padding: 14px 16px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 8px;
  background: ${({ theme }) => theme.color.surfaceInset};

  strong {
    color: ${({ theme }) => theme.color.textSecondary};
    font-size: 10px;
  }

  p {
    max-width: 850px;
    margin: 6px 0 0;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
    line-height: 1.6;
  }
`;

const flashUp = keyframes`
  0% { background: var(--flash-up-bg); }
  100% { background: transparent; }
`;

const flashDown = keyframes`
  0% { background: var(--flash-down-bg); }
  100% { background: transparent; }
`;

export const PriceFlash = styled.strong<{
  $direction: Direction;
  $positive: boolean;
}>`
  --flash-up-bg: ${({ theme }) => theme.color.flashUpBackground};
  --flash-down-bg: ${({ theme }) => theme.color.flashDownBackground};
  display: inline-block;
  margin: -2px -4px;
  padding: 2px 4px;
  border-radius: 3px;
  animation: ${({ $direction }) =>
      $direction === "down" ? flashDown : flashUp}
    320ms ease-out;

  &[data-direction="up"] {
    color: ${({ theme }) => theme.color.feedText};
  }

  &[data-direction="flat"] {
    color: ${({ $positive, theme }) =>
      $positive ? theme.color.positive : theme.color.negative};
    animation: none;
  }

  &[data-direction="down"] {
    color: ${({ theme }) => theme.color.negativeStrong};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
