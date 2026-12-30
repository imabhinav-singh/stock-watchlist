import { Button, Typography } from "antd";
import styled from "styled-components";
import { PortfolioPanel } from "../styles";

export const HoldingsSummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 13px;
  margin: 0 0 20px;

  @media (max-width: 700px) {
    gap: 7px;
  }

  @media (max-width: 420px) {
    grid-template-columns: 1fr 1fr;

    > :last-child {
      grid-column: span 2;
    }
  }
`;

export const HoldingsSummaryCard = styled.div`
  min-width: 0;
  padding: 16px 18px;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;

  > .ant-typography:first-child,
  > .ant-typography:last-child {
    display: block;
  }

  > .ant-typography:nth-child(2) {
    display: block;
    margin: 10px 0 0;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
`;

export const HoldingsPanel = styled(PortfolioPanel)``;

export const HoldingsToolbar = styled.div`
  min-height: 62px;
  padding: 12px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  > div {
    display: flex;
    align-items: center;
    gap: 10px;

    .ant-typography:last-child {
      padding: 4px 7px;
      border-radius: 10px;
      background: ${({ theme }) => theme.color.surfaceHover};
    }
  }

  > div:last-child {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  @media (max-width: 700px) {
    padding: 10px 12px;
    gap: 7px;
  }
`;

export const HoldingsLiveHeader = styled.div`
  display: grid;
  grid-template-columns:
    minmax(130px, 1.25fr) minmax(100px, 0.8fr) minmax(120px, 1fr)
    minmax(125px, 1fr) 48px;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 18px;
  background: ${({ theme }) => theme.color.surfaceInset};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  color: ${({ theme }) => theme.color.textSubtle};

  .ant-typography {
    text-transform: uppercase;
  }

  @media (max-width: 700px) {
    grid-template-columns:
      minmax(164px, 1.2fr) minmax(75px, 0.8fr) minmax(85px, 1fr)
      minmax(95px, 1fr);
    padding: 0 10px;
    gap: 6px;
  }
`;

export const HoldingLiveRow = styled(Button)`
  width: 100%;
  min-height: 65px;
  display: grid;
  grid-template-columns:
    minmax(130px, 1.25fr) minmax(100px, 0.8fr) minmax(120px, 1fr)
    minmax(125px, 1fr) 48px;
  align-items: center;
  gap: 10px;
  padding: 0 18px;
  border: 0;
  border-bottom: 1px solid ${({ theme }) => theme.color.accentSoft};
  background: transparent;
  color: ${({ theme }) => theme.color.textStrong};
  font-variant-numeric: tabular-nums;
  text-align: left;

  &:last-child {
    border-bottom: 0;
  }

  &:hover,
  &:focus-visible {
    outline: none;
    background: ${({ theme }) => theme.color.surfaceHover};
  }

  &:hover > span:last-child,
  &:focus-visible > span:last-child {
    opacity: 1;
  }

  @media (max-width: 700px) {
    grid-template-columns:
      minmax(164px, 1.2fr) minmax(75px, 0.8fr) minmax(85px, 1fr)
      minmax(95px, 1fr);
    padding: 0 10px;
    gap: 6px;
  }
`;

export const HoldingInstrument = styled.span`
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;

  .ant-typography {
    white-space: nowrap;
  }
`;

export const HoldingNumber = styled(Typography.Text)`
  font-variant-numeric: tabular-nums;
`;

export const HoldingPnl = styled.span<{ $positive: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  color: ${({ $positive, theme }) =>
    $positive ? theme.color.positive : theme.color.negative};

  .ant-typography {
    color: inherit;
    white-space: nowrap;
  }
`;

export const HoldingTradeHint = styled(Typography.Text)`
  opacity: 0;
  text-align: right;

  @media (max-width: 700px) {
    display: none;
  }
`;

export const HoldingsFooter = styled.div`
  min-height: 39px;
  padding: 0 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid ${({ theme }) => theme.color.border};
  color: ${({ theme }) => theme.color.textFaint};

  > span:first-child {
    display: flex;
    align-items: center;
    gap: 7px;
  }

  .tiny-pulse {
    display: inline-block;
  }

  @media (max-width: 700px) {
    padding: 0 12px;
    gap: 7px;
  }
`;

export const HoldingsEmptyPanel = styled(PortfolioPanel)`
  margin-top: 4px;
`;
