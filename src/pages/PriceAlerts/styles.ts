import { Typography } from "antd";
import styled from "styled-components";

export const AlertsPageRoot = styled.div``;

export const AlertsHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 27px;

  .ant-typography {
    margin: 0;
  }

  > div:first-child {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  @media (max-width: 650px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`;

export const AlertsActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  .ant-tag,
  .ant-btn {
    width: 150px;
    height: 40px;
    justify-content: center;
  }

  .ant-tag {
    display: inline-flex;
    align-items: center;
    margin: 0;
    gap: 8px;
  }

  @media (max-width: 650px) {
    flex-wrap: wrap;

    .ant-tag,
    .ant-btn {
      width: 140px;
    }
  }
`;

export const AlertDisclaimer = styled(Typography.Paragraph)`
  margin: 14px 2px;
`;
