import styled from "styled-components";
import { IconButton } from "../../styles/controls";

export const PortfolioBalance = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 17px 19px;
  margin: 0 0 16px;
  background: ${({ theme }) => theme.color.surfaceRaised};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;

  span {
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 11px;
  }

  strong {
    color: ${({ theme }) => theme.color.textStrong};
    font:
      700 20px Manrope,
      sans-serif;
    font-variant-numeric: tabular-nums;
  }

  @media (max-width: 650px) {
    padding: 14px;

    strong {
      font-size: 16px;
    }
  }
`;

export const PortfolioPanel = styled.section`
  overflow: hidden;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;
`;

export const HoldingsSummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 13px;
  margin: 0 0 20px;

  @media (max-width: 700px) {
    gap: 7px;
  }

  @media (max-width: 420px) {
    grid-template-columns: 1fr 1fr;

    > :last-child {
      grid-column: span 2;
    }
  }
`;

export const HoldingsSummaryCard = styled.div`
  min-width: 0;
  padding: 16px 18px;
  background: ${({ theme }) => theme.color.surface};
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;

  > span {
    display: block;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
  }

  > strong {
    display: block;
    margin-top: 10px;
    color: ${({ theme }) => theme.color.text};
    font:
      700 21px Manrope,
      sans-serif;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }

  > small {
    display: block;
    margin-top: 5px;
    color: ${({ theme }) => theme.color.textFaint};
    font-size: 9px;
  }

  @media (max-width: 700px) {
    padding: 12px 10px;

    > strong {
      font-size: 16px;
    }
  }
`;

export const HoldingsPanel = styled(PortfolioPanel)`
  @media (max-width: 700px) {
    overflow-x: auto;
  }
`;

export const HoldingsToolbar = styled.div`
  min-height: 62px;
  padding: 12px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  > div {
    display: flex;
    align-items: center;
    gap: 10px;

    strong {
      color: ${({ theme }) => theme.color.textStrong};
      font:
        600 13px Manrope,
        sans-serif;
    }

    span {
      padding: 4px 7px;
      border-radius: 10px;
      background: ${({ theme }) => theme.color.surfaceHover};
      color: ${({ theme }) => theme.color.textMuted};
      font-size: 9px;
    }
  }

  label {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
  }

  select {
    padding: 7px 9px;
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    border-radius: 5px;
    background: ${({ theme }) => theme.color.surfaceInset};
    color: ${({ theme }) => theme.color.textStrong};
    font-size: 10px;
  }

  @media (max-width: 700px) {
    min-width: 680px;
  }
`;

export const SortDirectionButton = styled(IconButton)`
  border-color: ${({ theme }) => theme.color.borderStrong};
`;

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
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.75px;

  @media (max-width: 650px) {
    grid-template-columns: minmax(90px, 1fr) 65px 105px 55px;
    min-width: 680px;
    padding: 0 10px;
    gap: 6px;
    font-size: 9px;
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
  font-size: 12px;
  font-variant-numeric: tabular-nums;

  &:last-child {
    border-bottom: 0;
  }

  small {
    display: block;
    margin-top: 5px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 9px;
  }

  @media (max-width: 650px) {
    grid-template-columns: minmax(110px, 1fr) 50px 95px 95px;
    min-width: 680px;
    padding: 0 10px;
    gap: 6px;
    font-size: 9px;
  }
`;

export const PortfolioPrimaryCell = styled.div`
  min-width: 0;

  strong {
    display: block;
  }
`;

export const HoldingsLiveHeader = styled.div`
  display: grid;
  grid-template-columns:
    minmax(130px, 1.25fr) minmax(100px, 0.8fr) minmax(120px, 1fr)
    minmax(125px, 1fr) 48px;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 18px;
  background: ${({ theme }) => theme.color.surfaceInset};
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
  color: ${({ theme }) => theme.color.textSubtle};
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.7px;

  @media (max-width: 700px) {
    min-width: 680px;
    padding: 0 12px;
    gap: 7px;
  }
`;

export const HoldingLiveRow = styled.button`
  width: 100%;
  min-height: 65px;
  display: grid;
  grid-template-columns:
    minmax(130px, 1.25fr) minmax(100px, 0.8fr) minmax(120px, 1fr)
    minmax(125px, 1fr) 48px;
  align-items: center;
  gap: 10px;
  padding: 0 18px;
  border: 0;
  border-bottom: 1px solid ${({ theme }) => theme.color.accentSoft};
  background: transparent;
  color: ${({ theme }) => theme.color.textStrong};
  cursor: pointer;
  font: inherit;
  font-variant-numeric: tabular-nums;
  text-align: left;

  &:last-child {
    border-bottom: 0;
  }

  &:hover,
  &:focus-visible {
    outline: none;
    background: ${({ theme }) => theme.color.surfaceHover};
  }

  &:hover > span:last-child,
  &:focus-visible > span:last-child {
    opacity: 1;
  }

  @media (max-width: 700px) {
    grid-template-columns:
      minmax(130px, 1.25fr) minmax(100px, 0.8fr) minmax(120px, 1fr)
      minmax(125px, 1fr) 48px;
    min-width: 680px;
    padding: 0 12px;
    gap: 7px;
  }
`;

export const HoldingInstrument = styled.span`
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;

  strong {
    color: ${({ theme }) => theme.color.textStrong};
    font-size: 11px;
  }

  small {
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 9px;
    white-space: nowrap;
  }
`;

export const HoldingNumber = styled.span`
  color: ${({ theme }) => theme.color.textStrong};
  font-size: 11px;
`;

export const HoldingPnl = styled.span<{ $positive: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  color: ${({ $positive, theme }) =>
    $positive ? theme.color.positive : theme.color.negative};

  strong {
    font-size: 11px;
  }

  small {
    color: inherit;
    font-size: 9px;
    white-space: nowrap;
  }
`;

export const HoldingTradeHint = styled.span`
  color: ${({ theme }) => theme.color.accent};
  font-size: 9px;
  opacity: 0;
  text-align: right;
`;

export const HoldingsFooter = styled.div`
  height: 39px;
  padding: 0 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid ${({ theme }) => theme.color.border};
  color: ${({ theme }) => theme.color.textFaint};
  font-size: 9px;

  > span:first-child {
    display: flex;
    align-items: center;
    gap: 7px;
  }

  .tiny-pulse {
    display: inline-block;
  }

  @media (max-width: 700px) {
    min-width: 680px;
  }
`;

export const HoldingsEmptyPanel = styled(PortfolioPanel)`
  margin-top: 4px;
`;

export const ConfirmationPanel = styled.section`
  max-width: 560px;
  margin: 28px auto;
  padding: 28px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 11px;
  background: ${({ theme }) => theme.color.surface};
  text-align: center;

  h1 {
    margin: 8px 0;
    font:
      700 23px Manrope,
      sans-serif;
  }

  > p {
    margin: 0 0 22px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 12px;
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
  font-size: 11px;
  text-align: left;

  span {
    color: ${({ theme }) => theme.color.textMuted};
  }

  strong {
    color: ${({ theme }) => theme.color.textStrong};
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
    text-align: right;
  }
`;

export const PortfolioDisclaimer = styled.p`
  margin: 14px 2px;
  color: ${({ theme }) => theme.color.textFaint};
  font-size: 10px;
  line-height: 1.5;
`;
