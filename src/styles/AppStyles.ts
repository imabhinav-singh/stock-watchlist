import styled from "styled-components";

export const StyledAppShell = styled.main`
  display: flex;
  width: 100%;
  height: 100vh;
`;

export const MainContent = styled.section`
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100vh;
`;

export const PageContent = styled.div`
  width: 100%;
  flex: 1;
  max-width: 1180px;
  min-width: 0;
  margin: 0 auto;
  padding: 37px 42px 30px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;

  @media (max-width: 850px) {
    padding: 28px 22px;
  }

  @media (max-width: 650px) {
    padding: 25px 13px;
  }
`;
