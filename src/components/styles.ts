import { Typography } from "antd";
import styled from "styled-components";

export const Eyebrow = styled(Typography.Text)`
  display: block;
  letter-spacing: 1.25px;
  text-transform: uppercase;
`;

export const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  display: inline-block;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${({ theme }) => theme.color.positive};
`;

export const PageHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 27px;

  > div:first-child {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .ant-typography {
    margin: 0;
  }

  @media (max-width: 650px) {
    align-items: flex-start;
  }
`;

export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 24px;

  @media (max-width: 650px) {
    gap: 7px;
  }

  @media (max-width: 390px) {
    grid-template-columns: 1fr 1fr;

    > :last-child {
      display: none;
    }
  }
`;

export const SummaryCard = styled.div`
  min-height: 125px;
  padding: 16px 18px;
  position: relative;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;
  background: ${({ theme }) => theme.color.surface};

  > .ant-typography {
    display: block;
    margin: 0;
  }

  > .ant-typography:nth-child(3) {
    margin: 12px 0 5px;
  }

  @media (max-width: 650px) {
    min-height: 110px;
    padding: 12px 10px;
  }
`;

export const EmptyState = styled.div`
  padding: 55px 20px;
  text-align: center;
`;

export const EmptyIcon = styled.div`
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  margin: 0 auto 15px;
  border-radius: 13px;
  background: ${({ theme }) => theme.color.accentSoft};
  color: ${({ theme }) => theme.color.accent};
`;

export const PerformanceValue = styled(Typography.Title)<{
  $positive: boolean;
}>`
  color: ${({ $positive, theme }) =>
    $positive ? theme.color.positive : theme.color.negative};
`;

export const PerformanceText = styled(Typography.Text)<{
  $positive: boolean;
}>`
  color: ${({ $positive, theme }) =>
    $positive ? theme.color.positive : theme.color.negative};
`;

export const PerformanceLabel = styled(Typography.Text)<{
  $positive: boolean;
}>`
  color: ${({ $positive, theme }) =>
    $positive ? theme.color.positive : theme.color.negative};
`;

export const Disclaimer = styled(Typography.Paragraph)`
  margin: 14px 2px;
`;

export const DialogActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 20px;
`;

export const PortfolioBalance = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 17px 19px;
  margin: 0 0 16px;
  background: ${({ theme }) => theme.color.surfaceRaised};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;

  .ant-typography:last-child {
    margin: 0;
    font-variant-numeric: tabular-nums;
  }
`;

export const PortfolioPanel = styled.section`
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;
`;
