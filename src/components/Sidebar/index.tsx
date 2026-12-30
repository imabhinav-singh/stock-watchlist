import { Activity, MoreHorizontal } from "lucide-react";
import { Avatar, Typography } from "antd";
import { StatusDot } from "../styles";
import {
  Brand,
  BrandLight,
  BrandMark,
  MarketStatus,
  NavigationLink,
  Profile,
  SidebarBottom,
  SidebarLabel,
  SidebarRoot,
} from "./styles";
import { SIDEBAR_ITEMS } from "./constants";

const Sidebar = () => {
  return (
    <SidebarRoot>
      <Brand>
        <BrandMark>
          <Activity size={19} />
        </BrandMark>
        <Typography.Title level={4}>
          market<BrandLight>desk</BrandLight>
        </Typography.Title>
      </Brand>
      <SidebarLabel>WORKSPACE</SidebarLabel>
      {SIDEBAR_ITEMS.map((item) => (
        <NavigationLink key={item.route} end={item.end} to={item.route}>
          <item.icon size={17} /> {item.label}
        </NavigationLink>
      ))}
      <SidebarBottom>
        <MarketStatus>
          <StatusDot />
          <div>
            <Typography.Text strong>Market feed active</Typography.Text>
            <Typography.Text type="secondary">Simulated · 60 ticks/sec</Typography.Text>
          </div>
        </MarketStatus>
        <Profile>
          <Avatar>A</Avatar>
          <div>
            <Typography.Text strong>Personal workspace</Typography.Text>
            <Typography.Text type="secondary">Demo account</Typography.Text>
          </div>
          <MoreHorizontal size={18} />
        </Profile>
      </SidebarBottom>
    </SidebarRoot>
  );
};

export default Sidebar;
