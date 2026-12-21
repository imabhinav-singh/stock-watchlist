import styled from "styled-components";
import type { TicketSide } from "../../types";

export const TicketBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: center;
  padding: 18px;
  background: ${({ theme }) => theme.color.overlay};
  backdrop-filter: blur(3px);
`;

export const TicketDialog = styled.section`
  width: min(100%, 420px);
  padding: 22px;
  border: 1px solid ${({ theme }) => theme.color.borderStrong};
  border-radius: 11px;
  background: ${({ theme }) => theme.color.surfaceRaised};
  box-shadow: 0 25px 80px ${({ theme }) => theme.color.shadowStrong};
`;

export const TicketHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;

  h2 {
    margin: 6px 0 4px;
    font:
      700 19px Manrope,
      sans-serif;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 11px;
  }
`;

export const TicketSideSwitch = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding: 5px;
  border-radius: 7px;
  background: ${({ theme }) => theme.color.surfaceInset};
`;

export const TicketSideButton = styled.button<{
  $side: TicketSide;
  $active: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 10px;
  border: 0;
  border-radius: 5px;
  background: ${({ $active, $side, theme }) =>
    $active
      ? $side === "BUY"
        ? theme.color.positiveSoft
        : theme.color.negativeSoft
      : "transparent"};
  color: ${({ $active, $side, theme }) =>
    $active
      ? $side === "BUY"
        ? theme.color.positiveStrong
        : theme.color.negativeStrong
      : theme.color.textMuted};
  font-size: 12px;
  font-weight: 600;
`;

export const TicketPrice = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 0;
  border-bottom: 1px solid ${({ theme }) => theme.color.borderStrong};

  span {
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 11px;
  }

  strong {
    font:
      700 19px Manrope,
      sans-serif;
  }
`;

export const TicketLabel = styled.label`
  display: block;
  margin: 17px 0 7px;
  color: ${({ theme }) => theme.color.feedText};
  font-size: 11px;
`;

export const TicketQuantityInput = styled.input`
  width: 100%;
  height: 41px;
  padding: 0 11px;
  outline: none;
  border: 1px solid ${({ theme }) => theme.color.borderStrong};
  border-radius: 6px;
  background: ${({ theme }) => theme.color.surfaceInset};
  color: ${({ theme }) => theme.color.text};

  &:focus {
    border-color: ${({ theme }) => theme.color.accent};
  }

  &[aria-invalid="true"] {
    border-color: ${({ theme }) => theme.color.negative};
  }
`;

export const TicketAccountRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 11px;

  strong {
    color: ${({ theme }) => theme.color.textStrong};
    font-variant-numeric: tabular-nums;
  }
`;

export const TicketTotal = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 18px;

  span {
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 11px;
  }

  strong {
    font:
      700 17px Manrope,
      sans-serif;
  }
`;

export const TicketError = styled.p`
  margin: 10px 0 0;
  color: ${({ theme }) => theme.color.negativeStrong};
  font-size: 11px;
  line-height: 1.45;
`;

export const TicketDisclaimer = styled.p`
  margin: 10px 0 0;
  color: ${({ theme }) => theme.color.textFaint};
  font-size: 10px;
  line-height: 1.5;
`;

export const SubmitOrderButton = styled.button<{ $side: TicketSide }>`
  width: 100%;
  margin-top: 13px;
  padding: 12px;
  border: 0;
  border-radius: 6px;
  background: ${({ $side, theme }) =>
    $side === "BUY" ? theme.color.feedBorder : theme.color.negative};
  color: ${({ theme }) => theme.color.onPrimary};
  font-size: 12px;
  font-weight: 600;
`;
