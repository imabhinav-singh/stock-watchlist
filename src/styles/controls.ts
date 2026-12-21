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
  background: ${({ theme }) => theme.color.accentStrong};
  color: ${({ theme }) => theme.color.onPrimary};
  &:hover {
    background: ${({ theme }) => theme.color.accentHover};
  }
`;

export const SecondaryButton = styled.button`
  border: 1px solid ${({ theme }) => theme.color.borderStrong};
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 12px;
  font-weight: 600;
  transition: background 0.15s ease;
  background: ${({ theme }) => theme.color.surfaceHover};
  color: ${({ theme }) => theme.color.textSecondary};
  &:hover {
    background: ${({ theme }) => theme.color.border};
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
  color: ${({ theme }) => theme.color.textMuted};
  &:hover {
    background: ${({ theme }) => theme.color.accentSoft};
    color: ${({ theme }) => theme.color.textStrong};
  }
`;
