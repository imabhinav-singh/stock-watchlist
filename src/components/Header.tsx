import { useLocation } from "react-router-dom";
import { ROUTE_TITLES } from "../routes/paths";
import {
  AppHeader,
  Breadcrumb,
  HeaderActions,
  HeaderAvatar,
  MarketPill,
  StatusDot,
} from "./styles";

const Header = () => {
  const { pathname } = useLocation();
  const currentTitle = ROUTE_TITLES[pathname] ?? "Watchlists";

  return (
    <AppHeader>
      <Breadcrumb>
        Workspace <span>/</span> <strong>{currentTitle}</strong>
      </Breadcrumb>
      <HeaderActions>
        <MarketPill>
          <StatusDot /> Market simulation
        </MarketPill>
        <HeaderAvatar>A</HeaderAvatar>
      </HeaderActions>
    </AppHeader>
  );
};

export default Header;
