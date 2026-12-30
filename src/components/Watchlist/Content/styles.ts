import styled from "styled-components";

export const StyledEmptyStateCell = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 55px 20px;
  text-align: center;

  .ant-typography {
    margin-bottom: 7px;
  }

  .ant-typography:last-of-type {
    margin-bottom: 18px;
  }
`;

export const StyledEmptyIcon = styled.div`
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  margin: 0 auto 15px;
  border-radius: 13px;
  background: ${({ theme }) => theme.color.accentSoft};
  color: ${({ theme }) => theme.color.accent};
`;

export const StyledListFooter = styled.tr`
  height: 43px;
  border-top: 1px solid ${({ theme }) => theme.color.border};

  td {
    padding: 0 20px;

    > div {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    > div > .ant-typography:first-child {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }

  @media (max-width: 650px) {
    td {
      padding: 0 10px;
    }
  }
`;

export const StyledListFooterContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  > .ant-typography:first-child {
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;

export const StyledListTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  .ant-typography {
    margin: 0;
  }

  > .ant-tag {
    padding: 4px 7px;
    margin: 0;
  }

  form {
    display: flex;
    gap: 7px;
  }

  .ant-input {
    width: 170px;
  }

  @media (max-width: 650px) {
    flex-wrap: wrap;
  }
`;

export const StyledToolbarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const StyledTableScroll = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const StyledListTable = styled.table`
  width: 100%;
  min-width: 650px;
  table-layout: fixed;
  border-collapse: collapse;

  @media (max-width: 650px) {
    min-width: 560px;
  }

  @media (max-width: 390px) {
    min-width: 520px;
  }
`;

export const StyledListHeader = styled.tr`
  height: 34px;
  background: ${({ theme }) => theme.color.surfaceInset};
  border-top: 1px solid ${({ theme }) => theme.color.border};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  .ant-typography {
    text-transform: uppercase;
  }

  th {
    padding: 0 8px;
    text-align: left;
    white-space: nowrap;
  }

  th:first-child,
  th:last-child {
    padding: 0;
  }

  @media (max-width: 650px) {
    th {
      padding-right: 5px;
      padding-left: 5px;
    }
  }
`;

export const StyledWatchlistToolbar = styled.div`
  min-height: 75px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 20px;

  @media (max-width: 650px) {
    padding: 12px;
    align-items: flex-start;
    gap: 10px;
  }
`;
