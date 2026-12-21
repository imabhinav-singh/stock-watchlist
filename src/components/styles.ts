import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const SidebarRoot = styled.aside`
  width: 238px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  padding: 27px 17px 18px;
  border-right: 1px solid ${({ theme }) => theme.color.border};
  background: ${({ theme }) => theme.color.surfaceInset};

  @media (max-width: 850px) {
    width: 190px;
  }

  @media (max-width: 650px) {
    display: none;
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 0 10px 43px;
  color: ${({ theme }) => theme.color.text};
  font:
    800 19px Manrope,
    sans-serif;

  span span {
    color: ${({ theme }) => theme.color.textMuted};
    font-weight: 500;
  }
`;

export const BrandMark = styled.div`
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: ${({ theme }) => theme.color.feedBorder};
  color: ${({ theme }) => theme.color.positiveStrong};
`;

export const BrandLight = styled.span`
  color: ${({ theme }) => theme.color.textMuted};
  font-weight: 500;
`;

export const Eyebrow = styled.div`
  color: ${({ theme }) => theme.color.textSubtle};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.25px;
`;

export const SidebarLabel = styled(Eyebrow)`
  padding: 0 11px 12px;
`;

export const NavigationLink = styled(NavLink)`
  height: 42px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 12px;
  border-radius: 7px;
  color: ${({ theme }) => theme.color.textMuted};
  text-align: left;
  text-decoration: none;

  &.active {
    background: ${({ theme }) => theme.color.surfaceHover};
    color: ${({ theme }) => theme.color.textStrong};
  }
`;

export const SidebarBottom = styled.div`
  margin-top: auto;
`;

export const MarketStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 10px 20px;
  margin-bottom: 15px;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  strong {
    display: block;
    font-size: 11px;
    font-weight: 600;
  }

  small {
    display: block;
    margin-top: 3px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
  }
`;

export const StatusDot = styled.span`
  width: 7px;
  height: 7px;
  display: inline-block;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${({ theme }) => theme.color.positive};
  box-shadow: 0 0 0 3px ${({ theme }) => theme.color.positive};
`;

export const Profile = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 5px 7px;
  color: ${({ theme }) => theme.color.textSecondary};

  strong {
    display: block;
    font-size: 11px;
    font-weight: 600;
  }

  small {
    display: block;
    margin-top: 3px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
  }

  > svg {
    margin-left: auto;
    color: ${({ theme }) => theme.color.textMuted};
  }
`;

export const Avatar = styled.div`
  width: 29px;
  height: 29px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: ${({ theme }) => theme.color.borderStrong};
  color: ${({ theme }) => theme.color.textStrong};
  font-size: 11px;
  font-weight: 700;
`;

export const AppHeader = styled.header`
  height: 67px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 42px;
  border-bottom: 1px solid ${({ theme }) => theme.color.border};

  @media (max-width: 850px) {
    padding: 0 22px;
  }

  @media (max-width: 650px) {
    height: 55px;
    padding: 0 16px;
  }
`;

export const Breadcrumb = styled.div`
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 12px;

  span {
    padding: 0 9px;
    color: ${({ theme }) => theme.color.borderStrong};
  }

  strong {
    color: ${({ theme }) => theme.color.textStrong};
    font-weight: 500;
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 19px;

  @media (max-width: 650px) {
    gap: 10px;
  }
`;

export const MarketPill = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 11px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 20px;
  color: ${({ theme }) => theme.color.feedText};
  font-size: 11px;

  @media (max-width: 650px) {
    padding: 8px;
    font-size: 0;

    ${StatusDot} {
      margin: 0;
    }
  }
`;

export const HeaderAvatar = styled(Avatar)`
  width: 30px;
  height: 30px;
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

export const PageHeading = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 27px;

  h1 {
    margin: 7px 0 5px;
    font:
      700 29px Manrope,
      sans-serif;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 13px;
  }

  @media (max-width: 650px) {
    align-items: flex-start;

    h1 {
      font-size: 25px;
    }

    > button {
      padding: 10px;
      font-size: 0;

      svg {
        width: 18px;
        height: 18px;
      }
    }
  }
`;

export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 24px;

  @media (max-width: 650px) {
    gap: 7px;
  }

  @media (max-width: 390px) {
    grid-template-columns: 1fr 1fr;

    > :last-child {
      display: none;
    }
  }
`;

export const SummaryCard = styled.div`
  min-height: 125px;
  padding: 16px 18px;
  position: relative;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-radius: 9px;
  background: ${({ theme }) => theme.color.surface};

  > span {
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 11px;
  }

  > strong {
    display: block;
    margin-top: 12px;
    font:
      700 25px Manrope,
      sans-serif;

    small {
      color: ${({ theme }) => theme.color.textSubtle};
      font: 500 12px "DM Sans";
    }
  }

  p {
    margin: 5px 0 0;
    color: ${({ theme }) => theme.color.textSubtle};
    font-size: 10px;
  }

  @media (max-width: 650px) {
    min-height: 110px;
    padding: 12px 10px;

    > span,
    p {
      font-size: 9px;
    }

    > strong {
      font-size: 21px;
    }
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

export const EmptyState = styled.div`
  padding: 55px 20px;
  text-align: center;

  h3 {
    margin-bottom: 7px;
    font:
      600 15px Manrope,
      sans-serif;
  }

  p {
    margin-bottom: 18px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 11px;
  }
`;

export const EmptyIcon = styled.div`
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  margin: 0 auto 15px;
  border-radius: 13px;
  background: ${({ theme }) => theme.color.accentSoft};
  color: ${({ theme }) => theme.color.accent};
`;

export const PerformanceValue = styled.strong<{ $positive: boolean }>`
  color: ${({ $positive, theme }) =>
    $positive ? theme.color.positive : theme.color.negative};
`;

export const PerformanceText = styled.small<{ $positive: boolean }>`
  color: ${({ $positive, theme }) =>
    $positive ? theme.color.positive : theme.color.negative};
`;

export const PerformanceLabel = styled.span<{ $positive: boolean }>`
  color: ${({ $positive, theme }) =>
    $positive ? theme.color.positive : theme.color.negative};
`;

export const Disclaimer = styled.p`
  margin: 14px 2px;
  color: ${({ theme }) => theme.color.textFaint};
  font-size: 10px;
  line-height: 1.5;
`;
