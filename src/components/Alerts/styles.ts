import styled from "styled-components";
import type { AlertDirection } from "../../types";

export const AlertListSection = styled.section`
  margin-top: 22px;
`;

export const AlertListHeading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;

  > div {
    display: flex;
    align-items: center;
    gap: 9px;
  }

  .ant-typography {
    margin: 0;
  }

  @media (max-width: 650px) {
    > small {
      display: none;
    }
  }

  @media (max-width: 400px) {
    width: 26px;
    height: 26px;
  }
`;

export const AlertListPanel = styled.div`
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;
  background: ${({ theme }) => theme.color.surface};
`;

export const AlertRow = styled.div<{ $triggered?: boolean }>`
  min-height: 72px;
  display: grid;
  grid-template-columns:
    34px minmax(0, 1fr) minmax(100px, 125px) minmax(110px, 135px)
    32px;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  &:last-child {
    border-bottom: 0;
  }

  ${({ $triggered, theme }) =>
    $triggered && `background: ${theme.color.positiveSoft};`}

  @media (max-width: 700px) {
    grid-template-columns:
      29px minmax(76px, 1fr) minmax(64px, 0.85fr) minmax(64px, 0.9fr)
      32px;
    gap: 6px;
    padding: 8px;
  }

  @media (max-width: 400px) {
    grid-template-columns:
      26px minmax(65px, 1fr) minmax(60px, 0.85fr) minmax(60px, 0.9fr)
      28px;
    gap: 4px;
    padding: 6px;
  }
`;

export const AlertStockMark = styled.div<{ $triggered?: boolean }>`
  width: 31px;
  height: 31px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: ${({ $triggered, theme }) =>
    $triggered ? theme.color.positiveSoft : theme.color.accentSoft};
  color: ${({ $triggered, theme }) =>
    $triggered ? theme.color.positiveStrong : theme.color.textSecondary};
`;

export const AlertRowText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
`;

export const AlertRowMetric = styled(AlertRowText)`
  min-width: 0;

  .ant-typography:last-child {
    font-variant-numeric: tabular-nums;
  }

  .ant-typography {
    overflow-wrap: anywhere;
  }
`;

export const AlertLiveMetric = styled(AlertRowMetric)<{
  $direction?: AlertDirection;
  $triggered?: boolean;
}>`
  .ant-typography:nth-child(2) {
    color: ${({ $direction, $triggered, theme }) =>
      $triggered
        ? theme.color.positiveStrong
        : $direction === "above"
          ? theme.color.positiveStrong
          : $direction === "below"
            ? theme.color.negativeStrong
            : theme.color.text};
  }
`;
