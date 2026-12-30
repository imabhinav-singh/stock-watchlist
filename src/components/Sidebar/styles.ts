import styled from "styled-components";
import { NavLink } from "react-router-dom";
import { Eyebrow } from "../styles";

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

  > .ant-typography {
    margin: 0;
  }

  span span {
    color: ${({ theme }) => theme.color.textMuted};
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
    background: ${({ theme }) => theme.color.accentSoft};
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

  > div {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  > div > .ant-typography:last-child {
    color: ${({ theme }) => theme.color.textMuted};
  }
`;

export const Profile = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 5px 7px;
  color: ${({ theme }) => theme.color.textSecondary};

  > div {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  > div > .ant-typography:last-child {
    color: ${({ theme }) => theme.color.textMuted};
  }

  > svg {
    margin-left: auto;
    color: ${({ theme }) => theme.color.textMuted};
  }
`;
