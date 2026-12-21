import styled from "styled-components";
import type { AlertDirection } from "../../types";

export const AlertsPageRoot = styled.div``;

export const AlertsHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 27px;

  p {
    margin: 0;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 13px;
  }

  @media (max-width: 650px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`;

export const AlertsCount = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  border: 1px solid ${({ theme }) => theme.color.borderStrong};
  border-radius: 7px;
  background: ${({ theme }) => theme.color.surfaceRaised};
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 10px;
`;

export const AlertCreatePanel = styled.section`
  margin-bottom: 23px;
  padding: 18px 20px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;
  background: ${({ theme }) => theme.color.surface};

  @media (max-width: 650px) {
    padding: 14px;
  }
`;

export const AlertSectionTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 18px;

  > div:last-child {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  strong {
    color: ${({ theme }) => theme.color.textStrong};
    font:
      600 13px Manrope,
      sans-serif;
  }

  small {
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
  }
`;

export const AlertCreateIcon = styled.div`
  width: 33px;
  height: 33px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: ${({ theme }) => theme.color.accentSoft};
  color: ${({ theme }) => theme.color.accent};
`;

export const AlertForm = styled.form`
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr auto;
  align-items: end;
  gap: 12px;

  label {
    display: flex;
    flex-direction: column;
    gap: 7px;
    color: ${({ theme }) => theme.color.feedText};
    font-size: 10px;
  }

  select,
  input {
    width: 100%;
    min-width: 0;
    height: 39px;
    padding: 0 10px;
    outline: none;
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    border-radius: 6px;
    background: ${({ theme }) => theme.color.surfaceInset};
    color: ${({ theme }) => theme.color.textStrong};
    font-size: 11px;

    &:focus {
      border-color: ${({ theme }) => theme.color.accent};
    }
  }

  button {
    height: 39px;
    white-space: nowrap;
  }

  @media (max-width: 850px) {
    grid-template-columns: 1fr 1fr;

    button {
      width: 100%;
    }
  }

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;

export const AlertCurrentPrice = styled.div`
  margin-top: 12px;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 10px;

  strong {
    color: ${({ theme }) => theme.color.textStrong};
    font-variant-numeric: tabular-nums;
  }
`;

export const AlertInlineError = styled.p`
  margin: 8px 0 0;
  color: ${({ theme }) => theme.color.negativeStrong};
  font-size: 11px;
  line-height: 1.45;
`;

export const AlertListSection = styled.section`
  margin-top: 22px;
`;

export const AlertListHeading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;

  > div {
    display: flex;
    align-items: center;
    gap: 9px;
  }

  h2 {
    margin: 0;
    color: ${({ theme }) => theme.color.textStrong};
    font:
      600 14px Manrope,
      sans-serif;
  }

  > div > span {
    padding: 4px 7px;
    border-radius: 10px;
    background: ${({ theme }) => theme.color.accentSoft};
    color: ${({ theme }) => theme.color.feedText};
    font-size: 9px;
  }

  > small {
    color: ${({ theme }) => theme.color.textFaint};
    font-size: 9px;
  }

  @media (max-width: 650px) {
    > small {
      display: none;
    }
  }
`;

export const AlertListPanel = styled.div`
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;
  background: ${({ theme }) => theme.color.surface};

  @media (max-width: 650px) {
    overflow-x: auto;
  }
`;

export const AlertRow = styled.div<{ $triggered?: boolean }>`
  min-height: 72px;
  display: grid;
  grid-template-columns: 34px minmax(120px, 1fr) 125px 135px 32px;
  align-items: center;
  gap: 13px;
  padding: 10px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.color.accentSoft};

  &:last-child {
    border-bottom: 0;
  }

  ${({ $triggered, theme }) =>
    $triggered && `background: ${theme.color.positiveSoft};`}

  @media (max-width: 650px) {
    min-width: 650px;
  }
`;

export const AlertStockMark = styled.div<{ $triggered?: boolean }>`
  width: 31px;
  height: 31px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: ${({ $triggered, theme }) =>
    $triggered ? theme.color.positiveSoft : theme.color.accentSoft};
  color: ${({ $triggered, theme }) =>
    $triggered ? theme.color.positiveStrong : theme.color.textSecondary};
  font-size: 10px;
  font-weight: 700;
`;

export const AlertRowText = styled.div`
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
  }
`;

export const AlertRowMetric = styled(AlertRowText)`
  strong {
    font-variant-numeric: tabular-nums;
  }
`;

export const AlertLiveMetric = styled(AlertRowMetric)<{
  $direction?: AlertDirection;
  $triggered?: boolean;
}>`
  strong {
    color: ${({ $direction, $triggered, theme }) =>
      $triggered
        ? theme.color.positiveStrong
        : $direction === "above"
          ? theme.color.positiveStrong
          : $direction === "below"
            ? theme.color.negativeStrong
            : theme.color.textStrong};
  }
`;

export const AlertDeleteButton = styled.button`
  width: 33px;
  height: 33px;
  justify-self: end;
  display: grid;
  place-items: center;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: ${({ theme }) => theme.color.textMuted};

  &:hover {
    background: ${({ theme }) => theme.color.negativeSoft};
    color: ${({ theme }) => theme.color.negativeStrong};
  }
`;

export const AlertEmpty = styled.div`
  min-height: 140px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: ${({ theme }) => theme.color.textSubtle};
  text-align: center;

  > svg {
    margin-bottom: 3px;
    color: ${({ theme }) => theme.color.textMuted};
  }

  strong {
    color: ${({ theme }) => theme.color.textSecondary};
    font-size: 11px;
  }

  span {
    font-size: 9px;
  }
`;

export const AlertDisclaimer = styled.p`
  margin: 14px 2px;
  color: ${({ theme }) => theme.color.textFaint};
  font-size: 10px;
  line-height: 1.5;
`;

export const AlertToastArea = styled.div`
  position: fixed;
  top: 76px;
  right: 22px;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 9px;
  width: min(390px, calc(100vw - 28px));
  pointer-events: none;

  @media (max-width: 650px) {
    top: 65px;
    right: 14px;
  }

  @media (prefers-reduced-motion: reduce) {
    > div {
      animation: none;
    }
  }
`;

export const AlertToast = styled.div`
  display: grid;
  grid-template-columns: 34px 1fr 24px;
  align-items: center;
  gap: 10px;
  padding: 13px;
  border: 1px solid ${({ theme }) => theme.color.borderStrong};
  border-left: 3px solid ${({ theme }) => theme.color.accent};
  border-radius: 8px;
  background: ${({ theme }) => theme.color.surfaceHover};
  box-shadow: 0 12px 32px ${({ theme }) => theme.color.shadowStrong};
  pointer-events: auto;
  animation: alert-toast-in 0.2s ease-out;

  strong {
    color: ${({ theme }) => theme.color.text};
    font-size: 11px;
  }

  p {
    margin: 4px 0 0;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 9px;
    line-height: 1.4;
  }

  @keyframes alert-toast-in {
    from {
      opacity: 0;
      transform: translateY(-7px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const AlertToastIcon = styled.div`
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: ${({ theme }) => theme.color.borderStrong};
  color: ${({ theme }) => theme.color.textSecondary};
`;

export const AlertToastClose = styled.button`
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 19px;
  cursor: pointer;
`;
