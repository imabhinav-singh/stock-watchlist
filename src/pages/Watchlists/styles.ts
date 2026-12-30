import styled from "styled-components";

export const WatchlistPanel = styled.section`
  overflow: visible;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;
  background: ${({ theme }) => theme.color.surface};
`;

export const WatchlistTabs = styled.div`
  .ant-tabs-nav {
    margin: 0;
    padding: 0 18px;
  }
`;
