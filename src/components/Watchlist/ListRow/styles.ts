import { Button, Typography } from "antd";
import styled, { keyframes } from "styled-components";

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

export const StyledDragHandle = styled(Button)`
  cursor: grab;
  touch-action: none;

  &:active {
    cursor: grabbing;
  }
`;

export const StyledQuoteCell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-variant-numeric: tabular-nums;
`;

export const StyledMovement = styled.div<{ $positive: boolean }>`
  color: ${({ $positive, theme }) =>
    $positive ? theme.color.positive : theme.color.negative};
`;

const flashUp = keyframes`
  0% { background: ${({ theme }) => theme.color.flashUpBackground}; color: ${({ theme }) => theme.color.feedText}; }
  100% { background: transparent; }
`;

const flashDown = keyframes`
  0% { background: ${({ theme }) => theme.color.flashDownBackground}; color: ${({ theme }) => theme.color.negativeStrong}; }
  100% { background: transparent; }
`;

export const StyledPriceFlash = styled(Typography.Text)<{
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

export const StyledRemoveButton = styled(Button)`
  opacity: 0;

  @media (max-width: 650px) {
    opacity: 1;
  }
`;
