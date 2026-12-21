import { NavLink } from "react-router-dom";
import {
  Activity,
  BarChart3,
  BellRing,
  BriefcaseBusiness,
  ClipboardList,
  MoreHorizontal,
} from "lucide-react";
import { ROUTE_PATHS } from "../routes/paths";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <Activity size={19} />
        </div>
        <span>
          market<span className="brand-light">desk</span>
        </span>
      </div>
      <div className="sidebar-label">WORKSPACE</div>
      <NavLink
        end
        to={ROUTE_PATHS.watchlists}
        className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
      >
        <BarChart3 size={17} /> Watchlists
      </NavLink>
      <NavLink
        to={ROUTE_PATHS.market}
        className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
      >
        <Activity size={17} /> Live market
      </NavLink>
      <NavLink
        to={ROUTE_PATHS.holdings}
        className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
      >
        <BriefcaseBusiness size={17} /> Holdings
      </NavLink>
      <NavLink
        to={ROUTE_PATHS.orders}
        className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
      >
        <ClipboardList size={17} /> Order history
      </NavLink>
      <NavLink
        to={ROUTE_PATHS.alerts}
        className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
      >
        <BellRing size={17} /> Price alerts
      </NavLink>
      <div className="sidebar-bottom">
        <div className="market-status">
          <span className="status-dot" />
          <div>
            <strong>Market feed active</strong>
            <small>Simulated · 60 ticks/sec</small>
          </div>
        </div>
        <div className="profile">
          <div className="avatar">A</div>
          <div>
            <strong>Personal workspace</strong>
            <small>Demo account</small>
          </div>
          <MoreHorizontal size={18} />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
