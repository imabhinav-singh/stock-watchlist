import {
  Activity,
  BarChart3,
  BellRing,
  BriefcaseBusiness,
  ClipboardList,
} from "lucide-react";
import { ROUTE_PATHS, ROUTE_TITLES } from "../../routes/paths";

export const SIDEBAR_ITEMS = [
  {
    route: ROUTE_PATHS.watchlists,
    icon: BarChart3,
    label: ROUTE_TITLES[ROUTE_PATHS.watchlists],
    end: true,
  },
  {
    route: ROUTE_PATHS.market,
    icon: Activity,
    label: ROUTE_TITLES[ROUTE_PATHS.market],
    end: false,
  },
  {
    route: ROUTE_PATHS.holdings,
    icon: BriefcaseBusiness,
    label: ROUTE_TITLES[ROUTE_PATHS.holdings],
    end: false,
  },
  {
    route: ROUTE_PATHS.orders,
    icon: ClipboardList,
    label: ROUTE_TITLES[ROUTE_PATHS.orders],
    end: false,
  },
  {
    route: ROUTE_PATHS.alerts,
    icon: BellRing,
    label: ROUTE_TITLES[ROUTE_PATHS.alerts],
    end: false,
  },
];
