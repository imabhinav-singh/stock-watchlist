import styled from "styled-components";

export const ConfirmationPanel = styled.section`
  max-width: 560px;
  margin: 28px auto;
  padding: 28px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 11px;
  background: ${({ theme }) => theme.color.surface};
  text-align: center;

  > .ant-typography {
    margin: 8px 0;
  }

  @media (max-width: 650px) {
    padding: 20px 14px;
  }
`;

export const ConfirmationIcon = styled.div`
  width: 54px;
  height: 54px;
  display: grid;
  place-items: center;
  margin: 0 auto 15px;
  border-radius: 50%;
  background: ${({ theme }) => theme.color.positiveSoft};
  color: ${({ theme }) => theme.color.positiveStrong};
`;

export const ConfirmationDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 13px;
  padding: 17px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 7px;
  background: ${({ theme }) => theme.color.surfaceInset};
  text-align: left;

  .ant-typography:nth-child(even) {
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
    text-align: right;
  }
`;
