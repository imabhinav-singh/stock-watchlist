import styled, { keyframes } from "styled-components";

export const WatchlistPanel = styled.section`
  overflow: visible;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;
  background: ${({ theme }) => theme.color.surface};
`;

export const WatchlistTabs = styled.div`
  .ant-tabs-nav {
    min-height: 54px;
    margin: 0;
    padding: 0 18px;
  }

  .ant-tabs-nav::before {
    border-bottom-color: ${({ theme }) => theme.color.border};
  }

  .ant-tabs-tab {
    margin: 0 22px 0 0;
    padding: 0 2px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 11px;
  }

  .ant-tabs-tab-btn {
    color: inherit;
  }

  .ant-tabs-tab-active .ant-tabs-tab-btn {
    color: ${({ theme }) => theme.color.textStrong};
  }

  .ant-tabs-ink-bar {
    background: ${({ theme }) => theme.color.accent};
  }

  @media (max-width: 650px) {
    .ant-tabs-nav {
      padding: 0 10px;
    }

    .ant-tabs-tab {
      margin-right: 14px;
    }
  }
`;

export const WatchlistTabLabel = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const WatchlistTabCount = styled.span`
  padding: 3px 6px;
  border-radius: 10px;
  background: ${({ theme }) => theme.color.accentSoft};
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 9px;
`;

export const StyledWatchlistToolbar = styled.div`
  min-height: 75px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 20px;

  @media (max-width: 650px) {
    padding: 12px;
    align-items: flex-start;
    gap: 10px;
  }
`;

export const StyledListTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  h2 {
    margin: 0;
    color: ${({ theme }) => theme.color.text};
    font:
      600 16px Manrope,
      sans-serif;
  }

  > span {
    padding: 4px 7px;
    border-radius: 10px;
    background: ${({ theme }) => theme.color.surfaceHover};
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
  }

  form {
    display: flex;
    gap: 7px;
  }

  input {
    width: 170px;
    padding: 7px 9px;
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    border-radius: 5px;
    background: ${({ theme }) => theme.color.surfaceInset};
    color: ${({ theme }) => theme.color.onPrimary};
  }

  @media (max-width: 650px) {
    flex-wrap: wrap;
  }
`;

export const StyledTextAction = styled.button`
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.color.accent};
  font-size: 11px;
`;

export const StyledToolbarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 650px) {
    .secondary-button {
      padding: 9px;
      font-size: 0;
    }

    .secondary-button svg {
      width: 17px;
      height: 17px;
    }
  }
`;

export const StyledTableScroll = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const StyledListTable = styled.table`
  width: 100%;
  min-width: 650px;
  table-layout: fixed;
  border-collapse: collapse;

  @media (max-width: 650px) {
    min-width: 560px;
  }

  @media (max-width: 390px) {
    min-width: 520px;
  }
`;

export const StyledListHeader = styled.tr`
  height: 34px;
  background: ${({ theme }) => theme.color.surfaceInset};
  border-top: 1px solid ${({ theme }) => theme.color.border};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  color: ${({ theme }) => theme.color.textSubtle};
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.8px;

  th {
    padding: 0 8px;
    text-align: left;
    white-space: nowrap;
  }

  th:first-child,
  th:last-child {
    padding: 0;
  }

  @media (max-width: 650px) {
    font-size: 8px;

    th {
      padding-right: 5px;
      padding-left: 5px;
    }
  }
`;

export const StyledListRow = styled.tr`
  cursor: pointer;
  outline: none;
  transition: background 0.12s;

  td {
    height: 67px;
    padding: 8px;
    border-bottom: 1px solid ${({ theme }) => theme.color.accentSoft};
    vertical-align: middle;
  }

  td:first-child,
  td:last-child {
    padding: 0;
    text-align: center;
  }

  &:last-child td {
    border-bottom: 0;
  }

  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.color.surfaceHover};
  }

  &:hover td:last-child > button,
  &:focus-within td:last-child > button {
    opacity: 1;
  }

  @media (max-width: 650px) {
    td {
      height: 65px;
      padding-right: 5px;
      padding-left: 5px;
    }
  }
`;

