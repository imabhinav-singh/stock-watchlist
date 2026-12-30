import styled from "styled-components";

export const PortfolioColumnHeader = styled.div`
  display: grid;
  grid-template-columns: minmax(160px, 1fr) 140px 180px 100px;
  align-items: center;
  gap: 12px;
  height: 39px;
  padding: 0 20px;
  background: ${({ theme }) => theme.color.surfaceInset};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  color: ${({ theme }) => theme.color.textSubtle};

  .ant-typography {
    text-transform: uppercase;
  }

  @media (max-width: 650px) {
    grid-template-columns: minmax(90px, 1fr) 65px 105px 55px;
    min-width: 680px;
    padding: 0 10px;
    gap: 6px;
  }
`;

export const PortfolioDataRow = styled.div`
  display: grid;
  grid-template-columns: minmax(160px, 1fr) 140px 180px 100px;
  align-items: center;
  gap: 12px;
  min-height: 62px;
  padding: 0 20px;
  border-bottom: 1px solid ${({ theme }) => theme.color.accentSoft};
  color: ${({ theme }) => theme.color.textStrong};
  font-variant-numeric: tabular-nums;

  &:last-child {
    border-bottom: 0;
  }

  @media (max-width: 650px) {
    grid-template-columns: minmax(110px, 1fr) 50px 95px 95px;
    min-width: 680px;
    padding: 0 10px;
    gap: 6px;
  }
`;

export const PortfolioPrimaryCell = styled.div`
  min-width: 0;

  .ant-typography:first-child {
    display: block;
  }
`;
