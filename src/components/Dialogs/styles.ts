import styled from "styled-components";

export const DialogHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;

  h2 {
    margin: 6px 0 4px;
    color: ${({ theme }) => theme.color.textStrong};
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

export const DialogFieldLabel = styled.label`
  display: block;
  margin: 17px 0 7px;
  color: ${({ theme }) => theme.color.feedText};
  font-size: 11px;
`;

export const DialogTextInput = styled.input`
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
`;

export const DialogActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 20px;
`;

export const SearchField = styled.label`
  height: 39px;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 11px;
  border: 1px solid ${({ theme }) => theme.color.borderStrong};
  border-radius: 6px;
  background: ${({ theme }) => theme.color.surfaceInset};
  color: ${({ theme }) => theme.color.textMuted};

  input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: ${({ theme }) => theme.color.text};
    font-size: 11px;
  }
`;

export const PickerList = styled.div`
  max-height: 350px;
  overflow: auto;
  margin: 10px -5px;
`;

export const PickerItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 6px;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};
`;

export const PickerAddButton = styled.button<{ $added: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 6px 9px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: ${({ $added, theme }) =>
    $added ? theme.color.positiveSoft : theme.color.borderStrong};
  color: ${({ $added, theme }) =>
    $added ? theme.color.positiveStrong : theme.color.textSecondary};
  font-size: 10px;

  &:disabled {
    cursor: not-allowed;
  }
`;

export const PickerEmpty = styled.p`
  padding: 20px;
  color: ${({ theme }) => theme.color.textMuted};
  text-align: center;
`;

export const DialogFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.color.borderStrong};
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 10px;
`;
