import styled from "styled-components";

export const PickerList = styled.div`
  max-height: 350px;
  overflow: auto;
  margin: 10px 0;
`;

export const PickerItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
`;

export const DialogFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.color.border};
`;
