import { Typography } from "antd";
import styled from "styled-components";

export const TicketHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;

  .ant-typography {
    margin: 0;
  }

  > div:first-child {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`;

export const TicketSideSwitch = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 16px;

  .ant-btn + .ant-btn {
    margin-inline-start: 0;
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  .ant-btn:first-child {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }
`;

export const TicketPrice = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  margin-bottom: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  .ant-typography {
    margin: 0;
  }
`;

export const TicketQuantityField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const TicketAccountRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
`;

export const TicketTotal = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
  margin-bottom: 12px;
`;

export const TicketDisclaimer = styled(Typography.Text)`
  display: block;
  margin: 12px 0;
`;
