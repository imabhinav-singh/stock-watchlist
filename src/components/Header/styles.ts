import styled from "styled-components";
import { Typography } from "antd";

export const AppHeader = styled.header`
  height: 67px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 42px;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  @media (max-width: 850px) {
    padding: 0 22px;
  }

  @media (max-width: 650px) {
    height: 55px;
    padding: 0 16px;
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 19px;

  @media (max-width: 650px) {
    gap: 10px;
  }
`;

export const MarketPill = styled(Typography.Text)`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 11px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 20px;
  color: ${({ theme }) => theme.color.feedText};
`;