export const StyledDragHandle = styled.button`
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.color.textSubtle};
  padding: 5px;
  display: grid;
  place-items: center;
  cursor: grab;
  touch-action: none;

  &:active {
    cursor: grabbing;
  }
`;

export const StyledInstrumentIdentity = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;

  strong {
    color: ${({ theme }) => theme.color.textStrong};
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.15px;
  }

  span {
    color: ${({ theme }) => theme.color.textFaint};
    font-size: 10px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (max-width: 650px) {
    strong {
      font-size: 10px;
    }

    span {
      font-size: 9px;
    }
  }

  @media (max-width: 390px) {
    span {
      max-width: 100px;
    }
  }
`;

export const StyledQuoteCell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-variant-numeric: tabular-nums;

  strong {
    color: ${({ theme }) => theme.color.textStrong};
    font-size: 12px;
    font-weight: 600;
  }

  @media (max-width: 650px) {
    strong {
      font-size: 10px;
    }
  }
`;

export const StyledMovement = styled.div<{ $positive: boolean }>`
  color: ${({ $positive, theme }) =>
    $positive ? theme.color.positive : theme.color.negative};

  strong {
    font-size: 11px;
  }

  span {
    font-size: 10px;
  }

  @media (max-width: 650px) {
    strong,
    span {
      font-size: 9px;
    }
  }
`;

const flashUp = keyframes`
  0% { background: ${({ theme }) => theme.color.flashUpBackground}; color: ${({ theme }) => theme.color.feedText}; }
  100% { background: transparent; }
`;

const flashDown = keyframes`
  0% { background: ${({ theme }) => theme.color.flashDownBackground}; color: ${({ theme }) => theme.color.negativeStrong}; }
  100% { background: transparent; }
`;

export const StyledPriceFlash = styled.strong<{
  $direction: "up" | "down" | "flat";
}>`
  display: inline-block;
  border-radius: 3px;
  padding: 2px 4px;
  margin: -2px -4px;
  animation: ${({ $direction }) =>
      $direction === "down"
        ? flashDown
        : $direction === "up"
          ? flashUp
          : "none"}
    320ms ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const StyledMobileLabel = styled.span`
  display: none;
`;

export const StyledRemoveButton = styled.button`
  width: 33px;
  height: 33px;
  display: grid;
  place-items: center;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: ${({ theme }) => theme.color.textMuted};
  opacity: 0;

  &:hover {
    background: ${({ theme }) => theme.color.accentSoft};
    color: ${({ theme }) => theme.color.textStrong};
  }

  @media (max-width: 650px) {
    opacity: 1;
  }
`;

export const StyledEmptyStateCell = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 55px 20px;
  text-align: center;

  h3 {
    margin-bottom: 7px;
    font:
      600 15px Manrope,
      sans-serif;
    color: ${({ theme }) => theme.color.text};
  }

  p {
    margin-bottom: 18px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 11px;
  }
`;

export const StyledEmptyIcon = styled.div`
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  margin: 0 auto 15px;
  border-radius: 13px;
  background: ${({ theme }) => theme.color.accentSoft};
  color: ${({ theme }) => theme.color.accent};
`;

export const StyledListFooter = styled.tr`
  height: 43px;
  border-top: 1px solid ${({ theme }) => theme.color.border};
  color: ${({ theme }) => theme.color.textSubtle};
  font-size: 10px;

  td {
    padding: 0 20px;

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

  .status-dot {
    width: 6px;
    height: 6px;
  }

  @media (max-width: 650px) {
    td {
      padding: 0 10px;
      font-size: 9px;
    }

    td > div > span:last-child {
      display: none;
    }
  }
`;

export const StyledListFooterContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  > span:first-child {
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;
