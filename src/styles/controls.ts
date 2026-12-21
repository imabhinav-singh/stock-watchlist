import styled from "styled-components";

export const PrimaryButton = styled.button`
  border: 1px solid transparent;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 12px;
  font-weight: 600;
  transition: background 0.15s ease;
  background: var(--color-accentStrong);
  color: var(--color-onPrimary);
  &:hover {
    background: var(--color-accentHover);
  }
`;

export const SecondaryButton = styled.button`
  border: 1px solid var(--color-borderStrong);
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 12px;
  font-weight: 600;
  transition: background 0.15s ease;
  background: var(--color-surfaceHover);
  color: var(--color-textSecondary);
  &:hover {
    background: var(--color-border);
  }
`;

export const IconButton = styled.button`
  width: 33px;
  height: 33px;
  display: grid;
  place-items: center;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--color-textMuted);
  &:hover {
    background: var(--color-accentSoft);
    color: var(--color-textStrong);
  }
`;
