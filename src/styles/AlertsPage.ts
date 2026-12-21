import styled from "styled-components";

/** Scoped styles for the alerts page and its notification toasts. */
export const AlertsPage = styled.div`
  /* Feature 5 — persisted crossing-based price alerts */
  .alerts-count {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 9px 12px;
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    background: ${({ theme }) => theme.color.surfaceRaised};
    border-radius: 7px;
    color: ${({ theme }) => theme.color.textSecondary};
    font-size: 10px;
  }
  .alert-create-panel,
  .alert-list-panel {
    background: ${({ theme }) => theme.color.surface};
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 9px;
  }
  .alert-create-panel {
    padding: 18px 20px;
    margin-bottom: 23px;
  }
  .alert-section-title {
    display: flex;
    align-items: center;
    gap: 11px;
    margin-bottom: 18px;
  }
  .alert-icon {
    width: 33px;
    height: 33px;
    display: grid;
    place-items: center;
    border-radius: 8px;
    background: ${({ theme }) => theme.color.accentSoft};
    color: ${({ theme }) => theme.color.accent};
  }
  .alert-section-title > div:last-child {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .alert-section-title strong {
    font: 600 13px Manrope;
    color: ${({ theme }) => theme.color.textStrong};
  }
  .alert-section-title small {
    font-size: 10px;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .alert-form {
    display: grid;
    grid-template-columns: 1.2fr 1fr 1fr auto;
    align-items: end;
    gap: 12px;
  }
  .alert-form label {
    display: flex;
    flex-direction: column;
    gap: 7px;
    color: ${({ theme }) => theme.color.feedText};
    font-size: 10px;
  }
  .alert-form select,
  .alert-form input {
    height: 39px;
    min-width: 0;
    width: 100%;
    padding: 0 10px;
    background: ${({ theme }) => theme.color.surfaceInset};
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    border-radius: 6px;
    color: ${({ theme }) => theme.color.textStrong};
    font-size: 11px;
    outline: none;
  }
  .alert-form select:focus,
  .alert-form input:focus {
    border-color: ${({ theme }) => theme.color.accent};
  }
  .alert-form button {
    height: 39px;
    white-space: nowrap;
  }
  .alert-current-price {
    margin-top: 12px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
  }
  .alert-current-price strong {
    color: ${({ theme }) => theme.color.textStrong};
    font-variant-numeric: tabular-nums;
  }
  .alert-create-panel .inline-error {
    margin-top: 8px;
  }
  .alert-list-section {
    margin-top: 22px;
  }
  .alert-list-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
  }
  .alert-list-heading > div {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .alert-list-heading h2 {
    margin: 0;
    color: ${({ theme }) => theme.color.textStrong};
    font: 600 14px Manrope;
  }
  .alert-list-heading > div > span {
    font-size: 9px;
    color: ${({ theme }) => theme.color.feedText};
    background: ${({ theme }) => theme.color.accentSoft};
    padding: 4px 7px;
    border-radius: 10px;
  }
  .alert-list-heading > small {
    font-size: 9px;
    color: ${({ theme }) => theme.color.textFaint};
  }
  .price-alert-row {
    min-height: 72px;
    display: grid;
    grid-template-columns: 34px minmax(120px, 1fr) 125px 135px 32px;
    align-items: center;
    gap: 13px;
    padding: 10px 16px;
    border-bottom: 1px solid ${({ theme }) => theme.color.accentSoft};
  }
  .price-alert-row:last-child {
    border-bottom: 0;
  }
  .alert-stock-mark {
    width: 31px;
    height: 31px;
    border-radius: 8px;
    background: ${({ theme }) => theme.color.accentSoft};
    color: ${({ theme }) => theme.color.textSecondary};
    display: grid;
    place-items: center;
    font-size: 10px;
    font-weight: 700;
  }
  .alert-row-main,
  .alert-row-target,
  .alert-row-live {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
  }
  .alert-row-main strong {
    font-size: 11px;
    color: ${({ theme }) => theme.color.textStrong};
  }
  .alert-row-main small,
  .alert-row-target small,
  .alert-row-live small {
    font-size: 9px;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .alert-row-target strong,
  .alert-row-live strong {
    font-size: 11px;
    color: ${({ theme }) => theme.color.textStrong};
    font-variant-numeric: tabular-nums;
  }
  .alert-row-live.above strong {
    color: ${({ theme }) => theme.color.positiveStrong};
  }
  .alert-row-live.below strong {
    color: ${({ theme }) => theme.color.negativeStrong};
  }
  .alert-delete {
    justify-self: end;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .alert-delete:hover {
    color: ${({ theme }) => theme.color.negativeStrong};
    background: ${({ theme }) => theme.color.negativeSoft};
  }
  .alert-empty {
    min-height: 140px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: ${({ theme }) => theme.color.textSubtle};
    text-align: center;
  }
  .alert-empty > svg {
    color: ${({ theme }) => theme.color.textMuted};
    margin-bottom: 3px;
  }
  .alert-empty strong {
    font-size: 11px;
    color: ${({ theme }) => theme.color.textSecondary};
  }
  .alert-empty span {
    font-size: 9px;
  }
  .triggered-section {
    margin-bottom: 10px;
  }
  .triggered-mark {
    background: ${({ theme }) => theme.color.positiveSoft};
    color: ${({ theme }) => theme.color.positiveStrong};
  }
  .triggered-row .alert-row-live strong {
    color: ${({ theme }) => theme.color.positiveStrong};
  }
  @media (max-width: 850px) {
    .alert-form {
      grid-template-columns: 1fr 1fr;
    }
    .alert-form button {
      width: 100%;
    }
  }
  @media (max-width: 650px) {
    .price-alert-heading {
      flex-direction: column;
    }
    .alert-create-panel {
      padding: 14px;
    }
    .alert-form {
      grid-template-columns: 1fr;
    }
    .price-alert-row {
      min-width: 650px;
    }
    .alert-list-panel {
      overflow-x: auto;
    }
    .alert-list-heading > small {
      display: none;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .price-alert-toast {
      animation: none;
    }
  }
`;

export const AlertToasts = styled.div`
  position: fixed;
  right: 22px;
  top: 76px;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 9px;
  width: min(390px, calc(100vw - 28px));
  pointer-events: none;

  .price-alert-toast {
    display: grid;
    grid-template-columns: 34px 1fr 24px;
    align-items: center;
    gap: 10px;
    padding: 13px;
    background: ${({ theme }) => theme.color.surfaceHover};
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    border-left: 3px solid ${({ theme }) => theme.color.accent};
    border-radius: 8px;
    box-shadow: 0 12px 32px ${({ theme }) => theme.color.shadowStrong};
    pointer-events: auto;
    animation: alert-toast-in 0.2s ease-out;
  }
  .toast-bell {
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    border-radius: 8px;
    background: ${({ theme }) => theme.color.borderStrong};
    color: ${({ theme }) => theme.color.textSecondary};
  }
  .price-alert-toast strong {
    font-size: 11px;
    color: ${({ theme }) => theme.color.text};
  }
  .price-alert-toast p {
    margin: 4px 0 0;
    font-size: 9px;
    line-height: 1.4;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .price-alert-toast > button {
    border: 0;
    background: transparent;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 19px;
    cursor: pointer;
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
  @media (max-width: 650px) {
    right: 14px;
    top: 65px;
  }
  @media (prefers-reduced-motion: reduce) {
    .price-alert-toast {
      animation: none;
    }
  }
`;
