import {
  Activity,
  BarChart3,
  BellRing,
  BriefcaseBusiness,
  ClipboardList,
  MoreHorizontal,
} from "lucide-react";
import { ROUTE_PATHS } from "../routes/paths";
import {
  Avatar,
  Brand,
  BrandLight,
  BrandMark,
  MarketStatus,
  NavigationLink,
  Profile,
  SidebarBottom,
  SidebarLabel,
  SidebarRoot,
  StatusDot,
} from "./styles";

const Sidebar = () => {
  return (
    <SidebarRoot>
      <Brand>
        <BrandMark>
          <Activity size={19} />
        </BrandMark>
        <span>
          market<BrandLight>desk</BrandLight>
        </span>
      </Brand>
      <SidebarLabel>WORKSPACE</SidebarLabel>
      <NavigationLink end to={ROUTE_PATHS.watchlists}>
        <BarChart3 size={17} /> Watchlists
      </NavigationLink>
      <NavigationLink to={ROUTE_PATHS.market}>
        <Activity size={17} /> Live market
      </NavigationLink>
      <NavigationLink to={ROUTE_PATHS.holdings}>
        <BriefcaseBusiness size={17} /> Holdings
      </NavigationLink>
      <NavigationLink to={ROUTE_PATHS.orders}>
        <ClipboardList size={17} /> Order history
      </NavigationLink>
      <NavigationLink to={ROUTE_PATHS.alerts}>
        <BellRing size={17} /> Price alerts
      </NavigationLink>
      <SidebarBottom>
        <MarketStatus>
          <StatusDot />
          <div>
            <strong>Market feed active</strong>
            <small>Simulated · 60 ticks/sec</small>
          </div>
        </MarketStatus>
        <Profile>
          <Avatar>A</Avatar>
          <div>
            <strong>Personal workspace</strong>
            <small>Demo account</small>
          </div>
          <MoreHorizontal size={18} />
        </Profile>
      </SidebarBottom>
    </SidebarRoot>
  );
};

export default Sidebar;
