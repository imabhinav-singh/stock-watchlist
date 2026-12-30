import styled from "styled-components";

export const StyledInstrumentIdentity = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;

  @media (max-width: 390px) {
    max-width: 100px;
  }
`;

export const SummaryIcon = styled.div`
  width: 31px;
  height: 31px;
  position: absolute;
  top: 15px;
  right: 16px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: ${({ theme }) => theme.color.accentSoft};
  color: ${({ theme }) => theme.color.textMuted};

  @media (max-width: 650px) {
    display: none;
  }
`;
