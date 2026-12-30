import { Avatar, Breadcrumb } from "antd";
import { useLocation } from "react-router-dom";
import { ROUTE_TITLES } from "../../routes/paths";
import { AppHeader, HeaderActions, MarketPill } from "./styles";
import { StatusDot } from "../styles";

const Header = () => {
  const { pathname } = useLocation();
  const currentTitle = ROUTE_TITLES[pathname] ?? "Watchlists";

  return (
    <AppHeader>
      <Breadcrumb items={[{ title: "Workspace" }, { title: currentTitle }]} />
      <HeaderActions>
        <MarketPill>
          <StatusDot /> Market simulation
        </MarketPill>
        <Avatar>A</Avatar>
      </HeaderActions>
    </AppHeader>
  );
};

export default Header;
