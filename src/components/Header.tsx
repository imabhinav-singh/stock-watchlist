import { useLocation } from "react-router-dom";
import { ROUTE_TITLES } from "../routes/paths";

const Header = () => {
  const { pathname } = useLocation();
  const currentTitle = ROUTE_TITLES[pathname] ?? "Watchlists";

  return (
    <header className="topbar">
      <div className="breadcrumb">
        Workspace <span>/</span> <strong>{currentTitle}</strong>
      </div>
      <div className="topbar-right">
        <span className="market-pill">
          <span className="status-dot" /> Market simulation
        </span>
        <div className="top-avatar">A</div>
      </div>
    </header>
  );
};

export default Header;
